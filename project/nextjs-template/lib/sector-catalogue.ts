// "Services for [sector]" catalogues on the sector pages (Sector Services Pages brief, 1 Dec 2026).
//
// Sanity is the master copy: each sector document has catalogueTitle, catalogueIntro,
// catalogue[], howToWork[], offerTitle and offers[]. This file is only the outage fallback
// and the seed used to fill Sanity. When the copy changes in the Studio, refresh it here.
//
// A catalogue item names a service by its fixed code ("DF-05", "DF-09 · AI/01"); the name
// and link come from /services through getServiceIndex(), so they can't drift. Academy
// entries aren't services, so they carry their own name and link.

import type { ServiceRef } from '@/lib/service-catalogue';

export type CatalogueGroup = 'ai' | 'core';

export interface CatalogueItem {
  code: string;
  group: CatalogueGroup;
  line: string;
  /** Academy entries only: shown name and link. */
  name?: string;
  href?: string;
}

export interface EngagementOffer {
  text: string;
  /** Contact case type, e.g. "scoping-call" (see lib/contact-options.ts). */
  type: string;
}

export interface SectorCatalogue {
  title: string;
  intro: string;
  items: CatalogueItem[];
  howToWork: string[];
  offerTitle: string;
  offers: EngagementOffer[];
}

export const ACADEMY_CODE = 'Academy';

/** Four proof points under every catalogue, using figures already on the site. */
export const WHY_CYBER_EYE = [
  { point: 'Court-ready', copy: '100% admissibility across 40+ closed cases · BSA s.63 certified, twin-examiner reviewed' },
  { point: 'Fast', copy: 'Triage within 30 minutes, 24/7 · On-site within 4 hours in Tier 1 cities' },
  { point: 'People, not shelfware', copy: '5 certified examiners who do the work and stand behind it in court' },
  { point: 'Under your control', copy: 'Sensitive evidence never sent to public AI services · On-premises options' },
] as const;

const ai = (code: string, line: string, extra: Partial<CatalogueItem> = {}): CatalogueItem => ({ code, group: 'ai', line, ...extra });
const core = (code: string, line: string, extra: Partial<CatalogueItem> = {}): CatalogueItem => ({ code, group: 'core', line, ...extra });

