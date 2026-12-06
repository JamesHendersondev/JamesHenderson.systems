import { afterEach, describe, expect, it, vi } from 'vitest';
import { signSessionToken, verifySessionToken } from './session';

describe('Admin HMAC Session Tokens', () => {
  const secret = 'test-high-entropy-secret-key-2026';

  afterEach(() => {
    vi.useRealTimers();
  });

  it('signs and verifies a valid session token within 24h TTL', async () => {
    const token = await signSessionToken(secret);
    const valid = await verifySessionToken(token, secret);
    expect(valid).toBe(true);
  });

  it('rejects tokens verified against a different secret', async () => {
    const token = await signSessionToken(secret);
    const valid = await verifySessionToken(token, 'wrong-secret');
    expect(valid).toBe(false);
  });

  it('rejects tampered payloads', async () => {
    const token = await signSessionToken(secret);
    const parts = token.split('.');
    const tampered = `${parts[0]}.deadbeef`;
    const valid = await verifySessionToken(tampered, secret);
    expect(valid).toBe(false);
  });

  it('rejects expired tokens older than 24 hours', async () => {
    vi.useFakeTimers();
    const baseTime = new Date('2026-12-06T00:00:00.000Z');
    vi.setSystemTime(baseTime);

    const token = await signSessionToken(secret);
    expect(await verifySessionToken(token, secret)).toBe(true);

    // Advance clock 24 hours + 1 minute past expiry
    vi.setSystemTime(new Date(baseTime.getTime() + 24 * 60 * 60 * 1000 + 60_000));
    expect(await verifySessionToken(token, secret)).toBe(false);
  });
});
