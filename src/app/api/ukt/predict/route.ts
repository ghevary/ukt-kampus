import { NextRequest } from 'next/server';
import { getPrediction } from '@/lib/prediction';

export async function GET(req: NextRequest) {
  const searchParams = req.nextUrl.searchParams;
  const programSlug = searchParams.get('program');
  const yearsAhead = parseInt(searchParams.get('years') || '3');

  if (!programSlug) {
    return Response.json({ error: 'Parameter "program" wajib diisi.' }, { status: 400 });
  }

  const result = await getPrediction(programSlug, yearsAhead);

  if (!result) {
    return Response.json(
      { error: `Data historis untuk ${programSlug} belum tersedia.` },
      { status: 404 }
    );
  }

  return Response.json(result);
}
