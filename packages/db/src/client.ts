import { neon } from '@neondatabase/serverless';
import { drizzle } from 'drizzle-orm/neon-http';
import * as schema from './schema';

const databaseUrl =
  process.env.DATABASE_URL ?? 'postgres://postgres:password@localhost:5432/acme_dev';

const sql = neon(databaseUrl);

export const db = drizzle(sql, { schema });
export type Database = typeof db;
