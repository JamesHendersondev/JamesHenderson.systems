import { z } from 'zod';

export const SystemLogSchema = z.object({
  id: z.string().uuid(),
  hexId: z
    .string()
    .max(10)
    .regex(/^0x[0-9A-Fa-f]+$/),
  title: z.string().min(3).max(255),
  slug: z
    .string()
    .min(3)
    .max(255)
    .regex(/^[a-z0-9-]+$/),
  summary: z.string().min(10).max(1000),
  contentMdx: z.string().min(10),
  severityScore: z.string().regex(/^[1-5]\/5$/),
  publishedAt: z.string().datetime(),
  createdAt: z.string().datetime(),
});

export const SystemLogSummarySchema = SystemLogSchema.omit({
  contentMdx: true,
});

export type SystemLog = z.infer<typeof SystemLogSchema>;
export type SystemLogSummary = z.infer<typeof SystemLogSummarySchema>;
