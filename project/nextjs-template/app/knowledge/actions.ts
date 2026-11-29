'use server';

import { notifySchema } from '@/lib/schemas/notify';
import { COMING_SOON_WHITEPAPERS, notifyTagName } from '@/lib/whitepapers';
import { kitConfigured, subscribeWithTags } from '@/lib/kit';

export type NotifyState = { success: boolean; error?: string } | null;

// P2.3: adds a "Notify me" sign-up to Kit, tagged with the paper (e.g. wp-04-notify),
// so the announcement can go to that tag only.
export async function subscribeWhitepaper(_prev: NotifyState, formData: FormData): Promise<NotifyState> {
  // Honeypot: real visitors never see or fill this field.
  if (formData.get('website')) return { success: true };

  const parsed = notifySchema.safeParse({ email: formData.get('email'), paper: formData.get('paper') });
  if (!parsed.success) return { success: false, error: parsed.error.issues[0]?.message ?? 'Please check your email address' };
  const { email, paper } = parsed.data;
  if (!COMING_SOON_WHITEPAPERS.some((w) => w.code === paper)) return { success: false, error: 'Unknown paper' };

  if (!kitConfigured()) {
    return { success: false, error: 'Sign-ups are not open yet. Please email enquiry@cybereyeintelligence.com.' };
  }
  const res = await subscribeWithTags(email, [notifyTagName(paper)]);
  if (res.ok) return { success: true };
  return { success: false, error: res.invalidEmail ? 'Please enter a valid email address' : 'Could not save your email. Please try again in a moment.' };
}
