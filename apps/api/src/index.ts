import { CreateContactRequestSchema } from '@acme/contracts';
import type { DbClient } from '@acme/db';
import { contactSubmissions, createDbClient } from '@acme/db';
import { AppError, logger, parseOrProblem, toProblemDetails } from '@acme/utils';
import { desc, sql } from 'drizzle-orm';
import { Hono, type MiddlewareHandler } from 'hono';
import { cors } from 'hono/cors';
import type { ContentfulStatusCode } from 'hono/utils/http-status';
import { isAllowedOrigin } from './config/cors';
import { RATE_LIMIT_CONFIG } from './config/rate-limit';
import { hashClientIp } from './lib/ip-hash';
import { observabilityMiddleware } from './middleware/observability';
import { verifyPasetoMiddleware } from './middleware/paseto';
import { checkRateLimit } from './services/rate-limiter';
import { dispatchTelegramNotification } from './services/telegram-notifier';
import type { AppContext } from './types';

export type { AppContext };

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

interface WorkerExecutionContext {
  readonly waitUntil: (promise: Promise<unknown>) => void;
}

const scheduleBackgroundTask = (
  getExecutionCtx: () => WorkerExecutionContext,
  task: Promise<unknown>,
): boolean => {
  try {
    const executionCtx = getExecutionCtx();
    if (typeof executionCtx.waitUntil === 'function') {
      executionCtx.waitUntil(task);
      return true;
    }
    return false;
  } catch {
    return false;
  }
};

const app = new Hono<AppContext>();

app.use('*', observabilityMiddleware);

app.use(
  '*',
  cors({
    origin: (origin) => (origin && isAllowedOrigin(origin) ? origin : null),
    allowMethods: ['GET', 'POST', 'OPTIONS'],
    allowHeaders: ['Content-Type', 'Authorization', 'X-Correlation-ID', 'X-Nonce'],
    exposeHeaders: ['Content-Length', 'X-Correlation-ID'],
    maxAge: 86400,
    credentials: true,
  }),
);

app.get('/health/live', (c) => {
  return c.json({ status: 'UP', timestamp: new Date().toISOString() }, 200);
});

const attachDbMiddleware: MiddlewareHandler<AppContext> = async (c, next) => {
  const existingDb = c.get('db');
  if (existingDb) {
    await next();
    return;
  }

  const databaseUrl = c.env?.DATABASE_URL ?? process.env.DATABASE_URL;
  if (!databaseUrl) {
    return c.json(
      toProblemDetails(
        new AppError(
          500,
          'DATABASE_UNCONFIGURED',
          'DATABASE_URL is not configured on the edge runtime.',
        ),
        c.req.path,
      ),
      500,
    );
  }
  c.set('db', getOrCreateDb(databaseUrl));
  await next();
};

app.use('/health/ready', attachDbMiddleware);
app.use('/v1/*', attachDbMiddleware);
app.use('/v1/admin/*', verifyPasetoMiddleware);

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
  } catch (err) {
    return c.json(
      toProblemDetails(
        new AppError(
          503,
          'SERVICE_UNAVAILABLE',
          err instanceof Error ? err.message : 'Database readiness check failed.',
        ),
        '/health/ready',
      ),
      503,
    );
  }
});

app.get('/v1/admin/leads', async (c) => {
  try {
    const db = c.get('db');
    const leads = await db
      .select()
      .from(contactSubmissions)
      .orderBy(desc(contactSubmissions.createdAt))
      .limit(50);

    return c.json({ leads }, 200);
  } catch (err) {
    const correlationId = c.get('correlationId');
    logger.error({ err, correlationId }, '[ADMIN_LEADS_ERROR] Failed to query contact submissions');
    const problem = toProblemDetails(err, '/v1/admin/leads');
    return c.json(problem, problem.status as ContentfulStatusCode);
  }
});

app.post('/v1/contact', async (c) => {
  let rawBody: unknown;
  try {
    rawBody = await c.req.json();
  } catch {
    return c.json(
      toProblemDetails(
        new AppError(400, 'INVALID_JSON', 'Request body must be valid JSON.'),
        '/v1/contact',
      ),
      400,
    );
  }

  const correlationId = c.get('correlationId');

  try {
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
      return c.json(
        toProblemDetails(
          new AppError(
            500,
            'SECURITY_MISCONFIGURED',
            'Security configuration error: IP_HASH_PEPPER is missing.',
          ),
          '/v1/contact',
        ),
        500,
      );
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
      return c.json(
        toProblemDetails(
          new AppError(500, 'PERSISTENCE_FAILED', 'Failed to record contact transmission.'),
          '/v1/contact',
        ),
        500,
      );
    }

    const notificationPromise = dispatchTelegramNotification(
      {
        identifier: inserted.identifier,
        returnAddress: inserted.returnAddress,
        encryptedPayload: inserted.encryptedPayload,
        ipAddressHash: inserted.ipAddressHash,
        submissionId: inserted.id,
        timestamp: inserted.createdAt.toISOString(),
        correlationId,
      },
      c.env,
    ).catch((err: unknown) => {
      logger.error(
        { err, correlationId, submissionId: inserted.id },
        '[TELEGRAM_BACKGROUND_ERROR] Unhandled error in Telegram notification task',
      );
      return false;
    });

    scheduleBackgroundTask(() => c.executionCtx, notificationPromise);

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
    logger.error({ err, correlationId }, '[CONTACT_INGESTION_ERROR] Database or runtime failure');
    const problem = toProblemDetails(err, '/v1/contact');
    return c.json(problem, problem.status as ContentfulStatusCode);
  }
});

export default app;
