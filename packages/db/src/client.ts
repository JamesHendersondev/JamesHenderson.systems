import { getDbEnv } from '@acme/utils';
import { neon } from '@neondatabase/serverless';
import { drizzle } from 'drizzle-orm/neon-http';
import * as schema from '@/schema/index.js';

const { DATABASE_URL } = getDbEnv();
const sql = neon(DATABASE_URL);

export const db = drizzle(sql, { schema });
export type Database = typeof db;
