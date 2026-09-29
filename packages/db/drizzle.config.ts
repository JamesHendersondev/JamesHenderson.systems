import { getDbEnv } from '@acme/utils';
import { defineConfig } from 'drizzle-kit';

const { DATABASE_URL } = getDbEnv();

export default defineConfig({
  schema: './src/schema/index.ts',
  out: './migrations',
  dialect: 'postgresql',
  dbCredentials: {
    url: DATABASE_URL,
  },
});
