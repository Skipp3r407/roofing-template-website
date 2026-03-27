import Link from "next/link";
import { SafeImage } from "@/components/SafeImage";
import { ScrollReveal } from "@/components/ScrollReveal";
import { COMPANY } from "@/lib/constants";
import {
  roofReplacementFinal,
  roofReplacementInspection,
  roofReplacementInsurance,
  roofReplacementMidCta,
  roofReplacementStorm,
  roofReplacementTrust,
  roofReplacementValue,
  roofReplacementWarranties,
} from "@/lib/roof-replacement-content";
import { RoofReplacementAccordion } from "@/components/services/roof-replacement/RoofReplacementAccordion";
import { RoofReplacementHero } from "@/components/services/roof-replacement/RoofReplacementHero";
import { RoofReplacementLeadForm } from "@/components/services/roof-replacement/RoofReplacementLeadForm";

const IMG_VALUE =
  "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1400&q=85";
const IMG_STORM =
  "https://images.unsplash.com/photo-1632759145351-265297988b91?auto=format&fit=crop&w=1400&q=85";
const IMG_FINAL =
  "https://images.unsplash.com/photo-1600585154526-990dced4db0d?auto=format&fit=crop&w=2400&q=85";

function TrustBulletIcon({ index }: { index: number }) {
  const paths = [
    "M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z",
    "M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4",
    "M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z",
    "M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z M15 11a3 3 0 11-6 0 3 3 0 016 0z",
    "M13 10V3L4 14h7v7l9-11h-7z",
    "M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z",
  ];
  const d = paths[index % paths.length];
  return (
    <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.75} aria-hidden>
      <path strokeLinecap="round" strokeLinejoin="round" d={d} />
    </svg>
  );
}

