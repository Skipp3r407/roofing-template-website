import Link from "next/link";
import { ScrollReveal } from "@/components/ScrollReveal";
import { SITE } from "@/lib/site-content";

export function LoyaltySection() {
  return (
    <section
      id="blue-shield"
      className="section-y relative scroll-mt-24 overflow-hidden bg-gradient-to-br from-slate-900 via-brand-navy to-slate-950 text-white"
    >
      <div className="pointer-events-none absolute -right-20 top-20 h-72 w-72 rounded-full bg-brand-sky/20 blur-3xl" />
      <div className="pointer-events-none absolute -left-20 bottom-10 h-72 w-72 rounded-full bg-brand-gold/10 blur-3xl" />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <ScrollReveal>
          <div className="mx-auto max-w-3xl text-center">
            <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-4 py-1.5 text-xs font-bold uppercase tracking-widest text-brand-gold-light">
              Blue Shield Loyalty
            </span>
            <h2 className="mt-4 font-display text-3xl font-bold sm:text-4xl">{SITE.blueShield.title}</h2>
            <p className="mt-4 text-lg leading-relaxed text-white/85">{SITE.blueShield.intro}</p>
          </div>
        </ScrollReveal>

        <div className="mt-14 grid gap-6 md:grid-cols-2">
          {SITE.blueShield.pillars.map((p, i) => (
            <ScrollReveal key={p.title} delay={i * 60}>
              <div className="h-full rounded-2xl border border-white/10 bg-white/5 p-6 backdrop-blur-sm transition hover:border-brand-gold/35 hover:bg-white/[0.07] sm:p-8">
                <div className="mb-4 flex h-10 w-10 items-center justify-center rounded-lg bg-brand-gold/20 text-brand-gold-light">
                  <svg className="h-5 w-5" fill="currentColor" viewBox="0 0 20 20" aria-hidden>
                    <path
                      fillRule="evenodd"
                      d="M6.267 3.455a3.066 3.066 0 001.745-.723 3.066 3.066 0 013.976 0 3.066 3.066 0 001.745.723 3.066 3.066 0 012.812 2.812c.051.643.304 1.254.723 1.745a3.066 3.066 0 010 3.976 3.066 3.066 0 00-.723 1.745 3.066 3.066 0 01-2.812 2.812 3.066 3.066 0 00-1.745.723 3.066 3.066 0 01-3.976 0 3.066 3.066 0 00-1.745-.723 3.066 3.066 0 01-2.812-2.812 3.066 3.066 0 00-.723-1.745 3.066 3.066 0 010-3.976 3.066 3.066 0 00.723-1.745 3.066 3.066 0 012.812-2.812zm7.44 5.252a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
                      clipRule="evenodd"
                    />
                  </svg>
                </div>
                <h3 className="font-display text-xl font-semibold">{p.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-white/78 sm:text-[15px]">{p.body}</p>
              </div>
            </ScrollReveal>
          ))}
        </div>

        <ScrollReveal className="mt-12 text-center">
          <Link
            href="/referral-program"
            className="inline-flex items-center justify-center rounded-xl border border-white/20 px-6 py-3 font-semibold text-white hover:bg-white/10"
          >
            Referral program details
          </Link>
        </ScrollReveal>
      </div>
    </section>
  );
}
