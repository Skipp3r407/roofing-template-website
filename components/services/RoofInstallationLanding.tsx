import Link from "next/link";
import { COMPANY } from "@/lib/constants";
import {
  roofInstallAllTypes,
  roofInstallClosing,
  roofInstallDoneRight,
  roofInstallHero,
  roofInstallWeather,
  roofInstallWhyChoose,
  roofTypeSections,
} from "@/lib/roof-installation-content";
import { SafeImage } from "@/components/SafeImage";
import { ScrollReveal } from "@/components/ScrollReveal";

const HERO_BG =
  "https://images.unsplash.com/photo-1600585154526-990dced4db0d?auto=format&fit=crop&w=2400&q=85";

function ScheduleCta({ className = "" }: { className?: string }) {
  return (
    <Link
      href="/free-estimate"
      className={`inline-flex min-h-[52px] items-center justify-center rounded-xl bg-brand-gold px-8 text-base font-bold text-brand-navy shadow-md transition hover:bg-brand-gold-light ${className}`}
    >
      {roofInstallAllTypes.cta}
    </Link>
  );
}

function RequestEstimateCta({ className = "" }: { className?: string }) {
  return (
    <Link
      href="/free-estimate"
      className={`inline-flex min-h-[52px] items-center justify-center rounded-xl bg-brand-navy px-8 text-base font-bold text-white shadow-md transition hover:bg-brand-slate ${className}`}
    >
      {roofInstallHero.primaryCta}
    </Link>
  );
}

