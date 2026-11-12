import { describe, expect, it } from 'vitest';
import { CreateContactRequestSchema } from './contact.contract';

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
