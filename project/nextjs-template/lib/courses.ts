// Courses shown on /training, counted in the Academy menu and on the homepage.
// Sanity holds the catalogue (CE-305 included since 29 Nov 2026).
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

// Links shown under a course. Sanity's course type has no field for them.
const COURSE_LINKS: Record<string, Course['related']> = {
  // P2.2: CE-305 links to DF-09.
  'CE-305': { href: DF09.path, label: `${DF09.code} ${DF09.title} →` },
};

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

/** Attaches course links and sorts by course code. */
export function withCourseLinks(courses: Course[]): Course[] {
  return courses
    .map((c) => (COURSE_LINKS[c.code] && !c.related ? { ...c, related: COURSE_LINKS[c.code] } : c))
    .sort((a, b) => a.code.localeCompare(b.code));
}

/** Course count for menus and stats. Without Sanity, falls back to the live catalogue size. */
export function courseCountFrom(sanity: SanityCourse[]): number {
  const LIVE_SANITY_COUNT = 15;
  return sanity.length > 0 ? sanity.length : LIVE_SANITY_COUNT;
}
