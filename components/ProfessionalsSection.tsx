import Link from "next/link";
import { ScrollReveal } from "@/components/ScrollReveal";
import { SafeImage } from "@/components/SafeImage";
import { SITE } from "@/lib/site-content";

const IMG =
  "https://images.unsplash.com/photo-1632778149955-e80f8e42cb1b?auto=format&fit=crop&w=1200&q=80";

export function ProfessionalsSection() {
  return (
    <section className="section-y bg-brand-navy text-white">
      <div className="mx-auto grid max-w-7xl items-center gap-10 px-4 sm:px-6 md:gap-12 lg:grid-cols-2 lg:gap-14 lg:px-8">
        <ScrollReveal className="relative order-2 aspect-[4/3] w-full overflow-hidden rounded-2xl ring-1 ring-white/10 lg:order-1">
          <SafeImage
            src={IMG}
            alt="Metal roof detail and materials (stock photo)"
            fill
            className="object-cover"
            sizes="(max-width: 1024px) 100vw, 50vw"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-brand-navy/80 via-transparent to-transparent" />
        </ScrollReveal>
        <div className="order-1 space-y-6 lg:order-2">
          <ScrollReveal>
            <p className="text-sm font-bold uppercase tracking-widest text-brand-gold-light">
              {SITE.professionals.eyebrow}
            </p>
            <h2 className="mt-2 font-display text-3xl font-bold sm:text-4xl">{SITE.professionals.title}</h2>
            <p className="mt-6 text-lg leading-relaxed text-white/88">{SITE.professionals.body}</p>
          </ScrollReveal>
          <ScrollReveal delay={120}>
            <Link
              href="/free-estimate"
              className="inline-flex rounded-xl bg-brand-gold px-6 py-3.5 font-bold text-brand-navy shadow-glow transition hover:bg-brand-gold-light"
            >
              {SITE.chooseBest.cta}
            </Link>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}
