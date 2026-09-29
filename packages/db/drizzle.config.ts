import { getDbEnv } from '@acme/utils';
import { defineConfig } from 'drizzle-kit';

const db = getDbEnv();

export default defineConfig({
  schema: './src/schema/index.ts',
  out: './migrations',
  dialect: 'postgresql',
  dbCredentials: {
    url: db.DATABASE_URL,
  },
});
