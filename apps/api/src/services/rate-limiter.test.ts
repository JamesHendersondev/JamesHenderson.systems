import { describe, expect, it } from 'vitest';
import { checkRateLimit } from './rate-limiter';

describe('checkRateLimit', () => {
  it('tracks in-memory rate limits accurately and blocks past threshold', async () => {
    const uniqueKey = `test-limit-${crypto.randomUUID()}`;
    const rule = { limit: 2, windowMs: 60_000 };

    const first = await checkRateLimit(uniqueKey, rule);
    expect(first.allowed).toBe(true);
    expect(first.remaining).toBe(1);

    const second = await checkRateLimit(uniqueKey, rule);
    expect(second.allowed).toBe(true);
    expect(second.remaining).toBe(0);

    const third = await checkRateLimit(uniqueKey, rule);
    expect(third.allowed).toBe(false);
    expect(third.remaining).toBe(0);
  });
});