export const CATALOGUE_FALLBACK: Record<string, SectorCatalogue> = {
  'bfsi-insurance': {
    title: 'Services for banks, NBFCs and insurers',
    intro: 'From cloned voices approving payments to doctored claim photos, here’s everything we do for fraud, risk, security and claims teams.',
    items: [
      ai('DF-09 · AI/01', 'Test the voice, video, KYC images and documents behind a suspicious payment or claim, certified under BSA s.63.'),
      ai('DF-09 · Retainer', 'Yearly response hours, a 24/7 examiner line and a deepfake-fraud exercise for payments, KYC and claims teams.'),
      ai('DF-09 · AI/02', 'Investigate AI-written phishing and automated attacks on your customers, staff and payment systems.'),
      ai('DF-09 · AI/03', 'Contain and investigate attacks on customer-facing chatbots and internal AI tools.'),
      ai('MSS-07', 'Machine learning and behavioural analytics that flag account takeover and unusual activity early.'),
      ai('MSS-15', 'Hunt for prompt-injection attempts, misuse of AI tools and AI-written phishing aimed at your staff and customers.'),
      ai('MDF-06', 'AI-assisted triage of fraud evidence on local models inside your network, so customer data is never sent to a public AI service.'),
      core('DI-05', 'Mule-account, suspicious-flow and UPI trail analysis across your transaction data.'),
      core('DF-01', 'Evidence from devices, email and cloud behind a fraud, preserved for police complaints and recovery suits.'),
      core('DF-05', 'The phone behind a fraud or a claim: photos, messages and app data, examined to court standard.'),
      core('DF-07', 'BSA s.63 certificates and custody records that hold up under cross-examination.'),
      core('DF-02', 'Root cause and containment after a breach, with a report your regulator can rely on.'),
      core('MSS-13', 'Catch insider misuse and compromised staff accounts before money moves.'),
      core('DI-03', 'Spot leaked customer data, card dumps and fraud kits aimed at your brand.'),
      core('MSS-14', 'Continuous monitoring and reporting against your regulators’ cyber-security requirements.'),
      core('DR-04', 'Restore files after a ransomware attack, alongside incident response.'),
      core('DF-08', 'Training for fraud, vigilance and claims teams on digital evidence and AI-driven fraud.'),
    ],
    howToWork: ['Vendor empanelment', 'RFP', 'Annual retainer', 'Insurer investigation and cyber-claims panels'],
    offerTitle: 'Start with a free look',
    offers: [
      { text: 'Free 30-minute scoping call with an examiner', type: 'scoping-call' },
      { text: 'Free first-look check on one suspected deepfake, doctored claim photo or KYC file', type: 'evidence-review' },
    ],
  },
  'legal-litigation': {
    title: 'Services for law firms and counsel',
    intro: 'Digital evidence that survives cross-examination, including expert opinion on whether a recording, video or document was made by AI.',
    items: [
      ai('DF-09 · AI/01', 'Expert opinion on whether recordings, videos, images or documents in a matter were generated or altered by AI, with the method and its limits stated plainly.'),
      ai('DF-09', 'Evidence and testimony for disputes and prosecutions arising from AI-driven fraud or AI system breaches.'),
      core('DF-07', 'BSA s.63 certificates prepared right the first time, and an examiner who can defend them in the witness box.'),
      core('DF-01', 'Defensible collection from phones, computers, email and cloud accounts for disclosure and trial.'),
      core('DF-05', 'Messages, calls, photos and app data from the device at the heart of a matter.'),
      core('DF-03', 'Recover deleted material and rebuild timelines of who did what, and when.'),
      core('DI-01', 'Trace people, companies, assets and online activity relevant to a matter.'),
      core('DI-02', 'Capture and preserve social media posts and accounts as admissible evidence.'),
      core('DR-06', 'Chain-of-custody-compliant recovery for litigation and audit.'),
      core(ACADEMY_CODE, 'BSA s.63, cross-examining experts and eDiscovery, for litigation teams.', { name: 'Courses for Legal Counsel', href: '/training#audience-counsel' }),
    ],
    howToWork: ['Direct engagement per matter', 'A place on your firm’s expert panel'],
    offerTitle: 'Start with a free look',
    offers: [
      { text: 'Free review of the digital evidence in one live matter', type: 'evidence-review' },
      { text: 'Free lunch-and-learn for your litigation team on deepfakes and BSA s.63', type: 'free-session' },
    ],
  },
  'corporate-enterprise': {
    title: 'Services for enterprises',
    intro: 'One team for every incident, from a breach or an insider leak to an AI tool turned against you, with findings your board, regulators and courts will accept.',
    items: [
      ai('DF-09 · AI/03', 'Contain and investigate compromised chatbots, copilots and AI agents: prompt injection, leaked prompts, embeddings and API keys.'),
      ai('DF-09 · Retainer', '80, 100 or 150 response hours a year, a 24/7 examiner line, plan reviews and tabletop exercises.'),
      ai('DF-09 · AI/01', 'Investigate cloned-voice and deepfake attempts on your finance team and executives.'),
      ai('DF-09 · AI/02', 'Trace AI-written phishing and self-modifying malware to how they got in and what they took.'),
      ai('MSS-07', 'Machine learning, behavioural analytics and threat-intel feeds watching your estate.'),
      ai('MSS-15', 'Continuous hunting for prompt injection, unusual LLM and AI-API use, and AI-generated phishing across your estate.'),
      ai('MDF-06', 'AI-assisted triage on local models, inside your network or our lab, with an examiner reviewing every finding.'),
      core('DF-02', 'Root cause, containment and a CERT-In-ready account of what happened.'),
      core('MDF-05', 'A rapid-response team on site when minutes matter.'),
      core('MSS-13', 'Detect insiders taking source code, formulas or customer lists, and accounts behaving abnormally.'),
      core('DF-01', 'Evidence for insider, IP-theft, POSH and HR matters, handled discreetly and to court standard.'),
      core('DF-04', 'What the malware did, where it came from and how to stop it coming back.'),
      core('DF-06', 'Reconstruct an intrusion across your network and cloud.'),
      core('MSS-02', 'Round-the-clock monitoring with response built in.'),
      core('MSS-08', 'Runbooks and drills so your team knows exactly what to do.'),
      core('DI-03', 'Find leaked credentials, data and chatter about your company.'),
      core('DR-04', 'Get your files back after ransomware, alongside incident response.'),
      core('MDF-02', 'Forensic capability deployed inside your own premises for sensitive matters.'),
      core(ACADEMY_CODE, 'Insider threat, ransomware tabletop and incident response training.', { name: 'Courses for Corporate', href: '/training#audience-corporate' }),
    ],
    howToWork: ['Annual retainer', 'Per-incident engagement', 'Through your law firm or cyber insurer'],
    offerTitle: 'Start with a free look',
    offers: [
      { text: 'Free 30-minute scoping call with an examiner', type: 'scoping-call' },
      { text: 'Free review of your incident response plan, with written feedback', type: 'plan-review' },
    ],
  },
  'law-enforcement': {
    title: 'Services for police and investigating agencies',
    intro: 'Extra forensic capacity for cyber cells, SITs and anti-fraud units, from first seizure to High Court testimony, including cases where the evidence is a deepfake.',
    items: [
      ai('DF-09 · AI/01', 'Examine morphed images, deepfake videos and cloned voices in extortion, sextortion and impersonation cases, with a BSA s.63 certificate.'),
      ai('DF-09 · AI/02', 'Investigation support for frauds and attacks that used AI tools.'),
      ai('DI-06', 'Machine learning across complaints and data to link cases and spot fraud rings.'),
      core('DF-05', 'Seized phones examined to court standard, including locked devices.'),
      core('MDF-03', 'Clear seized-device backlogs: collection, analysis and court-ready reports.'),
      core('DF-01', 'Examiners at the scene for BNSS s.176(3): collection, videography and digital triage.'),
      core('MDF-01', 'Our examiners working inside your cyber cell.'),
      core('DI-05', 'CDR, IPDR and money-trail analysis to follow suspects and funds.'),
      core('DI-01', 'Trace suspects, accounts and online activity.'),
      core('DI-02', 'Preserve and analyse social media evidence.'),
      core('DR-05', 'Recover deleted messages, photos and app data.'),
      core('DF-07', 'BSA s.63 certificates and custody records, and testimony when the case reaches court.'),
      core(ACADEMY_CODE, 'Mobile triage, cell-site analysis and seizure protocol.', { name: 'Courses for Police', href: '/training#audience-police' }),
    ],
    howToWork: ['State or district rate contract', 'GeM', 'Police modernisation funds'],
    offerTitle: 'Start with a free session',
    offers: [
      { text: 'Free one-day session for your cyber cell on deepfakes and AI-enabled crime', type: 'free-session' },
      { text: 'Free backlog assessment: we size your pending devices and propose a turnaround plan', type: 'assessment' },
    ],
  },
  government: {
    title: 'Services for departments, PSUs and forensic labs',
    intro: 'Forensic capacity and incident response for government, with sensitive evidence kept under your control.',
    items: [
      ai('DF-09 · AI/01', 'Examine deepfakes of officials, fake notices and manipulated media, with findings fit for prosecution.'),
      ai('DF-09 · AI/02', 'Investigate AI-driven attacks on public systems.'),
      ai('DF-09 · AI/03', 'Contain and investigate breaches of departmental AI tools and chatbots.'),
      ai('MSS-07', 'Machine learning and behavioural analytics across departmental networks.'),
      ai('MSS-15', 'Hunting for AI-generated phishing and misuse of AI tools across departmental networks.'),
      ai('MDF-06', 'Air-gapped AI-assisted triage for sensitive matters: local models only, nothing sent to public AI services.'),
      core('MDF-01', 'Certified examiners placed inside your lab or department.'),
      core('MDF-02', 'A forensic lab set up and run on your premises, under your control.'),
      core('MDF-03', 'Clear pending mobile, computer and audio-video cases.'),
      core('DF-02', 'Contain incidents on government systems and report to CERT-In.'),
      core('MSS-02', 'Round-the-clock monitoring for critical systems.'),
      core('MSS-04', 'Continuous assessment and penetration testing.'),
      core('MSS-14', 'Ongoing reporting against government cyber-security requirements.'),
      core('DI-04', 'Early warning on threats aimed at your department.'),
      core('DF-07', 'BSA s.63 certificates and audit-grade evidence handling.'),
      core('MDF-04', 'Hands-on training for lab staff and investigators, including train-the-trainer.'),
    ],
    howToWork: ['Tender', 'Rate contract', 'GeM'],
    offerTitle: 'Start with a free assessment',
    offers: [{ text: 'Free backlog and capacity assessment for your lab or department', type: 'assessment' }],
  },
  'power-utilities': {
    title: 'Services for discoms, transcos and gencos',
    intro: 'Forensics for the grid: we investigate attacks on IT and operational technology without taking supply down.',
    items: [
      ai('DF-09 · AI/02', 'Investigate automated and AI-assisted intrusions across IT and OT networks.'),
      ai('MSS-07', 'Behavioural analytics on the IT systems that connect to your control networks.'),
      core('DF-06', 'Reconstruct incidents across substations, smart-meter systems and IT.'),
      core('MDF-05', 'A rapid-response team for OT incidents.'),
      core('DF-02', 'Root cause and a report for CERT-In and sector regulators.'),
      core('MSS-08', 'Runbooks and yearly readiness drills for control-room and IT teams.'),
      core('MSS-02', 'Round-the-clock monitoring of IT systems linked to the grid.'),
      core('MSS-04', 'Continuous assessment of connected systems.'),
      core('DI-04', 'Early warning on threats aimed at the power sector.'),
      core('MDF-04', 'Incident response training for utility staff.'),
    ],
    howToWork: ['PSU tender', 'Annual retainer'],
    offerTitle: 'Start with a free call',
    offers: [{ text: 'Free 30-minute OT incident readiness call', type: 'scoping-call' }],
  },
  telecom: {
    title: 'Services for telecom operators and ISPs',
    intro: 'Forensic capacity at network scale, for fraud, law-enforcement requests and incidents.',
    items: [
      ai('DF-09 · AI/01', 'Check identity documents and photos used at SIM issuance for AI generation or tampering.'),
      ai('DF-09 · AI/02', 'Investigate AI voice-scam campaigns and automated attacks on your network.'),
      ai('DI-06', 'Machine learning to spot SIM-swap and fraud patterns early.'),
      core('DI-05', 'IPDR and CDR analysis support for fraud teams and law-enforcement requests.'),
      core('MSS-13', 'Detect insider collusion behind SIM-swap fraud.'),
      core('DF-06', 'Reconstruct breaches and abuse across your network.'),
      core('DF-02', 'Breach investigation with CERT-In reporting support.'),
      core('MSS-06', 'Centralised security data with forensic-grade retention.'),
      core('DI-03', 'Find leaked subscriber data and SIM-swap services for sale.'),
      core('DF-07', 'Evidence handling that holds up when cases go to court.'),
    ],
    howToWork: ['Support contract', 'Annual retainer'],
    offerTitle: 'Start with a free pilot',
    offers: [{ text: 'Free pilot on one month of SIM-swap cases', type: 'pilot' }],
  },
  education: {
    title: 'Services for universities and police academies',
    intro: 'Hands-on forensics training for campuses and academies, taught by working examiners.',
    items: [
      ai(ACADEMY_CODE, 'Deepfake detection, LLM breach response and preserving AI evidence for court.', { name: 'CE-305 Investigating & Containing AI-Driven Cyberattacks', href: '/training' }),
      core('DF-08', 'Courses and workshops in defensible forensic processes for students and officers.'),
      core('MDF-04', 'Train-the-trainer programmes and hands-on lab practice with real tools.'),
      core(ACADEMY_CODE, 'The full course catalogue, delivered on campus.', { name: 'Cyber Eye Academy', href: '/training' }),
    ],
    howToWork: ['Per batch', 'Yearly programme'],
    offerTitle: 'Start with a free taster',
    offers: [{ text: 'Free one-day taster session on AI-era investigation, on your campus', type: 'free-session' }],
  },
};

