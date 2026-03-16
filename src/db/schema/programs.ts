import { pgTable, uuid, text, timestamp } from 'drizzle-orm/pg-core';
import { relations } from 'drizzle-orm';
import { universities } from './universities';
import { uktRecords } from './ukt-records';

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
}));

export type Program    = typeof programs.$inferSelect;
export type NewProgram = typeof programs.$inferInsert;
