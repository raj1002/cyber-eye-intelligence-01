'use server';

import { createHash } from 'crypto';
import { headers } from 'next/headers';
import { notifySchema } from '@/lib/schemas/notify';
import { NOTIFY_CONSENT_TEXT, COMING_SOON_WHITEPAPERS } from '@/lib/whitepapers';

export type NotifyState = { success: boolean; error?: string } | null;

// P2.3: stores a "Notify me" sign-up in Supabase (table whitepaper_notify, see
// supabase/migrations). Uses the REST API with the service-role key, server-side only.
export async function subscribeWhitepaper(_prev: NotifyState, formData: FormData): Promise<NotifyState> {
  // Honeypot: real visitors never see or fill this field.
  if (formData.get('website')) return { success: true };

  const parsed = notifySchema.safeParse({ email: formData.get('email'), paper: formData.get('paper') });
  if (!parsed.success) return { success: false, error: parsed.error.issues[0]?.message ?? 'Please check your email address' };
  const { email, paper } = parsed.data;
  if (!COMING_SOON_WHITEPAPERS.some((w) => w.code === paper)) return { success: false, error: 'Unknown paper' };

  const url = process.env.SUPABASE_URL;
  const key = process.env.SUPABASE_SERVICE_ROLE_KEY;
  if (!url || !key) {
    return { success: false, error: 'Sign-ups are not open yet. Please email enquiry@cybereyeintelligence.com.' };
  }

  const h = headers();
  const ip = (h.get('x-forwarded-for') ?? '').split(',')[0].trim();
  const row = {
    email,
    paper_code: paper,
    consent_text: NOTIFY_CONSENT_TEXT,
    ip_hash: ip ? createHash('sha256').update(`${ip}|${paper}`).digest('hex') : null,
    user_agent: (h.get('user-agent') ?? '').slice(0, 300) || null,
  };

  try {
    const res = await fetch(`${url}/rest/v1/whitepaper_notify?on_conflict=email,paper_code`, {
      method: 'POST',
      headers: {
        apikey: key,
        Authorization: `Bearer ${key}`,
        'Content-Type': 'application/json',
        // Signing up twice is not an error: the second request is ignored.
        Prefer: 'resolution=ignore-duplicates,return=minimal',
      },
      body: JSON.stringify(row),
      cache: 'no-store',
    });
    if (!res.ok) {
      // Status only: never log the email address.
      console.error('whitepaper_notify insert failed', res.status);
      return { success: false, error: 'Could not save your email. Please try again in a moment.' };
    }
    return { success: true };
  } catch {
    return { success: false, error: 'Could not save your email. Please try again in a moment.' };
  }
}
