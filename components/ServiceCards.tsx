import Link from "next/link";
import { ScrollReveal } from "@/components/ScrollReveal";
import { SITE } from "@/lib/site-content";

const blocks = [
  {
    title: "Residential",
    desc: SITE.services.residential.summary,
    href: "/residential",
    accent: "from-sky-500/20 to-brand-navy/5",
    icon: (
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth={1.5}
        d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6"
      />
    ),
  },
  {
    title: "Commercial",
    desc: SITE.services.commercial.summary,
    href: "/commercial",
    accent: "from-amber-500/20 to-brand-navy/5",
    icon: (
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth={1.5}
        d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4"
      />
    ),
  },
  {
    title: "Storm damage",
    desc: "Fast help when hail or wind hits—with documentation, insurance-friendly estimates, and emergency tarping when you need it most.",
    href: "/storm-damage",
    accent: "from-red-500/15 to-brand-navy/5",
    icon: (
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth={1.5}
        d="M13 10V3L4 14h7v7l9-11h-7z"
      />
    ),
  },
];

export function ServiceCards() {
  return (
    <section id="services" className="section-y scroll-mt-24 bg-brand-cream">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <ScrollReveal>
          <div className="mx-auto max-w-3xl text-center">
            <p className="text-sm font-bold uppercase tracking-widest text-brand-gold">Our services</p>
            <h2 className="mt-2 font-display text-3xl font-bold text-brand-navy sm:text-4xl">
              Roofing solutions for homes & businesses
            </h2>
            <p className="mt-4 text-lg text-brand-steel">
              Explore residential and commercial systems—then get a free estimate for your project.
            </p>
          </div>
        </ScrollReveal>

        <div className="mt-14 grid gap-8 lg:grid-cols-3">
          {blocks.map((b, i) => (
            <ScrollReveal key={b.title} delay={i * 80}>
              <article className="group flex h-full flex-col rounded-2xl bg-white p-8 shadow-card transition duration-300 hover:-translate-y-1 hover:shadow-card-hover">
                <div
                  className={`mb-6 inline-flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br ${b.accent} text-brand-navy ring-1 ring-brand-steel/10`}
                >
                  <svg className="h-7 w-7" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    {b.icon}
                  </svg>
                </div>
                <h3 className="font-display text-xl font-bold text-brand-navy">{b.title}</h3>
                <p className="mt-3 flex-1 text-brand-steel">{b.desc}</p>
                <div className="mt-8 flex flex-wrap gap-3 border-t border-brand-steel/10 pt-6">
                  <Link
                    href={b.href}
                    className="inline-flex flex-1 items-center justify-center rounded-xl bg-brand-navy px-4 py-3 text-center text-sm font-bold text-white transition hover:bg-brand-slate"
                  >
                    Learn more
                  </Link>
                  <Link
                    href="/free-estimate"
                    className="inline-flex flex-1 items-center justify-center rounded-xl border border-brand-steel/20 px-4 py-3 text-center text-sm font-bold text-brand-navy transition hover:border-brand-gold hover:bg-brand-gold/10"
                  >
                    Free estimate
                  </Link>
                </div>
              </article>
            </ScrollReveal>
          ))}
        </div>

        <ScrollReveal className="mt-14">
          <div className="rounded-2xl border border-brand-steel/10 bg-white/80 p-6 shadow-inner backdrop-blur sm:p-8">
            <p className="text-center text-sm font-bold uppercase tracking-widest text-brand-steel">
              Roofing experts
            </p>
            <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {SITE.specialtyLabels.map((h) => (
                <div
                  key={h.label}
                  className="rounded-xl bg-brand-cream px-4 py-4 text-center ring-1 ring-brand-steel/10 transition hover:ring-brand-gold/40"
                >
                  <p className="font-display text-lg font-semibold text-brand-navy">{h.label}</p>
                  <p className="mt-1 text-sm text-brand-steel">{h.detail}</p>
                </div>
              ))}
            </div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
