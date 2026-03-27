import type { Metadata } from "next";
import Link from "next/link";
import { SiteShell } from "@/components/SiteShell";
import { InnerHero } from "@/components/InnerHero";
import { stormContent, stormSlugs } from "@/lib/service-pages";

export const metadata: Metadata = {
  title: "Storm Damage Roofing",
  description:
    "Hail and storm damage roof repair in Central Florida—documentation, emergency response, and durable repairs.",
};

export default function StormPage() {
  return (
    <SiteShell>
      <InnerHero
        eyebrow="Storm damage"
        title="When weather hits, we respond"
        description="Hail and wind damage assessments, insurance-friendly documentation, and emergency tarping when you need protection fast."
      />
      <section className="bg-brand-cream py-16 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-6 md:grid-cols-2">
            {stormSlugs.map((slug) => {
              const page = stormContent[slug];
              return (
                <Link
                  key={slug}
                  href={`/storm-damage/${slug}`}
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
