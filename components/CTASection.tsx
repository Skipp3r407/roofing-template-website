import Link from "next/link";
import type { CountyPhoneKey } from "@/lib/county-pages";
import { COMPANY } from "@/lib/constants";
import { SITE } from "@/lib/site-content";
import { ScrollReveal } from "@/components/ScrollReveal";

type PhoneKey = "main" | CountyPhoneKey;

type Props = {
  /** Defaults to Orlando/main — use county key on local landing pages */
  phoneKey?: PhoneKey;
};

export function CTASection({ phoneKey = "main" }: Props) {
  const tel = COMPANY.tel[phoneKey];
  const phoneLabel = COMPANY.phonesDisplay[phoneKey];

  return (
    <section className="relative overflow-hidden bg-gradient-to-r from-brand-navy via-brand-slate to-brand-navy py-14 text-white sm:py-16">
      <div className="pointer-events-none absolute inset-y-0 right-0 w-1/2 bg-[radial-gradient(circle_at_center,_rgba(201,162,39,0.15),_transparent_60%)]" />
      <div className="relative mx-auto flex max-w-7xl flex-col items-center gap-8 px-4 text-center sm:px-6 lg:flex-row lg:justify-between lg:gap-10 lg:text-left lg:px-8">
        <ScrollReveal className="max-w-2xl">
          <h2 className="font-display text-2xl font-bold tracking-tight sm:text-3xl md:text-4xl">
            Questions about your roof?
          </h2>
          <p className="mt-3 text-base text-white/85 sm:text-lg">
            {SITE.hero.supporting}
          </p>
        </ScrollReveal>
        <ScrollReveal className="flex w-full max-w-md flex-col gap-3 sm:max-w-none sm:flex-row sm:items-center lg:w-auto" delay={80}>
          <Link
            href="/free-estimate"
            className="inline-flex min-h-[48px] flex-1 items-center justify-center rounded-xl bg-brand-gold px-8 py-3.5 text-base font-bold text-brand-navy shadow-[0_12px_40px_-12px_rgba(201,162,39,0.45)] transition hover:bg-brand-gold-light lg:min-w-[11rem]"
          >
            {SITE.cta.estimate}
          </Link>
          <a
            href={tel}
            className="inline-flex min-h-[48px] flex-1 items-center justify-center rounded-xl border border-white/28 px-8 py-3.5 text-base font-bold text-white hover:bg-white/10 lg:min-w-[11rem]"
          >
            {SITE.cta.title} · {phoneLabel}
          </a>
        </ScrollReveal>
      </div>
    </section>
  );
}
