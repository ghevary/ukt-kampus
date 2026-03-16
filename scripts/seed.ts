import { drizzle } from 'drizzle-orm/node-postgres';
import { Pool } from 'pg';
import * as dotenv from 'dotenv';
import { universities, programs, uktRecords, inflationRates } from '../src/db/schema';
import {
  universities as mockUniversities,
  programs as mockPrograms,
  uktDataByProgram
} from '../src/lib/mock-data';

dotenv.config({ path: '.env.local' });

import crypto from 'crypto';

const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
});

const db = drizzle(pool);

async function main() {
  console.log('Seeding database...');
  
  try {
    const uniIdMap: Record<string, string> = {};
    const progIdMap: Record<string, string> = {};

    // 1. Seed Universities
    console.log('Inserting universities...');
    for (const uni of mockUniversities) {
      const uuid = crypto.randomUUID();
      uniIdMap[uni.id] = uuid;
      await db.insert(universities).values({
        id: uuid,
        slug: uni.slug,
        name: uni.name,
        fullName: uni.fullName,
        city: uni.city,
        province: uni.province,
        type: uni.type as 'negeri' | 'swasta',
        accreditation: uni.accreditation,
        qualityScore: uni.qualityScore,
        website: uni.website,
      }).onConflictDoNothing();
    }
    console.log('Universities inserted.');

    // 2. Seed Programs
    console.log('Inserting programs...');
    for (const prog of mockPrograms) {
      const uuid = crypto.randomUUID();
      progIdMap[prog.id] = uuid;
      await db.insert(programs).values({
        id: uuid,
        slug: prog.slug,
        name: prog.name,
        faculty: prog.faculty,
        degree: prog.degree as 'S1' | 'D4' | 'D3',
        universityId: uniIdMap[prog.universityId] || crypto.randomUUID(),
      }).onConflictDoNothing();
    }
    console.log('Programs inserted.');

    // 3. Seed UKT Records
    console.log('Inserting UKT records...');
    for (const progId of Object.keys(uktDataByProgram)) {
      const records = uktDataByProgram[progId];
      if (!records) continue;
      
      const realProgId = progIdMap[progId];
      if (!realProgId) continue;

      for (const record of records) {
        await db.insert(uktRecords).values({
          programId: realProgId,
          year: record.year,
          academicYear: record.academicYear,
          tier: record.tier,
          tierLabel: record.tierLabel,
          amount: record.amount,
          sourceUrl: 'https://sidata-ptn.bp3p.kemdikbud.go.id',
          sourceType: 'official',
        }).onConflictDoNothing();
      }
    }
    console.log('UKT records inserted.');

    // 4. Seed Inflation Rates (Mock 5%)
    console.log('Inserting default inflation rates...');
    await db.insert(inflationRates).values({
      year: 2024,
      rate: '4.8',
      source: 'BPS',
    }).onConflictDoNothing();

    console.log('Seeding completed successfully!');
    process.exit(0);
  } catch (error) {
    console.error('Error seeding database:', error);
    process.exit(1);
  }
}

main();
