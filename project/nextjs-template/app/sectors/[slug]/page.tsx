import Link from "next/link";
import { notFound } from "next/navigation";
import Image from "next/image";
import { getSectors, getSectorBySlug } from "@/lib/sanity";
import { getServiceIndex } from "@/lib/service-catalogue";
import { CATALOGUE_FALLBACK, WHY_CYBER_EYE, resolveCatalogue, type SectorCatalogue } from "@/lib/sector-catalogue";
import { img, sectorImageBySlug } from "@/lib/image-manifest";
import { SECTOR_ORDER, sectorCode } from "@/lib/sectors";
import { NEW_SECTORS, newSectorBySlug } from "@/lib/new-sectors";
import type { SanitySector } from "@/lib/sanity";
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

/** Sector name as in the nav, e.g. "BFSI & Insurance". */
function sectorName(slug: string, fallback: string): string {
  return SECTOR_ORDER.find((s) => s.slug === slug)?.navTitle ?? fallback;
}

/** Brief: "[Sector] Forensics & AI Incident Response | Cyber Eye Intelligence". */
function sectorSeoTitle(slug: string, fallback: string): string {
  return `${sectorName(slug, fallback)} Forensics & AI Incident Response | Cyber Eye Intelligence`;
}

/** The sector's catalogue: Sanity first, field by field, then lib/sector-catalogue.ts. */
function catalogueFor(slug: string, sanity: SanitySector | null): SectorCatalogue | undefined {
  const fb = CATALOGUE_FALLBACK[slug];
  if (!sanity?.catalogue?.length) return fb;
  return {
    title: sanity.catalogueTitle ?? fb?.title ?? "",
    intro: sanity.catalogueIntro ?? fb?.intro ?? "",
    items: sanity.catalogue,
    howToWork: sanity.howToWork?.length ? sanity.howToWork : fb?.howToWork ?? [],
    offerTitle: sanity.offerTitle ?? fb?.offerTitle ?? "",
    offers: sanity.offers?.length ? sanity.offers : fb?.offers ?? [],
  };
}

export async function generateMetadata({ params }: { params: { slug: string } }) {
  const [sanity, added] = [await getSectorBySlug(params.slug), newSectorBySlug(params.slug)];
  const fb = FALLBACK.find((s) => s.slug === params.slug);
  if (!sanity && !added && !fb) return {};
  const title = sanity?.title ?? added?.title ?? fb?.title ?? "";
  const catalogue = catalogueFor(params.slug, sanity);
  return {
    title: { absolute: sanity?.seoTitle ?? sectorSeoTitle(params.slug, title) },
    description: sanity?.seoDescription ?? catalogue?.intro ?? sanity?.description ?? added?.intro ?? fb?.sub ?? "",
  };
}

