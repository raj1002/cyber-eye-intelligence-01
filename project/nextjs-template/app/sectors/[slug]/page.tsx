import Link from "next/link";
import { notFound } from "next/navigation";
import Image from "next/image";
import { getSectors, getSectorBySlug } from "@/lib/sanity";
import { SECTOR_SERVICES, SECTOR_SERVICES_CTA } from "@/lib/sector-services";
import { img, sectorImageBySlug } from "@/lib/image-manifest";
import { sectorCode } from "@/lib/sectors";
import { NEW_SECTORS, newSectorBySlug, newSectorSeoTitle } from "@/lib/new-sectors";
import JsonLd from "@/components/JsonLd";
import { serviceLd, breadcrumbLd } from "@/lib/jsonld";

const FALLBACK = [
  { slug: "law-enforcement", num: "S/01", title: "Law Enforcement & Police", sub: "Cyber cells, anti-fraud units, SIT support. Backlog clearance, mobile triage, specialist training for investigators." },
  { slug: "legal-litigation", num: "S/02", title: "Legal & Litigation", sub: "eDiscovery, BSA s.63 certification, expert witness testimony, hostile cross-examination preparation." },
  { slug: "corporate-enterprise", num: "S/03", title: "Corporate Enterprise", sub: "Internal investigations, IP theft, misconduct, exit forensics and insider threat analysis." },
  { slug: "government", num: "S/04", title: "Government Agencies", sub: "CERT-In aligned, classified handling, audit-ready procedures and classified-environment forensics." },
  { slug: "bfsi-insurance", num: "S/05", title: "BFSI & Insurance", sub: "Wire fraud, claims investigation, AML, KYC investigations and UPI / payments fraud." },
];

export async function generateStaticParams() {
  const sanity = await getSectors();
  const slugs = sanity.length > 0 ? sanity.map((s) => s.slug.current) : FALLBACK.map((s) => s.slug);
  // P3.2 sectors not (yet) in Sanity.
  const added = NEW_SECTORS.map((s) => s.slug).filter((slug) => !slugs.includes(slug));
  return [...slugs, ...added].map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: { params: { slug: string } }) {
  const [sanity, added] = [await getSectorBySlug(params.slug), newSectorBySlug(params.slug)];
  if (sanity) {
    return {
      title: sanity.seoTitle
        ? { absolute: sanity.seoTitle }
        : added ? { absolute: newSectorSeoTitle(added) } : `${sanity.title} — Cyber Eye Intelligence`,
      description: sanity.seoDescription ?? sanity.description ?? sanity.tagline ?? added?.intro ?? "",
    };
  }
  if (added) return { title: { absolute: newSectorSeoTitle(added) }, description: added.intro };
  const fb = FALLBACK.find((s) => s.slug === params.slug);
  if (!fb) return {};
  return { title: `${fb.title} — Cyber Eye Intelligence`, description: fb.sub };
}

