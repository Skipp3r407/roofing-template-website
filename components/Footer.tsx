import Link from "next/link";
import { BUSINESS_HOURS, COMPANY, OFFICES } from "@/lib/constants";

const serviceLinks = [
  { label: "Residential", href: "/residential" },
  { label: "Commercial", href: "/commercial" },
  { label: "Storm Damage", href: "/storm-damage" },
  { label: "Gallery", href: "/gallery" },
  { label: "FAQs", href: "/faqs" },
  { label: "Financing", href: "/financing" },
];

const companyLinks = [
  { label: "About Us", href: "/about" },
  { label: "Our Service Areas", href: "/our-service-areas" },
  { label: "Brevard County", href: "/brevard-county" },
  { label: "Volusia County", href: "/volusia-county" },
  { label: "Referral Program", href: "/referral-program" },
  { label: "Careers", href: "/careers" },
  { label: "Free Estimate", href: "/free-estimate" },
];

export function Footer() {
  return (
    <footer className="relative border-t border-brand-gold/20 bg-brand-navy text-white">
      <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-brand-gold/40 to-transparent" />
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8 lg:py-16">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-4">
            <Link href="/" className="inline-flex flex-col leading-tight">
              <span className="font-display text-xl font-bold text-white">Summit Ridge</span>
              <span className="text-xs font-bold uppercase tracking-widest text-brand-gold-light">Roofing · Demo</span>
            </Link>
            <p className="mt-5 max-w-sm text-sm leading-relaxed text-white/78">{COMPANY.tagline}</p>
            <div className="mt-6 flex flex-col gap-2 text-sm text-white/65">
              <span>License #{COMPANY.license}</span>
              <a href={`mailto:${COMPANY.email}`} className="w-fit font-medium text-white/90 hover:text-brand-gold-light">
                {COMPANY.email}
              </a>
            </div>
            <div className="mt-8">
              <p className="text-xs font-bold uppercase tracking-widest text-brand-gold-light/90">{BUSINESS_HOURS.title}</p>
              <ul className="mt-3 space-y-1.5 text-sm text-white/80">
                {BUSINESS_HOURS.schedule.map((row) => (
                  <li key={row.days} className="flex flex-wrap justify-between gap-x-4 gap-y-0.5">
                    <span className="text-white/70">{row.days}</span>
                    <span className="font-medium tabular-nums text-white/90">{row.hours}</span>
                  </li>
                ))}
              </ul>
              <p className="mt-3 text-xs leading-relaxed text-white/50">{BUSINESS_HOURS.note}</p>
            </div>
          </div>

          <div className="grid gap-10 sm:grid-cols-2 lg:col-span-8 lg:grid-cols-12">
            <div className="sm:col-span-1 lg:col-span-3">
              <p className="text-xs font-bold uppercase tracking-widest text-brand-gold-light/90">Services</p>
              <ul className="mt-4 space-y-2.5 text-sm text-white/82">
                {serviceLinks.map((l) => (
                  <li key={l.href}>
                    <Link href={l.href} className="transition hover:text-white">
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
            <div className="sm:col-span-1 lg:col-span-3">
              <p className="text-xs font-bold uppercase tracking-widest text-brand-gold-light/90">Company</p>
              <ul className="mt-4 space-y-2.5 text-sm text-white/82">
                {companyLinks.map((l) => (
                  <li key={l.href}>
                    <Link href={l.href} className="transition hover:text-white">
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
            <div className="sm:col-span-2 lg:col-span-6">
              <p className="text-xs font-bold uppercase tracking-widest text-brand-gold-light/90">Offices</p>
              <ul className="mt-4 grid gap-8 sm:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2">
                {OFFICES.map((o) => (
                  <li key={o.label} className="text-sm">
                    <p className="font-display font-semibold text-white">{o.label}</p>
                    <p className="mt-1.5 leading-relaxed text-white/75">
                      {o.address}
                      <br />
                      {o.city}
                    </p>
                    <a
                      href={COMPANY.tel[o.phoneKey]}
                      className="mt-2 inline-block font-bold tabular-nums text-brand-gold-light hover:underline"
                    >
                      {COMPANY.phonesDisplay[o.phoneKey]}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        <div className="mt-14 border-t border-white/10 pt-8">
          <div className="flex flex-col gap-4 text-xs leading-relaxed text-white/50 sm:flex-row sm:items-center sm:justify-between">
            <p>
              © {new Date().getFullYear()} {COMPANY.name}. All rights reserved.
            </p>
            <p className="max-w-xl text-right sm:text-left">
              Roofing in Orange, Seminole, Lake, Volusia, Brevard, Osceola & Polk Counties · Central
              Florida
            </p>
          </div>
          <p className="mt-6 text-center">
            <a
              href="https://elevatedigitalstudios.net/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-sm text-sky-300/85 transition hover:text-brand-gold-light"
            >
              Website Design by Elevate Digital Studio
              <span aria-hidden>↗</span>
              <span className="sr-only">(opens in new tab)</span>
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
