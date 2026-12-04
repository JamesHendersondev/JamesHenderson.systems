import { logger } from '@acme/utils';
import type { MiddlewareHandler } from 'hono';
import type { AppContext } from '../types';

export const observabilityMiddleware: MiddlewareHandler<AppContext> = async (c, next) => {
  const start = Date.now();
  const correlationId = c.req.header('X-Correlation-ID') ?? crypto.randomUUID();

  c.set('correlationId', correlationId);
  c.header('X-Correlation-ID', correlationId);

  await next();

  const durationMs = Date.now() - start;
  const status = c.res.status;

  logger.info(
    {
      correlationId,
      method: c.req.method,
      path: c.req.path,
      status,
      durationMs,
      userAgent: c.req.header('user-agent') ?? 'unknown',
    },
    `[EDGE HTTP] ${c.req.method} ${c.req.path} ${status} - ${durationMs}ms`,
  );
};
