import Link from "next/link";
import type { CountyPageConfig } from "@/lib/county-pages";
import { COMPANY, OFFICES, REVIEW_STATS, SAMPLE_REVIEWS } from "@/lib/constants";
import { ScrollReveal } from "@/components/ScrollReveal";
import { SafeImage } from "@/components/SafeImage";
import { EstimateForm } from "@/components/EstimateForm";
import { CTASection } from "@/components/CTASection";
import { CountyServiceIcon } from "@/components/county/CountyServiceIcons";
import { CountyWhyIcon } from "@/components/county/CountyWhyIcons";

const mapBase = (q: string) =>
  `https://maps.google.com/maps?q=${q}&hl=en&z=12&ie=UTF8&iwloc=&output=embed`;

function StarRow() {
  return (
    <div className="flex gap-0.5 text-brand-gold" aria-hidden>
      {Array.from({ length: 5 }).map((_, i) => (
        <svg key={i} className="h-4 w-4 fill-current" viewBox="0 0 20 20">
          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
        </svg>
      ))}
    </div>
  );
}

function QuoteIcon() {
  return (
    <svg className="h-9 w-9 text-brand-gold/35" fill="currentColor" viewBox="0 0 24 24" aria-hidden>
      <path d="M4.583 17.321C3.553 16.227 3 15 3 13.011c0-3.5 2.457-6.637 6.03-8.188l.893 1.378c-3.335 1.804-3.987 4.145-4.247 5.621.537-.278 1.24-.375 1.929-.311 1.804.167 3.226 1.648 3.226 3.489a3.5 3.5 0 01-3.5 3.5c-1.073 0-2.099-.49-2.748-1.179zm10 0C13.553 16.227 13 15 13 13.011c0-3.5 2.457-6.637 6.03-8.188l.893 1.378c-3.335 1.804-3.987 4.145-4.247 5.621.537-.278 1.24-.375 1.929-.311 1.804.167 3.226 1.648 3.226 3.489a3.5 3.5 0 01-3.5 3.5c-1.073 0-2.099-.49-2.748-1.179z" />
    </svg>
  );
}

