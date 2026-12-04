import { z } from 'zod';

export const CreateContactRequestSchema = z.object({
  identifier: z.string().min(2, { message: 'Identifier must be at least 2 characters.' }).max(255),
  returnAddress: z.string().email({ message: 'Invalid return email address format.' }),
  encryptedPayload: z
    .string()
    .min(10, { message: 'Payload message must be at least 10 characters.' })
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