export function RoofReplacementLanding() {
  const insuranceParas = roofReplacementInsurance.body.split(/\n\n+/);

  return (
    <>
      <RoofReplacementHero />
      <RoofReplacementLeadForm />

      <section className="section-y border-b border-brand-steel/10 bg-gradient-to-b from-white to-brand-cream">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-12 lg:grid-cols-2 lg:gap-16">
            <ScrollReveal>
              <p className="text-sm font-bold uppercase tracking-widest text-brand-gold">Trust</p>
              <h2 className="mt-3 font-display text-2xl font-bold leading-tight text-brand-navy sm:text-3xl lg:text-[2rem]">
                {roofReplacementTrust.title}
              </h2>
              <p className="mt-6 text-lg leading-relaxed text-brand-steel">{roofReplacementTrust.intro}</p>
              <Link
                href="/free-estimate"
                className="mt-8 inline-flex min-h-[52px] items-center justify-center rounded-xl bg-brand-navy px-8 text-base font-bold text-white shadow-md transition hover:bg-brand-slate hover:shadow-lg"
              >
                {roofReplacementTrust.cta}
              </Link>
            </ScrollReveal>
            <div className="grid gap-4 sm:grid-cols-2">
              {roofReplacementTrust.bullets.map((b, i) => (
                <ScrollReveal key={b} delay={i * 40}>
                  <div className="group h-full rounded-2xl border border-brand-steel/10 bg-white p-5 shadow-card transition duration-300 hover:-translate-y-1 hover:border-brand-gold/35 hover:shadow-[0_16px_40px_-12px_rgba(201,162,39,0.25)]">
                    <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-brand-navy/5 text-brand-navy transition group-hover:bg-brand-gold/15">
                      <TrustBulletIcon index={i} />
                    </div>
                    <p className="mt-3 text-sm font-bold text-brand-navy sm:text-base">{b}</p>
                  </div>
                </ScrollReveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="section-y border-b border-brand-steel/10 bg-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
            <ScrollReveal>
              <h2 className="font-display text-2xl font-bold text-brand-navy sm:text-3xl lg:text-4xl">
                {roofReplacementValue.title}
              </h2>
              <div className="mt-6 space-y-5 text-lg leading-relaxed text-brand-steel">
                {roofReplacementValue.paragraphs.map((p, i) => (
                  <p key={i}>{p}</p>
                ))}
              </div>
            </ScrollReveal>
            <ScrollReveal delay={80}>
              <div className="group relative aspect-[4/3] overflow-hidden rounded-2xl shadow-card ring-1 ring-brand-steel/10 lg:sticky lg:top-28">
                <SafeImage
                  src={IMG_VALUE}
                  alt="Quality roof replacement in Central Florida"
                  fill
                  className="object-cover transition duration-700 ease-out group-hover:scale-105"
                  sizes="(max-width: 1024px) 100vw, 50vw"
                />
                <div className="absolute inset-0 bg-gradient-to-tr from-brand-navy/25 to-transparent opacity-60 transition group-hover:opacity-40" />
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>

      <RoofReplacementAccordion />

      <section className="relative overflow-hidden border-b border-brand-steel/10 py-16 lg:py-20">
        <div
          className="absolute inset-0 bg-gradient-to-r from-brand-navy via-[#1e3a5f] to-brand-slate animate-cta-banner-bg"
          aria-hidden
        />
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_30%_0%,rgba(201,162,39,0.12),transparent_50%)]" aria-hidden />
        <div className="relative z-10 mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8">
          <ScrollReveal>
            <h2 className="font-display text-2xl font-bold text-white sm:text-3xl md:text-4xl">
              {roofReplacementMidCta.title}
            </h2>
            <p className="mt-6 text-lg leading-relaxed text-white/90">{roofReplacementMidCta.body}</p>
            <Link
              href="/free-estimate"
              className="mt-10 inline-flex min-h-[56px] items-center justify-center rounded-xl bg-brand-gold px-10 text-base font-bold text-brand-navy shadow-lg transition hover:bg-brand-gold-light"
            >
              {roofReplacementMidCta.button}
            </Link>
          </ScrollReveal>
        </div>
      </section>

      <section className="section-y border-b border-brand-steel/10 bg-brand-cream">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-10 lg:grid-cols-2 lg:items-center lg:gap-16">
            <ScrollReveal>
              <div className="relative aspect-[4/3] overflow-hidden rounded-2xl shadow-card ring-1 ring-brand-steel/10">
                <SafeImage
                  src={IMG_STORM}
                  alt="Storm damage roof assessment and replacement"
                  fill
                  className="object-cover"
                  sizes="(max-width: 1024px) 100vw, 50vw"
                />
                <div className="absolute inset-0 bg-gradient-to-r from-brand-navy/50 to-transparent" aria-hidden />
              </div>
            </ScrollReveal>
            <div>
              <ScrollReveal>
                <h2 className="font-display text-2xl font-bold text-brand-navy sm:text-3xl">
                  {roofReplacementStorm.titleLine1}
                </h2>
                <p className="mt-2 text-lg font-semibold text-brand-sky">{roofReplacementStorm.titleLine2}</p>
                <p className="mt-6 text-lg leading-relaxed text-brand-steel">{roofReplacementStorm.intro}</p>
              </ScrollReveal>
              <ScrollReveal delay={60}>
                <h3 className="mt-8 font-display text-xl font-bold text-brand-navy">{roofReplacementStorm.block1Title}</h3>
                <p className="mt-3 text-base leading-relaxed text-brand-steel">{roofReplacementStorm.block1}</p>
              </ScrollReveal>
              <ScrollReveal delay={100}>
                <h3 className="mt-8 font-display text-xl font-bold text-brand-navy">{roofReplacementStorm.block2Title}</h3>
                <p className="mt-3 text-base leading-relaxed text-brand-steel">{roofReplacementStorm.block2}</p>
              </ScrollReveal>
              <ScrollReveal delay={120}>
                <Link
                  href="/storm-damage/repair"
                  className="mt-8 inline-flex font-semibold text-brand-navy underline decoration-brand-gold/50 underline-offset-4 hover:text-brand-gold"
                >
                  Storm damage services →
                </Link>
              </ScrollReveal>
            </div>
          </div>
        </div>
      </section>

      <section className="section-y border-b border-brand-steel/10 bg-white">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
          <ScrollReveal>
            <h2 className="text-center font-display text-2xl font-bold text-brand-navy sm:text-3xl">
              {roofReplacementInspection.title}
            </h2>
            <div className="mt-8 space-y-5 text-lg leading-relaxed text-brand-steel">
              {roofReplacementInspection.intro.map((p, i) => (
                <p key={i}>{p}</p>
              ))}
            </div>
          </ScrollReveal>
          <ScrollReveal delay={80}>
            <h3 className="mt-10 font-display text-xl font-bold text-brand-navy">{roofReplacementInspection.subtitle}</h3>
            <p className="mt-4 text-lg leading-relaxed text-brand-steel">{roofReplacementInspection.closing}</p>
          </ScrollReveal>
        </div>
      </section>

      <section className="section-y border-b border-brand-steel/10 bg-gradient-to-b from-brand-cream to-white">
        <div className="mx-auto max-w-3xl px-4 text-center sm:px-6 lg:px-8">
          <ScrollReveal>
            <h2 className="font-display text-2xl font-bold text-brand-navy sm:text-3xl">{roofReplacementWarranties.title}</h2>
            <div className="mt-8 space-y-5 text-lg leading-relaxed text-brand-steel">
              {roofReplacementWarranties.paragraphs.map((p, i) => (
                <p key={i}>{p}</p>
              ))}
            </div>
            <Link
              href="/free-estimate"
              className="mt-10 inline-flex min-h-[52px] items-center justify-center rounded-xl bg-brand-navy px-8 text-base font-bold text-white shadow-md transition hover:bg-brand-slate"
            >
              {roofReplacementWarranties.cta}
            </Link>
          </ScrollReveal>
        </div>
      </section>

      <section className="section-y border-b border-brand-steel/10 bg-white">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
          <ScrollReveal>
            <h2 className="text-center font-display text-2xl font-bold text-brand-navy sm:text-3xl">
              {roofReplacementInsurance.title}
            </h2>
            <div className="mt-8 space-y-5 text-lg leading-relaxed text-brand-steel">
              {insuranceParas.map((p, i) => (
                <p key={i}>{p}</p>
              ))}
            </div>
            <p className="mt-8 text-center">
              <Link
                href="/storm-damage/hail-damage"
                className="font-semibold text-brand-navy underline decoration-brand-gold/45 underline-offset-4 hover:text-brand-gold"
              >
                Hail damage roof repair →
              </Link>
            </p>
          </ScrollReveal>
        </div>
      </section>

      <section className="relative min-h-[min(85vh,36rem)] overflow-hidden">
        <SafeImage
          src={IMG_FINAL}
          alt="Residential roof — Central Florida replacement projects"
          fill
          className="object-cover"
          sizes="100vw"
          priority={false}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-brand-navy/92 via-brand-navy/88 to-brand-slate/93" aria-hidden />
        <div className="relative z-10 mx-auto flex min-h-[min(85vh,36rem)] max-w-4xl flex-col items-center justify-center px-4 py-20 text-center sm:px-6 lg:px-8">
          <ScrollReveal>
            <h2 className="font-display text-2xl font-bold leading-tight text-white sm:text-3xl lg:text-4xl">
              {roofReplacementFinal.title}
            </h2>
            <p className="mt-8 text-lg leading-relaxed text-white/90">{roofReplacementFinal.body}</p>
            <p className="mt-6 text-lg font-semibold text-brand-gold-light">{roofReplacementFinal.ctaLine}</p>
            <Link
              href="/free-estimate"
              className="mt-10 inline-flex min-h-[56px] items-center justify-center rounded-xl bg-brand-gold px-10 text-base font-bold text-brand-navy shadow-lg transition hover:bg-brand-gold-light"
            >
              {roofReplacementFinal.button}
            </Link>
          </ScrollReveal>
        </div>
      </section>

      <section className="border-t border-brand-steel/10 bg-brand-cream py-10">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 px-4 sm:flex-row sm:px-6 lg:px-8">
          <Link href="/residential" className="font-semibold text-brand-navy hover:text-brand-gold">
            ← All residential services
          </Link>
          <a href={COMPANY.tel.main} className="font-bold text-brand-navy hover:text-brand-gold">
            Call {COMPANY.phonesDisplay.main}
          </a>
        </div>
      </section>
    </>
  );
}
