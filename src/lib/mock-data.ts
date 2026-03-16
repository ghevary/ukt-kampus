// Mock data for frontend development without database connection
// This data simulates what would come from the PostgreSQL database

export interface MockUniversity {
  id: string;
  slug: string;
  name: string;
  fullName: string;
  city: string;
  province: string;
  type: 'negeri' | 'swasta';
  accreditation: string;
  qualityScore: number;
  website: string;
  programCount: number;
  uktMin: number;
  uktMax: number;
}

export interface MockProgram {
  id: string;
  slug: string;
  name: string;
  faculty: string;
  degree: string;
  universityId: string;
  universitySlug: string;
  universityName: string;
  city: string;
  tierCount: number;
  verified: boolean;
  dataYear: string;
}

export interface MockUktRecord {
  year: number;
  academicYear: string;
  tier: number;
  tierLabel: string;
  amount: number;
}

export const universities: MockUniversity[] = [
  {
    id: '1',
    slug: 'undip',
    name: 'UNDIP',
    fullName: 'Universitas Diponegoro',
    city: 'Semarang',
    province: 'Jawa Tengah',
    type: 'negeri',
    accreditation: 'Unggul',
    qualityScore: 85,
    website: 'https://www.undip.ac.id',
    programCount: 23,
    uktMin: 500000,
    uktMax: 15000000,
  },
  {
    id: '2',
    slug: 'ugm',
    name: 'UGM',
    fullName: 'Universitas Gadjah Mada',
    city: 'Yogyakarta',
    province: 'DI Yogyakarta',
    type: 'negeri',
    accreditation: 'Unggul',
    qualityScore: 92,
    website: 'https://ugm.ac.id',
    programCount: 30,
    uktMin: 500000,
    uktMax: 18000000,
  },
  {
    id: '3',
    slug: 'its',
    name: 'ITS',
    fullName: 'Institut Teknologi Sepuluh Nopember',
    city: 'Surabaya',
    province: 'Jawa Timur',
    type: 'negeri',
    accreditation: 'Unggul',
    qualityScore: 88,
    website: 'https://its.ac.id',
    programCount: 18,
    uktMin: 500000,
    uktMax: 12500000,
  },
  {
    id: '4',
    slug: 'ui',
    name: 'UI',
    fullName: 'Universitas Indonesia',
    city: 'Depok',
    province: 'Jawa Barat',
    type: 'negeri',
    accreditation: 'Unggul',
    qualityScore: 95,
    website: 'https://ui.ac.id',
    programCount: 35,
    uktMin: 500000,
    uktMax: 20000000,
  },
  {
    id: '5',
    slug: 'itb',
    name: 'ITB',
    fullName: 'Institut Teknologi Bandung',
    city: 'Bandung',
    province: 'Jawa Barat',
    type: 'negeri',
    accreditation: 'Unggul',
    qualityScore: 93,
    website: 'https://itb.ac.id',
    programCount: 22,
    uktMin: 500000,
    uktMax: 16000000,
  },
  {
    id: '6',
    slug: 'unnes',
    name: 'UNNES',
    fullName: 'Universitas Negeri Semarang',
    city: 'Semarang',
    province: 'Jawa Tengah',
    type: 'negeri',
    accreditation: 'Unggul',
    qualityScore: 78,
    website: 'https://unnes.ac.id',
    programCount: 18,
    uktMin: 500000,
    uktMax: 7000000,
  },
];

export const programs: MockProgram[] = [
  {
    id: '1', slug: 'undip-informatika', name: 'Informatika', faculty: 'Fakultas Sains dan Matematika',
    degree: 'S1', universityId: '1', universitySlug: 'undip', universityName: 'UNDIP', city: 'Semarang',
    tierCount: 8, verified: true, dataYear: '2024/2025',
  },
  {
    id: '2', slug: 'undip-kedokteran', name: 'Kedokteran', faculty: 'Fakultas Kedokteran',
    degree: 'S1', universityId: '1', universitySlug: 'undip', universityName: 'UNDIP', city: 'Semarang',
    tierCount: 5, verified: true, dataYear: '2024/2025',
  },
  {
    id: '3', slug: 'undip-teknik-sipil', name: 'Teknik Sipil', faculty: 'Fakultas Teknik',
    degree: 'S1', universityId: '1', universitySlug: 'undip', universityName: 'UNDIP', city: 'Semarang',
    tierCount: 8, verified: true, dataYear: '2024/2025',
  },
  {
    id: '4', slug: 'ugm-teknologi-informasi', name: 'Teknologi Informasi', faculty: 'Fakultas Teknik',
    degree: 'S1', universityId: '2', universitySlug: 'ugm', universityName: 'UGM', city: 'Yogyakarta',
    tierCount: 7, verified: true, dataYear: '2024/2025',
  },
  {
    id: '5', slug: 'ugm-farmasi', name: 'Farmasi', faculty: 'Fakultas Farmasi',
    degree: 'S1', universityId: '2', universitySlug: 'ugm', universityName: 'UGM', city: 'Yogyakarta',
    tierCount: 7, verified: true, dataYear: '2024/2025',
  },
  {
    id: '6', slug: 'its-teknik-informatika', name: 'Teknik Informatika', faculty: 'Fakultas Teknologi Elektro dan Informatika Cerdas',
    degree: 'S1', universityId: '3', universitySlug: 'its', universityName: 'ITS', city: 'Surabaya',
    tierCount: 6, verified: true, dataYear: '2024/2025',
  },
  {
    id: '7', slug: 'ui-ilmu-komputer', name: 'Ilmu Komputer', faculty: 'Fakultas Ilmu Komputer',
    degree: 'S1', universityId: '4', universitySlug: 'ui', universityName: 'UI', city: 'Depok',
    tierCount: 8, verified: true, dataYear: '2024/2025',
  },
  {
    id: '8', slug: 'itb-teknik-informatika', name: 'Teknik Informatika', faculty: 'Sekolah Teknik Elektro dan Informatika',
    degree: 'S1', universityId: '5', universitySlug: 'itb', universityName: 'ITB', city: 'Bandung',
    tierCount: 8, verified: true, dataYear: '2024/2025',
  },
];

