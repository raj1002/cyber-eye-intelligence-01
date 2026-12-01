// Single source for the service families and their codes, shared by /services and the
// sector pages' service catalogues.
//
// Codes are fixed: each service row in Sanity has a `code` field (DF-05, MSS-07, ...). A
// row without one falls back to its _key when that already looks like a code (the seeded
// rows use keys such as "df-05"). A code is never worked out from a row's position, so
// reordering services in the Studio can't re-code them or send a sector card to the wrong
// service. Rows with no usable code, and duplicate codes, are left out with a build warning.

import { getServiceFamilies } from "@/lib/sanity";
import { AI_THREATS, DF09 } from "@/lib/ai-positioning";

export type ServiceCard = {
  code: string;
  title: string;
  desc: string;
  /** Own page, when the service has one (DF-09). */
  href?: string;
  isNew?: boolean;
};

export type ServiceFamilyView = {
  id: string;
  num: string;
  label: string;
  title: string;
  accent: string;
  desc: string;
  tagline: string;
  services: ServiceCard[];
};

const FALLBACK: ServiceFamilyView[] = [
  {
    id: "digital-forensics", num: "01 / 05", label: "Family 01 / 05",
    title: "Digital", accent: "Forensics.",
    desc: "Cyber Eye Intelligence leads digital investigations end-to-end. In an era where digital evidence is decisive — for prosecutors, regulators and corporate boards — our examiners deliver meticulous, court-defensible findings across mobile, network, cloud and malware-borne incidents.",
    tagline: "Partner with us in your digital forensic journey. Rely on Cyber Eye Intelligence to unveil the truth, deliver actionable insights and stand by your organisation in the pursuit of justice and security.",
    services: [
      { code: "DF-01", title: "Digital Evidence Collection & Preservation", desc: "Meticulous acquisition from computers, mobiles, cloud and network infrastructure. Integrity-first handling for admissibility." },
      { code: "DF-02", title: "Incident Response Forensics", desc: "Rapid root-cause identification, containment and actionable insight to prevent recurrence — when minutes matter." },
      { code: "DF-03", title: "Data Recovery & Reconstruction", desc: "Restore information lost to accident or tampering. Advanced reconstruction of digital artefacts and timelines." },
      { code: "DF-04", title: "Malware Analysis", desc: "Dissect behaviour, origins and impact. Empower your team to fortify and proactively defend." },
      { code: "DF-05", title: "Mobile Device Forensics", desc: "Targeted extraction from smartphones, tablets and wearables. Court-grade insight from the device in their pocket." },
      { code: "DF-06", title: "Network Forensics", desc: "Trace digital communications, identify breaches and reconstruct events across your infrastructure." },
      { code: "DF-07", title: "Compliance & Chain of Custody", desc: "BSA s.63 (formerly §65B) documentation that survives cross-examination. Audit-grade evidence integrity end-to-end." },
      { code: "DF-08", title: "Empowerment Through Knowledge", desc: "Tailored training programmes and workshops to upskill your team in defensible forensic processes." },
    ],
  },
  {
    id: "digital-intelligence", num: "02 / 05", label: "Family 02 / 05",
    title: "Digital", accent: "Intelligence.",
    desc: "Extract actionable insights from vast digital landscapes. Our solutions empower organisations to make informed decisions, uncover hidden patterns and stay one step ahead — where knowledge becomes power in an era of information overload.",
    tagline: "Partner with us in your digital intelligence empowerment journey. From revealing concealed threats to strategic insights, our services elevate your intelligence capabilities in the digital age.",
    services: [
      { code: "DI-01", title: "Open-Source Intelligence (OSINT)", desc: "Navigate online sources to inform threat assessments, due diligence and strategic decision-making with precision." },
      { code: "DI-02", title: "Social Media Intelligence (SOCMINT)", desc: "Monitor sentiment, emerging trends and risk across the social landscape." },
      { code: "DI-03", title: "Dark Web Monitoring", desc: "Identify risk, monitor illicit activity and protect your digital assets from underground threats proactively." },
      { code: "DI-04", title: "Digital Threat Intelligence", desc: "Timely, actionable intelligence sourced from a wide range of data feeds — to anticipate and mitigate cyber risk." },
      { code: "DI-05", title: "Data Mining & Analysis", desc: "Unlock hidden value in large datasets. Advanced techniques to drive strategic decisions." },
      { code: "DI-06", title: "Predictive Analytics", desc: "Machine learning and statistical modelling to anticipate trends and risks." },
      { code: "DI-07", title: "Digital Reconnaissance", desc: "Comprehensive understanding of your digital footprint. Uncover exposure with precision; mitigate with confidence." },
    ],
  },
  {
    id: "managed-security", num: "03 / 05", label: "Family 03 / 05",
    title: "Managed Security", accent: "Services.",
    desc: "Unparalleled cybersecurity for on-premises, cloud and hybrid infrastructures — integrated with cutting-edge SOC and eXtended Detection & Response (XDR). Fortify your defences, detect and respond proactively, and ensure continuous security monitoring.",
    tagline: "Establish a robust defence, detect threats in real time, and respond to evolving cyber risk at scale. Fortify your security posture with the unwavering expertise of Cyber Eye Intelligence.",
    services: [
      { code: "MSS-01", title: "Comprehensive Managed Security", desc: "End-to-end MSS with integrated SOC and XDR. From assessment to ongoing management." },
      { code: "MSS-02", title: "24/7 Security Monitoring & IR", desc: "Round-the-clock surveillance and rapid incident response." },
      { code: "MSS-03", title: "Managed Network Security", desc: "Firewall management, intrusion detection and access control." },
      { code: "MSS-04", title: "Vulnerability Management", desc: "Continuous assessment, penetration testing and proactive patch management." },
      { code: "MSS-05", title: "Endpoint Protection & Response (EDR)", desc: "Advanced endpoint security to detect and respond to malicious activity." },
      { code: "MSS-06", title: "Managed SIEM", desc: "Centralise and analyse security data. Real-time correlation for sharper threat detection." },
      { code: "MSS-07", title: "Advanced Threat Detection", desc: "Machine learning, behavioural analytics and threat-intel feeds." },
      { code: "MSS-08", title: "IR Planning & Automation", desc: "Robust runbooks and automated response." },
      { code: "MSS-09", title: "Unified Security Across Environments", desc: "Continuous coverage across on-prem, cloud and hybrid." },
      { code: "MSS-10", title: "XDR Technology Integration", desc: "Unified visibility and control across endpoints, networks and cloud." },
      { code: "MSS-11", title: "Cloud Security Monitoring", desc: "Visibility and control over cloud assets with XDR integration." },
      { code: "MSS-12", title: "Identity & Access Management (IAM)", desc: "Implement and manage access controls." },
      { code: "MSS-13", title: "User & Entity Behaviour Analytics (UEBA)", desc: "Mitigate insider threats. Detect compromised accounts and abnormal behaviour." },
      { code: "MSS-14", title: "Compliance Monitoring & Reporting", desc: "Continuous alignment with industry regulations and proactive reporting." },
      { code: "MSS-15", title: "AI Threat Hunting", desc: "Continuous hunting for prompt-injection attempts, unusual LLM and AI-API use, and AI-generated phishing across your estate." },
    ],
  },
  {
    id: "managed-forensics", num: "04 / 05", label: "Family 04 / 05",
    title: "Managed Digital Forensic", accent: "Services.",
    desc: "Tailored on-premises managed digital forensic services — strategically crafted to provide dedicated expertise and infrastructure for precise digital investigations within the confines of your own facilities.",
    tagline: "Choose Cyber Eye Intelligence as your trusted partner for on-premises managed digital forensic services. Localised expertise, unparalleled confidentiality and tailor-made solutions.",
    services: [
      { code: "MDF-01", title: "Dedicated Localised Expertise", desc: "Embedded examiners working alongside your team for thorough understanding of your environment." },
      { code: "MDF-02", title: "Infrastructure for Confidentiality & Control", desc: "On-prem deployment for unparalleled control, confidentiality and regulatory adherence." },
      { code: "MDF-03", title: "End-to-End Digital Investigations", desc: "Evidence collection, deep analysis, incident response and reporting." },
      { code: "MDF-04", title: "Tailored Training Solutions", desc: "Hands-on training and workshops — arm your team with essential skills." },
      { code: "MDF-05", title: "Agile Incident Response", desc: "Specialised rapid-response team for swift, precise action." },
      { code: "MDF-06", title: "Air-gapped AI-assisted triage (pilot)", desc: "CE/VectorAI Stage 1 triage on local models, inside your network or our lab, with examiner review. Available to pilot clients." },
    ],
  },
  {
    id: "data-recovery", num: "05 / 05", label: "Family 05 / 05",
    title: "Data", accent: "Recovery.",
    desc: "World-class data recovery to protect your critical information. Cutting-edge technology and seasoned engineers retrieve data across physical damage, file corruption and malicious attacks — across all major brands and formats.",
    tagline: "Partner with us for data recovery. Access state-of-the-art recovery technology, expert engineering and a dedicated team ready to help in critical data-loss scenarios.",
    services: [
      { code: "DR-01", title: "Hard Drive Recovery", desc: "HDD, SSD and complex RAID arrays — recovery from spindle failures, damaged heads and electronic malfunction." },
      { code: "DR-02", title: "File System & Database Recovery", desc: "NTFS, FAT, HFS+, Ext3/4 — plus SQL and Oracle database recoveries." },
      { code: "DR-03", title: "Removable Media Recovery", desc: "USB drives, memory cards and external HDDs." },
      { code: "DR-04", title: "Ransomware Data Recovery", desc: "Decryption and file restoration after cyberattack — paired with incident response." },
      { code: "DR-05", title: "Mobile Device Recovery", desc: "iOS and Android — recover contacts, photos, messages and app data." },
      { code: "DR-06", title: "Forensic Recovery Services", desc: "Chain-of-custody-compliant recovery for litigation, audit and compliance." },
    ],
  },
];

