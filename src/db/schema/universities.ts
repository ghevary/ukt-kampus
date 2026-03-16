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
