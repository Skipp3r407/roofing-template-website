import type { Metadata } from "next";
import Link from "next/link";
import { SiteShell } from "@/components/SiteShell";
import { InnerHero } from "@/components/InnerHero";
import { residentialContent, residentialSlugs } from "@/lib/service-pages";

export const metadata: Metadata = {
  title: "Residential Roofing",
  description:
    "Roof installation, metal roofing, inspections, replacements, repairs, and financing for Central Florida homeowners.",
};

export default function ResidentialPage() {
  return (
    <SiteShell>
      <InnerHero
        eyebrow="Residential"
        title="Home roofing that holds up to Florida weather"
        description="Installation, replacement, metal systems, inspections, and repairs—guided by clear communication and manufacturer-aligned workmanship."
      />
      <section className="bg-brand-cream py-16 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-6 md:grid-cols-2">
            {residentialSlugs.map((slug) => {
              const page = residentialContent[slug];
              return (
                <Link
                  key={slug}
                  href={`/residential/${slug}`}
                  className="group rounded-2xl border border-brand-steel/10 bg-white p-6 shadow-card transition hover:-translate-y-0.5 hover:shadow-card-hover"
                >
                  <h2 className="font-display text-xl font-bold text-brand-navy group-hover:text-brand-gold">
                    {page.title}
                  </h2>
                  <p className="mt-2 text-brand-steel">{page.summary}</p>
                  <span className="mt-4 inline-block text-sm font-bold text-brand-navy">Learn more →</span>
                </Link>
              );
            })}
          </div>
          <div className="mt-10 text-center">
            <Link href="/financing" className="font-bold text-brand-navy hover:text-brand-gold">
              Explore financing options →
            </Link>
          </div>
        </div>
      </section>
    </SiteShell>
  );
}
