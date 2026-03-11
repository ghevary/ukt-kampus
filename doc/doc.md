# EduCost.id — Dokumentasi & Referensi Teknologi

> Kumpulan dokumentasi resmi untuk stack teknologi yang digunakan dalam
> pengembangan EduCost.id.

---

## 1. Framework & UI

### Next.js 16

| Topik | Link |
|---|---|
| Dokumentasi Utama | https://nextjs.org/docs |
| App Router (Getting Started) | https://nextjs.org/docs/app/getting-started |
| Installation | https://nextjs.org/docs/app/getting-started/installation |
| Routing Fundamentals | https://nextjs.org/docs/app/building-your-application/routing |
| Data Fetching | https://nextjs.org/docs/app/building-your-application/data-fetching |
| Server Components | https://nextjs.org/docs/app/building-your-application/rendering/server-components |
| Server Actions | https://nextjs.org/docs/app/building-your-application/data-fetching/server-actions-and-mutations |
| API Routes (Route Handlers) | https://nextjs.org/docs/app/building-your-application/routing/route-handlers |
| Middleware | https://nextjs.org/docs/app/building-your-application/routing/middleware |
| Environment Variables | https://nextjs.org/docs/app/building-your-application/configuring/environment-variables |
| Deployment | https://nextjs.org/docs/app/building-your-application/deploying |
| Blog — Next.js 16 Release | https://nextjs.org/blog/next-16 |
| GitHub Repository | https://github.com/vercel/next.js |

### shadcn/ui

| Topik | Link |
|---|---|
| Dokumentasi Utama | https://ui.shadcn.com/docs |
| Installation (Next.js) | https://ui.shadcn.com/docs/installation/next |
| CLI Reference | https://ui.shadcn.com/docs/cli |
| Theming | https://ui.shadcn.com/docs/theming |
| Dark Mode | https://ui.shadcn.com/docs/dark-mode |
| Chart Component (Recharts) | https://ui.shadcn.com/docs/components/chart |
| Select Component | https://ui.shadcn.com/docs/components/select |
| Tabs Component | https://ui.shadcn.com/docs/components/tabs |
| Button Component | https://ui.shadcn.com/docs/components/button |
| Card Component | https://ui.shadcn.com/docs/components/card |
| Dialog Component | https://ui.shadcn.com/docs/components/dialog |
| Input Component | https://ui.shadcn.com/docs/components/input |
| Table Component | https://ui.shadcn.com/docs/components/table |
| Badge Component | https://ui.shadcn.com/docs/components/badge |
| Toggle Group | https://ui.shadcn.com/docs/components/toggle-group |
| GitHub Repository | https://github.com/shadcn-ui/ui |

---

## 2. AI — Google Gemini

### Gemini API (Umum)

| Topik | Link |
|---|---|
| Dokumentasi Utama | https://ai.google.dev/gemini-api/docs |
| Quickstart | https://ai.google.dev/gemini-api/docs/quickstart |
| API Keys | https://ai.google.dev/gemini-api/docs/api-key |
| Models Overview | https://ai.google.dev/gemini-api/docs/models |
| Pricing | https://ai.google.dev/gemini-api/docs/pricing |
| Rate Limits | https://ai.google.dev/gemini-api/docs/rate-limits |

### Gemini Embedding

| Topik | Link |
|---|---|
| Embedding Overview | https://ai.google.dev/gemini-api/docs/embeddings |
| Model: `gemini-embedding-001` | https://ai.google.dev/gemini-api/docs/models#gemini-embedding |
| Model: `gemini-embedding-2-preview` (multimodal) | https://ai.google.dev/gemini-api/docs/models#gemini-embedding-2 |
| Task Types (RETRIEVAL_DOCUMENT, SEMANTIC_SIMILARITY, dll.) | https://ai.google.dev/gemini-api/docs/embeddings#task-types |
| Multimodal Embedding (image, video, audio, PDF) | https://ai.google.dev/gemini-api/docs/embeddings#multimodal |
| Controlling Embedding Size | https://ai.google.dev/gemini-api/docs/embeddings#control-embedding-size |
| Batch Embeddings | https://ai.google.dev/gemini-api/docs/embeddings#batch-embed |

### Gemini — Text Generation & Chat

| Topik | Link |
|---|---|
| Text Generation | https://ai.google.dev/gemini-api/docs/text-generation |
| Function Calling (Tool Use) | https://ai.google.dev/gemini-api/docs/function-calling |
| Streaming | https://ai.google.dev/gemini-api/docs/text-generation#streaming |
| System Instructions | https://ai.google.dev/gemini-api/docs/system-instructions |
| Safety Settings | https://ai.google.dev/gemini-api/docs/safety-settings |

---

## 3. AI — Vercel AI SDK

### Core SDK

