'use server';

import { notifySchema } from '@/lib/schemas/notify';
import { COMING_SOON_WHITEPAPERS, notifyTagName } from '@/lib/whitepapers';

export type NotifyState = { success: boolean; error?: string } | null;

const KIT_API = 'https://api.kit.com/v4';
const FAILED = 'Could not save your email. Please try again in a moment.';

async function kit(path: string, key: string, body: unknown): Promise<Response> {
  return fetch(`${KIT_API}${path}`, {
    method: 'POST',
    // The key goes in X-Kit-Api-Key; Kit treats an Authorization header as an OAuth token.
    headers: { 'X-Kit-Api-Key': key, 'Content-Type': 'application/json', Accept: 'application/json' },
    body: JSON.stringify(body),
    cache: 'no-store',
  });
}

// P2.3: adds a "Notify me" sign-up to Kit and tags it with the paper (e.g. wp-04-notify),
// so the announcement can go to that tag only. Server-side only; the key never reaches the browser.
export async function subscribeWhitepaper(_prev: NotifyState, formData: FormData): Promise<NotifyState> {
  // Honeypot: real visitors never see or fill this field.
  if (formData.get('website')) return { success: true };

  const parsed = notifySchema.safeParse({ email: formData.get('email'), paper: formData.get('paper') });
  if (!parsed.success) return { success: false, error: parsed.error.issues[0]?.message ?? 'Please check your email address' };
  const { email, paper } = parsed.data;
  if (!COMING_SOON_WHITEPAPERS.some((w) => w.code === paper)) return { success: false, error: 'Unknown paper' };

  const key = process.env.KIT_API_KEY;
  if (!key) {
    return { success: false, error: 'Sign-ups are not open yet. Please email enquiry@cybereyeintelligence.com.' };
  }

  try {
    // 1. Create the subscriber (an upsert: 201 new, 200 existing).
    const sub = await kit('/subscribers', key, { email_address: email });
    if (!sub.ok) {
      // Status only: never log the email address.
      console.error('kit create subscriber failed', sub.status);
      return { success: false, error: sub.status === 422 ? 'Please enter a valid email address' : FAILED };
    }

    // 2. Find or create the paper's tag (same name returns the existing tag).
    const tagRes = await kit('/tags', key, { name: notifyTagName(paper) });
    const tagId = tagRes.ok ? ((await tagRes.json()) as { tag?: { id?: number } }).tag?.id : undefined;
    if (!tagId) {
      console.error('kit tag lookup failed', tagRes.status);
      return { success: false, error: FAILED };
    }

    // 3. Tag the subscriber (201 tagged, 200 already tagged: signing up twice is fine).
    const tagged = await kit(`/tags/${tagId}/subscribers`, key, { email_address: email });
    if (!tagged.ok) {
      console.error('kit tag subscriber failed', tagged.status);
      return { success: false, error: FAILED };
    }
    return { success: true };
  } catch {
    return { success: false, error: FAILED };
  }
}
