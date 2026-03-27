import Link from "next/link";
import { COMPANY } from "@/lib/constants";
import {
  roofRepairClosing,
  roofRepairHero,
  roofRepairServices,
  roofRepairServicesIntro,
  roofRepairWhyChoose,
  type RoofRepairServiceId,
} from "@/lib/roof-repair-content";
import { SafeImage } from "@/components/SafeImage";
import { ScrollReveal } from "@/components/ScrollReveal";

const HERO_BG =
  "https://images.unsplash.com/photo-1632759145351-265297988b91?auto=format&fit=crop&w=2400&q=85";

function ServiceIcon({ id }: { id: RoofRepairServiceId }) {
  const common = "h-7 w-7 stroke-[1.5]";
  switch (id) {
    case "leak":
      return (
        <svg className={common} fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden>
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M12 2.25c-1.5 4.5-6 8.25-6 12.75a6 6 0 1012 0c0-4.5-4.5-8.25-6-12.75z"
          />
        </svg>
      );
    case "storm":
      return (
        <svg className={common} fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden>
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M3 15a4 4 0 004 4h9a5 5 0 10-.1-9.999 5.002 5.002 0 10-9.78 2.096A4.001 4.001 0 003 15z"
          />
        </svg>
      );
    case "multi":
      return (
        <svg className={common} fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden>
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4"
          />
        </svg>
      );
    case "flat":
      return (
        <svg className={common} fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden>
          <path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16M4 18h7" />
        </svg>
      );
    case "inspection":
      return (
        <svg className={common} fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden>
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4"
          />
        </svg>
      );
    default:
      return null;
  }
}

