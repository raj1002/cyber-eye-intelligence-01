// "What we do for you" block on sector pages (spec P3.1, chats/ai-positioning.md).
// Since 29 Nov 2026 this lives in Sanity (sector fields whatWeDo, aiThreats, engage); this copy
// is the fallback for when Sanity is unreachable. Edit the content in the Studio, not here.
// S/05, S/02 and S/03 shipped in Phase 2; S/01 and S/04 in Phase 3.
// No prices or deal sizes here, by design.

export interface SectorServices {
  whatWeDo: string[];
  aiThreats: string;
  engage: string;
}

export const SECTOR_SERVICES_CTA = { label: 'Talk to an examiner about your sector →', href: '/contact' } as const;

export const SECTOR_SERVICES: Record<string, SectorServices> = {
  // S/05
  'bfsi-insurance': {
    whatWeDo: [
      'Fraud Desk: managed fraud investigation',
      'Loan-fraud forensic audits',
      'Mule-account and UPI trail tracing',
      'Claims forensics for photo and video fraud',
      'Breach investigation for cyber-insurance panels',
    ],
    aiThreats: 'Deepfake Video-KYC, cloned voices approving payments, synthetic documents in loan and claims files',
    engage: 'Vendor empanelment, RFP, insurer panels',
  },
  // S/02
  'legal-litigation': {
    whatWeDo: [
      'Independent expert examination and reports',
      'BSA s.63 certificates',
      'Expert testimony and cross-examination support',
      'eDiscovery and cloud evidence',
    ],
    aiThreats: 'Testing whether audio, video or documents in a matter are synthetic; challenging or defending AI-generated evidence',
    engage: 'Direct engagement or through your panel',
  },
  // S/03
  'corporate-enterprise': {
    whatWeDo: [
      'Insider-threat and IP-theft investigations',
      'Digital evidence for POSH and HR matters',
      'Breach investigation and reporting support',
      'Forensic readiness programme',
      'DFIR and AI Incident Readiness retainers',
    ],
    aiThreats: 'Voice-clone payment fraud, compromised enterprise chatbots and copilots, AI-written phishing',
    engage: 'Direct, or through your law firm or cyber insurer',
  },
  // S/01
  'law-enforcement': {
    whatWeDo: [
      'Overflow examinations of seized phones, computers and locked devices',
      'Scene-response teams for BNSS s.176(3)',
      'Examiners embedded in your cyber cell',
      'CDR and IPDR analysis',
      'BSA s.63 certificates and court testimony',
    ],
    aiThreats: 'Deepfake and voice-clone evidence in extortion, sextortion and impersonation cases',
    engage: 'Rate contracts, GeM, police modernisation funds',
  },
  // S/04
  government: {
    whatWeDo: [
      'Overflow rate contracts for state and central forensic labs',
      'Embedded examiners',
      'Lab Operate: we staff and run a lab for you (3–4 examiners plus QA)',
      'Incident response for departments',
    ],
    aiThreats: 'Deepfakes of officials, AI-driven attacks on public systems',
    engage: 'Tender, rate contract, GeM',
  },
};