export default async function SectorDetailPage({ params }: { params: { slug: string } }) {
  // Sanity is the source; lib/new-sectors.ts and lib/sector-services.ts fill any field it
  // doesn't have yet, and FALLBACK covers Sanity being unreachable.
  const sanity = await getSectorBySlug(params.slug);
  const added = newSectorBySlug(params.slug);
  const fb = FALLBACK.find((s) => s.slug === params.slug);
  if (!sanity && !added && !fb) notFound();

  const slug = params.slug;
  const page = {
    slug,
    num: sanity?.code ?? sectorCode(slug) ?? added?.code ?? fb?.num ?? "",
    title: sanity?.title ?? added?.title ?? fb?.title ?? "",
    sub: sanity?.description ?? sanity?.tagline ?? added?.intro ?? fb?.sub ?? "",
    headline: sanity?.headline ?? added?.headline ?? "Forensics that holds.",
  };
  const services = sanity?.whatWeDo?.length
    ? { whatWeDo: sanity.whatWeDo, aiThreats: sanity.aiThreats ?? "", engage: sanity.engage ?? "" }
    : added?.services ?? SECTOR_SERVICES[slug];
  const image = sectorImageBySlug[slug];
  // P3.2: Service JSON-LD with the sector as audience, on the new sector pages.
  const jsonLd = added
    ? [
        { ...serviceLd({ name: `${page.title} digital forensics & incident response`, description: page.sub, path: `/sectors/${slug}`, serviceType: "Digital forensics and incident response" }), audience: { "@type": "Audience", audienceType: page.title } },
        breadcrumbLd([
          { name: "Home", path: "/" },
          { name: "Sectors", path: "/sectors" },
          { name: page.title, path: `/sectors/${slug}` },
        ]),
      ]
    : null;

  return (
    <>
      {jsonLd && <JsonLd data={jsonLd} />}
      <section className="py-20 border-b border-line">
        <div className="max-w-page mx-auto px-6 lg:px-10">
          <div className="label mb-6">
            Home / <Link href="/sectors" className="hover:text-accent">Sectors</Link> /{" "}
            <span className="text-white">{page.title}</span>
          </div>
          <div className="grid lg:grid-cols-12 gap-10">
            <div className="lg:col-span-7">
              <div className="label mb-4">[ Sector · {page.num} ]</div>
              <h1 className="display text-6xl lg:text-7xl mb-6">
                {page.title}.<br /><span className="text-accent">{page.headline}</span>
              </h1>
              <p className="text-lg text-mute max-w-xl mb-8 leading-relaxed">{page.sub}</p>
              <div className="flex flex-wrap gap-3">
                <Link href="/contact?type=partnership" className="btn-primary">Request a partnership →</Link>
                <Link href="/training" className="btn-ghost">Training catalogue</Link>
              </div>
            </div>
            <div className="lg:col-span-5">
              {image ? (
                <Image {...img(image)} alt={img(image).alt} className="aspect-[4/5] rounded-card object-cover w-full" sizes="(max-width: 1024px) 100vw, 42vw" />
              ) : (
                // New sectors have no photo yet: a quiet code panel keeps the hero balanced.
                <div className="card relative overflow-hidden aspect-[4/5] hidden lg:flex items-end p-10" aria-hidden="true">
                  <div className="absolute inset-0 ph-grid opacity-40" />
                  <div className="relative display text-8xl text-accent num">{page.num}</div>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      {services && (
        <section className="py-16 border-b border-line">
          <div className="max-w-page mx-auto px-6 lg:px-10">
            <div className="label mb-6">[ What we do for you ]</div>
            <h2 className="display text-5xl mb-12">What we do <span className="text-accent">for you.</span></h2>
            <div className="grid lg:grid-cols-12 gap-4">
              <div className="min-w-0 lg:col-span-7 card p-8">
                <div className="label mb-6">Services</div>
                <ol className="space-y-4">
                  {services.whatWeDo.map((item, i) => (
                    <li key={item} className="flex gap-4 border-b border-line pb-4 last:border-0 last:pb-0">
                      <span className="mono text-accent text-xs pt-1 w-6 shrink-0">{String(i + 1).padStart(2, "0")}</span>
                      <span className="text-lg">{item}</span>
                    </li>
                  ))}
                </ol>
              </div>
              <div className="min-w-0 lg:col-span-5 grid gap-4">
                <div className="card p-8">
                  <div className="label mb-4">AI threats we handle</div>
                  <p className="text-mute leading-relaxed">{services.aiThreats}</p>
                </div>
                <div className="card p-8">
                  <div className="label mb-4">How to engage us</div>
                  <p className="text-mute leading-relaxed">{services.engage}</p>
                </div>
              </div>
            </div>
            <Link href={SECTOR_SERVICES_CTA.href} className="mono text-xs text-accent uppercase tracking-wider mt-8 inline-flex">
              {SECTOR_SERVICES_CTA.label}
            </Link>
          </div>
        </section>
      )}

      <section className="py-16">
        <div className="max-w-page mx-auto px-6 lg:px-10">
          <div className="label mb-6">[ Engagement modes ]</div>
          <h2 className="display text-5xl mb-12">How we <span className="text-accent">partner.</span></h2>
          <div className="grid md:grid-cols-3 gap-4">
            {[
              { n: "01", t: "Overflow casework", d: "When the in-house team is at capacity, we take on triaged matters and return court-ready reports inside agreed SLAs." },
              { n: "02", t: "Specialised expertise", d: "Chip-off, ransomware reversal, cross-border attribution — when an outside expert is needed." },
              { n: "03", t: "Training & enablement", d: "Custom curricula tailored to the operating environment, from foundational to advanced." },
            ].map((c) => (
              <div key={c.n} className="card p-8">
                <div className="mono text-accent text-xs mb-8">{c.n}</div>
                <h3 className="text-2xl font-medium mb-3">{c.t}</h3>
                <p className="text-sm text-mute leading-relaxed">{c.d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
