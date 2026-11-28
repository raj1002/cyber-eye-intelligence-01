// "What we do for you" block on sector pages (spec P3.1, chats/ai-positioning.md).
// Phase 2 ships S/05, S/02 and S/03; S/01 and S/04 follow in Phase 3.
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
};
