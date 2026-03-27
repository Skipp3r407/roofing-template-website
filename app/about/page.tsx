import type { Metadata } from "next";
import Link from "next/link";
import { SiteShell } from "@/components/SiteShell";
import { InnerHero } from "@/components/InnerHero";
import { COMPANY } from "@/lib/constants";
import { SITE } from "@/lib/site-content";
import { ScrollReveal } from "@/components/ScrollReveal";
import { CTASection } from "@/components/CTASection";

export const metadata: Metadata = {
  title: "About Us",
  description: `Family-owned roofing demo—${COMPANY.tagline} Placeholder about page.`,
};

const values = [
  {
    title: "Integrity",
    body: "We recommend what your roof actually needs—documented findings, clear options, and no pressure tactics.",
  },
  {
    title: "Commitment to service",
    body: "Responsive communication, respectful crews, and follow-through from estimate to final walkthrough.",
  },
  {
    title: "Superior products",
    body: "Materials and systems selected for Florida exposure—installed to manufacturer guidelines.",
  },
  {
    title: "Communication",
    body: "You’ll know what we found, what we propose, and what happens next—before work begins.",
  },
  {
    title: "Reputation",
    body: "Our name travels by referrals because we treat every roof like it protects someone we know.",
  },
  {
    title: "Clean as we go",
    body: "Protection for landscaping and property, organized job sites, and thorough cleanup when we’re done.",
  },
];

export default function AboutPage() {
  return (
    <SiteShell>
      <InnerHero
        eyebrow="About us"
        title="Orlando’s premiere residential roofer—rooted in Central Florida"
        description={`${COMPANY.name} is a family-owned Central Florida roofing company—${COMPANY.tagline}`}
      />

      <section className="border-b border-brand-steel/10 bg-white py-16 lg:py-24">
        <div className="mx-auto max-w-3xl px-4 text-center sm:px-6 lg:px-8">
          <ScrollReveal>
            <p className="text-sm font-bold uppercase tracking-widest text-brand-gold">Mission</p>
            <h2 className="mt-3 font-display text-2xl font-bold text-brand-navy sm:text-3xl">
              {SITE.mission.title}
            </h2>
            <p className="mt-6 text-lg leading-relaxed text-brand-steel">{SITE.mission.body}</p>
          </ScrollReveal>
        </div>
      </section>

      <section className="bg-brand-cream py-16 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <ScrollReveal>
            <div className="mx-auto max-w-3xl text-center">
              <h2 className="font-display text-2xl font-bold text-brand-navy sm:text-3xl">
                What we stand for
              </h2>
              <p className="mt-3 text-brand-steel">
                Six principles that guide how we estimate, install, and stand behind every project.
              </p>
            </div>
          </ScrollReveal>
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {values.map((v, i) => (
              <ScrollReveal key={v.title} delay={i * 50}>
                <article className="h-full rounded-2xl border border-brand-steel/10 bg-white p-6 shadow-card transition hover:-translate-y-0.5 hover:shadow-card-hover sm:p-8">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-brand-navy text-sm font-bold text-brand-gold-light">
                    {String(i + 1).padStart(2, "0")}
                  </div>
                  <h3 className="mt-4 font-display text-lg font-bold text-brand-navy">{v.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-brand-steel">{v.body}</p>
                </article>
              </ScrollReveal>
            ))}
          </div>
          <div className="mt-12 flex flex-wrap justify-center gap-4">
            <Link
              href="/free-estimate"
              className="inline-flex rounded-xl bg-brand-navy px-8 py-3.5 text-sm font-bold text-white shadow-md hover:bg-brand-slate"
            >
              Request a free estimate
            </Link>
            <Link
              href="/our-service-areas"
              className="inline-flex rounded-xl border border-brand-steel/20 px-8 py-3.5 text-sm font-bold text-brand-navy hover:border-brand-gold/50"
            >
              Our service areas
            </Link>
          </div>
        </div>
      </section>

      <CTASection />

      <section className="bg-white py-14 lg:py-20">
        <div className="mx-auto max-w-3xl px-4 text-center sm:px-6 lg:px-8">
          <p className="text-sm text-brand-steel">
            License #{COMPANY.license} ·{" "}
            <a href={`mailto:${COMPANY.email}`} className="font-semibold text-brand-navy hover:underline">
              {COMPANY.email}
            </a>
          </p>
        </div>
      </section>
    </SiteShell>
  );
}
