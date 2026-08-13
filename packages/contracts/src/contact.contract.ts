import { z } from "zod";

export const CreateContactRequestSchema = z.object({
  identifier: z
    .string()
    .min(2, { message: "Identifier must be at least 2 characters long." })
    .max(255),
  returnAddress: z
    .string()
    .email({ message: "Invalid return email address format." }),
  encryptedPayload: z
    .string()
    .min(10, {
      message: "Payload message must be at least 10 characters long.",
    })
    .max(5000),
});

export type CreateContactRequest = z.infer<typeof CreateContactRequestSchema>;
