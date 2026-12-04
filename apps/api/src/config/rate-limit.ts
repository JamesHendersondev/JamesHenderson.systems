export interface RateLimitRule {
  readonly limit: number;
  readonly windowMs: number;
}

export const RATE_LIMIT_CONFIG = {
  contact: {
    limit: 5,
    windowMs: 15 * 60 * 1000,
  },
  adminAuth: {
    limit: 3,
    windowMs: 15 * 60 * 1000,
  },
  adminApi: {
    limit: 100,
    windowMs: 15 * 60 * 1000,
  },
} as const;
