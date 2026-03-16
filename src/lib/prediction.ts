import { db } from '@/db';
import { uktRecords, inflationRates, programs } from '@/db/schema';
import { eq, and, asc, desc } from 'drizzle-orm';

interface PredictionResult {
  programSlug: string;
  predictions: {
    year: number;
    academicYear: string;
    tier: number;
    predictedAmount: number;
    changePercent: number;
  }[];
  method: string;
}

export async function getPrediction(
  programSlug: string,
  yearsAhead: number = 3,
): Promise<PredictionResult | null> {
  // Find program
  const program = await db.query.programs.findFirst({
    where: eq(programs.slug, programSlug),
  });

  if (!program) return null;

  // Get verified UKT history, sorted by year
  const history = await db
    .select()
    .from(uktRecords)
    .where(and(
      eq(uktRecords.programId, program.id),
      eq(uktRecords.verified, true),
    ))
    .orderBy(asc(uktRecords.year), asc(uktRecords.tier));

  if (history.length === 0) return null;

  // Get latest year's tiers
  const latestYear = Math.max(...history.map(h => h.year));
  const latestTiers = history.filter(h => h.year === latestYear);

  // Get inflation rates
  const inflation = await db
    .select()
    .from(inflationRates)
    .orderBy(desc(inflationRates.year))
    .limit(5);

  const avgInflation = inflation.length > 0
    ? inflation.reduce((sum, i) => sum + Number(i.rate), 0) / inflation.length
    : 0.05;

  const predictions: PredictionResult['predictions'] = [];

  for (const tierData of latestTiers) {
    // Calculate historical growth rate for this tier
    const tierHistory = history
      .filter(h => h.tier === tierData.tier)
      .sort((a, b) => a.year - b.year);

    let historicalGrowth = 0.05; // default 5%
    if (tierHistory.length >= 2) {
      const growthRates: number[] = [];
      for (let i = 1; i < tierHistory.length; i++) {
        const rate = (tierHistory[i].amount - tierHistory[i - 1].amount) / tierHistory[i - 1].amount;
        growthRates.push(rate);
      }
      historicalGrowth = growthRates.reduce((s, r) => s + r, 0) / growthRates.length;
    }

    // Blended rate: 60% historical trend + 40% inflation
    const blendedRate = 0.6 * historicalGrowth + 0.4 * avgInflation;

    let prevAmount = tierData.amount;
    for (let y = 1; y <= yearsAhead; y++) {
      const predictedAmount = Math.round(prevAmount * (1 + blendedRate));
      predictions.push({
        year: latestYear + y,
        academicYear: `${latestYear + y}/${latestYear + y + 1}`,
        tier: tierData.tier,
        predictedAmount,
        changePercent: Math.round(blendedRate * 1000) / 10, // 1 decimal
      });
      prevAmount = predictedAmount;
    }
  }

  return {
    programSlug,
    predictions,
    method: '60% tren historis + 40% inflasi BI',
  };
}
