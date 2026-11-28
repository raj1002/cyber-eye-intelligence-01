// JSON-LD factories (spec P1.6). Values must match the visible copy.
// No aggregateRating anywhere: Google ignores self-served ratings on Organization markup.

import { SITE_URL, PHONE_TEL, FIRM_DESCRIPTION, AI_THREATS, OFFICE_LOCATIONS, type OfficeLocation } from '@/lib/ai-positioning';
import type { Course } from '@/lib/courses';

type Json = Record<string, unknown>;

export const ORG_ID = `${SITE_URL}/#organization`;

export function orgLd(): Json {
  return {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    '@id': ORG_ID,
    name: 'Cyber Eye Intelligence',
    legalName: 'Cyber Eye Intelligence LLP',
    foundingDate: '2025',
    url: SITE_URL,
    logo: `${SITE_URL}/logo.svg`,
    description: FIRM_DESCRIPTION,
    telephone: PHONE_TEL,
    address: {
      '@type': 'PostalAddress',
      streetAddress: '6th Floor, Light Bridge, H.B.P, Saki Vihar Road, Powai',
      addressLocality: 'Mumbai',
      addressRegion: 'Maharashtra',
      postalCode: '400072',
      addressCountry: 'IN',
    },
    knowsAbout: [
      'Digital forensics',
      'Incident response',
      'Mobile forensics',
      'Deepfake detection',
      ...AI_THREATS.map((t) => t.title),
      'Bharatiya Sakshya Adhiniyam Section 63 certificates',
    ],
  };
}

export function websiteLd(): Json {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    '@id': `${SITE_URL}/#website`,
    name: 'Cyber Eye Intelligence',
    url: SITE_URL,
    publisher: { '@id': ORG_ID },
    inLanguage: 'en-IN',
  };
}

export function serviceLd(opts: { name: string; description: string; path: string; serviceType: string }): Json {
  return {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name: opts.name,
    description: opts.description,
    serviceType: opts.serviceType,
    url: `${SITE_URL}${opts.path}`,
    provider: { '@type': 'Organization', '@id': ORG_ID, name: 'Cyber Eye Intelligence' },
    areaServed: { '@type': 'Country', name: 'India' },
  };
}

export function faqLd(items: { q: string; a: string }[]): Json {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: items.map((i) => ({
      '@type': 'Question',
      name: i.q,
      acceptedAnswer: { '@type': 'Answer', text: i.a },
    })),
  };
}

export function breadcrumbLd(items: { name: string; path: string }[]): Json {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((it, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: it.name,
      item: `${SITE_URL}${it.path}`,
    })),
  };
}

// P2.5 ---------------------------------------------------------------------------------------
// Offices, courses and articles. Same rule: only facts the page itself shows.

/** One ProfessionalService per office (/contact). The incident line is 24/7, so hours are all week. */
export function officeLd(office: OfficeLocation): Json {
  return {
    '@context': 'https://schema.org',
    '@type': 'ProfessionalService',
    '@id': `${SITE_URL}/contact#office-${office.city.toLowerCase()}`,
    name: `Cyber Eye Intelligence, ${office.city}${office.hq ? ' (HQ)' : ''}`,
    url: `${SITE_URL}/contact`,
    telephone: PHONE_TEL,
    parentOrganization: { '@id': ORG_ID },
    address: {
      '@type': 'PostalAddress',
      ...(office.streetAddress ? { streetAddress: office.streetAddress } : {}),
      addressLocality: office.city,
      addressRegion: office.region,
      ...(office.postalCode ? { postalCode: office.postalCode } : {}),
      addressCountry: 'IN',
    },
    ...(office.geo ? { geo: { '@type': 'GeoCoordinates', latitude: office.geo[0], longitude: office.geo[1] } } : {}),
    openingHoursSpecification: {
      '@type': 'OpeningHoursSpecification',
      dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'],
      opens: '00:00',
      closes: '23:59',
    },
  };
}

const COURSE_MODE: Record<string, string[]> = {
  'In-person': ['Onsite'],
  Online: ['Online'],
  'In-person / Online': ['Onsite', 'Online'],
};

/** "3 days" -> "P3D". */
function isoDuration(d: string): string | undefined {
  const m = d.match(/^(\d+)\s*day/i);
  return m ? `P${m[1]}D` : undefined;
}

/** Course (Academy). Instructor is left out: the site doesn't name course instructors. */
export function courseLd(c: Course): Json {
  const price = c.price.replace(/[^0-9]/g, '');
  const duration = isoDuration(c.duration);
  return {
    '@context': 'https://schema.org',
    '@type': 'Course',
    name: c.title,
    courseCode: c.code,
    description: c.sub,
    url: `${SITE_URL}/training`,
    provider: { '@type': 'Organization', '@id': ORG_ID, name: 'Cyber Eye Intelligence', sameAs: SITE_URL },
    ...(price
      ? { offers: { '@type': 'Offer', category: 'Paid', price, priceCurrency: 'INR', url: `${SITE_URL}/training` } }
      : {}),
    hasCourseInstance: (COURSE_MODE[c.format] ?? ['Onsite']).map((mode) => ({
      '@type': 'CourseInstance',
      courseMode: mode,
      ...(duration ? { courseWorkload: duration } : {}),
    })),
  };
}

/** Article (insights and blogs). The site credits articles to the firm, not a named examiner. */
export function articleLd(opts: { headline: string; path: string; datePublished?: string; dateModified?: string; image?: string }): Json {
  return {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: opts.headline,
    url: `${SITE_URL}${opts.path}`,
    mainEntityOfPage: `${SITE_URL}${opts.path}`,
    author: { '@type': 'Organization', '@id': ORG_ID, name: 'Cyber Eye Intelligence', url: SITE_URL },
    publisher: { '@id': ORG_ID },
    ...(opts.image ? { image: opts.image.startsWith('http') ? opts.image : `${SITE_URL}${opts.image}` } : {}),
    ...(opts.datePublished ? { datePublished: opts.datePublished } : {}),
    ...(opts.dateModified ?? opts.datePublished ? { dateModified: opts.dateModified ?? opts.datePublished } : {}),
  };
}

/** Turns a page date ("Apr 28, 2026") or an ISO timestamp into YYYY-MM-DD, or undefined. */
export function isoDate(value?: string): string | undefined {
  if (!value) return undefined;
  const t = Date.parse(value);
  return Number.isNaN(t) ? undefined : new Date(t).toISOString().slice(0, 10);
}
