import type { Metadata } from "next";
import Link from "next/link";
import { SiteShell } from "@/components/SiteShell";
import { InnerHero } from "@/components/InnerHero";
import { commercialContent, commercialSlugs } from "@/lib/service-pages";

export const metadata: Metadata = {
  title: "Commercial Roofing",
  description:
    "Commercial metal roofing and aluminum roof coating for Florida properties—performance-focused solutions with minimal disruption.",
};

export default function CommercialPage() {
  return (
    <SiteShell>
      <InnerHero
        eyebrow="Commercial"
        title="Commercial roofing built for uptime"
        description="Metal systems and protective coatings engineered for drainage, durability, and long-term protection—installed with professional project communication."
      />
      <section className="bg-brand-cream py-16 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-6 md:grid-cols-2">
            {commercialSlugs.map((slug) => {
              const page = commercialContent[slug];
              return (
                <Link
                  key={slug}
                  href={`/commercial/${slug}`}
                  className="group rounded-2xl border border-brand-steel/10 bg-white p-8 shadow-card transition hover:-translate-y-0.5 hover:shadow-card-hover"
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
        </div>
      </section>
    </SiteShell>
  );
}