export function CountyLandingTemplate({ county }: { county: CountyPageConfig }) {
  const tel = COMPANY.tel[county.phoneKey];
  const phone = COMPANY.phones[county.phoneKey];
  const phoneDisplay = COMPANY.phonesDisplay[county.phoneKey];
  const office = OFFICES.find((o) => o.phoneKey === county.phoneKey);
  const countyNameShort = county.eyebrow.replace(", FL", "");

  return (
    <>
      {/* Hero — strong overlay, brand + conversion headline */}
      <section className="relative min-h-[min(62vh,34rem)] overflow-hidden pt-[4.5rem] sm:min-h-[min(58vh,36rem)] sm:pt-20">
        <SafeImage
          src={county.heroImage}
          alt={county.heroImageAlt}
          fill
          priority
          className="object-cover object-center"
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-black/55" aria-hidden />
        <div
          className="absolute inset-0 bg-gradient-to-br from-brand-navy/[0.94] via-brand-navy/80 to-brand-slate/[0.88]"
          aria-hidden
        />
        <div className="relative z-10 mx-auto max-w-7xl px-4 pb-14 pt-10 sm:px-6 lg:px-8 lg:pb-16 lg:pt-14">
          <p className="text-[11px] font-bold uppercase tracking-[0.22em] text-brand-gold-light sm:text-xs">
            {COMPANY.name}
          </p>
          <p className="mt-4 text-xs font-bold uppercase tracking-[0.2em] text-white/80 sm:text-sm">{county.eyebrow}</p>
          <h1 className="mt-3 max-w-4xl font-display text-[1.75rem] font-bold leading-[1.1] text-white sm:text-4xl lg:text-[2.65rem] lg:leading-[1.08]">
            {county.heroHeadline}
          </h1>
          <p className="mt-5 max-w-2xl text-base leading-relaxed text-white/92 sm:text-lg">{county.heroSubtext}</p>

          <div className="mt-9 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
            <a
              href={tel}
              className="inline-flex min-h-[52px] min-w-[11rem] items-center justify-center rounded-xl bg-brand-gold px-8 py-3.5 text-base font-bold text-brand-navy shadow-[0_14px_44px_-12px_rgba(201,162,39,0.55)] transition hover:bg-brand-gold-light"
            >
              Call {phoneDisplay}
            </a>
            <Link
              href="#estimate"
              className="inline-flex min-h-[52px] min-w-[11rem] items-center justify-center rounded-xl border-2 border-white/40 bg-white/10 px-8 py-3.5 text-base font-bold text-white backdrop-blur-md transition hover:bg-white/18"
            >
              Get free estimate
            </Link>
          </div>

          <div className="mt-10 flex flex-wrap items-center gap-6 border-t border-white/20 pt-8 sm:gap-10">
            <div className="flex items-center gap-3">
              <StarRow />
              <div>
                <p className="text-sm font-bold text-white">{REVIEW_STATS.rating}</p>
                <p className="text-xs text-white/65">{REVIEW_STATS.count}+ reviews</p>
              </div>
            </div>
            <div className="hidden h-10 w-px bg-white/25 sm:block" aria-hidden />
            <div className="flex flex-wrap gap-8">
              {county.quickStats.map((s) => (
                <div key={s.label}>
                  <p className="text-[10px] font-bold uppercase tracking-wider text-white/45">{s.label}</p>
                  <p className="mt-0.5 text-sm font-semibold tabular-nums text-white">{s.value}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Section 1 — Intro: short copy, bullets, callout, CTA */}
      <section className="section-y border-b border-brand-steel/10 bg-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-3xl text-center lg:mx-0 lg:max-w-none lg:text-left">
            <ScrollReveal>
              <p className="text-sm font-bold uppercase tracking-widest text-brand-gold">Why homeowners choose us</p>
              <h2 className="mt-2 font-display text-2xl font-bold text-brand-navy sm:text-3xl">
                Roofing in {countyNameShort}
              </h2>
              <p className="mx-auto mt-4 max-w-2xl text-base leading-relaxed text-brand-steel lg:mx-0 lg:text-lg">
                {county.introShort}
              </p>
            </ScrollReveal>
          </div>

          <div className="mt-10 grid gap-8 lg:grid-cols-12 lg:gap-12">
            <ScrollReveal className="lg:col-span-6">
              <ul className="space-y-3">
                {county.trustBullets.map((line) => (
                  <li key={line} className="flex gap-3 text-left text-brand-navy">
                    <span
                      className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-brand-navy text-xs font-bold text-brand-gold-light"
                      aria-hidden
                    >
                      ✓
                    </span>
                    <span className="font-medium leading-snug">{line}</span>
                  </li>
                ))}
              </ul>
              <Link
                href="#estimate"
                className="mt-8 inline-flex min-h-[48px] w-full items-center justify-center rounded-xl bg-brand-navy px-6 text-sm font-bold text-white shadow-md transition hover:bg-brand-slate sm:w-auto"
              >
                Get your free estimate
              </Link>
            </ScrollReveal>

            <ScrollReveal className="lg:col-span-6" delay={80}>
              <aside className="rounded-2xl border border-brand-gold/25 bg-gradient-to-br from-brand-cream to-white p-6 shadow-card sm:p-8">
                <h3 className="font-display text-lg font-bold text-brand-navy">{county.introCallout.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-brand-steel">{county.introCallout.body}</p>
                <a
                  href={tel}
                  className="mt-6 inline-flex min-h-[44px] w-full items-center justify-center rounded-xl border-2 border-brand-navy/15 bg-white text-sm font-bold text-brand-navy transition hover:border-brand-gold/50"
                >
                  Call {phoneDisplay}
                </a>
              </aside>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* Section 2 — Services grid */}
      <section className="section-y bg-brand-cream">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <div>
              <p className="text-sm font-bold uppercase tracking-widest text-brand-gold">Services</p>
              <h2 className="mt-2 font-display text-2xl font-bold text-brand-navy sm:text-3xl">
                Complete roofing for {countyNameShort}
              </h2>
              <p className="mt-2 max-w-xl text-brand-steel">
                Installation, repair, maintenance, and storm response—backed by clear estimates and local crews.
              </p>
            </div>
            <div className="flex flex-wrap gap-2">
              <a
                href={tel}
                className="inline-flex min-h-[44px] items-center justify-center rounded-xl bg-brand-navy px-5 text-sm font-bold text-white shadow-md hover:bg-brand-slate"
              >
                Call now
              </a>
              <Link
                href="#estimate"
                className="inline-flex min-h-[44px] items-center justify-center rounded-xl border-2 border-brand-navy/20 bg-white px-5 text-sm font-bold text-brand-navy hover:border-brand-gold/45"
              >
                Request estimate
              </Link>
            </div>
          </div>

          <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {county.serviceCards.map((card) => (
              <article
                key={card.title}
                className="group flex flex-col rounded-2xl border border-brand-steel/10 bg-white p-6 shadow-card transition duration-200 hover:-translate-y-1 hover:border-brand-gold/35 hover:shadow-card-hover"
              >
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-brand-navy/[0.06] text-brand-navy transition group-hover:bg-brand-navy/10">
                  <CountyServiceIcon name={card.icon} />
                </div>
                <h3 className="mt-4 font-display text-lg font-bold text-brand-navy">{card.title}</h3>
                <p className="mt-2 flex-1 text-sm leading-relaxed text-brand-steel">{card.description}</p>
              </article>
            ))}
          </div>

          <details className="group mt-10 rounded-2xl border border-brand-steel/12 bg-white/80 p-5 shadow-sm open:border-brand-gold/30">
            <summary className="cursor-pointer list-none font-semibold text-brand-navy [&::-webkit-details-marker]:hidden">
              <span className="flex items-center justify-between gap-2">
                Complete service keywords (full list)
                <span className="text-brand-gold transition group-open:rotate-180">▼</span>
              </span>
            </summary>
            <ul className="mt-4 grid gap-2 sm:grid-cols-2">
              {county.serviceChecklist.map((item) => (
                <li key={item} className="flex gap-2 text-sm text-brand-steel">
                  <span className="text-brand-gold" aria-hidden>
                    ·
                  </span>
                  {item}
                </li>
              ))}
            </ul>
          </details>
        </div>
      </section>

      {/* Section 3 — Why choose us (5 icon grid) */}
      <section className="section-y bg-brand-navy text-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="text-center font-display text-2xl font-bold sm:text-3xl">{county.whyTitle}</h2>
          <ul className="mx-auto mt-12 grid max-w-6xl gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">
            {county.whyFeatureGrid.map((f) => (
              <li
                key={f.title}
                className="flex flex-col rounded-2xl border border-white/10 bg-white/[0.05] p-5 text-center transition hover:bg-white/[0.08] lg:text-left"
              >
                <div className="mx-auto flex h-11 w-11 items-center justify-center rounded-xl bg-white/10 lg:mx-0">
                  <CountyWhyIcon name={f.icon} />
                </div>
                <h3 className="mt-4 font-display text-base font-bold text-white">{f.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-white/80">{f.description}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Section 4 — Service areas */}
      <section className="section-y border-y border-brand-steel/10 bg-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="text-center font-display text-2xl font-bold text-brand-navy sm:text-3xl">
            {county.serviceAreaHeading}
          </h2>
          <p className="mx-auto mt-3 max-w-2xl text-center text-brand-steel">
            Roof repair, replacement, and storm restoration throughout {countyNameShort}—including the communities
            below.
          </p>
          <div className="mt-10 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {county.cities.map((city) => (
              <div
                key={city}
                className="flex items-center gap-3 rounded-xl border border-brand-steel/10 bg-brand-cream px-4 py-3.5 shadow-sm"
              >
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-brand-navy/10 text-brand-navy" aria-hidden>
                  <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                    <path strokeLinecap="round" strokeLinejoin="round" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                  </svg>
                </span>
                <span className="font-semibold text-brand-navy">{city}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Section 5 — Visual break */}
      <section className="relative min-h-[17rem] overflow-hidden sm:min-h-[20rem]">
        <SafeImage
          src={county.visualBreak.image}
          alt={county.visualBreak.imageAlt}
          fill
          className="object-cover object-center"
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-brand-navy/95 via-brand-navy/55 to-brand-navy/25" aria-hidden />
        <div className="relative z-10 flex min-h-[17rem] flex-col items-center justify-end px-4 pb-12 pt-16 text-center sm:min-h-[20rem] sm:pb-16">
          <ScrollReveal>
            <h2 className="max-w-2xl font-display text-2xl font-bold text-white sm:text-3xl md:text-4xl">
              {county.visualBreak.headline}
            </h2>
            <p className="mt-3 max-w-xl text-base text-white/88 sm:text-lg">{county.visualBreak.subtext}</p>
          </ScrollReveal>
        </div>
      </section>

      {/* Section 6 — Testimonials */}
      <section className="section-y bg-gradient-to-b from-brand-cream to-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <p className="text-sm font-bold uppercase tracking-widest text-brand-gold">Real homeowners</p>
            <div className="mt-3 flex justify-center">
              <StarRow />
            </div>
            <h2 className="mt-3 font-display text-2xl font-bold text-brand-navy sm:text-3xl">
              {REVIEW_STATS.rating} — {REVIEW_STATS.count}+ reviews
            </h2>
            <p className="mt-2 text-sm text-brand-steel">{REVIEW_STATS.summary}</p>
          </div>
          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {SAMPLE_REVIEWS.map((r) => (
              <blockquote
                key={r.name}
                className="relative flex h-full flex-col rounded-2xl border border-brand-steel/10 bg-white p-6 pt-10 shadow-card"
              >
                <div className="absolute left-6 top-4">
                  <QuoteIcon />
                </div>
                <p className="flex-1 text-sm leading-relaxed text-brand-steel">&ldquo;{r.quote}&rdquo;</p>
                <footer className="mt-5 border-t border-brand-steel/10 pt-4">
                  <cite className="not-italic font-semibold text-brand-navy">{r.name}</cite>
                  <p className="text-xs text-brand-steel">{r.location}</p>
                </footer>
              </blockquote>
            ))}
          </div>
        </div>
      </section>

      {/* Local SEO */}
      <section className="section-y border-t border-brand-steel/10 bg-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-10 lg:grid-cols-12 lg:gap-14">
            <div className="lg:col-span-7">
              <p className="text-sm font-bold uppercase tracking-widest text-brand-gold">{county.localSeo.eyebrow}</p>
              <h2 className="mt-2 font-display text-2xl font-bold text-brand-navy sm:text-3xl">{county.localSeo.title}</h2>
              <p className="mt-4 text-lg font-medium leading-relaxed text-brand-navy/90">{county.localSeo.lead}</p>
              <ul className="mt-6 space-y-3">
                {county.localSeo.bullets.map((b) => (
                  <li key={b} className="flex gap-3 text-brand-steel">
                    <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-brand-gold" aria-hidden />
                    <span className="leading-relaxed">{b}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="lg:col-span-5">
              <div className="rounded-2xl border border-brand-steel/12 bg-brand-cream p-6 shadow-card sm:p-8">
                <h3 className="font-display text-lg font-bold text-brand-navy">More local details</h3>
                <details className="group mt-4 border-t border-brand-steel/15 pt-4">
                  <summary className="cursor-pointer list-none font-semibold text-brand-navy [&::-webkit-details-marker]:hidden">
                    <span className="flex items-center justify-between gap-2">
                      {county.localSeo.moreLabel}
                      <span className="text-brand-gold transition group-open:rotate-180">▼</span>
                    </span>
                  </summary>
                  <div className="mt-4 space-y-4 text-sm leading-relaxed text-brand-steel">
                    {county.localSeo.expandedParagraphs.map((para) => (
                      <p key={para.slice(0, 48)}>{para}</p>
                    ))}
                  </div>
                </details>
                <Link
                  href="#estimate"
                  className="mt-6 inline-flex w-full min-h-[48px] items-center justify-center rounded-xl bg-brand-navy text-sm font-bold text-white transition hover:bg-brand-slate"
                >
                  Request your free estimate
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FAQs */}
      <section className="border-t border-brand-steel/10 bg-brand-cream py-14 lg:py-16">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
          <h2 className="text-center font-display text-2xl font-bold text-brand-navy sm:text-3xl">Common questions</h2>
          <p className="mt-2 text-center text-sm text-brand-steel">Roofing in {countyNameShort}.</p>
          <div className="mt-8 space-y-2">
            {county.faqs.map((faq) => (
              <details
                key={faq.q}
                className="group rounded-xl border border-brand-steel/12 bg-white shadow-sm open:border-brand-gold/35 open:shadow-md"
              >
                <summary className="cursor-pointer list-none px-4 py-4 font-semibold text-brand-navy sm:px-5 [&::-webkit-details-marker]:hidden">
                  <span className="flex items-start justify-between gap-3">
                    {faq.q}
                    <span className="mt-0.5 shrink-0 text-brand-gold transition group-open:rotate-180">▼</span>
                  </span>
                </summary>
                <div className="border-t border-brand-steel/10 px-4 pb-4 pt-0 text-sm leading-relaxed text-brand-steel sm:px-5">
                  <p className="pt-4">{faq.a}</p>
                </div>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* Blue Shield */}
      <section className="border-t border-brand-steel/10 bg-white py-12">
        <div className="mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8">
          <p className="text-xs font-bold uppercase tracking-widest text-brand-gold">Membership benefits</p>
          <h2 className="mt-2 font-display text-xl font-bold text-brand-navy sm:text-2xl">Maximize coverage with Blue Shield Loyalty</h2>
          <p className="mt-3 text-sm leading-relaxed text-brand-steel">
            Enhanced workmanship protection, annual inspections, priority storm response, and member savings—ask about
            enrollment on your next visit.
          </p>
          <Link
            href="/#blue-shield"
            className="mt-5 inline-flex min-h-[44px] items-center justify-center rounded-xl border-2 border-brand-navy/15 px-6 text-sm font-bold text-brand-navy transition hover:border-brand-gold/50"
          >
            View Blue Shield benefits
          </Link>
        </div>
      </section>

      <EstimateForm variant="county" countyLabel={countyNameShort} phoneKey={county.phoneKey} />

      {/* Section 8 — Closing CTA */}
      <section className="relative overflow-hidden border-y border-brand-gold/20 bg-gradient-to-r from-brand-navy via-brand-slate to-brand-navy py-14 text-white sm:py-16">
        <div className="pointer-events-none absolute inset-y-0 right-0 w-1/2 bg-[radial-gradient(circle_at_center,_rgba(201,162,39,0.12),_transparent_55%)]" aria-hidden />
        <div className="relative mx-auto max-w-4xl px-4 text-center sm:px-6">
          <h2 className="font-display text-2xl font-bold sm:text-3xl">
            Need roofing services in {countyNameShort}?
          </h2>
          <p className="mt-4 text-base text-white/88 sm:text-lg">
            Call today or request your free estimate—we&apos;re ready to help with repairs, replacement, and storm
            restoration.
          </p>
          <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <a
              href={tel}
              className="inline-flex min-h-[52px] w-full max-w-xs items-center justify-center rounded-xl bg-brand-gold px-8 text-base font-bold text-brand-navy shadow-lg transition hover:bg-brand-gold-light sm:w-auto"
            >
              Call now
            </a>
            <Link
              href="#estimate"
              className="inline-flex min-h-[52px] w-full max-w-xs items-center justify-center rounded-xl border-2 border-white/35 px-8 text-base font-bold text-white transition hover:bg-white/10 sm:w-auto"
            >
              Get estimate
            </Link>
          </div>
        </div>
      </section>

      {/* Map */}
      <section className="section-y bg-brand-cream">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-10 lg:grid-cols-2 lg:items-stretch lg:gap-12">
            <div className="flex flex-col justify-center">
              <p className="text-sm font-bold uppercase tracking-widest text-brand-gold">Local office</p>
              <h2 className="mt-2 font-display text-2xl font-bold text-brand-navy">Map & directions</h2>
              {office && (
                <div className="mt-6 rounded-2xl border border-brand-steel/12 bg-white p-6 shadow-card">
                  <p className="font-display text-lg font-bold text-brand-navy">{office.label}</p>
                  <p className="mt-2 text-sm leading-relaxed text-brand-steel">
                    {office.address}
                    <br />
                    {office.city}
                  </p>
                  <a href={tel} className="mt-4 inline-flex items-center gap-2 text-base font-bold text-brand-navy hover:text-brand-gold">
                    <span
                      className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-brand-navy/8 text-brand-gold"
                      aria-hidden
                    >
                      <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"
                        />
                      </svg>
                    </span>
                    {phone}
                  </a>
                </div>
              )}
            </div>
            <div className="overflow-hidden rounded-2xl border border-brand-steel/15 bg-white shadow-[0_24px_60px_-24px_rgba(15,23,42,0.35)]">
              <div className="relative aspect-[4/3] w-full min-h-[240px] bg-brand-slate/10 sm:aspect-[16/11]">
                <iframe
                  title={`Map of ${county.metaTitle}`}
                  src={mapBase(county.mapEmbedQuery)}
                  className="absolute inset-0 h-full w-full border-0"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      <CTASection phoneKey={county.phoneKey} />
    </>
  );
}