const CODE_RE = /^(DF|DI|MSS|MDF|DR)-\d{2}$/;

function splitTitle(full: string): { title: string; accent: string } {
  const words = full.trim().split(/\s+/);
  if (words.length <= 1) return { title: "", accent: full + "." };
  return { title: words.slice(0, -1).join(" "), accent: words[words.length - 1] + "." };
}

/** The fixed code of a Sanity service row, or undefined if it has none. */
function rowCode(row: { code?: string; _key?: string }): string | undefined {
  const fromField = row.code?.trim().toUpperCase();
  if (fromField && CODE_RE.test(fromField)) return fromField;
  const fromKey = row._key?.trim().toUpperCase();
  if (fromKey && CODE_RE.test(fromKey)) return fromKey;
  return undefined;
}

// P1.4: DF-09 is listed first under Digital Forensics, with a "New" tag, linking to its own page.
// Any DF-09 entry coming from Sanity is replaced by this one.
function withDf09(familyId: string, services: ServiceCard[]): ServiceCard[] {
  if (familyId !== "digital-forensics") return services;
  const rest = services.filter((s) => s.code !== DF09.code && s.title !== DF09.title);
  return [{ code: DF09.code, title: DF09.title, desc: DF09.cardLine, href: DF09.path, isNew: true }, ...rest];
}

