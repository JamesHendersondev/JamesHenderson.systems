import type * as DbModule from '@acme/db';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';

const mockReturning = vi.fn();
const mockValues = vi.fn(() => ({ returning: mockReturning }));
const mockInsert = vi.fn(() => ({ values: mockValues }));
const mockExecute = vi.fn();

vi.mock('@acme/db', async (importOriginal) => {
  const actual = await importOriginal<typeof DbModule>();
  return {
    ...actual,
    createDbClient: vi.fn(() => ({
      insert: mockInsert,
      execute: mockExecute,
    })),
  };
});

import app from './index';
import { clearInMemoryRateLimitStore } from './services/rate-limiter';

const VALID_CONTACT_PAYLOAD = {
  identifier: 'Hiring Manager',
  returnAddress: 'manager@example.com',
  encryptedPayload: 'Valid inquiry payload message for testing persistence.',
} as const;

const buildMockSubmission = (id: string, createdAt: Date) => ({
  id,
  identifier: VALID_CONTACT_PAYLOAD.identifier,
  returnAddress: VALID_CONTACT_PAYLOAD.returnAddress,
  encryptedPayload: VALID_CONTACT_PAYLOAD.encryptedPayload,
  ipAddressHash: 'abcd1234',
  createdAt,
});

describe('Edge API Endpoints & Error Contracts', () => {
  beforeEach(() => {
    vi.clearAllMocks();
    clearInMemoryRateLimitStore();
    vi.stubEnv('DATABASE_URL', 'postgres://test:test@127.0.0.1:5432/test');
    vi.stubEnv('IP_HASH_PEPPER', 'unit-test-pepper');
  });

  afterEach(() => {
    vi.unstubAllEnvs();
  });

  it('GET /health/live responds 200 even if DATABASE_URL is missing', async () => {
    vi.stubEnv('DATABASE_URL', '');
    const res = await app.request('/health/live');
    expect(res.status).toBe(200);
    const body = (await res.json()) as { status: string };
    expect(body.status).toBe('UP');
  });

  it('GET /health/ready returns RFC 9457 Problem Details 500 when DATABASE_URL is missing', async () => {
    vi.stubEnv('DATABASE_URL', '');
    const res = await app.request('/health/ready');
    expect(res.status).toBe(500);
    const body = (await res.json()) as { code: string; status: number };
    expect(body.code).toBe('DATABASE_UNCONFIGURED');
    expect(body.status).toBe(500);
  });

  it('GET /v1/admin/leads fails closed with 401 when unauthenticated', async () => {
    const res = await app.request('/v1/admin/leads');
    expect(res.status).toBe(401);
  });

  it('POST /v1/contact returns 400 on malformed JSON', async () => {
    const res = await app.request('/v1/contact', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: '{invalid-json',
    });
    expect(res.status).toBe(400);
    const body = (await res.json()) as { code: string; status: number };
    expect(body.code).toBe('INVALID_JSON');
  });

  it('POST /v1/contact returns 422 Problem Details on validation failure', async () => {
    const res = await app.request('/v1/contact', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        identifier: 'A',
        returnAddress: 'bad-email',
        encryptedPayload: 'short',
      }),
    });
    expect(res.status).toBe(422);
    const body = (await res.json()) as { code: string };
    expect(body.code).toBe('VALIDATION_FAILED');
  });

  it('POST /v1/contact returns HTTP 500 (not 400) when database insert fails', async () => {
    mockReturning.mockRejectedValueOnce(new Error('Neon connection pool timeout'));

    const res = await app.request('/v1/contact', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        identifier: 'Hiring Manager',
        returnAddress: 'manager@example.com',
        encryptedPayload: 'Valid inquiry payload message for testing database failure.',
      }),
    });

    expect(res.status).toBe(500);
    const body = (await res.json()) as { code: string; status: number };
    expect(body.code).toBe('INTERNAL_SERVER_ERROR');
    expect(body.status).toBe(500);
  });

  it('POST /v1/contact persists valid payloads and returns 201', async () => {
    const now = new Date('2026-12-06T12:00:00.000Z');
    mockReturning.mockResolvedValueOnce([
      buildMockSubmission('123e4567-e89b-12d3-a456-426614174000', now),
    ]);

    const res = await app.request('/v1/contact', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(VALID_CONTACT_PAYLOAD),
    });

    expect(res.status).toBe(201);
    const body = (await res.json()) as { success: boolean; status: string };
    expect(body.success).toBe(true);
    expect(body.status).toBe('HANDSHAKE_SECURED');
  });

  it('POST /v1/contact schedules waitUntil when ExecutionContext is present', async () => {
    const now = new Date('2026-12-06T12:00:00.000Z');
    mockReturning.mockResolvedValueOnce([
      buildMockSubmission('123e4567-e89b-12d3-a456-426614174001', now),
    ]);
    const waitUntil = vi.fn();
    const executionCtx = {
      waitUntil,
      passThroughOnException: vi.fn(),
      props: {},
    } as NonNullable<Parameters<typeof app.request>[3]>;
    const init = {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(VALID_CONTACT_PAYLOAD),
    };
    const res = await app.request('/v1/contact', init, {}, executionCtx);
    expect(res.status).toBe(201);
    expect(waitUntil).toHaveBeenCalledTimes(1);
  });

  it('CORS omits wildcard Access-Control-Allow-Origin when Origin header is missing or unauthorized', async () => {
    const noOriginRes = await app.request('/health/live');
    expect(noOriginRes.headers.get('Access-Control-Allow-Origin')).toBeNull();

    const evilOriginRes = await app.request('/health/live', {
      headers: { Origin: 'https://evil.example.com' },
    });
    expect(evilOriginRes.headers.get('Access-Control-Allow-Origin')).toBeNull();

    const validOriginRes = await app.request('/health/live', {
      headers: { Origin: 'https://web.jameshenderson.workers.dev' },
    });
    expect(validOriginRes.headers.get('Access-Control-Allow-Origin')).toBe(
      'https://web.jameshenderson.workers.dev',
    );
  });
});
