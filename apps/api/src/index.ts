import { CreateContactRequestSchema } from '@acme/contracts';
import type { DbClient } from '@acme/db';
import { contactSubmissions, createDbClient } from '@acme/db';
import { parseOrProblem, toProblemDetails } from '@acme/utils';
import { sql } from 'drizzle-orm';
import { Hono } from 'hono';
import { cors } from 'hono/cors';
import { ALLOWED_ORIGINS } from './config/cors';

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

const AXIOM_SALT = 'AXIOM_SALT_2026';

const hashClientIp = async (clientIp: string): Promise<string> => {
  const encoder = new TextEncoder();
  const data = encoder.encode(`${clientIp}${AXIOM_SALT}`);
  const hashBuffer = await crypto.subtle.digest('SHA-256', data);
  return Array.from(new Uint8Array(hashBuffer))
    .map((b) => b.toString(16).padStart(2, '0'))
    .join('');
};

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

    const clientIp =
      c.req.header('cf-connecting-ip') ?? c.req.header('x-forwarded-for') ?? '127.0.0.1';
    const userAgent = c.req.header('user-agent') ?? 'unknown';
    const ipAddressHash = await hashClientIp(clientIp);

    const db = c.get('db');
    const [inserted] = await db
      .insert(contactSubmissions)
      .values({
        identifier: result.data.identifier,
        returnAddress: result.data.returnAddress,
        encryptedPayload: result.data.encryptedPayload,
        ipAddressHash,
        userAgent,
      })
      .returning();

    if (!inserted) {
      return c.json({ error: 'Failed to record contact transmission.' }, 500);
    }

    return c.json(
      {
        success: true,
        status: 'HANDSHAKE_SECURED',
        submissionId: inserted.id,
        timestamp: inserted.createdAt.toISOString(),
      },
      201,
    );
  } catch (err) {
    return c.json(toProblemDetails(err, '/v1/contact'), 400);
  }
});

export default app;
