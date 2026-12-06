import { afterEach, describe, expect, it, vi } from 'vitest';
import {
  checkRateLimit,
  clearInMemoryRateLimitStore,
  getInMemoryRateLimitSize,
} from './rate-limiter';

describe('checkRateLimit', () => {
  afterEach(() => {
    vi.useRealTimers();
    clearInMemoryRateLimitStore();
  });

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

  it('prunes expired keys and enforces a hard cap on in-memory store size', async () => {
    vi.useFakeTimers();
    const startTime = new Date('2026-12-06T00:00:00.000Z');
    vi.setSystemTime(startTime);

    const rule = { limit: 5, windowMs: 1000 };
    await Promise.all(
      Array.from({ length: 120 }, (_, i) => checkRateLimit(`stale-key-${i}`, rule)),
    );

    expect(getInMemoryRateLimitSize()).toBe(120);

    vi.setSystemTime(new Date(startTime.getTime() + 2000));
    await checkRateLimit('fresh-key', rule);

    expect(getInMemoryRateLimitSize()).toBe(1);
  });
});
