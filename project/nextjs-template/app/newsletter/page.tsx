import Link from "next/link";
import NewsletterForm from "@/components/NewsletterForm";
import { EDITIONS } from "@/lib/newsletter";

export const metadata = {
  title: "Cyber Intelligence Newsletter — Cyber Eye Intelligence",
  description: "Cyber Intelligence Brief, Weekly and Monthly Cyber Intelligence, with no spam: threats, court rulings and fraud patterns in India, explained by working forensic examiners.",
};

export default function NewsletterPage() {
  return (
    <>
      <section className="py-20 border-b border-line">
        <div className="max-w-page mx-auto px-6 lg:px-10">
          <div className="label mb-6">Home / <span className="text-white">Newsletter</span></div>
          <h1 className="display text-6xl lg:text-7xl mb-6">
            Cyber intelligence,<br /><span className="text-accent">from the examiners.</span>
          </h1>
          <p className="text-lg text-mute max-w-2xl leading-relaxed">
            Threats, court rulings and fraud patterns in India, explained by the people who investigate them. Pick the editions that suit you.
          </p>
        </div>
      </section>

      <section className="py-16">
        <div className="max-w-page mx-auto px-6 lg:px-10 grid lg:grid-cols-12 gap-10">
          <div className="min-w-0 lg:col-span-7">
            <NewsletterForm />
          </div>
          <div className="min-w-0 lg:col-span-5 space-y-4">
            <div className="card p-8">
              <div className="label mb-4">[ Three editions ]</div>
              <ul className="space-y-4">
                {EDITIONS.map((e) => (
                  <li key={e.key} className="flex gap-4">
                    <span className="mono text-accent text-xs pt-1 w-20 shrink-0 uppercase">{e.key}</span>
                    <span className="text-sm text-mute leading-relaxed">{e.cadence}. Choose any or all.</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="card p-8">
              <div className="label mb-4">[ Written by examiners ]</div>
              <p className="text-sm text-mute leading-relaxed">
                Every issue is written by our forensic examiners from real casework, with BSA s.63 and Indian practice in mind.
              </p>
            </div>
            <div className="card p-8">
              <div className="label mb-4">[ Sponsorship ]</div>
              <p className="text-sm text-mute leading-relaxed mb-4">
                Want to reach security, legal and fraud leaders in India? Sponsored placements are clearly labelled and never shape our editorial.
              </p>
              <Link href="/contact" className="mono text-xs text-accent uppercase tracking-wider">Ask about sponsoring →</Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
