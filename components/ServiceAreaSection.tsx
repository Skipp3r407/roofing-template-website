import Link from "next/link";
import { COUNTIES } from "@/lib/constants";
import { ScrollReveal } from "@/components/ScrollReveal";

export function ServiceAreaSection() {
  return (
    <section id="areas" className="section-y relative scroll-mt-24 overflow-hidden bg-brand-cream">
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.07]"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%230f172a' fill-opacity='1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
        }}
      />
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <ScrollReveal>
          <div className="mx-auto max-w-3xl text-center">
            <p className="text-sm font-bold uppercase tracking-widest text-brand-gold">
              Proudly serving Central Florida
            </p>
            <h2 className="mt-2 font-display text-3xl font-bold text-brand-navy sm:text-4xl">
              Service areas
            </h2>
            <p className="mt-4 text-lg text-brand-steel">
              From Orlando to the Space Coast and Volusia County—local crews, familiar codes, and
              responsive service when weather hits.
            </p>
          </div>
        </ScrollReveal>

        <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {COUNTIES.map((c, i) => (
            <ScrollReveal key={c} delay={(i % 4) * 50}>
              <div className="flex items-center gap-3 rounded-xl border border-brand-steel/10 bg-white px-5 py-4 shadow-card transition hover:-translate-y-0.5 hover:border-brand-gold/40 hover:shadow-card-hover">
                <span className="flex h-10 w-10 items-center justify-center rounded-full bg-brand-navy text-sm font-bold text-brand-gold-light">
                  {c.slice(0, 1)}
                </span>
                <span className="font-semibold text-brand-navy">{c}</span>
              </div>
            </ScrollReveal>
          ))}
        </div>

        <ScrollReveal className="mt-10 text-center">
          <p className="text-brand-steel">
            Dedicated offices in{" "}
            <Link href="/brevard-county" className="font-semibold text-brand-navy underline-offset-4 hover:underline">
              Brevard County
            </Link>{" "}
            and{" "}
            <Link href="/volusia-county" className="font-semibold text-brand-navy underline-offset-4 hover:underline">
              Volusia County
            </Link>
            —plus Orange County headquarters for fast scheduling across the region.
          </p>
          <Link
            href="/our-service-areas"
            className="mt-4 inline-flex font-bold text-brand-navy hover:text-brand-gold"
          >
            View all service areas →
          </Link>
        </ScrollReveal>
      </div>
    </section>
  );
}
