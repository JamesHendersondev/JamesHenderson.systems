import { z } from 'zod';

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

export type WebVitalMetric = z.infer<typeof WebVitalMetricSchema>;
