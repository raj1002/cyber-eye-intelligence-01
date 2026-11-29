// Kit (newsletter platform) API v4, server-side only. The key is read from KIT_API_KEY and
// sent in X-Kit-Api-Key: Kit treats an Authorization header as an OAuth token.
// Never log email addresses here; status codes only.

const KIT_API = 'https://api.kit.com/v4';

export function kitConfigured(): boolean {
  return Boolean(process.env.KIT_API_KEY);
}

async function kitPost(path: string, body: unknown): Promise<Response> {
  return fetch(`${KIT_API}${path}`, {
    method: 'POST',
    headers: { 'X-Kit-Api-Key': process.env.KIT_API_KEY ?? '', 'Content-Type': 'application/json', Accept: 'application/json' },
    body: JSON.stringify(body),
    cache: 'no-store',
  });
}

// Tag ids per name, kept for the life of the server instance to save API calls.
const tagIds = new Map<string, number>();

/** Returns the tag's id, creating the tag the first time (Kit returns the existing tag for a known name). */
async function tagId(name: string): Promise<number | null> {
  const cached = tagIds.get(name);
  if (cached) return cached;
  const res = await kitPost('/tags', { name });
  if (!res.ok) {
    console.error('kit tag lookup failed', res.status);
    return null;
  }
  const id = ((await res.json()) as { tag?: { id?: number } }).tag?.id;
  if (id) tagIds.set(name, id);
  return id ?? null;
}

export type KitResult = { ok: true } | { ok: false; invalidEmail?: boolean };

/** Creates (or updates) the subscriber and adds every tag. Tagging twice is harmless. */
export async function subscribeWithTags(email: string, tags: string[]): Promise<KitResult> {
  try {
    const sub = await kitPost('/subscribers', { email_address: email });
    if (!sub.ok) {
      console.error('kit create subscriber failed', sub.status);
      return { ok: false, invalidEmail: sub.status === 422 };
    }
    for (const name of tags) {
      const id = await tagId(name);
      if (!id) return { ok: false };
      const tagged = await kitPost(`/tags/${id}/subscribers`, { email_address: email });
      if (!tagged.ok) {
        console.error('kit tag subscriber failed', tagged.status);
        return { ok: false };
      }
    }
    return { ok: true };
  } catch {
    return { ok: false };
  }
}
