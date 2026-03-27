"use client";

import Link from "next/link";
import { COMPANY } from "@/lib/constants";
import { SITE } from "@/lib/site-content";
import { SafeImage } from "@/components/SafeImage";

/** Shingle roof & home — clear roofing subject, even lighting (no harsh glass reflections). */
const HERO_IMAGE =
  "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=2400&q=85";

export function Hero() {
  return (
    <section className="relative min-h-[min(88dvh,52rem)] overflow-hidden pt-[4.5rem] sm:pt-20">
      <SafeImage
        src={HERO_IMAGE}
        alt="Residential home with architectural shingle roof"
        fill
        priority
        className="object-cover"
        sizes="100vw"
      />
      <div className="absolute inset-0 bg-gradient-to-b from-brand-navy/90 via-brand-navy/80 to-brand-navy/94" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-brand-sky/18 via-transparent to-transparent" />
      <div
        className="absolute inset-0 bg-gradient-to-r from-brand-navy/55 via-transparent to-transparent sm:from-brand-navy/40"
        aria-hidden
      />

      <div className="relative z-10 mx-auto flex max-w-7xl flex-col justify-center px-4 pb-14 pt-8 sm:px-6 lg:px-8 lg:pb-20 lg:pt-12">
        <div className="max-w-3xl animate-fade-in">
          <h1 className="font-display text-4xl font-bold leading-[1.1] tracking-tight text-white sm:text-5xl lg:text-6xl">
            {SITE.hero.headline}
          </h1>
          <p className="mt-6 max-w-2xl text-base leading-relaxed text-white/95 sm:text-lg lg:text-xl">
            {SITE.hero.supporting}
          </p>
          <p className="mt-4 max-w-2xl text-sm leading-relaxed text-white/85 sm:text-base">
            {SITE.hero.supportingSchedule}
          </p>
          <div className="mt-10 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center sm:gap-4">
            <Link
              href="/free-estimate"
              className="inline-flex min-h-[48px] items-center justify-center rounded-xl bg-brand-gold px-8 py-3.5 text-base font-bold text-brand-navy shadow-[0_12px_40px_-12px_rgba(201,162,39,0.55)] transition hover:bg-brand-gold-light hover:shadow-[0_14px_44px_-10px_rgba(201,162,39,0.65)]"
            >
              {SITE.hero.primaryCta}
            </Link>
            <a
              href={COMPANY.tel.main}
              className="inline-flex min-h-[48px] items-center justify-center rounded-xl bg-white px-8 py-3.5 text-base font-bold text-brand-navy shadow-[0_8px_24px_-4px_rgba(0,0,0,0.35)] ring-2 ring-brand-navy/10 transition hover:bg-brand-cream hover:ring-brand-gold/50"
            >
              {SITE.hero.secondaryCta} · {COMPANY.phonesDisplay.main}
            </a>
          </div>
        </div>

        <div className="mt-8 grid gap-2.5 border-t border-white/15 pt-8 sm:grid-cols-2 lg:mt-10 lg:grid-cols-4 lg:gap-3">
          {SITE.trustChips.map((text) => (
            <div
              key={text}
              className="flex items-center gap-3 rounded-xl bg-white/[0.06] px-3 py-3 backdrop-blur-md ring-1 ring-white/10 sm:px-4"
            >
              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-brand-gold/22 text-brand-gold-light">
                <svg className="h-4 w-4" fill="currentColor" viewBox="0 0 20 20" aria-hidden>
                  <path
                    fillRule="evenodd"
                    d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                    clipRule="evenodd"
                  />
                </svg>
              </span>
              <span className="text-[13px] font-medium leading-snug text-white/95">{text}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
