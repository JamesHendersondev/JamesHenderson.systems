import { Hono } from 'hono';
import { afterEach, describe, expect, it } from 'vitest';
import type { AppContext } from '../types';
import { verifyPasetoMiddleware } from './paseto';

describe('verifyPasetoMiddleware', () => {
  const originalKey = process.env.ED25519_PUBLIC_KEY;

  afterEach(() => {
    if (originalKey === undefined) {
      process.env.ED25519_PUBLIC_KEY = undefined;
    } else {
      process.env.ED25519_PUBLIC_KEY = originalKey;
    }
  });

  it('rejects requests missing the Authorization header with 401', async () => {
    const app = new Hono<AppContext>();
    app.use('/*', verifyPasetoMiddleware);
    app.get('/test', (c) => c.json({ ok: true }));

    const res = await app.request('/test');
    expect(res.status).toBe(401);
  });

  it('fails closed with 500 if ED25519_PUBLIC_KEY is missing', async () => {
    process.env.ED25519_PUBLIC_KEY = undefined;

    const app = new Hono<AppContext>();
    app.use('/*', verifyPasetoMiddleware);
    app.get('/test', (c) => c.json({ ok: true }));

    const res = await app.request('/test', {
      headers: { Authorization: 'Bearer v4.public.fakePayloadAndSig' },
    });

    expect(res.status).toBe(500);
  });

  it('rejects malformed PASETO tokens with 403 when key is configured', async () => {
    process.env.ED25519_PUBLIC_KEY = '0'.repeat(64);

    const app = new Hono<AppContext>();
    app.use('/*', verifyPasetoMiddleware);
    app.get('/test', (c) => c.json({ ok: true }));

    const res = await app.request('/test', {
      headers: { Authorization: 'Bearer v4.public.invalid' },
    });

    expect(res.status).toBe(403);
  });
});
