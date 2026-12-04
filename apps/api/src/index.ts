import { CreateContactRequestSchema } from '@acme/contracts';
import type { DbClient } from '@acme/db';
import { contactSubmissions, createDbClient } from '@acme/db';
import { AppError, parseOrProblem, toProblemDetails } from '@acme/utils';
import { sql } from 'drizzle-orm';
import { Hono } from 'hono';
import { cors } from 'hono/cors';
import { isAllowedOrigin } from './config/cors';
import { RATE_LIMIT_CONFIG } from './config/rate-limit';
import { observabilityMiddleware } from './middleware/observability';
import { verifyPasetoMiddleware } from './middleware/paseto';
import { checkRateLimit } from './services/rate-limiter';
import { dispatchTelegramNotification } from './services/telegram-notifier';
import type { AppContext } from './types';

export type { AppContext };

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

app.use('*', observabilityMiddleware);

app.use(
  '*',
  cors({
    origin: (origin) => {
      if (!origin || isAllowedOrigin(origin)) {
        return origin || '*';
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
  const redisConfigured = Boolean(
    c.env?.UPSTASH_REDIS_REST_URL ?? process.env.UPSTASH_REDIS_REST_URL,
  );

  try {
    await db.execute(sql`SELECT 1`);
    return c.json(
      {
        status: 'READY',
        checks: {
          database: 'UP',
          redis: redisConfigured ? 'UP' : 'IN_MEMORY_FALLBACK',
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
          redis: redisConfigured ? 'UP' : 'IN_MEMORY_FALLBACK',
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

    const rateLimit = await checkRateLimit(
      `contact:${ipAddressHash}`,
      RATE_LIMIT_CONFIG.contact,
      c.env,
    );

    c.header('RateLimit-Limit', String(rateLimit.limit));
    c.header('RateLimit-Remaining', String(Math.max(0, rateLimit.remaining)));
    c.header('RateLimit-Reset', String(rateLimit.resetInSeconds));

    if (!rateLimit.allowed) {
      c.header('Retry-After', String(rateLimit.resetInSeconds));
      return c.json(
        toProblemDetails(
          new AppError(
            429,
            'RATE_LIMIT_EXCEEDED',
            `Too many contact requests. Limit is ${rateLimit.limit} per 15 minutes.`,
          ),
          '/v1/contact',
        ),
        429,
      );
    }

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

    const notificationPromise = dispatchTelegramNotification(
      {
        identifier: inserted.identifier,
        returnAddress: inserted.returnAddress,
        encryptedPayload: inserted.encryptedPayload,
        ipAddressHash: inserted.ipAddressHash,
        submissionId: inserted.id,
        timestamp: inserted.createdAt.toISOString(),
      },
      c.env,
    );

    if (c.executionCtx?.waitUntil) {
      c.executionCtx.waitUntil(notificationPromise);
    } else {
      notificationPromise.catch(() => undefined);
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

app.use('/v1/admin/*', verifyPasetoMiddleware);

app.get('/v1/admin/overview', (c) => {
  const auth = c.get('auth');
  return c.json(
    {
      status: 'AUTHENTICATED',
      operator: auth?.sub ?? 'anonymous_operator',
      role: auth?.role ?? 'OPERATOR',
      timestamp: new Date().toISOString(),
    },
    200,
  );
});

export default app;
