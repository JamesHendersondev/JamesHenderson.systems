import { boolean, index, pgTable, text, timestamp, uuid, varchar } from 'drizzle-orm/pg-core';

export const contactSubmissions = pgTable(
  'contact_submissions',
  {
    id: uuid('id').defaultRandom().primaryKey(),
    identifier: varchar('identifier', { length: 255 }).notNull(),
    returnAddress: varchar('return_address', { length: 255 }).notNull(),
    encryptedPayload: text('encrypted_payload').notNull(),
    ipAddressHash: varchar('ip_address_hash', { length: 64 }).notNull(),
    userAgent: text('user_agent'),
    isVerified: boolean('is_verified').default(true).notNull(),
    createdAt: timestamp('created_at', { withTimezone: true }).defaultNow().notNull(),
  },
  (table) => [index('idx_contact_created_at').on(table.createdAt.desc())],
);

export type ContactSubmission = typeof contactSubmissions.$inferSelect;
export type NewContactSubmission = typeof contactSubmissions.$inferInsert;
