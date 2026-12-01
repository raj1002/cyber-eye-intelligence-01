import Link from "next/link";
import PinnedScrub from "@/components/parallax/PinnedScrub";
import FadeIn from "@/components/FadeIn";
import { getServiceFamilyViews, serviceAnchor } from "@/lib/service-catalogue";

// Presentational mappings that don't belong in the CMS
const COLS: Record<string, string> = {
  "digital-forensics": "lg:grid-cols-4",
  "digital-intelligence": "lg:grid-cols-4",
  "managed-security": "lg:grid-cols-4",
  // 6 lines + the 2-column "For you?" card fill two rows of four.
  "managed-forensics": "lg:grid-cols-4",
  "data-recovery": "lg:grid-cols-3",
};
const BG: Record<string, string> = {
  "digital-intelligence": "bg-surface/30",
  "managed-forensics": "bg-surface/30",
};

export const metadata = {
  title: "Services — Cyber Eye Intelligence",
  description: "Five practice families. Digital forensics, digital intelligence, managed security, managed forensic services and data recovery.",
};

export default async function ServicesPage() {
  const families = await getServiceFamilyViews();

  return (
    <>
      {/* Hero */}
      <section className="py-20 border-b border-line">
        <div className="max-w-page mx-auto px-6 lg:px-10">
          <div className="label mb-6">Home / <span className="text-white">Services</span></div>
          <div className="grid lg:grid-cols-12 gap-10">
            <div className="lg:col-span-7">
              <h1 className="display text-6xl lg:text-7xl mb-8">
                Digital forensics, cyber investigation, digital intelligence
                &amp; <span className="text-accent">managed security.</span>
              </h1>
            </div>
            <div className="lg:col-span-5 lg:pt-4">
              <p className="text-lg text-mute leading-relaxed">Five practice families. One lab. Cyber Eye Intelligence combines DFIR speed with court-recognised rigour — from evidence collection and OSINT to 24/7 SOC, on-prem managed labs and ransomware recovery. Every engagement is examiner-led.</p>
              <div className="flex flex-wrap gap-2 mt-6">
                {families.map((f) => (
                  <a key={f.id} href={`#fam-${f.id}`} className="pill">{f.num.split(" / ")[0]} {f.title || f.accent.replace(".", "")}</a>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Service families */}
      {families.map((f) => (
        <section key={f.id} id={`fam-${f.id}`} className={`py-20 border-b border-line scroll-mt-20 ${BG[f.id] ?? ""}`}>
          <div className="max-w-page mx-auto px-6 lg:px-10">
            <FadeIn className="grid lg:grid-cols-12 gap-10 mb-12">
              <div className="lg:col-span-5">
                <div className="label mb-4">[ {f.label} ]</div>
                <h2 className="display text-5xl lg:text-6xl mb-4">{f.title}<br /><span className="text-accent">{f.accent}</span></h2>
              </div>
              <div className="lg:col-span-7 lg:pt-4">
                <p className="text-lg text-mute leading-relaxed">{f.desc}</p>
              </div>
            </FadeIn>
            <FadeIn delay={80} className={`grid md:grid-cols-2 ${COLS[f.id] ?? "lg:grid-cols-3"} gap-3`}>
              {f.services.map((s) => s.href ? (
                <Link key={s.code} id={serviceAnchor(s.code)} href={s.href} className="card card-hover p-6 block scroll-mt-24">
                  <div className="flex items-center justify-between mb-8">
                    <span className="mono text-accent text-xs">{s.code}</span>
                    {s.isNew && <span className="pill pill-on">New</span>}
                  </div>
                  <h3 className="text-lg font-medium mb-2">{s.title}</h3>
                  <p className="text-sm text-mute leading-relaxed">{s.desc}</p>
                  <div className="mono text-xs text-accent uppercase tracking-wider mt-4">Read more →</div>
                </Link>
              ) : (
                <div key={s.code} id={serviceAnchor(s.code)} className="card p-6 scroll-mt-24">
                  <div className="mono text-accent text-xs mb-8">{s.code}</div>
                  <h3 className="text-lg font-medium mb-2">{s.title}</h3>
                  <p className="text-sm text-mute leading-relaxed">{s.desc}</p>
                </div>
              ))}
              {f.id === "managed-forensics" && (
                <div className="card p-6 bg-accent text-ink md:col-span-2">
                  <div className="mono text-xs mb-8 opacity-70">→ For you?</div>
                  <h3 className="text-lg font-medium mb-2">Stand up your forensic capability.</h3>
                  <p className="text-sm leading-relaxed opacity-80">A discovery call sets the scope, infrastructure and SLA. We&rsquo;ll tell you if you don&rsquo;t need this.</p>
                </div>
              )}
            </FadeIn>
            <FadeIn delay={140}><div className="card mt-8 p-7 flex flex-wrap items-center justify-between gap-4">
              <p className="text-mute max-w-2xl">{f.tagline}</p>
              <Link href="/contact" className="btn-primary mono text-sm uppercase tracking-wider px-6 py-3 font-medium">Engage this family →</Link>
            </div></FadeIn>
          </div>
        </section>
      ))}

      <PinnedScrub />
    </>
  );
}
