import { type ZodObject, type ZodRawShape, z } from 'zod';
import { logger } from '../logger.js';

export const envSchema = z.object({
  NODE_ENV: z.enum(['development', 'production', 'test']),
  DATABASE_URL: z.string().url(),
  PORT: z.coerce.number().default(4000),
});

export type EnvSchema = z.infer<typeof envSchema>;

export const parseEnv = <T extends ZodRawShape>(schema: ZodObject<T>) => {
  try {
    return schema.parse(process.env);
  } catch (err) {
    logger.error('❌ Invalid environment variables:');
    if (err instanceof z.ZodError) {
      const flattened = err.flatten().fieldErrors as Record<string, string[] | undefined>;
      for (const [field, messages] of Object.entries(flattened)) {
        logger.error(`   - ${field}: ${messages?.join(', ')}`);
      }
    } else {
      throw new Error(`${err}`);
    }
    process.exit(1);
  }
};

export const createEnv = <T extends ZodRawShape>(schema: ZodObject<T>) => {
  return parseEnv(schema) as z.infer<ZodObject<T>>;
};
