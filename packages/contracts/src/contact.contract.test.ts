import { describe, expect, it } from 'vitest';
import { ContactResponseSchema, CreateContactRequestSchema } from './contact.contract';
import { SystemLogSchema } from './system-log.contract';
import { WebVitalMetricSchema } from './telemetry.contract';

describe('CreateContactRequestSchema', () => {
  it('should validate a correct contact payload', () => {
    const valid = {
      identifier: 'Alex Mercer',
      returnAddress: 'alex@example.com',
      encryptedPayload: 'Mission briefing message for edge deployment verification.',
    };

    const result = CreateContactRequestSchema.safeParse(valid);
    expect(result.success).toBe(true);
  });

  it('should reject invalid email format', () => {
    const invalid = {
      identifier: 'Alex Mercer',
      returnAddress: 'not-an-email',
      encryptedPayload: 'Valid length message for testing.',
    };

    const result = CreateContactRequestSchema.safeParse(invalid);
    expect(result.success).toBe(false);
  });

  it('should reject payload messages shorter than 10 characters', () => {
    const invalid = {
      identifier: 'Alex Mercer',
      returnAddress: 'alex@example.com',
      encryptedPayload: 'Short',
    };

    const result = CreateContactRequestSchema.safeParse(invalid);
    expect(result.success).toBe(false);
  });
});

describe('ContactResponseSchema', () => {
  it('should validate a structured contact handshake response', () => {
    const response = {
      success: true,
      status: 'HANDSHAKE_SECURED',
      submissionId: '123e4567-e89b-12d3-a456-426614174000',
      timestamp: new Date().toISOString(),
    };

    const result = ContactResponseSchema.safeParse(response);
    expect(result.success).toBe(true);
  });
});

describe('SystemLogSchema', () => {
  it('should validate a system incident log entry', () => {
    const validLog = {
      id: '123e4567-e89b-12d3-a456-426614174001',
      hexId: '0x4A2B',
      title: 'LAB_NOTE_OUTBOX_CACHE_INVALIDATION_RACE',
      slug: 'outbox-race-condition',
      summary: 'Controlled concurrency stress test investigating cache invalidation race.',
      contentMdx: '### EXPERIMENT_CONTEXT\nResolved via transactional outbox.',
      severityScore: '4/5',
      publishedAt: new Date().toISOString(),
      createdAt: new Date().toISOString(),
    };

    const result = SystemLogSchema.safeParse(validLog);
    expect(result.success).toBe(true);
  });
});

describe('WebVitalMetricSchema', () => {
  it('should validate Core Web Vitals RUM payloads', () => {
    const validMetric = {
      name: 'LCP',
      value: 840,
      rating: 'good',
      delta: 840,
      id: 'v4-171800-842',
      page: '/about',
      timestamp: Date.now(),
    };

    const result = WebVitalMetricSchema.safeParse(validMetric);
    expect(result.success).toBe(true);
  });
});
