import Link from "next/link";
import { ScrollReveal } from "@/components/ScrollReveal";
import { SITE } from "@/lib/site-content";

export function ChooseBestSection() {
  return (
    <section className="section-y bg-brand-navy text-white">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-12 lg:items-start lg:gap-16">
          <ScrollReveal className="lg:col-span-7">
            <p className="text-sm font-bold uppercase tracking-widest text-brand-gold-light">
              {SITE.chooseBest.eyebrow}
            </p>
            <h2 className="mt-2 font-display text-3xl font-bold sm:text-4xl">{SITE.chooseBest.title}</h2>
            <p className="mt-6 text-lg leading-relaxed text-white/90">{SITE.chooseBest.body}</p>
          </ScrollReveal>
          <ScrollReveal className="lg:col-span-5" delay={80}>
            <div className="rounded-2xl border border-white/10 bg-white/5 p-8 backdrop-blur-md ring-1 ring-white/10">
              <p className="text-sm font-semibold text-white/90">Ready to get started?</p>
              <p className="mt-2 text-sm text-white/70">
                Same-day scheduling options may be available—ask when you call.
              </p>
              <Link
                href="/free-estimate"
                className="mt-6 inline-flex w-full items-center justify-center rounded-xl bg-brand-gold py-4 text-center font-bold text-brand-navy shadow-glow transition hover:bg-brand-gold-light"
              >
                {SITE.chooseBest.cta}
              </Link>
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}
