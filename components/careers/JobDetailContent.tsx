import type { ReactNode } from "react";
import Link from "next/link";
import type { JobDetail } from "@/lib/careers-content";
import { COMPANY } from "@/lib/constants";
import { ScrollReveal } from "@/components/ScrollReveal";
import { JobApplyForm } from "@/components/careers/JobApplyForm";
import { CareerPerkIcon } from "@/components/careers/CareerPerkIcons";

function SectionCard({
  id,
  eyebrow,
  title,
  children,
}: {
  id: string;
  eyebrow: string;
  title: string;
  children: ReactNode;
}) {
  return (
    <section id={id} className="scroll-mt-28 border-b border-brand-steel/10 bg-white py-12 last:border-0 lg:py-16">
      <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
        <p className="text-xs font-bold uppercase tracking-widest text-brand-gold">{eyebrow}</p>
        <h2 className="mt-2 font-display text-2xl font-bold text-brand-navy sm:text-3xl">{title}</h2>
        <div className="mt-6">{children}</div>
      </div>
    </section>
  );
}

function ListBlock({ items }: { items: string[] }) {
  return (
    <ul className="space-y-3">
      {items.map((item) => (
        <li key={item.slice(0, 40)} className="flex gap-3 text-brand-steel">
          <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-brand-gold" aria-hidden />
          <span className="leading-relaxed">{item}</span>
        </li>
      ))}
    </ul>
  );
}

