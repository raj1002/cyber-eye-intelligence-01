'use server';

import { newsletterSchema } from '@/lib/schemas/newsletter';
import { EDITIONS } from '@/lib/newsletter';
import { kitConfigured, subscribeWithTags } from '@/lib/kit';

export type NewsletterState = { success: boolean; error?: string; editions?: string[] } | null;

// Adds the subscriber to Kit with one tag per chosen edition.
export async function subscribeNewsletter(_prev: NewsletterState, formData: FormData): Promise<NewsletterState> {
  if (formData.get('website')) return { success: true };

  const parsed = newsletterSchema.safeParse({
    email: formData.get('email'),
    editions: formData.getAll('editions'),
  });
  if (!parsed.success) return { success: false, error: parsed.error.issues[0]?.message ?? 'Please check the form' };
  const chosen = EDITIONS.filter((e) => parsed.data.editions.includes(e.key));

  if (!kitConfigured()) {
    return { success: false, error: 'Sign-ups are not open yet. Please email enquiry@cybereyeintelligence.com.' };
  }
  const res = await subscribeWithTags(parsed.data.email, chosen.map((e) => e.tag));
  if (res.ok) return { success: true, editions: chosen.map((e) => e.name) };
  return { success: false, error: res.invalidEmail ? 'Please enter a valid email address' : 'Could not save your email. Please try again in a moment.' };
}
