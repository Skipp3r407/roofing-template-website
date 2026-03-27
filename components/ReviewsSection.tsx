"use client";

import { useEffect, useState } from "react";
import { REVIEW_STATS, SAMPLE_REVIEWS } from "@/lib/constants";
import { ScrollReveal } from "@/components/ScrollReveal";

export function ReviewsSection() {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const t = setInterval(() => {
      setIndex((i) => (i + 1) % SAMPLE_REVIEWS.length);
    }, 6500);
    return () => clearInterval(t);
  }, []);

  return (
    <section id="reviews" className="section-y scroll-mt-24 bg-gradient-to-b from-brand-cream to-white">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-12 lg:items-start">
          <ScrollReveal className="lg:col-span-4">
            <p className="text-sm font-bold uppercase tracking-widest text-brand-gold">Customer reviews</p>
            <h2 className="mt-2 font-display text-3xl font-bold text-brand-navy">
              {REVIEW_STATS.rating} — {REVIEW_STATS.count}+ reviews
            </h2>
            <p className="mt-2 text-sm font-semibold text-brand-navy">See for yourself</p>
            <p className="mt-4 text-brand-steel">{REVIEW_STATS.summary}</p>
            <div className="mt-6 flex items-center gap-2">
              {[1, 2, 3, 4, 5].map((s) => (
                <span key={s} className="text-brand-gold" aria-hidden>
                  ★
                </span>
              ))}
              <span className="sr-only">Five star average</span>
            </div>
            <p className="mt-4 text-sm text-brand-steel">
              Structured for future Google review integration—swap in your live feed when ready.
            </p>
          </ScrollReveal>

          <div className="lg:col-span-8">
            <ScrollReveal>
              <div className="relative overflow-hidden rounded-2xl border border-brand-steel/10 bg-white p-8 shadow-card-hover">
                <div className="relative min-h-[220px]">
                  {SAMPLE_REVIEWS.map((r, i) => (
                    <blockquote
                      key={r.name}
                      className={`transition-opacity duration-500 ${
                        i === index
                          ? "relative opacity-100"
                          : "pointer-events-none absolute inset-0 opacity-0"
                      }`}
                      aria-hidden={i !== index}
                    >
                      <p className="text-lg leading-relaxed text-brand-navy">&ldquo;{r.quote}&rdquo;</p>
                      <footer className="mt-6 flex items-center gap-3">
                        <span className="flex h-10 w-10 items-center justify-center rounded-full bg-brand-navy text-sm font-bold text-white">
                          {r.name.charAt(0)}
                        </span>
                        <div>
                          <cite className="not-italic font-semibold text-brand-navy">{r.name}</cite>
                          <p className="text-sm text-brand-steel">{r.location}</p>
                        </div>
                      </footer>
                    </blockquote>
                  ))}
                </div>
                <div className="mt-8 flex items-center justify-between gap-4 border-t border-brand-steel/10 pt-6">
                  <div className="flex gap-2">
                    {SAMPLE_REVIEWS.map((_, i) => (
                      <button
                        key={i}
                        type="button"
                        onClick={() => setIndex(i)}
                        className={`h-2.5 rounded-full transition-all ${
                          i === index ? "w-8 bg-brand-gold" : "w-2.5 bg-brand-steel/25 hover:bg-brand-steel/40"
                        }`}
                        aria-label={`Show review ${i + 1}`}
                        aria-current={i === index}
                      />
                    ))}
                  </div>
                  <span className="text-xs font-medium uppercase tracking-wider text-brand-steel">
                    Google-style testimonials
                  </span>
                </div>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </div>
    </section>
  );
}
