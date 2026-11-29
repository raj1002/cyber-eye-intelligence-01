import { z } from 'zod';

export const newsletterSchema = z.object({
  email: z.string().trim().toLowerCase().email('Please enter a valid email address').max(254),
  editions: z.array(z.enum(['brief', 'weekly', 'monthly'])).min(1, 'Choose at least one edition'),
});

export type NewsletterInput = z.infer<typeof newsletterSchema>;
