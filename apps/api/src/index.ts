import { CreateContactRequestSchema } from '@acme/contracts';
import type { DbClient } from '@acme/db';
import { contactSubmissions, createDbClient } from '@acme/db';
import { AppError, parseOrProblem, toProblemDetails } from '@acme/utils';
import { sql } from 'drizzle-orm';
import { Hono, type MiddlewareHandler } from 'hono';
import { cors } from 'hono/cors';
import { isAllowedOrigin } from './config/cors';
import { RATE_LIMIT_CONFIG } from './config/rate-limit';
import { observabilityMiddleware } from './middleware/observability';
import { checkRateLimit } from './services/rate-limiter';
import { dispatchTelegramNotification } from './services/telegram-notifier';
import type { AppContext } from './types';

export type { AppContext };

const hashClientIp = async (clientIp: string, secretPepper: string): Promise<string> => {
  const sanitizedIp = clientIp.includes('.')
    ? clientIp.split('.').slice(0, 3).concat('0').join('.')
    : clientIp.split(':').slice(0, 3).concat('::').join(':');

  const encoder = new TextEncoder();
  const data = encoder.encode(`${sanitizedIp}:${secretPepper}`);
  const hashBuffer = await crypto.subtle.digest('SHA-256', data);
  return Array.from(new Uint8Array(hashBuffer))
    .map((b) => b.toString(16).padStart(2, '0'))
    .join('')
    .slice(0, 32);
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

// Liveness stays completely independent of database configuration
app.get('/health/live', (c) => {
  return c.json({ status: 'UP', timestamp: new Date().toISOString() }, 200);
});

const attachDbMiddleware: MiddlewareHandler<AppContext> = async (c, next) => {
  const databaseUrl = c.env?.DATABASE_URL ?? process.env.DATABASE_URL;
  if (!databaseUrl) {
    return c.json({ error: 'DATABASE_URL is not configured on the edge runtime.' }, 500);
  }
  c.set('db', getOrCreateDb(databaseUrl));
  await next();
};

app.use('/health/ready', attachDbMiddleware);
app.use('/v1/*', attachDbMiddleware);

app.get('/health/ready', async (c) => {
  const db = c.get('db');

  try {
    await db.execute(sql`SELECT 1`);
    return c.json(
      {
        status: 'READY',
        timestamp: new Date().toISOString(),
      },
      200,
    );
  } catch {
    return c.json(
      {
        status: 'DEGRADED',
        timestamp: new Date().toISOString(),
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

    const secretPepper = c.env?.IP_HASH_PEPPER ?? process.env.IP_HASH_PEPPER;
    const isEdgeProduction = Boolean(c.req.header('cf-ray'));

    if (!secretPepper && isEdgeProduction) {
      return c.json({ error: 'Security configuration error: IP_HASH_PEPPER is missing.' }, 500);
    }

    const ipAddressHash = await hashClientIp(clientIp, secretPepper ?? 'local-dev-pepper-only');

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

export default app;
