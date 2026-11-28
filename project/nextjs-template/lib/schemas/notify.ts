import { z } from 'zod';

export const notifySchema = z.object({
  email: z.string().trim().toLowerCase().email('Please enter a valid email address').max(254),
  paper: z.string().regex(/^WP-\d{2}$/, 'Unknown paper'),
});

export type NotifyInput = z.infer<typeof notifySchema>;
