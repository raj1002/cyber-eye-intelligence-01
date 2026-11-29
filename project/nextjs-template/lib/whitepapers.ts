// Whitepapers announced in the positioning spec (chats/ai-positioning.md) but not yet
// published. While a listed paper has no PDF (WP-04 is in Sanity without one), /knowledge
// shows it with a "Coming soon" tag, a "Notify me" field and, if set, a related paper. Adding
// the PDF in the Studio turns it into a normal card.

export interface ComingSoonWhitepaper {
  code: string;
  title: string;
  sub: string;
  year: string;
  /** Paper shown as related reading next to it; only one that can be read now. */
  related?: { code: string; label: string };
}

// P2.3
export const COMING_SOON_WHITEPAPERS: ComingSoonWhitepaper[] = [
  {
    code: 'WP-04',
    title: 'Admissibility of Deepfake & Synthetic Media Analysis Under Indian Evidence Law',
    // The spec gives no summary line, so the card shows the title and the Notify me field only.
    sub: '',
    year: '2026',
    // No related paper: WP-02 is not available to read yet.
  },
];

// Shown next to the email field and stored with each sign-up (DPDP notice).
export const NOTIFY_CONSENT_TEXT =
  'We will use your email only to tell you when this paper is published, then delete it.';

/** Kit tag for a paper's Notify me list, e.g. "wp-04-notify". */
export function notifyTagName(code: string): string {
  return `${code.toLowerCase()}-notify`;
}
