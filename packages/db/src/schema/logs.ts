import { index, pgTable, text, timestamp, uuid, varchar } from 'drizzle-orm/pg-core';

export const systemLogs = pgTable(
  'system_logs',
  {
    id: uuid('id').defaultRandom().primaryKey(),
    hexId: varchar('hex_id', { length: 10 }).notNull().unique(),
    title: varchar('title', { length: 255 }).notNull(),
    slug: varchar('slug', { length: 255 }).notNull().unique(),
    summary: text('summary').notNull(),
    contentMdx: text('content_mdx').notNull(),
    severityScore: varchar('severity_score', { length: 5 }).notNull(),
    publishedAt: timestamp('published_at', { withTimezone: true }).notNull(),
    createdAt: timestamp('created_at', { withTimezone: true }).defaultNow().notNull(),
  },
  (table) => [
    index('idx_system_logs_slug').on(table.slug),
    index('idx_system_logs_published').on(table.publishedAt.desc()),
  ],
);

export type SystemLog = typeof systemLogs.$inferSelect;
export type NewSystemLog = typeof systemLogs.$inferInsert;
