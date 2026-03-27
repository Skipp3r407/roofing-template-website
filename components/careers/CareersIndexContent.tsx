import Link from "next/link";
import { CAREERS_PAGE_HERO, CAREERS_WHY_PERKS, JOB_LISTINGS } from "@/lib/careers-content";
import { COMPANY } from "@/lib/constants";
import { ScrollReveal } from "@/components/ScrollReveal";
import { SafeImage } from "@/components/SafeImage";
import { CareerPerkIcon } from "@/components/careers/CareerPerkIcons";

const HERO_IMAGE =
  "https://images.unsplash.com/photo-1600585154526-990dced4db0d?auto=format&fit=crop&w=2400&q=85";
const HERO_ALT = "Residential roofline at dusk (stock photo)";

export function CareersIndexContent() {
  const firstJob = JOB_LISTINGS[0];

  return (
    <>
      {/* Hero */}
      <section className="relative min-h-[min(52vh,28rem)] overflow-hidden pt-[4.5rem] sm:pt-20">
        <SafeImage
          src={HERO_IMAGE}
          alt={HERO_ALT}
          fill
          priority
          className="object-cover object-[center_30%]"
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-black/60" aria-hidden />
        <div
          className="absolute inset-0 bg-gradient-to-br from-brand-navy/[0.92] via-brand-navy/78 to-brand-slate/88"
          aria-hidden
        />
        <div className="relative z-10 mx-auto max-w-7xl px-4 pb-14 pt-10 sm:px-6 lg:px-8 lg:pb-16 lg:pt-14">
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-brand-gold-light sm:text-sm">Careers</p>
          <h1 className="mt-3 max-w-4xl font-display text-[1.75rem] font-bold leading-tight text-white sm:text-4xl lg:text-[2.75rem] lg:leading-[1.1]">
            {CAREERS_PAGE_HERO.headline}
          </h1>
          <p className="mt-5 max-w-2xl text-base leading-relaxed text-white/92 sm:text-lg">{CAREERS_PAGE_HERO.subtext}</p>
          <div className="mt-9 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
            <a
              href="#open-positions"
              className="inline-flex min-h-[52px] items-center justify-center rounded-xl bg-brand-gold px-8 text-base font-bold text-brand-navy shadow-lg transition hover:bg-brand-gold-light"
            >
              View Open Positions
            </a>
            <Link
              href={firstJob ? `/careers/${firstJob.slug}#apply` : "#open-positions"}
              className="inline-flex min-h-[52px] items-center justify-center rounded-xl border-2 border-white/40 bg-white/10 px-8 text-base font-bold text-white backdrop-blur-sm transition hover:bg-white/18"
            >
              Apply Now
            </Link>
          </div>
        </div>
      </section>

      {/* Why work with us */}
      <section className="section-y border-b border-brand-steel/10 bg-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <p className="text-sm font-bold uppercase tracking-widest text-brand-gold">Why work with us</p>
            <h2 className="mt-2 font-display text-2xl font-bold text-brand-navy sm:text-3xl">
              More than a job—an opportunity
            </h2>
            <p className="mt-3 text-brand-steel">
              Competitive rewards, tools to succeed, and a team that lives Dependability, Integrity, and Loyalty.
            </p>
          </div>
          <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {CAREERS_WHY_PERKS.map((p, i) => (
              <ScrollReveal key={p.key} delay={i * 40}>
                <div className="flex h-full flex-col rounded-2xl border border-brand-steel/10 bg-brand-cream p-6 shadow-card transition hover:-translate-y-0.5 hover:border-brand-gold/35 hover:shadow-card-hover">
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-brand-navy/8">
                    <CareerPerkIcon perkKey={p.key} />
                  </div>
                  <h3 className="mt-4 font-display text-lg font-bold text-brand-navy">{p.label}</h3>
                  <p className="mt-1 text-sm text-brand-steel">{p.detail}</p>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Open positions */}
      <section id="open-positions" className="section-y scroll-mt-28 bg-brand-cream">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="text-sm font-bold uppercase tracking-widest text-brand-gold">Open Positions</p>
              <h2 className="mt-2 font-display text-2xl font-bold text-brand-navy sm:text-3xl">We&apos;re hiring</h2>
              <p className="mt-2 max-w-xl text-brand-steel">Click a role to read the full description and apply online.</p>
            </div>
          </div>
          <ul className="mt-10 grid gap-5 rounded-2xl border border-brand-steel/10 bg-white/60 p-4 shadow-inner sm:p-6">
            {JOB_LISTINGS.map((job) => (
              <li key={job.slug}>
                <article className="group flex flex-col rounded-2xl border border-brand-steel/12 bg-white p-6 shadow-card transition hover:-translate-y-0.5 hover:border-brand-gold/40 hover:shadow-card-hover sm:flex-row sm:items-center sm:justify-between sm:gap-8 sm:p-8">
                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <h3 className="font-display text-xl font-bold text-brand-navy sm:text-2xl">
                        {job.cardTitle ?? job.title}
                      </h3>
                      <span className="rounded-full bg-brand-gold/15 px-2.5 py-0.5 text-xs font-bold text-brand-navy">
                        {job.salaryRange}
                      </span>
                    </div>
                    {job.cardTitle && (
                      <p className="mt-1 text-xs font-medium text-brand-steel/80 sm:text-sm">{job.title}</p>
                    )}
                    <p className="mt-2 line-clamp-2 text-sm text-brand-steel sm:text-base">{job.shortDescription}</p>
                    <p className="mt-3 text-xs font-semibold uppercase tracking-wide text-brand-steel/90 sm:text-sm">
                      {job.location}
                    </p>
                  </div>
                  <Link
                    href={`/careers/${job.slug}`}
                    className="mt-6 inline-flex min-h-[48px] shrink-0 items-center justify-center rounded-xl bg-brand-navy px-6 text-sm font-bold text-white transition hover:bg-brand-slate sm:mt-0"
                  >
                    View Details
                  </Link>
                </article>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Email fallback — preserves original contact path */}
      <section className="border-t border-brand-steel/10 bg-white py-12 lg:py-14">
        <div className="mx-auto max-w-3xl px-4 text-center sm:px-6">
          <h2 className="font-display text-xl font-bold text-brand-navy sm:text-2xl">Prefer to email your résumé?</h2>
          <p className="mt-3 text-brand-steel">
            Send your experience and the role you&apos;re pursuing to{" "}
            <a className="font-semibold text-brand-navy underline-offset-4 hover:underline" href={`mailto:${COMPANY.email}`}>
              {COMPANY.email}
            </a>
            . Our team will follow up if there&apos;s a fit.
          </p>
        </div>
      </section>
    </>
  );
}
