import { CreateContactRequestSchema } from '@acme/contracts';
import type { DbClient } from '@acme/db';
import { createDbClient } from '@acme/db';
import { parseOrProblem, toProblemDetails } from '@acme/utils';
import { sql } from 'drizzle-orm';
import { Hono } from 'hono';
import { cors } from 'hono/cors';

export interface AppBindings {
  DATABASE_URL?: string;
  NODE_ENV?: string;
}

export interface AppVariables {
  db: DbClient;
}

export type AppContext = {
  Bindings: AppBindings;
  Variables: AppVariables;
};

const ALLOWED_ORIGINS: readonly string[] = [
  'https://jamesarmstrong.dev',
  'https://www.jamesarmstrong.dev',
  'http://localhost:3000',
  'http://127.0.0.1:3000',
];

let cachedDb: DbClient | null = null;
let cachedDbUrl: string | null = null;

const getOrCreateDb = (databaseUrl: string): DbClient => {
  if (cachedDb && cachedDbUrl === databaseUrl) {
    return cachedDb;
  }
  cachedDb = createDbClient(databaseUrl);
  cachedDbUrl = databaseUrl;
  return cachedDb;
};

const app = new Hono<AppContext>();

app.use(
  '*',
  cors({
    origin: (origin) => {
      if (!origin || ALLOWED_ORIGINS.includes(origin)) {
        return origin || 'https://jamesarmstrong.dev';
      }
      return null;
    },
    allowMethods: ['GET', 'POST', 'OPTIONS'],
    allowHeaders: ['Content-Type', 'Authorization', 'X-Correlation-ID', 'X-Nonce'],
    exposeHeaders: ['Content-Length', 'X-Correlation-ID'],
    maxAge: 86400,
    credentials: true,
  }),
);

app.use('*', async (c, next) => {
  const databaseUrl = c.env?.DATABASE_URL ?? process.env.DATABASE_URL;
  if (!databaseUrl) {
    return c.json({ error: 'DATABASE_URL is not configured on the edge runtime.' }, 500);
  }
  c.set('db', getOrCreateDb(databaseUrl));
  await next();
});

app.get('/health/live', (c) => {
  return c.json({ status: 'UP' }, 200);
});

app.get('/health/ready', async (c) => {
  const db = c.get('db');
  try {
    await db.execute(sql`SELECT 1`);
    return c.json(
      {
        status: 'READY',
        checks: {
          database: 'UP',
          edge: 'UP',
        },
      },
      200,
    );
  } catch {
    return c.json(
      {
        status: 'DEGRADED',
        checks: {
          database: 'DOWN',
          edge: 'UP',
        },
      },
      503,
    );
  }
});

app.post('/v1/contact', async (c) => {
  try {
    const rawBody = await c.req.json();
    const result = parseOrProblem(CreateContactRequestSchema, rawBody, '/v1/contact');

    if (!result.success) {
      return c.json(result.problem, 422);
    }

    return c.json(
      {
        success: true,
        status: 'HANDSHAKE_SECURED',
        submissionId: crypto.randomUUID(),
        timestamp: new Date().toISOString(),
      },
      201,
    );
  } catch (err) {
    return c.json(toProblemDetails(err, '/v1/contact'), 400);
  }
});

export default app;
