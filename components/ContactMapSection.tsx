import Link from "next/link";
import { BUSINESS_HOURS, COMPANY, MAP_EMBED_QUERY, OFFICES } from "@/lib/constants";
import { ScrollReveal } from "@/components/ScrollReveal";

const mapSrc = `https://maps.google.com/maps?q=${MAP_EMBED_QUERY}&hl=en&z=12&ie=UTF8&iwloc=&output=embed`;

export function ContactMapSection() {
  return (
    <section
      id="contact-map"
      className="section-y scroll-mt-24 border-t border-brand-steel/10 bg-white"
      aria-labelledby="contact-map-heading"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <ScrollReveal>
          <div className="flex flex-col gap-4 text-center lg:flex-row lg:items-end lg:justify-between lg:text-left">
            <div className="max-w-2xl">
              <p className="text-sm font-bold uppercase tracking-widest text-brand-gold">Visit & contact</p>
              <h2 id="contact-map-heading" className="mt-2 font-display text-3xl font-bold text-brand-navy sm:text-4xl">
                Three offices. One standard of service.
              </h2>
              <p className="mt-3 text-lg text-brand-steel">
                Call the location nearest you—or reach our team by email. Serving Central Florida
                homeowners and businesses with local responsiveness.
              </p>
            </div>
            <div className="flex flex-col items-center gap-3 sm:flex-row lg:justify-end">
              <a
                href={COMPANY.tel.main}
                className="inline-flex items-center justify-center rounded-xl border border-brand-steel/15 bg-brand-cream px-6 py-3 text-sm font-bold text-brand-navy transition hover:border-brand-gold/50"
              >
                Call for services · {COMPANY.phonesDisplay.main}
              </a>
              <Link
                href="/free-estimate"
                className="inline-flex items-center justify-center rounded-xl bg-brand-navy px-6 py-3 text-sm font-bold text-white shadow-md transition hover:bg-brand-slate"
              >
                Request an estimate
              </Link>
            </div>
          </div>
        </ScrollReveal>

        <div className="mt-10 grid gap-8 md:mt-12 md:gap-10 lg:grid-cols-12 lg:items-stretch">
          <ScrollReveal className="lg:col-span-7">
            <div className="overflow-hidden rounded-2xl border border-brand-steel/10 bg-brand-cream shadow-card ring-1 ring-black/[0.04]">
              <div className="relative aspect-[16/10] w-full bg-brand-slate/10 sm:aspect-[16/11]">
                <iframe
                  title="Demo office location map"
                  src={mapSrc}
                  className="absolute inset-0 h-full w-full border-0"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  allowFullScreen
                />
              </div>
              <p className="border-t border-brand-steel/10 px-4 py-3 text-xs text-brand-steel">
                Map shows our Orlando (Orange County) headquarters. Brevard and Volusia offices are
                listed at right—tap a phone number to call.
              </p>
            </div>
          </ScrollReveal>

          <ScrollReveal className="lg:col-span-5" delay={80}>
            <div className="flex h-full flex-col rounded-2xl border border-brand-steel/10 bg-brand-navy p-6 text-white shadow-card-hover sm:p-8">
              <p className="text-xs font-bold uppercase tracking-widest text-brand-gold-light/90">
                {BUSINESS_HOURS.title}
              </p>
              <ul className="mt-3 space-y-1.5 text-sm">
                {BUSINESS_HOURS.schedule.map((row) => (
                  <li key={row.days} className="flex flex-wrap justify-between gap-x-3 gap-y-0.5 border-b border-white/5 pb-2 last:border-0 last:pb-0">
                    <span className="text-white/72">{row.days}</span>
                    <span className="font-semibold tabular-nums text-white">{row.hours}</span>
                  </li>
                ))}
              </ul>
              <p className="mt-3 text-xs leading-relaxed text-white/50">{BUSINESS_HOURS.note}</p>

              <p className="mt-8 text-xs font-bold uppercase tracking-widest text-brand-gold-light/90">
                Offices & phones
              </p>
              <ul className="mt-6 space-y-6">
                {OFFICES.map((o) => (
                  <li key={o.label} className="border-b border-white/10 pb-6 last:border-0 last:pb-0">
                    <p className="font-display text-lg font-semibold text-white">{o.label}</p>
                    <p className="mt-1 text-sm text-white/75">
                      {o.address}
                      <br />
                      {o.city}
                    </p>
                    <a
                      href={COMPANY.tel[o.phoneKey]}
                      className="mt-2 inline-flex text-sm font-bold text-brand-gold-light hover:underline"
                    >
                      {COMPANY.phonesDisplay[o.phoneKey]}
                    </a>
                  </li>
                ))}
              </ul>
              <div className="mt-8 border-t border-white/10 pt-6">
                <p className="text-xs font-bold uppercase tracking-widest text-brand-gold-light/90">Email</p>
                <a
                  href={`mailto:${COMPANY.email}`}
                  className="mt-2 inline-block text-sm font-semibold text-white hover:text-brand-gold-light"
                >
                  {COMPANY.email}
                </a>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}
