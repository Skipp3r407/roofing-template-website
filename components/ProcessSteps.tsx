import { ScrollReveal } from "@/components/ScrollReveal";
import { SITE } from "@/lib/site-content";

const nums = ["01", "02", "03"] as const;

export function ProcessSteps() {
  const steps = SITE.process.steps.map((s, i) => ({ ...s, n: nums[i] }));

  return (
    <section className="section-y bg-white">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <ScrollReveal>
          <div className="mx-auto max-w-3xl text-center">
            <p className="text-sm font-bold uppercase tracking-widest text-brand-gold">{SITE.process.sectionTitle}</p>
            <h2 className="mt-2 font-display text-3xl font-bold text-brand-navy sm:text-4xl">
              {SITE.process.sectionSubtitle}
            </h2>
          </div>
        </ScrollReveal>

        <div className="mt-14 grid gap-8 lg:grid-cols-3">
          {steps.map((s, i) => (
            <ScrollReveal key={s.n} delay={i * 90}>
              <div className="relative h-full rounded-2xl border border-brand-steel/10 bg-brand-cream p-8 shadow-card transition hover:-translate-y-1 hover:shadow-card-hover">
                <span className="font-display text-5xl font-bold text-brand-gold/30">{s.n}</span>
                <h3 className="mt-4 font-display text-xl font-bold text-brand-navy">{s.title}</h3>
                <p className="mt-3 text-brand-steel">{s.body}</p>
                <div className="mt-6 flex h-12 w-12 items-center justify-center rounded-xl bg-brand-navy text-brand-gold-light">
                  {i === 0 && (
                    <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                    </svg>
                  )}
                  {i === 1 && (
                    <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4" />
                    </svg>
                  )}
                  {i === 2 && (
                    <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                    </svg>
                  )}
                </div>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
