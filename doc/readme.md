# EduCost.id — Architecture & Design Document

> Platform transparansi biaya kuliah Indonesia dengan AI-powered chatbot, compare tool, dan UKT prediction.
> Stack: Next.js 14 · PostgreSQL + pgvector · Drizzle ORM · Docker · Vercel AI SDK v6 · Gemini 2.0 Flash

---

## Daftar Isi

1. [Tech Stack](#1-tech-stack)
2. [Struktur Repo](#2-struktur-repo)
3. [Docker Setup](#3-docker-setup)
4. [Database Schema (Drizzle)](#4-database-schema-drizzle)
5. [Drizzle Config & Migration](#5-drizzle-config--migration)
6. [AI Architecture](#6-ai-architecture)
7. [API Routes](#7-api-routes)
8. [Alur Data End-to-End](#8-alur-data-end-to-end)
9. [Environment Variables](#9-environment-variables)
10. [Dependencies](#10-dependencies)
11. [Catatan Penting untuk Hackathon](#11-catatan-penting-untuk-hackathon)

---

## 1. Tech Stack

| Layer | Teknologi | Alasan |
|---|---|---|
| Frontend + API | Next.js 14 (App Router) | Full-stack satu repo, API Routes built-in |
| Styling | Tailwind CSS | Utility-first, cepat prototyping |
| Chart | Recharts | Ringan, kompatibel Next.js |
| Database | PostgreSQL 16 + pgvector | Relational + vector search dalam satu DB |
| ORM | Drizzle ORM | Type-safe, migration ringan, SQL-like API |
| DB Driver | node-postgres (`pg`) | Stable, supported Drizzle natively |
| Containerization | Docker + Docker Compose | Portable, konsisten antar mesin |
| AI Chat | Vercel AI SDK v6 + `@ai-sdk/google` | Tool calling, streaming, `useChat` hook |
| AI Embedding | Vercel AI SDK v6 + `@ai-sdk/google` | `embedMany()` untuk batch indexing |
| Embedding Model | `gemini-embedding-001` | Gratis, stabil (bukan preview) |
| Chat Model | `gemini-2.0-flash` | Gratis 15 RPM, cukup untuk demo |
| Deploy App | Vercel | Zero-config Next.js, gratis |
| Deploy DB | Railway / Render (PostgreSQL) | Free tier postgres untuk production |

---

## 2. Struktur Repo

```
educost-id/
│
├── app/
│   ├── layout.tsx
│   ├── page.tsx                          # Landing: hero + search
│   ├── kampus/
│   │   ├── page.tsx                      # Daftar kampus + filter
│   │   └── [slug]/page.tsx               # Detail kampus → list prodi
│   ├── program/
│   │   └── [id]/page.tsx                 # Detail prodi: UKT chart + prediksi
│   └── api/
│       ├── chat/route.ts                 # AI chat + tool calling
│       ├── ukt/
│       │   ├── [programId]/route.ts      # GET history UKT per prodi
│       │   └── predict/route.ts          # GET prediksi deterministik
│       └── embed/route.ts                # POST admin: index dokumen baru
│
├── components/
│   ├── FloatingChat/
│   │   ├── index.tsx                     # Floating chat window
│   │   ├── MessageList.tsx
│   │   ├── InputBar.tsx
│   │   └── tools/
│   │       ├── ComparePicker.tsx         # @mention picker, maks 3 kampus
│   │       └── CompareResultCard.tsx     # Hasil compare di halaman utama
│   ├── UKTChart.tsx                      # Recharts: aktual + prediksi
│   └── BudgetPlanner.tsx                 # Form budget → AI Plan A/B/C
│
├── db/
│   ├── index.ts                          # Drizzle client singleton
│   ├── schema/
│   │   ├── universities.ts
│   │   ├── programs.ts
│   │   ├── ukt-records.ts
│   │   ├── inflation-rates.ts
│   │   ├── program-embeddings.ts         # vector(768) column
│   │   └── index.ts                      # re-export semua
│   └── migrations/
│       ├── 0000_init_pgvector.sql         # Custom: CREATE EXTENSION vector
│       ├── 0001_create_tables.sql
│       └── meta/
│
├── lib/
│   ├── ai/
│   │   ├── tools.ts                      # Definisi 3 AI tools
│   │   ├── embed.ts                      # embedDocuments, embedQuery, normalize
│   │   └── prompts.ts                    # SYSTEM_PROMPT
│   ├── prediction.ts                     # Algoritma prediksi deterministik
│   └── compare.ts                        # Value-for-money scoring
│
├── scripts/
│   └── seed-embeddings.ts                # Jalankan sekali: embed semua prodi
│
├── docker/
│   └── init.sql                          # CREATE EXTENSION vector (auto-run)
│
├── docker-compose.yml
├── drizzle.config.ts
└── .env.local
```

---

## 3. Docker Setup

### `docker-compose.yml`

Pakai image `pgvector/pgvector` — PostgreSQL resmi dengan pgvector sudah built-in,
tidak perlu install extension manual ke image.

```yaml
services:
  postgres:
    image: pgvector/pgvector:pg16       # PostgreSQL 16 + pgvector preinstalled
    container_name: educost_db
    restart: unless-stopped
    environment:
      POSTGRES_USER:     educost
      POSTGRES_PASSWORD: educost_secret
      POSTGRES_DB:       educost_db
    ports:
      - "5432:5432"
    volumes:
      - postgres_data:/var/lib/postgresql/data
      - ./docker/init.sql:/docker-entrypoint-initdb.d/init.sql  # auto-run saat init
    healthcheck:
      test:     ["CMD-SHELL", "pg_isready -U educost -d educost_db"]
      interval: 10s
      timeout:  5s
      retries:  5

volumes:
  postgres_data:
```

### `docker/init.sql`

Dijalankan otomatis oleh Docker saat container pertama kali dibuat.

```sql
CREATE EXTENSION IF NOT EXISTS vector;
```

### Perintah Docker

```bash
# Jalankan DB lokal
docker compose up -d

# Cek status
docker compose ps

# Lihat logs
docker compose logs -f postgres

# Stop (data tetap ada)
docker compose down

# Reset total termasuk data
docker compose down -v
```

---

## 4. Database Schema (Drizzle)

### Prinsip

> **AI tidak pernah menjadi sumber data UKT.**
> Semua angka hanya dari tabel `ukt_records` dengan `verified = true`.
> AI tools query data ini via Drizzle, tidak pernah generate angka dari training memory.

---

### `db/schema/universities.ts`

```ts
import { pgTable, uuid, text, integer, timestamp } from 'drizzle-orm/pg-core';

export const universities = pgTable('universities', {
  id:            uuid('id').primaryKey().defaultRandom(),
  slug:          text('slug').unique().notNull(),
  name:          text('name').notNull(),
  fullName:      text('full_name').notNull(),
  city:          text('city').notNull(),
  province:      text('province').notNull(),
  type:          text('type', { enum: ['negeri', 'swasta'] }).notNull(),
  accreditation: text('accreditation'),
  qualityScore:  integer('quality_score'),
  website:       text('website'),
  createdAt:     timestamp('created_at').defaultNow().notNull(),
});

export type University    = typeof universities.$inferSelect;
export type NewUniversity = typeof universities.$inferInsert;
```

---

### `db/schema/programs.ts`

```ts
import { pgTable, uuid, text, timestamp } from 'drizzle-orm/pg-core';
import { relations } from 'drizzle-orm';
import { universities } from './universities';
import { uktRecords } from './ukt-records';
import { programEmbeddings } from './program-embeddings';

export const programs = pgTable('programs', {
  id:           uuid('id').primaryKey().defaultRandom(),
  universityId: uuid('university_id')
    .references(() => universities.id, { onDelete: 'cascade' })
    .notNull(),
  slug:         text('slug').unique().notNull(),
  name:         text('name').notNull(),
  faculty:      text('faculty').notNull(),
  degree:       text('degree', { enum: ['S1', 'D4', 'D3'] }).notNull(),
  createdAt:    timestamp('created_at').defaultNow().notNull(),
});

export const programsRelations = relations(programs, ({ one, many }) => ({
  university: one(universities, {
    fields:     [programs.universityId],
    references: [universities.id],
  }),
  uktRecords: many(uktRecords),
  embedding:  one(programEmbeddings),
}));

export type Program    = typeof programs.$inferSelect;
export type NewProgram = typeof programs.$inferInsert;
```

---

### `db/schema/ukt-records.ts`

```ts
import {
  pgTable, uuid, text, integer, bigint,
  boolean, timestamp, unique,
} from 'drizzle-orm/pg-core';
import { relations } from 'drizzle-orm';
import { programs } from './programs';

export const uktRecords = pgTable('ukt_records', {
  id:           uuid('id').primaryKey().defaultRandom(),
  programId:    uuid('program_id')
    .references(() => programs.id, { onDelete: 'cascade' })
    .notNull(),
  academicYear: text('academic_year').notNull(),         // '2024/2025'
  year:         integer('year').notNull(),               // 2024
  tier:         integer('tier').notNull(),               // 1..8
  tierLabel:    text('tier_label'),                      // 'Bersubsidi 75%' (opsional)
  amount:       bigint('amount', { mode: 'number' }).notNull(),
  sourceUrl:    text('source_url').notNull(),            // URL resmi, WAJIB
  sourceType:   text('source_type', {
    enum: ['official', 'crowdsource'],
  }).notNull(),
  verified:     boolean('verified').default(false).notNull(),
  verifiedAt:   timestamp('verified_at'),
  createdAt:    timestamp('created_at').defaultNow().notNull(),
}, (table) => [
  unique('ukt_unique').on(table.programId, table.academicYear, table.tier),
]);

export const uktRecordsRelations = relations(uktRecords, ({ one }) => ({
  program: one(programs, {
    fields:     [uktRecords.programId],
    references: [programs.id],
  }),
}));

export type UktRecord    = typeof uktRecords.$inferSelect;
export type NewUktRecord = typeof uktRecords.$inferInsert;
```

---

### `db/schema/inflation-rates.ts`

```ts
import { pgTable, integer, numeric, text } from 'drizzle-orm/pg-core';

export const inflationRates = pgTable('inflation_rates', {
  year:   integer('year').primaryKey(),
  rate:   numeric('rate', { precision: 6, scale: 4 }).notNull(), // 0.0361
  source: text('source').notNull(),
});

export type InflationRate = typeof inflationRates.$inferSelect;
```

---

### `db/schema/program-embeddings.ts`

Drizzle ORM mendukung kolom vector langsung via `vector` dari `drizzle-orm/pg-core`, dan `cosineDistance` dari `drizzle-orm` untuk similarity search.

```ts
import { pgTable, uuid, text, timestamp, index } from 'drizzle-orm/pg-core';
import { vector } from 'drizzle-orm/pg-core';          // built-in, tanpa package extra
import { relations } from 'drizzle-orm';
import { programs } from './programs';

export const programEmbeddings = pgTable('program_embeddings', {
  id:        uuid('id').primaryKey().defaultRandom(),
  programId: uuid('program_id')
    .references(() => programs.id, { onDelete: 'cascade' })
    .unique()
    .notNull(),
  content:   text('content').notNull(),
  embedding: vector('embedding', { dimensions: 768 }),  // gemini-embedding-001
  createdAt: timestamp('created_at').defaultNow().notNull(),
}, (table) => [
  index('program_embedding_hnsw_idx')
    .using('hnsw', table.embedding.op('vector_cosine_ops')),
]);

export const programEmbeddingsRelations = relations(programEmbeddings, ({ one }) => ({
  program: one(programs, {
    fields:     [programEmbeddings.programId],
    references: [programs.id],
  }),
}));
```

---

### `db/schema/index.ts`

```ts
export * from './universities';
export * from './programs';
export * from './ukt-records';
export * from './inflation-rates';
export * from './program-embeddings';
```

---

### `db/index.ts` — Drizzle Client Singleton

```ts
import { drizzle } from 'drizzle-orm/node-postgres';
import { Pool } from 'pg';
import * as schema from './schema';

// Pool singleton — penting untuk Next.js agar tidak flood koneksi
const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
  max: 10,
});

export const db = drizzle({ client: pool, schema });
export type DB = typeof db;
```

---

## 5. Drizzle Config & Migration

### `drizzle.config.ts`

```ts
import { defineConfig } from 'drizzle-kit';

export default defineConfig({
  schema:    './db/schema/index.ts',
  out:       './db/migrations',
  dialect:   'postgresql',
  dbCredentials: {
    url: process.env.DATABASE_URL!,
  },
  verbose: true,
  strict:  true,
});
```

### Workflow Migration

```bash
# Generate migration dari schema
npx drizzle-kit generate

# Jalankan migration ke DB
npx drizzle-kit migrate

# (Dev only) Push langsung tanpa migration file
npx drizzle-kit push

# GUI database
npx drizzle-kit studio
```

### ⚠️ Custom Migration untuk pgvector

Drizzle tidak membuat extension secara otomatis — perlu dibuat manual via migration.
Buat file ini dengan nomor terendah agar dijalankan pertama:

```sql
-- db/migrations/0000_init_pgvector.sql
CREATE EXTENSION IF NOT EXISTS vector;
```

---

## 6. AI Architecture

### 6.1 Tool Definitions — Vercel AI SDK v6

Di Vercel AI SDK v6, tool didefinisikan dengan `inputSchema` (bukan `parameters`), dan multi-step tool calling menggunakan `stopWhen: stepCountIs(n)`.

```ts
// lib/ai/tools.ts
import { tool } from 'ai';
import { z } from 'zod';
import { db } from '@/db';
import { programs, uktRecords, programEmbeddings } from '@/db/schema';
import { eq, inArray, and, cosineDistance, desc, sql } from 'drizzle-orm';
import { embedQuery } from './embed';
import { getPrediction } from '@/lib/prediction';

// ─── TOOL 1: Compare Universities ────────────────────────────────────────────
export const compareUniversities = tool({
  description:
    'Bandingkan UKT dan kualitas 2-3 prodi dari kampus berbeda. ' +
    'Panggil ketika user menyebut: bandingkan, compare, vs, mana lebih murah/bagus.',
  inputSchema: z.object({
    program_slugs: z.array(z.string()).min(2).max(3)
      .describe("Slug prodi: ['undip-informatika', 'its-teknik-informatika']"),
    focus: z.enum(['price', 'quality', 'value']).default('value'),
  }),
  execute: async ({ program_slugs, focus }) => {
    const result = await db.query.programs.findMany({
      where: inArray(programs.slug, program_slugs),
      with: {
        university: true,
        uktRecords: {
          where: eq(uktRecords.verified, true),
          orderBy: (r, { desc, asc }) => [desc(r.year), asc(r.tier)],
        },
      },
    });

    if (!result.length) {
      return { error: 'Data tidak ditemukan di database untuk prodi yang diminta.' };
    }
    return { programs: result, focus };
  },
});

// ─── TOOL 2: Predict UKT ─────────────────────────────────────────────────────
export const predictUkt = tool({
  description:
    'Prediksi biaya UKT masa depan berdasarkan tren historis + inflasi Bank Indonesia. ' +
    'Panggil ketika user tanya: prediksi, estimasi, biaya 2026/2027.',
  inputSchema: z.object({
    program_slug: z.string().describe("Slug prodi: 'undip-informatika'"),
    years_ahead:  z.number().int().min(1).max(4).default(4),
  }),
  execute: async ({ program_slug, years_ahead }) => {
    const result = await getPrediction(program_slug, years_ahead);
    if (!result) return { error: `Data historis untuk ${program_slug} belum tersedia.` };
    return result;
  },
});

// ─── TOOL 3: Search Programs (Semantic) ──────────────────────────────────────
export const searchPrograms = tool({
  description:
    'Cari prodi berdasarkan kata kunci, kota, atau budget secara semantik. ' +
    'Panggil ketika user minta rekomendasi kampus/prodi.',
  inputSchema: z.object({
    query:   z.string(),
    max_ukt: z.number().optional(),
    city:    z.string().optional(),
  }),
  execute: async ({ query, city }) => {
    const queryVector = await embedQuery(query);

    // cosineDistance dari drizzle-orm → distance (0=sama, 2=jauh)
    // similarity = 1 - distance
    const similarity = sql<number>`1 - (${cosineDistance(
      programEmbeddings.embedding,
      queryVector,
    )})`;

    const results = await db
      .select({ programId: programEmbeddings.programId, similarity })
      .from(programEmbeddings)
      .orderBy(desc(similarity))
      .limit(5);

    if (!results.length) return { results: [], query };

    const details = await db.query.programs.findMany({
      where: inArray(programs.id, results.map(r => r.programId)),
      with:  { university: true },
    });

    return { results: details, query };
  },
});
```

---

### 6.2 API Route `/api/chat`

```ts
// app/api/chat/route.ts
import { streamText, convertToModelMessages, stepCountIs } from 'ai';
import { google } from '@ai-sdk/google';
import { compareUniversities, predictUkt, searchPrograms } from '@/lib/ai/tools';
import { SYSTEM_PROMPT } from '@/lib/ai/prompts';

export const maxDuration = 30;

export async function POST(req: Request) {
  const { messages } = await req.json();

  const result = streamText({
    model:    google('gemini-2.0-flash'),
    system:   SYSTEM_PROMPT,
    messages: convertToModelMessages(messages),   // ← v6
    tools: {
      compare_universities: compareUniversities,
      predict_ukt:          predictUkt,
      search_programs:      searchPrograms,
    },
    stopWhen: stepCountIs(5),                     // ← v6 (bukan maxSteps)
  });

  return result.toUIMessageStreamResponse();      // ← v6 (bukan toDataStreamResponse)
}
```

---

### 6.3 Embedding Helpers

```ts
// lib/ai/embed.ts
import { embed, embedMany } from 'ai';
import { google } from '@ai-sdk/google';

// Normalize wajib untuk dimensi 768 (non-3072 tidak auto-normalized)
export function normalizeVector(v: number[]): number[] {
  const norm = Math.sqrt(v.reduce((s, x) => s + x * x, 0));
  return norm === 0 ? v : v.map(x => x / norm);
}

// Batch embed untuk indexing dokumen
export async function embedDocuments(texts: string[]): Promise<number[][]> {
  const { embeddings } = await embedMany({
    model: google.textEmbeddingModel('gemini-embedding-001', {
      taskType:             'RETRIEVAL_DOCUMENT',  // berbeda dari query!
      outputDimensionality: 768,
    }),
    values: texts,
  });
  return embeddings.map(normalizeVector);
}

// Single embed untuk query user
export async function embedQuery(text: string): Promise<number[]> {
  const { embedding } = await embed({
    model: google.textEmbeddingModel('gemini-embedding-001', {
      taskType:             'RETRIEVAL_QUERY',
      outputDimensionality: 768,
    }),
    value: text,
  });
  return normalizeVector(embedding);
}
```

---

### 6.4 Seed Embeddings (Sekali Jalan)

```ts
// scripts/seed-embeddings.ts
import 'dotenv/config';
import { db } from '../db';
import { programs, programEmbeddings } from '../db/schema';
import { embedDocuments } from '../lib/ai/embed';

async function seed() {
  const allPrograms = await db.query.programs.findMany({
    with: { university: true },
  });

  const docs = allPrograms.map(p => ({
    id:   p.id,
    text: `${p.name} ${p.faculty} ${p.university.name} ${p.university.city}`,
  }));

  const embeddings = await embedDocuments(docs.map(d => d.text));

  for (let i = 0; i < docs.length; i++) {
    await db
      .insert(programEmbeddings)
      .values({ programId: docs[i].id, content: docs[i].text, embedding: embeddings[i] })
      .onConflictDoUpdate({
        target: programEmbeddings.programId,
        set:    { content: docs[i].text, embedding: embeddings[i] },
      });
    console.log(`✓ ${docs[i].text}`);
  }
  process.exit(0);
}

seed().catch(console.error);
```

```bash
npx tsx scripts/seed-embeddings.ts
```

---

## 7. API Routes

| Method | Route | Sumber Data | Keterangan |
|---|---|---|---|
| `POST` | `/api/chat` | DB via tools | AI chat + tool calling (streaming) |
| `GET` | `/api/ukt/[programId]` | DB verified only | History UKT → chart |
| `GET` | `/api/ukt/predict` | DB + kalkulasi | Prediksi deterministik |
| `POST` | `/api/embed` | DB → pgvector | Admin: index prodi baru |

### `GET /api/ukt/[programId]`

```ts
import { db } from '@/db';
import { uktRecords } from '@/db/schema';
import { eq, and, asc } from 'drizzle-orm';

export async function GET(req: Request, { params }: { params: { programId: string } }) {
  const data = await db
    .select({ year: uktRecords.year, tier: uktRecords.tier,
               tierLabel: uktRecords.tierLabel, amount: uktRecords.amount })
    .from(uktRecords)
    .where(and(
      eq(uktRecords.programId, params.programId),
      eq(uktRecords.verified, true),              // hanya data terverifikasi
    ))
    .orderBy(asc(uktRecords.year), asc(uktRecords.tier));

  return Response.json(data);
}
```

---

## 8. Alur Data End-to-End

### A. UKT Chart — Zero AI

```
Browser → GET /api/ukt/[programId]
  ↓
Drizzle → ukt_records WHERE verified = true ORDER BY year, tier
  ↓
JSON → <UKTChart /> → Recharts garis solid (aktual)

Parallel → GET /api/ukt/predict?program=X&years=4
  ↓
Drizzle: SELECT ukt_records (history) + inflation_rates
  ↓
Server: hitung blended rate → array prediksi (DETERMINISTIK, bukan AI)
  ↓
<UKTChart /> garis dashed kuning (proyeksi)
```

---

### B. AI Chatbot + Tool Calling

```
User: "bandingkan informatika UNDIP dan ITS"
  ↓
useChat → POST /api/chat
  ↓
streamText → Gemini 2.0 Flash
  → detect "bandingkan" → panggil compare_universities
     { program_slugs: ['undip-informatika', 'its-teknik-informatika'] }
  ↓
execute() → db.query.programs.findMany (with uktRecords verified + university)
  ↓
Data inject ke context → AI generate ringkasan (grounded)
  ↓
Stream → client → onToolCall → <CompareResultCard /> render di halaman utama
```

---

### C. Semantic Search

```
User: "cari prodi IT murah di Semarang"
  ↓
search_programs.execute()
  ↓
embedQuery() → gemini-embedding-001 (RETRIEVAL_QUERY, 768 dim)
  ↓
normalizeVector() ← wajib untuk dimensi 768
  ↓
Drizzle cosineDistance → program_embeddings (HNSW index)
  ↓
Top 5 → db.query.programs (with university)
  ↓
AI generate rekomendasi dari data nyata
```

---

## 9. Environment Variables

```env
# .env.local

# Docker lokal
DATABASE_URL=postgresql://educost:educost_secret@localhost:5432/educost_db

# Production (Railway/Render)
# DATABASE_URL=postgresql://user:pass@host:5432/dbname?sslmode=require

# Google AI — satu key untuk chat + embedding
GOOGLE_GENERATIVE_AI_API_KEY=AIza...
# Gratis di: aistudio.google.com/app/apikey
# Limit: 15 RPM Gemini Flash, 1500 RPD
```

---

## 10. Dependencies

```bash
# Install semua sekaligus
npm install \
  next react react-dom \
  drizzle-orm pg \
  ai @ai-sdk/google \
  zod \
  recharts \
  tailwindcss

npm install -D \
  drizzle-kit \
  @types/pg \
  tsx \
  typescript \
  dotenv
```

```jsonc
// package.json scripts
{
  "scripts": {
    "dev":           "next dev",
    "build":         "next build",
    "db:generate":   "drizzle-kit generate",
    "db:migrate":    "drizzle-kit migrate",
    "db:push":       "drizzle-kit push",
    "db:studio":     "drizzle-kit studio",
    "db:seed-embed": "tsx scripts/seed-embeddings.ts"
  }
}
```

---

## 11. Catatan Penting untuk Hackathon

### Priority Order (48 Jam)

```
Jam 0–3    docker compose up + drizzle-kit push + seed 5 prodi TI (data manual)
Jam 3–10   UKT chart dari DB ← paling impressive kalau datanya nyata
Jam 10–16  Floating chatbot + /api/chat + tool compare_universities
Jam 16–22  ComparePicker UI (@mention) + CompareResultCard
Jam 22–28  Prediksi UKT deterministik + garis dashed di chart
Jam 28–34  search_programs + seed-embeddings (kalau sempat)
Jam 34–42  Polish UI + demo flow mulus
Jam 42–48  Pitch deck + rehearsal
```

### ⚠️ Gotchas Drizzle + pgvector

```
1. Drizzle tidak auto-create extension vector
   → Wajib ada db/migrations/0000_init_pgvector.sql
   → Atau pakai docker/init.sql yang auto-run saat container pertama init

2. HNSW index tidak bisa dibuat sebelum ada data
   → Jalankan seed-embeddings SETELAH insert data

3. Dimensi 768 tidak auto-normalized (hanya 3072 yang auto)
   → Wajib panggil normalizeVector() sebelum INSERT dan sebelum cosineDistance query

4. cosineDistance dari drizzle-orm = DISTANCE (0=identik, 2=berlawanan)
   → Untuk similarity score: sql`1 - (${cosineDistance(...)})`
```

### Demo Flow yang Harus Mulus

```
1. Buka /program/[id] → UKT chart dari data nyata (bukan dummy)
2. Ketik di chatbot: "bandingkan UNDIP dan ITS Informatika"
   → AI panggil tool → CompareResultCard muncul di halaman utama
3. Ketik: "prediksi UKT UNDIP 3 tahun ke depan"
   → Chart extend dengan garis prediksi dashed
```

---

*EduCost.id — Hackathon 2025*