// Newsletter editions (decided 29 Nov 2026): readers choose one or more. Each edition is a
// Kit tag, so every issue goes only to that edition's subscribers.

export interface Edition {
  key: 'daily' | 'weekly' | 'monthly';
  name: string;
  cadence: string;
  desc: string;
  /** Kit tag the subscriber gets. Don't rename once live: existing subscribers keep the old tag. */
  tag: string;
}

export const EDITIONS: Edition[] = [
  {
    key: 'daily',
    name: 'Daily Cyber Intelligence',
    cadence: 'Every weekday',
    desc: 'One threat, explained in a few minutes: what happened, how investigators prove it, and what to do about it.',
    tag: 'daily-cyber-intelligence',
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

// Opt-in notice shown under the form. DRAFT: needs Legal's review (Pooja R. Mankoj)
// before the page is linked from the site.
export const NEWSLETTER_CONSENT_TEXT =
  'We’ll use your email only to send the editions you choose. Issues may include clearly labelled sponsored content. Unsubscribe from any email with one click. We don’t sell your email; it is stored with our email provider, Kit.';
