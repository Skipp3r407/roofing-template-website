"use client";

import { FormEvent, useState } from "react";
import { COMPANY } from "@/lib/constants";

type Props = {
  jobTitle: string;
  jobSlug: string;
};

export function JobApplyForm({ jobTitle, jobSlug }: Props) {
  const [status, setStatus] = useState<"idle" | "loading" | "success">("idle");

  function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus("loading");
    window.setTimeout(() => setStatus("success"), 900);
  }

  return (
    <section id="apply" className="scroll-mt-28 border-t border-brand-steel/10 bg-brand-cream py-14 lg:py-20">
      <div className="mx-auto max-w-2xl px-4 sm:px-6 lg:px-8">
        <div className="rounded-2xl border border-brand-steel/12 bg-white p-6 shadow-[0_24px_60px_-28px_rgba(15,23,42,0.35)] sm:p-10">
          <h2 className="font-display text-2xl font-bold leading-snug text-brand-navy sm:text-3xl">
            Apply Now — Start Your Career Today
          </h2>
          <p className="mt-2 text-sm text-brand-steel">
            Role: <span className="font-semibold text-brand-navy">{jobTitle}</span>
          </p>
          <p className="mt-4 text-sm font-medium leading-relaxed text-brand-navy/90">
            We review every application and respond quickly.
          </p>

          {status === "success" ? (
            <div className="mt-10 py-6 text-center">
              <p className="font-display text-xl font-bold text-brand-navy">Application received</p>
              <p className="mt-3 text-brand-steel">
                Thank you. Our hiring team will reach out if we&apos;d like to move forward. You can also email{" "}
                <a className="font-semibold text-brand-navy underline" href={`mailto:${COMPANY.email}`}>
                  {COMPANY.email}
                </a>{" "}
                with questions.
              </p>
            </div>
          ) : (
            <form onSubmit={onSubmit} className="mt-8 space-y-5">
              <input type="hidden" name="position" value={jobSlug} readOnly />
              <label className="block text-sm font-semibold text-brand-navy">
                Full name
                <input
                  required
                  name="name"
                  autoComplete="name"
                  className="mt-2 min-h-[48px] w-full rounded-xl border border-brand-steel/25 px-4 py-3 text-base outline-none transition focus:border-brand-gold/50 focus:ring-2 focus:ring-brand-gold/25"
                  placeholder="Your full name"
                />
              </label>
              <label className="block text-sm font-semibold text-brand-navy">
                Email
                <input
                  required
                  name="email"
                  type="email"
                  autoComplete="email"
                  className="mt-2 min-h-[48px] w-full rounded-xl border border-brand-steel/25 px-4 py-3 text-base outline-none transition focus:border-brand-gold/50 focus:ring-2 focus:ring-brand-gold/25"
                  placeholder="you@email.com"
                />
              </label>
              <label className="block text-sm font-semibold text-brand-navy">
                Phone
                <input
                  required
                  name="phone"
                  type="tel"
                  autoComplete="tel"
                  className="mt-2 min-h-[48px] w-full rounded-xl border border-brand-steel/25 px-4 py-3 text-base outline-none transition focus:border-brand-gold/50 focus:ring-2 focus:ring-brand-gold/25"
                  placeholder="(407) 555-0100"
                />
              </label>
              <label className="block text-sm font-semibold text-brand-navy">
                Resume <span className="font-normal text-brand-steel">(optional)</span>
                <input
                  name="resume"
                  type="file"
                  accept=".pdf,.doc,.docx,application/pdf,application/msword,application/vnd.openxmlformats-officedocument.wordprocessingml.document"
                  className="mt-2 block w-full text-sm text-brand-steel file:mr-4 file:rounded-lg file:border-0 file:bg-brand-navy file:px-4 file:py-2 file:text-sm file:font-semibold file:text-white hover:file:bg-brand-slate"
                />
                <span className="mt-1 block text-xs text-brand-steel">PDF or Word · max 10MB recommended</span>
              </label>
              <button
                type="submit"
                disabled={status === "loading"}
                className="min-h-[52px] w-full rounded-xl bg-brand-gold py-3.5 text-base font-bold uppercase tracking-[0.12em] text-brand-navy shadow-lg transition hover:bg-brand-gold-light disabled:cursor-wait disabled:opacity-80"
              >
                {status === "loading" ? "Sending…" : "Apply now"}
              </button>
              <p className="text-center text-xs text-brand-steel">
                Prefer email?{" "}
                <a className="font-semibold text-brand-navy hover:underline" href={`mailto:${COMPANY.email}`}>
                  {COMPANY.email}
                </a>
              </p>
              <p className="text-center text-xs font-bold uppercase tracking-wide text-brand-navy/90">
                Limited positions available — apply today.
              </p>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
