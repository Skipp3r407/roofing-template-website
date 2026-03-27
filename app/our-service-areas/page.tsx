import type { Metadata } from "next";
import Link from "next/link";
import { SiteShell } from "@/components/SiteShell";
import { InnerHero } from "@/components/InnerHero";
import { COUNTIES, COMPANY, OFFICES } from "@/lib/constants";

export const metadata: Metadata = {
  title: "Our Service Areas",
  description:
    "Demo service area page—example coverage across Central Florida counties.",
};

export default function ServiceAreasPage() {
  return (
    <SiteShell>
      <InnerHero
        eyebrow="Coverage"
        title="Proudly serving Central Florida"
        description="Local crews and responsive scheduling across seven counties—with dedicated offices in Orange, Brevard, and Volusia."
      />
      <section className="border-b border-brand-steel/10 bg-brand-cream py-12 lg:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="font-display text-2xl font-bold text-brand-navy">County-specific service pages</h2>
          <p className="mt-2 max-w-2xl text-brand-steel">
            Local landing pages with office details, service areas, and scheduling—optimized for Brevard and Volusia.
          </p>
          <div className="mt-8 grid gap-4 sm:grid-cols-2">
            <Link
              href="/brevard-county"
              className="group rounded-2xl border border-brand-steel/15 bg-white p-6 shadow-card transition hover:-translate-y-0.5 hover:border-brand-gold/40 hover:shadow-card-hover"
            >
              <p className="text-xs font-bold uppercase tracking-widest text-brand-gold">Space Coast</p>
              <p className="mt-2 font-display text-xl font-bold text-brand-navy group-hover:text-brand-gold">
                Brevard County roofing →
              </p>
              <p className="mt-2 text-sm text-brand-steel">Titusville office · {COMPANY.phones.brevard}</p>
            </Link>
            <Link
              href="/volusia-county"
              className="group rounded-2xl border border-brand-steel/15 bg-white p-6 shadow-card transition hover:-translate-y-0.5 hover:border-brand-gold/40 hover:shadow-card-hover"
            >
              <p className="text-xs font-bold uppercase tracking-widest text-brand-gold">Volusia</p>
              <p className="mt-2 font-display text-xl font-bold text-brand-navy group-hover:text-brand-gold">
                Volusia County roofing →
              </p>
              <p className="mt-2 text-sm text-brand-steel">Holly Hill office · {COMPANY.phones.volusia}</p>
            </Link>
          </div>
        </div>
      </section>
      <section className="bg-white py-16 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="font-display text-2xl font-bold text-brand-navy">Counties we serve</h2>
          <ul className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {COUNTIES.map((c) => (
              <li
                key={c}
                className="rounded-xl border border-brand-steel/10 bg-brand-cream px-4 py-3 font-semibold text-brand-navy"
              >
                {c}
              </li>
            ))}
          </ul>
        </div>
      </section>
      <section className="bg-brand-cream py-16 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="font-display text-2xl font-bold text-brand-navy">Office locations</h2>
          <div className="mt-8 grid gap-8 lg:grid-cols-3">
            {OFFICES.map((o) => (
              <div key={o.label} className="rounded-2xl border border-brand-steel/10 bg-white p-6 shadow-card">
                <p className="font-display text-lg font-bold text-brand-navy">{o.label}</p>
                <p className="mt-2 text-brand-steel">
                  {o.address}
                  <br />
                  {o.city}
                </p>
                <a href={COMPANY.tel[o.phoneKey]} className="mt-4 inline-block font-semibold text-brand-navy hover:text-brand-gold">
                  {COMPANY.phones[o.phoneKey]}
                </a>
              </div>
            ))}
          </div>
        </div>
      </section>
    </SiteShell>
  );
}
