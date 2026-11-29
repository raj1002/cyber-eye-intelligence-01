// New sector pages (spec P3.2, chats/ai-positioning.md). Same template as the five Sanity
// sectors; copy is the spec's. Listed on /sectors, in the nav flyout and in the footer
// (via SECTOR_ORDER); the homepage keeps its five cards. A Sanity sector with the same
// slug takes over the page's title and intro once it exists.
import type { SectorServices } from '@/lib/sector-services';

export interface NewSector {
  slug: string;
  code: string;
  title: string;
  headline: string;
  intro: string;
  services: SectorServices;
}

export const NEW_SECTORS: NewSector[] = [
  {
    slug: 'power-utilities',
    code: 'S/06',
    title: 'Power & Utilities',
    headline: 'Forensics for the grid.',
    intro: 'Smart meters and substation automation have brought IT-style attacks into operational technology. We investigate them without taking the grid down.',
    services: {
      whatWeDo: [
        'Grid Forensics: OT incident-response retainer',
        'Readiness drills for control-room and IT teams',
        'Investigation of smart-meter and substation incidents',
      ],
      aiThreats: 'AI-assisted intrusion into OT and IT networks',
      engage: 'PSU tender',
    },
  },
  {
    slug: 'telecom',
    code: 'S/07',
    title: 'Telecom & ISPs',
    headline: 'Fraud and evidence at network scale.',
    intro: 'Telecom teams carry heavy IPDR workloads and a steady flow of SIM-swap fraud. We add forensic capacity without adding headcount.',
    services: {
      whatWeDo: [
        'IPDR analytics support',
        'SIM-swap fraud investigation',
        'Forensic add-on for your SOC',
      ],
      aiThreats: 'AI voice scams carried over your network, synthetic identities at SIM issuance',
      engage: 'Direct',
    },
  },
  {
    slug: 'education',
    code: 'S/08',
    title: 'Education & Training',
    headline: 'Hands-on forensics training for campuses and academies.',
    intro: 'Most forensics courses are long on theory and short on lab time. Our examiners bring real tools and real case work to your students and officers.',
    services: {
      whatWeDo: [
        'Cyber Eye Academy courses on campus',
        'Train-the-trainer programmes',
        'Hands-on lab practice',
      ],
      aiThreats: 'Teaching AI-era investigation, including CE-305',
      engage: 'Direct',
    },
  },
];

export function newSectorBySlug(slug: string): NewSector | undefined {
  return NEW_SECTORS.find((s) => s.slug === slug);
}

/** P3.2 SEO title. */
export function newSectorSeoTitle(s: NewSector): string {
  return `${s.title} Digital Forensics & Incident Response | Cyber Eye Intelligence`;
}
