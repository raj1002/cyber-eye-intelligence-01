// Courses shown on /training, counted in the Academy menu and on the homepage.
// Sanity holds the catalogue; ADDED_COURSES carries courses from the positioning spec
// (chats/ai-positioning.md) until they are entered in the Studio. A course already in
// Sanity with the same code is never shown twice.
import type { SanityCourse } from '@/lib/sanity';
import { DF09 } from '@/lib/ai-positioning';

export interface Course {
  code: string;
  audience: 'police' | 'counsel' | 'corporate';
  title: string;
  sub: string;
  duration: string;
  format: string;
  price: string;
  related?: { href: string; label: string };
}

// P2.2. Format and price follow CE-302 Incident Response for Corporate Security.
export const ADDED_COURSES: Course[] = [
  {
    code: 'CE-305',
    audience: 'corporate',
    title: 'Investigating & Containing AI-Driven Cyberattacks',
    sub: 'For SOC teams, investigators and fraud units: deepfake detection, LLM breach response and how to preserve AI evidence for court.',
    duration: '3 days',
    format: 'In-person / Online',
    price: '₹24,000',
    related: { href: DF09.path, label: `${DF09.code} ${DF09.title} →` },
  },
];

export function fromSanity(c: SanityCourse): Course {
  return {
    code: c.code ?? c._id.slice(0, 6).toUpperCase(),
    audience: c.audience ?? 'police',
    title: c.title,
    sub: c.sub ?? '',
    duration: c.duration ?? '',
    format: c.format ?? '',
    price: c.price ?? '',
  };
}

/**
 * Adds ADDED_COURSES that the list doesn't already have, then sorts by course code.
 * A Sanity course with the same code wins, but keeps the related link (Sanity has no field for it).
 */
export function withAddedCourses(courses: Course[]): Course[] {
  const merged = courses.map((c) => {
    const extra = ADDED_COURSES.find((a) => a.code === c.code);
    return extra?.related && !c.related ? { ...c, related: extra.related } : c;
  });
  const added = ADDED_COURSES.filter((a) => !courses.some((c) => c.code === a.code));
  return [...merged, ...added].sort((a, b) => a.code.localeCompare(b.code));
}

/** Course count for menus and stats. Without Sanity, falls back to the live catalogue size. */
export function courseCountFrom(sanity: SanityCourse[]): number {
  const LIVE_SANITY_COUNT = 14;
  if (sanity.length === 0) return LIVE_SANITY_COUNT + ADDED_COURSES.length;
  return withAddedCourses(sanity.map(fromSanity)).length;
}