/** The service families as /services shows them: Sanity first, FALLBACK if it's unreachable. */
export async function getServiceFamilyViews(): Promise<ServiceFamilyView[]> {
  const sanity = await getServiceFamilies();
  const families: ServiceFamilyView[] = sanity.length > 0
    ? sanity.map((f, i, arr) => {
        const { title, accent } = splitTitle(f.title);
        const seen = new Set<string>();
        const services: ServiceCard[] = [];
        for (const row of f.services ?? []) {
          const code = rowCode(row);
          if (!code || seen.has(code)) {
            console.warn(`[services] ${f.slug.current}: ${code ? `duplicate code ${code}` : "row without a code"} ("${row.title}") left out`);
            continue;
          }
          seen.add(code);
          services.push({ code, title: row.title, desc: row.description });
        }
        return {
          id: f.slug.current,
          num: `${String(i + 1).padStart(2, "0")} / ${String(arr.length).padStart(2, "0")}`,
          label: `Family ${String(i + 1).padStart(2, "0")} / ${String(arr.length).padStart(2, "0")}`,
          title,
          accent,
          desc: f.description ?? f.tagline ?? "",
          tagline: f.tagline ?? "",
          services,
        };
      })
    : FALLBACK;
  return families.map((f) => ({ ...f, services: withDf09(f.id, f.services) }));
}

// ─── Index used by the sector catalogues ─────────────────────────────────────

export type ServiceRef = { code: string; title: string; href: string };

// DF-09's own sections, by the code used in the sector catalogues.
export const DF09_ANCHORS: Record<string, string> = {
  "AI/01": "deepfake",
  "AI/02": "ai-attacks",
  "AI/03": "llm-breaches",
};

export const RETAINER_CODE = "DF-09 · Retainer";

/** Lowercase anchor id of a service card on /services, e.g. "DF-05" → "df-05". */
export function serviceAnchor(code: string): string {
  return code.toLowerCase();
}

/**
 * Every service a sector catalogue can point to, by code: the services on /services
 * (linked to their card), DF-09's three AI threat sections and its retainer.
 * Academy entries are not services; they carry their own link in the catalogue.
 */
export async function getServiceIndex(): Promise<Map<string, ServiceRef>> {
  const index = new Map<string, ServiceRef>();
  for (const f of await getServiceFamilyViews()) {
    for (const s of f.services) {
      index.set(s.code, { code: s.code, title: s.title, href: s.href ?? `/services#${serviceAnchor(s.code)}` });
    }
  }
  for (const t of AI_THREATS) {
    const anchor = DF09_ANCHORS[t.code];
    if (anchor) index.set(`${DF09.code} · ${t.code}`, { code: `${DF09.code} · ${t.code}`, title: t.title, href: `${DF09.path}#${anchor}` });
  }
  index.set(RETAINER_CODE, { code: RETAINER_CODE, title: "AI Incident Readiness Retainer", href: `${DF09.path}#retainer` });
  return index;
}
