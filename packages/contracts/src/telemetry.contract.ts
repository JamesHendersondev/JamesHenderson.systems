import { z } from 'zod';

export const LiveTelemetrySchema = z.object({
  requestsPerSecond: z.number().int().nonnegative(),
  dbPoolUsed: z.number().int().nonnegative(),
  dbPoolTotal: z.number().int().positive(),
  postgresLatencyMs: z.number().nonnegative(),
  errorRatePercent: z.number().min(0).max(100),
  timestamp: z.string().datetime(),
});

export const WebVitalMetricSchema = z.object({
  name: z.enum(['CLS', 'FCP', 'FID', 'INP', 'LCP', 'TTFB']),
  value: z.number(),
  rating: z.enum(['good', 'needs-improvement', 'poor']).optional().default('good'),
  delta: z.number().optional().default(0),
  id: z.string(),
  page: z.string().optional().default('/'),
  timestamp: z
    .number()
    .int()
    .positive()
    .optional()
    .default(() => Date.now()),
});

export type LiveTelemetry = z.infer<typeof LiveTelemetrySchema>;
export type WebVitalMetric = z.infer<typeof WebVitalMetricSchema>;
