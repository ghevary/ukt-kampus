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
  sourceUrl:    text('source_url').notNull(),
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
