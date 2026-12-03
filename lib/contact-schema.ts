import { z } from 'zod';

// Shared by the form (instant feedback) and the server action (the real check).
export const contactSchema = z.object({
  firstName: z.string().trim().min(1, { message: 'This field is required' }).max(100),
  lastName: z.string().trim().min(1, { message: 'This field is required' }).max(100),
  email: z.string().email({ message: 'Please enter a valid email address' }),
  message: z.string().trim().min(1, { message: 'This field is required' }).max(500),
});

export type ContactInput = z.infer<typeof contactSchema>;