// UKT data for UNDIP Informatika (8 golongan, 5 years of history)
function generateUktHistory(
  baseTiers: { tier: number; label: string; baseAmount: number }[],
  startYear: number,
  endYear: number,
  annualGrowth: number = 0.05,
): MockUktRecord[] {
  const records: MockUktRecord[] = [];
  for (let year = startYear; year <= endYear; year++) {
    const multiplier = Math.pow(1 + annualGrowth, year - startYear);
    for (const t of baseTiers) {
      records.push({
        year,
        academicYear: `${year}/${year + 1}`,
        tier: t.tier,
        tierLabel: t.label,
        amount: Math.round((t.baseAmount * multiplier) / 50000) * 50000,
      });
    }
  }
  return records;
}

export const uktDataByProgram: Record<string, MockUktRecord[]> = {
  '1': generateUktHistory([
    { tier: 1, label: 'Paling bersubsidi', baseAmount: 500000 },
    { tier: 2, label: '', baseAmount: 1000000 },
    { tier: 3, label: '', baseAmount: 2500000 },
    { tier: 4, label: '', baseAmount: 4000000 },
    { tier: 5, label: '', baseAmount: 5000000 },
    { tier: 6, label: '', baseAmount: 6000000 },
    { tier: 7, label: '', baseAmount: 7000000 },
    { tier: 8, label: 'Non-subsidi (maks)', baseAmount: 7500000 },
  ], 2020, 2024, 0.045),
  '2': generateUktHistory([
    { tier: 1, label: 'Paling bersubsidi', baseAmount: 1000000 },
    { tier: 2, label: '', baseAmount: 5000000 },
    { tier: 3, label: '', baseAmount: 8000000 },
    { tier: 4, label: '', baseAmount: 11000000 },
    { tier: 5, label: 'Non-subsidi (maks)', baseAmount: 13000000 },
  ], 2020, 2024, 0.05),
  '6': generateUktHistory([
    { tier: 1, label: 'Paling bersubsidi', baseAmount: 500000 },
    { tier: 2, label: '', baseAmount: 2000000 },
    { tier: 3, label: '', baseAmount: 5000000 },
    { tier: 4, label: '', baseAmount: 8000000 },
    { tier: 5, label: '', baseAmount: 10000000 },
    { tier: 6, label: 'Non-subsidi (maks)', baseAmount: 11000000 },
  ], 2020, 2024, 0.055),
};

// Generate predictions based on mock data
export function getMockPrediction(
  programId: string,
  yearsAhead: number = 3,
  selectedTier?: number,
) {
  const history = uktDataByProgram[programId];
  if (!history) return null;

  const latestYear = Math.max(...history.map(h => h.year));
  const latestRecords = history.filter(h => h.year === latestYear);
  const avgInflation = 0.048;

  const predictions: MockUktRecord[] = [];
  const tiersToPredict = selectedTier
    ? latestRecords.filter(r => r.tier === selectedTier)
    : latestRecords;

  for (const tierData of tiersToPredict) {
    const tierHistory = history
      .filter(h => h.tier === tierData.tier)
      .sort((a, b) => a.year - b.year);

    let historicalGrowth = 0.05;
    if (tierHistory.length >= 2) {
      const rates: number[] = [];
      for (let i = 1; i < tierHistory.length; i++) {
        rates.push((tierHistory[i].amount - tierHistory[i - 1].amount) / tierHistory[i - 1].amount);
      }
      historicalGrowth = rates.reduce((s, r) => s + r, 0) / rates.length;
    }

    const blended = 0.6 * historicalGrowth + 0.4 * avgInflation;
    let prev = tierData.amount;
    for (let y = 1; y <= yearsAhead; y++) {
      prev = Math.round((prev * (1 + blended)) / 50000) * 50000;
      predictions.push({
        year: latestYear + y,
        academicYear: `${latestYear + y}/${latestYear + y + 1}`,
        tier: tierData.tier,
        tierLabel: tierData.tierLabel,
        amount: prev,
      });
    }
  }

  return predictions;
}

export function formatRupiah(amount: number): string {
  return new Intl.NumberFormat('id-ID', {
    style: 'currency',
    currency: 'IDR',
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(amount);
}

export function formatRupiahShort(amount: number): string {
  if (amount >= 1000000) return `Rp ${(amount / 1000000).toFixed(1)}jt`;
  if (amount >= 1000) return `Rp ${(amount / 1000).toFixed(0)}rb`;
  return `Rp ${amount}`;
}