| Topik | Link |
|---|---|
| Dokumentasi Utama | https://ai-sdk.dev/docs/introduction |
| Installation | https://ai-sdk.dev/docs/getting-started |
| AI SDK Core | https://ai-sdk.dev/docs/ai-sdk-core/overview |
| `generateText` | https://ai-sdk.dev/docs/ai-sdk-core/generating-text |
| `streamText` | https://ai-sdk.dev/docs/ai-sdk-core/streaming-text |
| Tool Calling | https://ai-sdk.dev/docs/ai-sdk-core/tools-and-tool-calling |
| Agents | https://ai-sdk.dev/docs/ai-sdk-core/agents |
| Error Handling | https://ai-sdk.dev/docs/ai-sdk-core/error-handling |
| Telemetry | https://ai-sdk.dev/docs/ai-sdk-core/telemetry |
| GitHub Repository | https://github.com/vercel/ai |

### Vercel AI SDK — Embeddings

| Topik | Link |
|---|---|
| Embeddings Overview | https://ai-sdk.dev/docs/ai-sdk-core/embeddings |
| `embed()` Function Reference | https://ai-sdk.dev/docs/reference/ai-sdk-core/embed |
| `embedMany()` Function Reference | https://ai-sdk.dev/docs/reference/ai-sdk-core/embed-many |
| `cosineSimilarity()` | https://ai-sdk.dev/docs/reference/ai-sdk-core/cosine-similarity |
| Embedding Providers & Models | https://ai-sdk.dev/docs/ai-sdk-core/embeddings#embedding-providers--models |

### Vercel AI SDK — Google Provider (`@ai-sdk/google`)

| Topik | Link |
|---|---|
| Provider Overview | https://ai-sdk.dev/providers/ai-sdk-providers/google-generative-ai |
| Setup & Installation | https://ai-sdk.dev/providers/ai-sdk-providers/google-generative-ai#setup |
| Language Models | https://ai-sdk.dev/providers/ai-sdk-providers/google-generative-ai#language-models |
| Embedding Models | https://ai-sdk.dev/providers/ai-sdk-providers/google-generative-ai#embedding-models |
| Model Capabilities | https://ai-sdk.dev/providers/ai-sdk-providers/google-generative-ai#model-capabilities |
| Thinking (CoT) | https://ai-sdk.dev/providers/ai-sdk-providers/google-generative-ai#thinking |
| File Inputs | https://ai-sdk.dev/providers/ai-sdk-providers/google-generative-ai#file-inputs |
| Google Search Grounding | https://ai-sdk.dev/providers/ai-sdk-providers/google-generative-ai#google-search |
| npm Package | https://www.npmjs.com/package/@ai-sdk/google |

### Vercel AI SDK — UI Integration (React/Next.js)

| Topik | Link |
|---|---|
| AI SDK UI Overview | https://ai-sdk.dev/docs/ai-sdk-ui/overview |
| `useChat` Hook | https://ai-sdk.dev/docs/ai-sdk-ui/chatbot |
| `useCompletion` Hook | https://ai-sdk.dev/docs/ai-sdk-ui/completion |
| Streaming UI (RSC) | https://ai-sdk.dev/docs/ai-sdk-rsc/overview |
| Generative UI | https://ai-sdk.dev/docs/ai-sdk-rsc/generative-ui |

---

## 4. Quick Start — Contoh Integrasi

### Install Dependencies

```bash
# Next.js 16
npx create-next-app@latest ./

# shadcn/ui
npx shadcn@latest init -t next
npx shadcn@latest add chart button select tabs card table badge toggle-group

# Vercel AI SDK + Google Provider
npm install ai @ai-sdk/google
```

### Embedding dengan Gemini via Vercel AI SDK

```typescript
import { google } from '@ai-sdk/google';
import { embed, embedMany, cosineSimilarity } from 'ai';

// Single embedding
const { embedding } = await embed({
  model: google.embedding('gemini-embedding-001'),
  value: 'UKT Informatika UNDIP 2024',
  providerOptions: {
    google: {
      taskType: 'RETRIEVAL_DOCUMENT',
      outputDimensionality: 768,
    },
  },
});

// Batch embedding
const { embeddings } = await embedMany({
  model: google.embedding('gemini-embedding-001'),
  values: [
    'UKT Kedokteran UGM',
    'UKT Teknik Sipil ITS',
    'Biaya kuliah Informatika',
  ],
  providerOptions: {
    google: { taskType: 'RETRIEVAL_DOCUMENT' },
  },
});

// Similarity search
const similarity = cosineSimilarity(embeddings[0], embeddings[2]);
```

### Chat Streaming dengan Tool Calling

```typescript
import { google } from '@ai-sdk/google';
import { streamText } from 'ai';

const result = streamText({
  model: google('gemini-2.0-flash'),
  system: 'Kamu adalah asisten EduCost.id yang membantu soal biaya kuliah.',
  messages,
  tools: {
    compare_universities: { /* ... */ },
    predict_ukt: { /* ... */ },
    search_programs: { /* ... */ },
  },
});
```

---

## 5. Referensi Tambahan

| Topik | Link |
|---|---|
| Recharts (chart library shadcn) | https://recharts.org/en-US/api |
| Drizzle ORM | https://orm.drizzle.team/docs/overview |
| Vercel Platform Docs | https://vercel.com/docs |
| Tailwind CSS v4 | https://tailwindcss.com/docs |
| TypeScript Handbook | https://www.typescriptlang.org/docs/handbook/ |
| Radix UI Primitives | https://www.radix-ui.com/primitives/docs/overview/introduction |
