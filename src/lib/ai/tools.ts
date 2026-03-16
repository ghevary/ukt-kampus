import { tool } from 'ai';
import { z } from 'zod';
import { db } from '@/db';
import { programs, uktRecords, universities } from '@/db/schema';
import { eq, inArray, desc, asc, ilike, or } from 'drizzle-orm';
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
    console.log('[TOOL EXEC] compareUniversities called with:', program_slugs, focus);
    const result = await db.query.programs.findMany({
      where: inArray(programs.slug, program_slugs),
      with: {
        university: true,
        uktRecords: {
          where: eq(uktRecords.verified, true),
          orderBy: [desc(uktRecords.year), asc(uktRecords.tier)],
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
    console.log('[TOOL EXEC] predictUkt called with:', program_slug, years_ahead);
    const result = await getPrediction(program_slug, years_ahead);
    if (!result) return { error: `Data historis untuk ${program_slug} belum tersedia.` };
    return result;
  },
});

// ─── TOOL 3: Search Programs (Text-based) ────────────────────────────────────
export const searchPrograms = tool({
  description:
    'Cari slug prodi berdasarkan nama jurusan dan kampus. ' +
    'WAJIB dipanggil sebelum menggunakan predict_ukt atau compare_universities jika kamu belum tahu persis slug prodi (misal: "undip-informatika").',
  inputSchema: z.object({
    query:   z.string().describe('Nama prodi atau kampus (misal: "Informatika ITS")'),
  }),
  execute: async ({ query }) => {
    console.log('[TOOL EXEC] searchPrograms called with:', query);
    const term = `%${query}%`;
    const results = await db.query.programs.findMany({
      where: or(
        ilike(programs.name, term),
        ilike(programs.slug, term)
      ),
      with: { university: true },
      limit: 5,
    });
    
    // Fallback: fetch all and filter in memory if no direct match (since mock data is small)
    if (results.length === 0) {
      const all = await db.query.programs.findMany({ with: { university: true } });
      const q = query.toLowerCase();
      const filtered = all.filter(p => 
        p.name.toLowerCase().includes(q) || 
        p.university.name.toLowerCase().includes(q) ||
        p.university.slug.toLowerCase().includes(q) ||
        q.includes(p.university.slug.toLowerCase())
      );
      return { results: filtered.slice(0, 5) };
    }

    return { results };
  },
});
