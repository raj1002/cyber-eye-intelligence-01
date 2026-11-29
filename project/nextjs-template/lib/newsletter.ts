// Newsletter editions (decided 29 Nov 2026): readers choose one or more. Each edition is a
// Kit tag, so every issue goes only to that edition's subscribers.

export interface Edition {
  key: 'brief' | 'weekly' | 'monthly';
  name: string;
  cadence: string;
  desc: string;
  /** Kit tag the subscriber gets. Don't rename once live: existing subscribers keep the old tag. */
  tag: string;
}

export const EDITIONS: Edition[] = [
  {
    key: 'brief',
    name: 'Cyber Intelligence Brief (2 times a week)',
    cadence: '2 times a week',
    desc: 'One threat, explained in a few minutes: what happened, how investigators prove it, and what to do about it.',
    tag: 'cyber-intelligence-brief',
  },
  {
    key: 'weekly',
    name: 'Weekly Cyber Intelligence',
    cadence: 'Once a week',
    desc: 'The incidents, court rulings and fraud patterns that mattered in India this week, with an examiner’s take.',
    tag: 'weekly-cyber-intelligence',
  },
  {
    key: 'monthly',
    name: 'Monthly Cyber Intelligence',
    cadence: 'Once a month',
    desc: 'A longer read: one case or ruling in depth, plus what changed in Indian evidence law and regulation.',
    tag: 'monthly-cyber-intelligence',
  },
];

// Opt-in notice shown under the form. Approved by Legal (Pooja R. Mankoj), 29 Nov 2026:
// don't change the wording without her review.
// Shown beside the form; a promise, not part of the legal notice.
export const NO_SPAM_LINE = 'No spam, ever. Only the editions you pick.';

export const NEWSLETTER_CONSENT_TEXT =
  'We’ll use your email only to send the editions you choose. Issues may include clearly labelled sponsored content. Unsubscribe from any email with one click. We don’t sell your email; it is stored with our email provider, Kit.';
