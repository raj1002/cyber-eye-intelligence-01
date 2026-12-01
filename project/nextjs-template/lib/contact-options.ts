// Single source for the contact form's Practice area options (spec P1.5).
// Every `/contact?type=` link on the site must use a `value` from this list.

export interface PracticeOption {
  label: string;
  value: string;
  /** A free first step offered on the sector pages; shows FREE_OFFER_NOTE under the form. */
  free?: boolean;
}

export const PRACTICE_OPTIONS = [
  { label: 'Active incident', value: 'incident' },
  { label: 'AI incident (deepfake, AI-enabled fraud, LLM breach)', value: 'ai-incident' },
  { label: 'Free 30-minute scoping call', value: 'scoping-call', free: true },
  // Free first steps offered on the sector pages (sector services catalogue).
  { label: 'Free evidence review', value: 'evidence-review', free: true },
  { label: 'Free training or awareness session', value: 'free-session', free: true },
  { label: 'Free incident response plan review', value: 'plan-review', free: true },
  { label: 'Free backlog and capacity assessment', value: 'assessment', free: true },
  { label: 'Free pilot', value: 'pilot', free: true },
  { label: 'Partnership request', value: 'partnership' },
  // Existing pills keep their original values (several share a practice family).
  { label: 'Mobile', value: 'digital-forensics' },
  { label: 'Cloud', value: 'managed-security' },
  { label: 'Insider', value: 'managed-forensics' },
  { label: 'Malware', value: 'digital-forensics' },
  { label: 'Email', value: 'digital-intelligence' },
  { label: 'Fraud', value: 'digital-intelligence' },
  { label: 'Disk', value: 'data-recovery' },
  { label: 'Retainer enquiry', value: 'retainer' },
] as const satisfies readonly PracticeOption[];

export type PracticeValue = (typeof PRACTICE_OPTIONS)[number]['value'];

// Values that `?type=` may preselect. Only the new options are addressable by URL,
// because the older pills share values and a value can't identify one pill.
export const URL_TYPES = [
  'incident',
  'ai-incident',
  'scoping-call',
  'evidence-review',
  'free-session',
  'plan-review',
  'assessment',
  'pilot',
  'partnership',
  'retainer',
] as const satisfies readonly PracticeValue[];

// Older links still preselect the option that replaced them.
const URL_TYPE_ALIASES: Record<string, PracticeValue> = { 'ai-risk-call': 'scoping-call' };

/** Shown under the form when a free first step is selected. */
export const FREE_OFFER_NOTE = 'We’ll confirm scope and timing within 48 hours. Free offers are subject to availability.';

// Label of the pill selected when there is no (or an unknown) `?type=`: today's default.
export const DEFAULT_PRACTICE_LABEL = 'Mobile';

/** Returns the label of the pill to preselect. */
export function preselectedLabel(type: string | string[] | undefined): string {
  const raw = Array.isArray(type) ? type[0] : type;
  const v = (raw && URL_TYPE_ALIASES[raw]) ?? raw;
  const match = PRACTICE_OPTIONS.find((o) => o.value === v && (URL_TYPES as readonly string[]).includes(o.value));
  return match?.label ?? DEFAULT_PRACTICE_LABEL;
}
