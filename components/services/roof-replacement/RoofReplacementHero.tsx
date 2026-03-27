"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { roofReplacementHero } from "@/lib/roof-replacement-content";

export function RoofReplacementHero() {
  const [show, setShow] = useState(false);
  useEffect(() => {
    const t = requestAnimationFrame(() => setShow(true));
    return () => cancelAnimationFrame(t);
  }, []);

  return (
    <section className="relative min-h-[min(70vh,40rem)] overflow-hidden pt-[4.5rem] sm:pt-20">
      {/* Blueprint-style grid background */}
      <div className="absolute inset-0 bg-[#152a45]" aria-hidden />
      <div
        className="absolute inset-0 opacity-[0.35]"
        style={{
          backgroundImage: `linear-gradient(rgba(255,255,255,0.08) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.08) 1px, transparent 1px)`,
          backgroundSize: "28px 28px",
        }}
        aria-hidden
      />
      <div className="absolute inset-0 bg-gradient-to-br from-brand-navy/95 via-[#152a45]/92 to-brand-slate/95" aria-hidden />
      <div className="pointer-events-none absolute -left-20 top-20 h-72 w-72 rounded-full bg-brand-sky/15 blur-3xl" aria-hidden />
      <div className="pointer-events-none absolute -right-10 bottom-10 h-64 w-64 rounded-full bg-brand-gold/10 blur-3xl" aria-hidden />

      <div className="relative z-10 mx-auto flex min-h-[min(62vh,36rem)] max-w-7xl items-center px-4 py-14 sm:px-6 lg:px-8 lg:py-20">
        <div
          className={`max-w-3xl rounded-2xl border border-white/20 bg-white/10 p-8 shadow-[0_25px_80px_-20px_rgba(0,0,0,0.45)] backdrop-blur-xl transition-all duration-700 sm:p-10 lg:p-12 ${
            show ? "translate-y-0 opacity-100" : "translate-y-6 opacity-0"
          }`}
        >
          <p className="text-xs font-bold uppercase tracking-[0.22em] text-brand-gold-light sm:text-sm">
            {roofReplacementHero.label}
          </p>
          <h1 className="mt-4 font-display text-3xl font-bold leading-[1.1] text-white sm:text-4xl lg:text-5xl">
            {roofReplacementHero.headline}
          </h1>
          <p className="mt-6 text-base leading-relaxed text-white/90 sm:text-lg">{roofReplacementHero.description}</p>
          <div className="mt-10">
            <Link
              href="#roof-replacement-estimate"
              className="inline-flex min-h-[52px] items-center justify-center rounded-xl bg-brand-gold px-8 text-base font-bold text-brand-navy shadow-lg transition hover:bg-brand-gold-light hover:shadow-xl"
            >
              {roofReplacementHero.primaryCta}
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
