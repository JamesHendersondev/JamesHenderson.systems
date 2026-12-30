import type { RateLimitRule } from '../config/rate-limit';

export interface RateLimitResult {
  readonly allowed: boolean;
  readonly limit: number;
  readonly remaining: number;
  readonly resetInSeconds: number;
}

interface InMemoryRecord {
  count: number;
  expiresAt: number;
}

const MAX_MEMORY_ENTRIES = 1000;
const PRUNE_THRESHOLD = 100;
const memoryStore = new Map<string, InMemoryRecord>();

const pruneMemoryStore = (now: number): void => {
  for (const [entryKey, record] of memoryStore.entries()) {
    if (record.expiresAt <= now) {
      memoryStore.delete(entryKey);
    }
  }

  if (memoryStore.size >= MAX_MEMORY_ENTRIES) {
    const toRemove = memoryStore.size - MAX_MEMORY_ENTRIES + 1;
    let removed = 0;
    for (const entryKey of memoryStore.keys()) {
      memoryStore.delete(entryKey);
      removed += 1;
      if (removed >= toRemove) break;
    }
  }
};

export const clearInMemoryRateLimitStore = (): void => {
  memoryStore.clear();
};

export const getInMemoryRateLimitSize = (): number => {
  return memoryStore.size;
};

const evaluateInMemory = (key: string, rule: RateLimitRule): RateLimitResult => {
  const now = Date.now();

  if (memoryStore.size >= PRUNE_THRESHOLD) {
    pruneMemoryStore(now);
  }

  const existing = memoryStore.get(key);

  if (!existing || existing.expiresAt <= now) {
    memoryStore.set(key, { count: 1, expiresAt: now + rule.windowMs });
    return {
      allowed: true,
      limit: rule.limit,
      remaining: rule.limit - 1,
      resetInSeconds: Math.ceil(rule.windowMs / 1000),
    };
  }

  existing.count += 1;
  const remaining = Math.max(0, rule.limit - existing.count);
  const resetInSeconds = Math.max(1, Math.ceil((existing.expiresAt - now) / 1000));

  return {
    allowed: existing.count <= rule.limit,
    limit: rule.limit,
    remaining,
    resetInSeconds,
  };
};

export const checkRateLimit = async (
  key: string,
  rule: RateLimitRule,
  env?: { UPSTASH_REDIS_REST_URL?: string; UPSTASH_REDIS_REST_TOKEN?: string },
): Promise<RateLimitResult> => {
  const redisUrl = env?.UPSTASH_REDIS_REST_URL ?? process.env.UPSTASH_REDIS_REST_URL;
  const redisToken = env?.UPSTASH_REDIS_REST_TOKEN ?? process.env.UPSTASH_REDIS_REST_TOKEN;

  if (!redisUrl || !redisToken) {
    return evaluateInMemory(key, rule);
  }

  try {
    const pipelineUrl = `${redisUrl}/pipeline`;
    const response = await fetch(pipelineUrl, {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${redisToken}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify([
        ['INCR', key],
        ['PTTL', key],
      ]),
    });

    if (!response.ok) {
      return evaluateInMemory(key, rule);
    }

    const [incrResult, pttlResult] = (await response.json()) as [
      { result: number },
      { result: number },
    ];

    const currentCount = incrResult.result;
    let pttl = pttlResult.result;

    if (currentCount === 1 || pttl === -1) {
      pttl = rule.windowMs;
      await fetch(`${redisUrl}/pexpire/${encodeURIComponent(key)}/${rule.windowMs}`, {
        method: 'POST',
        headers: { Authorization: `Bearer ${redisToken}` },
      });
    }

    const resetInSeconds = Math.max(1, Math.ceil(pttl / 1000));
    const remaining = Math.max(0, rule.limit - currentCount);

    return {
      allowed: currentCount <= rule.limit,
      limit: rule.limit,
      remaining,
      resetInSeconds,
    };
  } catch {
    return evaluateInMemory(key, rule);
  }
};