export function RoofRepairLanding() {
  return (
    <>
      <section className="relative min-h-[min(52vh,32rem)] overflow-hidden pt-[4.5rem] sm:pt-20">
        <SafeImage
          src={HERO_BG}
          alt="Professional roof repair and inspection in Central Florida"
          fill
          priority
          className="object-cover object-[center_40%]"
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-black/50" aria-hidden />
        <div
          className="absolute inset-0 bg-gradient-to-br from-brand-navy/[0.92] via-brand-navy/78 to-brand-slate/88"
          aria-hidden
        />
        <div className="relative z-10 mx-auto max-w-7xl px-4 pb-14 pt-10 sm:px-6 lg:px-8 lg:pb-16 lg:pt-14">
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-brand-gold-light sm:text-sm">
            {roofRepairHero.eyebrow}
          </p>
          <h1 className="mt-3 max-w-4xl font-display text-3xl font-bold leading-[1.12] text-white sm:text-4xl lg:text-[2.65rem] lg:leading-tight">
            {roofRepairHero.headline}
          </h1>
          <p className="mt-6 max-w-3xl text-base leading-relaxed text-white/92 sm:text-lg">{roofRepairHero.body}</p>

          <p className="mt-6 text-sm font-medium text-white/75">
            Licensed & insured · Serving Central Florida · {COMPANY.license}
          </p>

          <div className="mt-10 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
            <Link
              href="/free-estimate"
              className="inline-flex min-h-[52px] items-center justify-center rounded-xl bg-brand-gold px-8 text-base font-bold text-brand-navy shadow-md transition hover:bg-brand-gold-light"
            >
              {roofRepairHero.primaryCta}
            </Link>
            <a
              href={COMPANY.tel.main}
              className="inline-flex min-h-[52px] items-center justify-center rounded-xl border-2 border-white/40 bg-white/10 px-8 text-base font-bold text-white backdrop-blur-sm transition hover:bg-white/18"
            >
              {roofRepairHero.secondaryCta} · {COMPANY.phonesDisplay.main}
            </a>
          </div>
        </div>
      </section>

      <section className="section-y border-b border-brand-steel/10 bg-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-3xl text-center lg:mx-0 lg:max-w-2xl lg:text-left">
            <ScrollReveal>
              <p className="text-sm font-bold uppercase tracking-widest text-brand-gold">What we fix</p>
              <h2 className="mt-2 font-display text-2xl font-bold leading-tight text-brand-navy sm:text-3xl lg:text-[2rem]">
                {roofRepairServicesIntro.heading}
              </h2>
              <p className="mt-4 text-lg leading-relaxed text-brand-steel">{roofRepairServicesIntro.subheading}</p>
            </ScrollReveal>
          </div>

          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:gap-8">
            {roofRepairServices.map((service, index) => (
              <ScrollReveal key={service.id}>
                <article
                  className={`group flex h-full flex-col rounded-2xl border border-brand-steel/10 bg-brand-cream/80 p-6 shadow-card transition hover:border-brand-gold/25 hover:shadow-card-hover sm:p-8 ${
                    index === roofRepairServices.length - 1 ? "sm:col-span-2 sm:mx-auto sm:max-w-3xl" : ""
                  }`}
                >
                  <div className="flex items-start gap-4">
                    <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-brand-navy text-brand-gold shadow-sm transition group-hover:bg-brand-slate">
                      <ServiceIcon id={service.id} />
                    </div>
                    <div className="min-w-0 flex-1">
                      <h3 className="font-display text-lg font-bold text-brand-navy sm:text-xl">{service.title}</h3>
                      <p className="mt-3 text-base leading-relaxed text-brand-steel">{service.body}</p>
                    </div>
                  </div>
                </article>
              </ScrollReveal>
            ))}
          </div>

          <div className="mt-12 flex flex-col items-center justify-center gap-4 border-t border-brand-steel/10 pt-10 sm:flex-row">
            <Link
              href="/free-estimate"
              className="inline-flex min-h-[52px] w-full items-center justify-center rounded-xl bg-brand-navy px-8 text-base font-bold text-white shadow-md transition hover:bg-brand-slate sm:w-auto"
            >
              {roofRepairServicesIntro.midCta}
            </Link>
            <Link
              href="/storm-damage/repair"
              className="text-center text-sm font-semibold text-brand-navy underline decoration-brand-gold/50 underline-offset-4 hover:text-brand-gold"
            >
              Storm damage resources →
            </Link>
          </div>
        </div>
      </section>

      <section className="relative overflow-hidden bg-brand-navy py-16 text-white lg:py-20">
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_20%_0%,rgba(201,162,39,0.12),transparent_50%)]" aria-hidden />
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-12 lg:grid-cols-12 lg:items-center lg:gap-16">
            <div className="lg:col-span-5">
              <ScrollReveal>
                <p className="text-sm font-bold uppercase tracking-widest text-brand-gold-light">Trust & locality</p>
                <h2 className="mt-3 font-display text-2xl font-bold leading-tight sm:text-3xl lg:text-[2rem]">
                  {roofRepairWhyChoose.heading}
                </h2>
                <p className="mt-4 text-base leading-relaxed text-white/80">{roofRepairWhyChoose.intro}</p>
              </ScrollReveal>
            </div>
            <div className="lg:col-span-7">
              {roofRepairWhyChoose.points.map((point) => (
                <ScrollReveal key={point.title}>
                  <div className="rounded-2xl border border-white/15 bg-white/[0.07] p-8 shadow-lg backdrop-blur-sm lg:p-10">
                    <div className="flex items-center gap-3">
                      <span
                        className="flex h-11 w-11 items-center justify-center rounded-xl bg-brand-gold/20 text-brand-gold"
                        aria-hidden
                      >
                        <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={1.5}
                            d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"
                          />
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={1.5}
                            d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"
                          />
                        </svg>
                      </span>
                      <h3 className="font-display text-xl font-bold text-white">{point.title}</h3>
                    </div>
                    <p className="mt-5 text-base leading-relaxed text-white/88">{point.body}</p>
                  </div>
                </ScrollReveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="section-y border-t border-brand-steel/10 bg-gradient-to-b from-brand-cream to-white">
        <div className="mx-auto max-w-3xl px-4 text-center sm:px-6 lg:px-8">
          <ScrollReveal>
            <h2 className="font-display text-2xl font-bold text-brand-navy sm:text-3xl">{roofRepairClosing.heading}</h2>
            <p className="mt-6 text-lg leading-relaxed text-brand-steel">{roofRepairClosing.body}</p>
          </ScrollReveal>
          <div className="mt-10 flex flex-col items-stretch justify-center gap-3 sm:flex-row sm:items-center">
            <Link
              href="/free-estimate"
              className="inline-flex min-h-[52px] items-center justify-center rounded-xl bg-brand-gold px-8 text-base font-bold text-brand-navy shadow-md transition hover:bg-brand-gold-light"
            >
              {roofRepairClosing.cta}
            </Link>
            <a
              href={COMPANY.tel.main}
              className="inline-flex min-h-[52px] items-center justify-center rounded-xl border-2 border-brand-navy/15 px-8 text-base font-bold text-brand-navy transition hover:border-brand-gold/50"
            >
              Call {COMPANY.phonesDisplay.main}
            </a>
          </div>
        </div>
      </section>

      <section className="border-t border-brand-steel/10 bg-white py-10">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 px-4 sm:flex-row sm:px-6 lg:px-8">
          <Link href="/residential" className="font-semibold text-brand-navy hover:text-brand-gold">
            ← All residential services
          </Link>
          <div className="flex flex-wrap items-center justify-center gap-4 text-sm text-brand-steel">
            <Link href="/financing" className="font-semibold text-brand-navy hover:text-brand-gold">
              Financing options
            </Link>
            <span className="hidden text-brand-steel/40 sm:inline" aria-hidden>
              |
            </span>
            <Link href="/free-estimate" className="font-semibold text-brand-navy hover:text-brand-gold">
              Free estimate
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