export function RoofInstallationLanding() {
  return (
    <>
      {/* Hero */}
      <section className="relative min-h-[min(58vh,34rem)] overflow-hidden pt-[4.5rem] sm:pt-20">
        <SafeImage
          src={HERO_BG}
          alt="Quality roof installation in Central Florida"
          fill
          priority
          className="object-cover object-center"
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-black/55" aria-hidden />
        <div className="absolute inset-0 bg-gradient-to-br from-brand-navy/[0.93] via-brand-navy/80 to-brand-slate/85" aria-hidden />
        <div className="relative z-10 mx-auto max-w-7xl px-4 pb-14 pt-10 sm:px-6 lg:px-8 lg:pb-16 lg:pt-14">
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-brand-gold-light sm:text-sm">
            {roofInstallHero.eyebrow}
          </p>
          <h1 className="mt-3 max-w-4xl font-display text-3xl font-bold leading-[1.15] text-white sm:text-4xl lg:text-5xl">
            {roofInstallHero.headline}
          </h1>
          <p className="mt-6 max-w-3xl text-base leading-relaxed text-white/92 sm:text-lg">{roofInstallHero.body}</p>

          <div className="mt-10 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
            <RequestEstimateCta />
            <a
              href={COMPANY.tel.main}
              className="inline-flex min-h-[52px] items-center justify-center rounded-xl border-2 border-white/40 bg-white/10 px-8 text-base font-bold text-white backdrop-blur-sm transition hover:bg-white/18"
            >
              Call {COMPANY.phonesDisplay.main}
            </a>
          </div>
        </div>
      </section>

      {/* Why choose */}
      <section className="section-y border-b border-brand-steel/10 bg-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <ScrollReveal>
            <h2 className="font-display text-2xl font-bold leading-tight text-brand-navy sm:text-3xl lg:text-[2rem]">
              {roofInstallWhyChoose.heading}
            </h2>
            <p className="mt-6 max-w-3xl text-lg leading-relaxed text-brand-steel">{roofInstallWhyChoose.intro}</p>
            <ul className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {roofInstallWhyChoose.bullets.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-3 rounded-xl border border-brand-steel/10 bg-brand-cream px-4 py-3 text-sm font-semibold text-brand-navy shadow-sm"
                >
                  <span className="mt-0.5 text-brand-gold" aria-hidden>
                    ✓
                  </span>
                  {item}
                </li>
              ))}
            </ul>
          </ScrollReveal>
          <div className="mt-10 flex flex-wrap gap-3">
            <RequestEstimateCta />
            <a
              href={COMPANY.tel.main}
              className="inline-flex min-h-[52px] items-center justify-center rounded-xl border-2 border-brand-navy/15 px-8 text-base font-bold text-brand-navy transition hover:border-brand-gold/45"
            >
              Call {COMPANY.phonesDisplay.main}
            </a>
          </div>
        </div>
      </section>

      {/* Weather confidence */}
      <section className="section-y bg-brand-cream">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
          <ScrollReveal>
            <h2 className="font-display text-2xl font-bold text-brand-navy sm:text-3xl">{roofInstallWeather.heading}</h2>
            <div className="mt-6 space-y-5 text-lg leading-relaxed text-brand-steel">
              {roofInstallWeather.paragraphs.map((p, i) => (
                <p key={i}>{p}</p>
              ))}
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* All roof types intro */}
      <section className="border-b border-brand-steel/10 bg-white py-12 lg:py-16">
        <div className="mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8">
          <h2 className="font-display text-2xl font-bold text-brand-navy sm:text-3xl">{roofInstallAllTypes.heading}</h2>
          <div className="mt-8 flex justify-center">
            <ScheduleCta />
          </div>
        </div>
      </section>

      {/* Service types */}
      {roofTypeSections.map((roof, index) => (
        <section
          key={roof.id}
          id={roof.id}
          className={`scroll-mt-28 border-b border-brand-steel/10 py-14 lg:py-20 ${index % 2 === 0 ? "bg-brand-cream" : "bg-white"}`}
        >
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <ScrollReveal>
              <h2 className="font-display text-2xl font-bold text-brand-navy sm:text-3xl">{roof.title}</h2>
            </ScrollReveal>

            <div className="mt-8 grid gap-10 lg:grid-cols-2 lg:items-center lg:gap-14">
              <div className={index % 2 === 1 ? "lg:order-2" : ""}>
                <div className="space-y-5 text-lg leading-relaxed text-brand-steel">
                  {roof.paragraphs.map((p, i) => (
                    <p key={i}>{p}</p>
                  ))}
                </div>
                <div className="mt-8">
                  <ScheduleCta />
                </div>
              </div>
              <div
                className={`relative aspect-[4/3] overflow-hidden rounded-2xl border border-brand-steel/10 shadow-card ${index % 2 === 1 ? "lg:order-1" : ""}`}
              >
                <SafeImage
                  src={roof.image}
                  alt={roof.imageAlt}
                  fill
                  className="object-cover"
                  sizes="(max-width: 1024px) 100vw, 50vw"
                />
              </div>
            </div>
          </div>
        </section>
      ))}

      {/* Done right + financing */}
      <section className="section-y bg-brand-navy text-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <ScrollReveal>
            <h2 className="text-center font-display text-2xl font-bold sm:text-3xl md:text-4xl">
              {roofInstallDoneRight.heading}
            </h2>
          </ScrollReveal>
          <div className="mt-12 grid gap-8 md:grid-cols-3">
            {roofInstallDoneRight.blocks.map((block) => (
              <ScrollReveal key={block.title}>
                <article className="h-full rounded-2xl border border-white/10 bg-white/[0.06] p-6 lg:p-8">
                  <h3 className="font-display text-xl font-bold text-white">{block.title}</h3>
                  <div className="mt-4 space-y-3 text-sm leading-relaxed text-white/85">
                    {block.paragraphs.map((p, i) => (
                      <p key={i}>{p}</p>
                    ))}
                  </div>
                </article>
              </ScrollReveal>
            ))}
          </div>
          <div className="mt-12 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <Link
              href="/financing"
              className="inline-flex min-h-[52px] items-center justify-center rounded-xl bg-brand-gold px-8 text-base font-bold text-brand-navy shadow-lg transition hover:bg-brand-gold-light"
            >
              {roofInstallDoneRight.financingCta}
            </Link>
            <ScheduleCta className="!bg-white !text-brand-navy hover:!bg-brand-cream" />
          </div>
        </div>
      </section>

      {/* Closing */}
      <section className="section-y border-t border-brand-steel/10 bg-white">
        <div className="mx-auto max-w-3xl px-4 text-center sm:px-6 lg:px-8">
          <h2 className="font-display text-2xl font-bold text-brand-navy sm:text-3xl">{roofInstallClosing.heading}</h2>
          <p className="mt-6 text-lg leading-relaxed text-brand-steel">{roofInstallClosing.body}</p>
          <div className="mt-10 flex justify-center">
            <ScheduleCta />
          </div>
        </div>
      </section>

      {/* Bottom nav */}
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
