import { CERTIFICATION_ITEMS } from "@/lib/constants";
import { ScrollReveal } from "@/components/ScrollReveal";

export function CertificationsSection() {
  return (
    <section className="section-y border-y border-brand-steel/10 bg-gradient-to-b from-white to-brand-cream/80">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <ScrollReveal>
          <div className="mx-auto max-w-3xl text-center">
            <h2 className="font-display text-2xl font-bold tracking-tight text-brand-navy sm:text-3xl md:text-4xl">
              Industry certifications & partners
            </h2>
            <p className="mt-3 text-base text-brand-steel sm:text-lg">
              We invest in training and manufacturer relationships—so your roof is installed to spec
              and backed by programs homeowners recognize.
            </p>
          </div>
        </ScrollReveal>

        <div className="mt-12 grid gap-3 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {CERTIFICATION_ITEMS.map((item, i) => (
            <ScrollReveal key={item.title} delay={(i % 4) * 45}>
              <div className="group flex h-full min-h-[6.25rem] flex-col justify-center rounded-xl border border-brand-steel/10 bg-white px-4 py-4 shadow-sm transition duration-300 hover:-translate-y-0.5 hover:border-brand-gold/35 hover:shadow-md">
                <p className="text-center font-display text-sm font-bold leading-snug text-brand-navy sm:text-[15px]">
                  {item.title}
                </p>
                <p className="mt-1.5 text-center text-xs leading-snug text-brand-steel group-hover:text-brand-slate">
                  {item.subtitle}
                </p>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
