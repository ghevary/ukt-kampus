import { db } from '@/db';
import { uktRecords } from '@/db/schema';
import { eq, and, asc } from 'drizzle-orm';
import { NextRequest } from 'next/server';

export async function GET(
  req: NextRequest,
  { params }: { params: Promise<{ programId: string }> }
) {
  const { programId } = await params;

  const data = await db
    .select({
      year: uktRecords.year,
      academicYear: uktRecords.academicYear,
      tier: uktRecords.tier,
      tierLabel: uktRecords.tierLabel,
      amount: uktRecords.amount,
    })
    .from(uktRecords)
    .where(and(
      eq(uktRecords.programId, programId),
      eq(uktRecords.verified, true),
    ))
    .orderBy(asc(uktRecords.year), asc(uktRecords.tier));

  return Response.json(data);
}