export default async function SectorDetailPage({ params }: { params: { slug: string } }) {
  // Sanity is the source; lib/new-sectors.ts and lib/sector-catalogue.ts fill any field it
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
  const catalogue = catalogueFor(slug, sanity);
  const cards = catalogue ? resolveCatalogue(slug, catalogue.items, await getServiceIndex()) : [];
  const groups = [
    { key: "ai", label: "AI services", cards: cards.filter((c) => c.ai) },
    { key: "core", label: "Core services", cards: cards.filter((c) => !c.ai) },
  ].filter((g) => g.cards.length > 0);
  const image = sectorImageBySlug[slug];
  const audience = { "@type": "Audience", audienceType: sectorName(slug, page.title) };
  // The sector as a Service, the listed services as an ItemList (display order), and breadcrumbs.
  const listed = cards.map((c, i) => {
    const service: Record<string, unknown> = { ...serviceLd({ name: c.name, description: c.line, path: c.href, serviceType: c.name }), audience };
    delete service["@context"];
    return { "@type": "ListItem", position: i + 1, item: service };
  });
  const jsonLd = [
    { ...serviceLd({ name: `${page.title} digital forensics & incident response`, description: page.sub, path: `/sectors/${slug}`, serviceType: "Digital forensics and incident response" }), audience },
    ...(listed.length ? [{ "@context": "https://schema.org", "@type": "ItemList", name: catalogue?.title ?? page.title, itemListElement: listed }] : []),
    breadcrumbLd([
      { name: "Home", path: "/" },
      { name: "Sectors", path: "/sectors" },
      { name: page.title, path: `/sectors/${slug}` },
    ]),
  ];

  return (
    <>
      <JsonLd data={jsonLd} />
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

      {catalogue && cards.length > 0 && (
        <section id="services" aria-labelledby="services-h" className="py-16 border-b border-line scroll-mt-20">
          <div className="max-w-page mx-auto px-6 lg:px-10">
            <div className="label mb-6">[ Services · {page.num} ]</div>
            <h2 id="services-h" className="display text-4xl lg:text-5xl mb-6">{catalogue.title}</h2>
            <p className="text-lg text-mute max-w-2xl leading-relaxed mb-12">{catalogue.intro}</p>

            {groups.map((g) => (
              <div key={g.key} className="mb-12">
                <h3 className="label mb-4">{g.label} · {String(g.cards.length).padStart(2, "0")}</h3>
                <ul className="grid md:grid-cols-2 lg:grid-cols-3 gap-3">
                  {g.cards.map((c) => (
                    <li key={`${c.code}-${c.name}`} className="min-w-0">
                      <Link href={c.href} className="card card-hover p-6 flex flex-col h-full">
                        <span className="flex items-start justify-between gap-3 mb-6">
                          <span className="mono text-accent text-xs">{c.code}</span>
                          <span className="flex gap-2 shrink-0">
                            {c.ai && <span className="pill pill-on">AI</span>}
                            {c.pilot && <span className="pill">Pilot</span>}
                          </span>
                        </span>
                        <span className="text-lg font-medium mb-2">{c.name}</span>
                        <span className="text-sm text-mute leading-relaxed flex-1">{c.line}</span>
                        <span className="mono text-xs text-accent uppercase tracking-wider mt-5">Learn more →</span>
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}

            {/* Why Cyber Eye: the same four proof points on every sector page. */}
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-3">
              {WHY_CYBER_EYE.map((w) => (
                <div key={w.point} className="card p-6">
                  <div className="label text-accent mb-3">{w.point}</div>
                  <p className="text-sm text-mute leading-relaxed">{w.copy}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {catalogue && (catalogue.howToWork.length > 0 || catalogue.offers.length > 0) && (
        <section className="py-16 border-b border-line">
          <div className="max-w-page mx-auto px-6 lg:px-10 grid lg:grid-cols-12 gap-4">
            {catalogue.howToWork.length > 0 && (
              <div className="min-w-0 lg:col-span-5 card p-8">
                <h2 className="label mb-6">How to work with us</h2>
                <ul className="flex flex-wrap gap-2">
                  {catalogue.howToWork.map((h) => <li key={h} className="pill">{h}</li>)}
                </ul>
              </div>
            )}
            {catalogue.offers.length > 0 && (
              <div className="min-w-0 lg:col-span-7 card p-8">
                <div className="label mb-4">[ Engagement offer ]</div>
                <h2 className="display text-3xl mb-6">{catalogue.offerTitle}</h2>
                <ul className="space-y-3">
                  {catalogue.offers.map((o) => (
                    <li key={o.text}>
                      <Link href={`/contact?type=${o.type}`} className="card card-hover p-5 flex items-center justify-between gap-4">
                        <span>{o.text}</span>
                        <span className="mono text-accent shrink-0" aria-hidden="true">→</span>
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            )}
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
              { n: "02", t: "Specialised expertise", d: "Chip-off, ransomware reversal, attribution — when an outside expert is needed." },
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
