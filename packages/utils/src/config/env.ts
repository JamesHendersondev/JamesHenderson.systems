import process from 'node:process';
import { type ZodObject, type ZodRawShape, z } from 'zod';
import { logger } from '../logger.js';

export const dbEnvSchema = z.object({
  DATABASE_URL: z.string().url().default('postgres://postgres:password@localhost:5432/acme_dev'),
});

export type DbEnv = z.infer<typeof dbEnvSchema>;

export const appEnvSchema = dbEnvSchema.extend({
  NODE_ENV: z.enum(['development', 'production', 'test']).default('development'),
  PORT: z.coerce.number().default(4000),
});

export type AppEnv = z.infer<typeof appEnvSchema>;

export const parseEnv = <T extends ZodRawShape>(
  schema: ZodObject<T>,
  source: Record<string, unknown> = process.env,
): z.infer<ZodObject<T>> => {
  const result = schema.safeParse(source);

  if (!result.success) {
    logger.error('Invalid environment variables:');
    const flattened = result.error.flatten().fieldErrors as Record<string, string[] | undefined>;
    for (const [field, messages] of Object.entries(flattened)) {
      logger.error(`   - ${field}: ${messages?.join(', ')}`);
    }
    process.exit(1);
  }

  return result.data;
};

export const getDbEnv = (): DbEnv => {
  return parseEnv(dbEnvSchema);
};

export const createEnv = <T extends ZodRawShape>(schema: ZodObject<T>): z.infer<ZodObject<T>> => {
  return parseEnv(schema);
};