export interface CatalogueCard {
  /** Shown on the code chip, e.g. "DF-05", "DF-09 · AI/01", "Academy". */
  code: string;
  name: string;
  line: string;
  href: string;
  ai: boolean;
  pilot: boolean;
}

const PILOT_RE = /\s*\(pilot\)\s*$/i;

/**
 * Turns catalogue items into cards, AI group first, each group in its listed order.
 * Names and links come from the service index; an item whose code isn't on /services
 * is left out with a build warning, so a card never points to a missing service.
 */
export function resolveCatalogue(slug: string, items: CatalogueItem[], index: Map<string, ServiceRef>): CatalogueCard[] {
  const cards: CatalogueCard[] = [];
  for (const group of ['ai', 'core'] as const) {
    for (const item of items.filter((i) => i.group === group)) {
      if (item.code === ACADEMY_CODE) {
        if (item.name && item.href) cards.push({ code: ACADEMY_CODE, name: item.name, line: item.line, href: item.href, ai: group === 'ai', pilot: false });
        else console.warn(`[sector-catalogue] ${slug}: Academy item without a name or link left out`);
        continue;
      }
      const ref = index.get(item.code);
      if (!ref) {
        console.warn(`[sector-catalogue] ${slug}: unknown service code ${item.code} left out`);
        continue;
      }
      const pilot = PILOT_RE.test(ref.title);
      cards.push({ code: item.code, name: ref.title.replace(PILOT_RE, ''), line: item.line, href: ref.href, ai: group === 'ai', pilot });
    }
  }
  return cards;
}
