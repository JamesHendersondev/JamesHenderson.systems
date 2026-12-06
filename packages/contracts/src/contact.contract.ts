import { z } from 'zod';

export const CreateContactRequestSchema = z.object({
  identifier: z
    .string()
    .trim()
    .min(2, { message: 'Please enter at least 2 characters for your name or organization.' })
    .max(255),
  returnAddress: z.string().trim().email({ message: 'Please enter a valid email address.' }),
  encryptedPayload: z
    .string()
    .trim()
    .min(10, { message: 'Please enter at least 10 characters in your message.' })
    .max(5000),
});

export type CreateContactRequest = z.infer<typeof CreateContactRequestSchema>;

export const ContactResponseSchema = z.object({
  success: z.boolean(),
  status: z.string(),
  submissionId: z.string().uuid(),
  timestamp: z.string().datetime(),
});

export type ContactResponse = z.infer<typeof ContactResponseSchema>;

export interface ContactSubmissionRecord {
  readonly id: string;
  readonly identifier: string;
  readonly returnAddress: string;
  readonly encryptedPayload: string;
  readonly ipAddressHash: string;
  readonly userAgent?: string | null;
  readonly isVerified: boolean;
  readonly createdAt: string | Date;
}
