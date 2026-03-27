import Link from "next/link";
import { ScrollReveal } from "@/components/ScrollReveal";
import { SafeImage } from "@/components/SafeImage";
import { SITE } from "@/lib/site-content";

const IMG =
  "https://images.unsplash.com/photo-1600585154526-990dced4db0d?auto=format&fit=crop&w=1200&q=80";

export function MissionSection() {
  return (
    <section className="section-y bg-white">
      <div className="mx-auto grid max-w-7xl items-center gap-10 px-4 sm:px-6 md:gap-12 lg:grid-cols-2 lg:gap-14 lg:px-8">
        <ScrollReveal className="relative order-2 aspect-[4/3] w-full overflow-hidden rounded-2xl shadow-card-hover lg:order-1">
          <SafeImage
            src={IMG}
            alt="Residential home with quality roofing (stock photo)"
            fill
            className="object-cover"
            sizes="(max-width: 1024px) 100vw, 50vw"
          />
          <div className="absolute inset-0 bg-gradient-to-tr from-brand-navy/40 to-transparent" />
        </ScrollReveal>
        <ScrollReveal className="order-1 lg:order-2">
          <p className="text-sm font-bold uppercase tracking-widest text-brand-gold">{SITE.mission.heading}</p>
          <h2 className="mt-2 font-display text-3xl font-bold text-brand-navy sm:text-4xl">
            {SITE.mission.title}
          </h2>
          <p className="mt-6 text-lg leading-relaxed text-brand-steel">{SITE.mission.body}</p>
          <Link
            href="/about"
            className="mt-8 inline-flex items-center gap-2 font-bold text-brand-navy hover:text-brand-gold"
          >
            About our team
            <span aria-hidden>→</span>
          </Link>
        </ScrollReveal>
      </div>
    </section>
  );
}
