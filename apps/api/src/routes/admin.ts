import { contactSubmissions } from '@acme/db';
import { AppError, toProblemDetails } from '@acme/utils';
import { desc, lt } from 'drizzle-orm';
import { Hono } from 'hono';
import { RATE_LIMIT_CONFIG } from '../config/rate-limit';
import { verifyPasetoMiddleware } from '../middleware/paseto';
import { checkRateLimit } from '../services/rate-limiter';
import type { AppContext } from '../types';

export const adminRouter = new Hono<AppContext>();

adminRouter.post('/auth/challenge', async (c) => {
  const clientIp =
    c.req.header('cf-connecting-ip') ?? c.req.header('x-forwarded-for') ?? '127.0.0.1';

  const rateLimit = await checkRateLimit(
    `admin:auth:${clientIp}`,
    RATE_LIMIT_CONFIG.adminAuth,
    c.env,
  );

  if (!rateLimit.allowed) {
    c.header('Retry-After', String(rateLimit.resetInSeconds));
    return c.json(
      toProblemDetails(
        new AppError(429, 'RATE_LIMIT_EXCEEDED', 'Too many admin authentication attempts.'),
        c.req.path,
      ),
      429,
    );
  }

  const challenge = crypto.randomUUID();

  return c.json(
    {
      challenge,
      rpId: 'pages.dev',
      user: {
        id: 'operator_james',
        name: 'James Henderson',
        displayName: 'Operator Henderson',
      },
      timeout: 60000,
    },
    200,
  );
});

adminRouter.use('/*', verifyPasetoMiddleware);

adminRouter.get('/overview', (c) => {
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

adminRouter.get('/leads', async (c) => {
  const db = c.get('db');

  try {
    const leads = await db
      .select()
      .from(contactSubmissions)
      .orderBy(desc(contactSubmissions.createdAt))
      .limit(50);

    return c.json(
      {
        success: true,
        count: leads.length,
        leads,
        timestamp: new Date().toISOString(),
      },
      200,
    );
  } catch (err) {
    return c.json(toProblemDetails(err, '/v1/admin/leads'), 500);
  }
});

adminRouter.post('/maintenance/rollup', async (c) => {
  const db = c.get('db');
  const ninetyDaysAgo = new Date(Date.now() - 90 * 24 * 60 * 60 * 1000);

  try {
    const purged = await db
      .delete(contactSubmissions)
      .where(lt(contactSubmissions.createdAt, ninetyDaysAgo))
      .returning({ id: contactSubmissions.id });

    return c.json(
      {
        success: true,
        action: 'RETENTION_ROLLUP_EXECUTED',
        recordsPurged: purged.length,
        retentionWindowDays: 90,
        timestamp: new Date().toISOString(),
      },
      200,
    );
  } catch (err) {
    return c.json(toProblemDetails(err, '/v1/admin/maintenance/rollup'), 500);
  }
});
