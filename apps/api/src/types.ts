import type { DbClient } from '@acme/db';

export interface PasetoPayload {
  readonly sub: string;
  readonly role?: string;
  readonly iss?: string;
  readonly aud?: string;
  readonly exp?: string;
  readonly iat?: string;
  readonly [key: string]: unknown;
}

interface AppBindings {
  DATABASE_URL?: string;
  NODE_ENV?: string;
  UPSTASH_REDIS_REST_URL?: string;
  UPSTASH_REDIS_REST_TOKEN?: string;
  ED25519_PUBLIC_KEY?: string;
  IP_HASH_PEPPER?: string;
  TELEGRAM_BOT_TOKEN?: string;
  TELEGRAM_CHAT_ID?: string;
  [key: string]: string | undefined;
}

interface AppVariables {
  db: DbClient;
  auth: PasetoPayload;
  correlationId: string;
}

export type AppContext = {
  Bindings: AppBindings;
  Variables: AppVariables;
};