export function JobDetailContent({ job }: { job: JobDetail }) {
  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden pt-[4.5rem] sm:pt-20">
        <div className="absolute inset-0 bg-gradient-to-br from-brand-navy via-brand-slate to-brand-navy" aria-hidden />
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top,_rgba(201,162,39,0.12),_transparent_55%)]" aria-hidden />
        <div className="relative z-10 mx-auto max-w-7xl px-4 pb-14 pt-10 sm:px-6 lg:px-8 lg:pb-16 lg:pt-14">
          <Link
            href="/careers"
            className="inline-flex items-center gap-1 text-sm font-semibold text-white/75 transition hover:text-white"
          >
            ← Careers
          </Link>
          <p className="mt-6 text-xs font-bold uppercase tracking-[0.2em] text-brand-gold-light sm:text-sm">
            {COMPANY.name}
          </p>
          <h1 className="mt-3 max-w-4xl font-display text-3xl font-bold leading-tight text-white sm:text-4xl lg:text-5xl">
            {job.displayTitle}
          </h1>
          <p className="mt-4 max-w-2xl text-lg text-white/90">{job.heroSubtext}</p>

          <div className="mt-8 flex flex-wrap gap-2">
            {job.heroBadges.map((b) => (
              <span
                key={b}
                className="inline-flex items-center gap-1.5 rounded-full border border-white/20 bg-white/10 px-3 py-1.5 text-xs font-semibold text-white sm:text-sm"
              >
                <span className="text-brand-gold" aria-hidden>
                  ✓
                </span>
                {b}
              </span>
            ))}
          </div>

          <div className="mt-10 rounded-2xl border border-brand-gold/30 bg-black/20 p-6 backdrop-blur-sm sm:p-8 lg:inline-block lg:min-w-[24rem]">
            <p className="text-xs font-bold uppercase tracking-widest text-brand-gold-light">Earning potential</p>
            <p className="mt-2 font-display text-4xl font-bold leading-none tabular-nums text-white sm:text-5xl md:text-[3.25rem]">
              {job.salaryHeadline}
            </p>
            <p className="mt-2 text-base font-semibold text-white/90">{job.salarySubline}</p>
            <p className="mt-1 text-lg font-bold text-brand-gold-light">{job.salaryCommissionHighlight}</p>
            <p className="mt-5 inline-flex rounded-full bg-brand-gold/20 px-3 py-1.5 text-xs font-bold text-brand-gold-light">
              {job.topRepStat}
            </p>
          </div>

          <div className="mt-10 flex flex-col gap-3 sm:flex-row">
            <a
              href="#apply"
              className="inline-flex min-h-[52px] items-center justify-center rounded-xl bg-brand-gold px-8 text-base font-bold text-brand-navy shadow-lg transition hover:bg-brand-gold-light"
            >
              Apply Now
            </a>
            <a
              href={`mailto:${COMPANY.email}?subject=${encodeURIComponent(`Application — ${job.metaTitle}`)}`}
              className="inline-flex min-h-[52px] items-center justify-center rounded-xl border-2 border-white/35 px-8 text-base font-bold text-white transition hover:bg-white/10"
            >
              Email your résumé
            </a>
          </div>
        </div>
      </section>

      <SectionCard id="overview" eyebrow="01" title="Overview">
        <div className="space-y-4 text-brand-steel">
          {job.overview.map((p) => (
            <p key={p.slice(0, 48)} className="leading-relaxed">
              {p}
            </p>
          ))}
        </div>
      </SectionCard>

      <SectionCard id="responsibilities" eyebrow="02" title="Responsibilities">
        <ListBlock items={job.responsibilities} />
      </SectionCard>

      <SectionCard id="requirements" eyebrow="03" title="Requirements">
        <ListBlock items={job.requirements} />
      </SectionCard>

      <section id="benefits" className="scroll-mt-28 bg-brand-cream py-12 lg:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <p className="text-xs font-bold uppercase tracking-widest text-brand-gold">04</p>
          <h2 className="mt-2 font-display text-2xl font-bold text-brand-navy sm:text-3xl">Benefits</h2>
          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {job.benefitsHighlights.map((b) => (
              <div
                key={b.label}
                className="flex gap-4 rounded-2xl border border-brand-steel/10 bg-white p-5 shadow-card transition hover:-translate-y-0.5 hover:shadow-card-hover"
              >
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-brand-navy/8">
                  <CareerPerkIcon perkKey={perkKeyForLabel(b.label)} />
                </div>
                <div>
                  <h3 className="font-display font-bold text-brand-navy">{b.label}</h3>
                  <p className="mt-1 text-sm text-brand-steel">{b.detail}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="compensation" className="scroll-mt-28 border-y border-brand-steel/10 bg-white py-12 lg:py-16">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
          <p className="text-xs font-bold uppercase tracking-widest text-brand-gold">05</p>
          <h2 className="mt-2 font-display text-2xl font-bold text-brand-navy sm:text-3xl">{job.compensationSectionTitle}</h2>
          <div className="mt-8 rounded-2xl border border-brand-gold/25 bg-gradient-to-br from-brand-cream to-white p-6 sm:p-8">
            <p className="text-center font-display text-3xl font-bold tabular-nums text-brand-navy sm:text-4xl md:text-5xl">{job.salaryHeadline}</p>
            <p className="mt-2 text-center text-base font-semibold text-brand-navy">{job.salarySubline}</p>
            <p className="mt-1 text-center text-lg font-bold text-brand-gold">{job.salaryCommissionHighlight}</p>
            <ul className="mt-8 space-y-3">
              {job.compensationBullets.map((line) => (
                <li key={line.slice(0, 40)} className="flex gap-3 text-brand-steel">
                  <span className="font-bold text-brand-gold" aria-hidden>
                    ✓
                  </span>
                  <span className="leading-relaxed">{line}</span>
                </li>
              ))}
            </ul>
            <p className="mt-6 text-center text-sm text-brand-steel">{job.compensationFooter}</p>
          </div>
        </div>
      </section>

      <SectionCard id="schedule" eyebrow="06" title="Schedule">
        <ListBlock items={job.schedule} />
      </SectionCard>

      <section className="border-t border-brand-steel/10 bg-brand-navy py-14 text-white lg:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-10 lg:grid-cols-2 lg:gap-14">
            <ScrollReveal>
              <p className="text-xs font-bold uppercase tracking-widest text-brand-gold-light">Day in the life</p>
              <h2 className="mt-2 font-display text-2xl font-bold">What a great week looks like</h2>
              <p className="mt-4 leading-relaxed text-white/85">{job.dayInLife}</p>
            </ScrollReveal>
            <ScrollReveal delay={80}>
              <div className="rounded-2xl border border-white/10 bg-white/5 p-6 sm:p-8">
                <svg className="h-10 w-10 text-brand-gold/50" fill="currentColor" viewBox="0 0 24 24" aria-hidden>
                  <path d="M4.583 17.321C3.553 16.227 3 15 3 13.011c0-3.5 2.457-6.637 6.03-8.188l.893 1.378c-3.335 1.804-3.987 4.145-4.247 5.621.537-.278 1.24-.375 1.929-.311 1.804.167 3.226 1.648 3.226 3.489a3.5 3.5 0 01-3.5 3.5c-1.073 0-2.099-.49-2.748-1.179zm10 0C13.553 16.227 13 15 13 13.011c0-3.5 2.457-6.637 6.03-8.188l.893 1.378c-3.335 1.804-3.987 4.145-4.247 5.621.537-.278 1.24-.375 1.929-.311 1.804.167 3.226 1.648 3.226 3.489a3.5 3.5 0 01-3.5 3.5c-1.073 0-2.099-.49-2.748-1.179z" />
                </svg>
                <blockquote className="mt-4 text-lg leading-relaxed text-white/90">&ldquo;{job.testimonial.quote}&rdquo;</blockquote>
                <footer className="mt-6 border-t border-white/10 pt-4">
                  <p className="font-semibold">{job.testimonial.name}</p>
                  <p className="text-sm text-white/65">{job.testimonial.role}</p>
                </footer>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>

      <div className="bg-amber-50/80 py-4 text-center">
        <p className="text-sm font-bold text-brand-navy">{job.urgencyLine}</p>
      </div>

      <JobApplyForm jobTitle={job.displayTitle} jobSlug={job.slug} />
    </>
  );
}

function perkKeyForLabel(label: string): string {
  const map: Record<string, string> = {
    "Company Vehicle": "vehicle",
    "Gas Card": "gas",
    "Flexible Schedule": "schedule",
    "Paid Training": "training",
    "Leads Provided": "leads",
  };
  return map[label] ?? "pay";
}
