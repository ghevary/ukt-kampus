import { pgTable, integer, numeric, text } from 'drizzle-orm/pg-core';

export const inflationRates = pgTable('inflation_rates', {
  year:   integer('year').primaryKey(),
  rate:   numeric('rate', { precision: 6, scale: 4 }).notNull(),
  source: text('source').notNull(),
});

export type InflationRate = typeof inflationRates.$inferSelect;
