"use client";

import { useState, FormEvent } from "react";
import type { CountyPhoneKey } from "@/lib/county-pages";
import { ScrollReveal } from "@/components/ScrollReveal";
import { COMPANY } from "@/lib/constants";

const services = [
  "Residential — installation / replacement",
  "Residential — repair / inspection",
  "Metal roofing",
  "Commercial metal roofing",
  "Aluminum roof coating",
  "Storm / hail damage",
  "Emergency / tarping",
  "Other / not sure",
];

export type EstimateFormProps = {
  variant?: "default" | "county";
  /** e.g. "Volusia County" — used in copy when variant is county */
  countyLabel?: string;
  phoneKey?: CountyPhoneKey;
};

export function EstimateForm({ variant = "default", countyLabel, phoneKey }: EstimateFormProps) {
  const [status, setStatus] = useState<"idle" | "loading" | "success">("idle");

  const isCounty = variant === "county" && countyLabel && phoneKey;
  const footerTel = isCounty ? COMPANY.tel[phoneKey] : COMPANY.tel.main;
  const footerPhone = isCounty ? COMPANY.phonesDisplay[phoneKey] : COMPANY.phonesDisplay.main;

  function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus("loading");
    window.setTimeout(() => setStatus("success"), 900);
  }

  return (
    <section id="estimate" className="section-y scroll-mt-24 bg-gradient-to-b from-white to-brand-cream">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-2 lg:items-start lg:gap-14">
          <ScrollReveal>
            {isCounty ? (
              <>
                <p className="text-xs font-bold uppercase tracking-[0.2em] text-brand-gold">Request info</p>
                <h2 className="mt-3 font-display text-3xl font-bold leading-tight text-brand-navy sm:text-4xl">
                  Get your free roofing estimate today
                </h2>
                <p className="mt-3 text-lg font-medium text-brand-navy/90">Fast response. No obligation.</p>
                <p className="mt-4 text-brand-steel">
                  Tell us about your {countyLabel} property—we&apos;ll follow up to schedule an assessment and answer
                  your questions upfront.
                </p>
              </>
            ) : (
              <>
                <p className="text-sm font-bold uppercase tracking-widest text-brand-gold">Free estimate</p>
                <h2 className="mt-2 font-display text-3xl font-bold text-brand-navy sm:text-4xl">
                  Request a free estimate
                </h2>
                <p className="mt-4 text-lg text-brand-steel">
                  No obligation. We&apos;ll confirm details, schedule your assessment, and answer questions up
                  front—so you can decide with confidence.
                </p>
              </>
            )}
            <ul className="mt-6 space-y-3 text-brand-steel">
              <li className="flex gap-2">
                <span className="text-brand-gold">✓</span> We work with your schedule
              </li>
              <li className="flex gap-2">
                <span className="text-brand-gold">✓</span> Clear scope and transparent pricing
              </li>
              <li className="flex gap-2">
                <span className="text-brand-gold">✓</span> Local crews you can trust
              </li>
            </ul>
          </ScrollReveal>

          <ScrollReveal delay={100}>
            <div className="rounded-2xl border border-brand-steel/12 bg-white p-6 shadow-[0_20px_50px_-20px_rgba(15,23,42,0.25)] sm:p-8">
              {status === "success" ? (
                <div className="py-10 text-center">
                  <p className="font-display text-2xl font-bold text-brand-navy">Thank you!</p>
                  <p className="mt-3 text-brand-steel">
                    Your request was received. Our team will contact you shortly to schedule your estimate.
                  </p>
                </div>
              ) : (
                <form onSubmit={onSubmit} className="space-y-5">
                  <div className="grid gap-4 sm:grid-cols-2">
                    <label className="block text-sm font-semibold text-brand-navy">
                      Name
                      <input
                        required
                        name="name"
                        className="mt-2 min-h-[48px] w-full rounded-xl border border-brand-steel/25 px-4 py-3 text-base text-brand-slate outline-none transition focus:border-brand-gold/50 focus:ring-2 focus:ring-brand-gold/25"
                        placeholder="Full name"
                        autoComplete="name"
                      />
                    </label>
                    <label className="block text-sm font-semibold text-brand-navy">
                      Phone
                      <input
                        required
                        name="phone"
                        type="tel"
                        className="mt-2 min-h-[48px] w-full rounded-xl border border-brand-steel/25 px-4 py-3 text-base text-brand-slate outline-none transition focus:border-brand-gold/50 focus:ring-2 focus:ring-brand-gold/25"
                        placeholder="(407) 555-0100"
                        autoComplete="tel"
                      />
                    </label>
                  </div>
                  <label className="block text-sm font-semibold text-brand-navy">
                    Email
                    <input
                      required
                      name="email"
                      type="email"
                      className="mt-2 min-h-[48px] w-full rounded-xl border border-brand-steel/25 px-4 py-3 text-base text-brand-slate outline-none transition focus:border-brand-gold/50 focus:ring-2 focus:ring-brand-gold/25"
                      placeholder="you@email.com"
                      autoComplete="email"
                    />
                  </label>
                  <label className="block text-sm font-semibold text-brand-navy">
                    Address
                    <input
                      required
                      name="address"
                      className="mt-2 min-h-[48px] w-full rounded-xl border border-brand-steel/25 px-4 py-3 text-base text-brand-slate outline-none transition focus:border-brand-gold/50 focus:ring-2 focus:ring-brand-gold/25"
                      placeholder="Street, city, ZIP"
                      autoComplete="street-address"
                    />
                  </label>
                  <label className="block text-sm font-semibold text-brand-navy">
                    Service needed
                    <select
                      required
                      name="service"
                      className="mt-2 min-h-[48px] w-full rounded-xl border border-brand-steel/25 px-4 py-3 text-base text-brand-slate outline-none transition focus:border-brand-gold/50 focus:ring-2 focus:ring-brand-gold/25"
                      defaultValue=""
                    >
                      <option value="" disabled>
                        Select a service
                      </option>
                      {services.map((s) => (
                        <option key={s} value={s}>
                          {s}
                        </option>
                      ))}
                    </select>
                  </label>
                  <label className="block text-sm font-semibold text-brand-navy">
                    Message <span className="font-normal text-brand-steel">(optional)</span>
                    <textarea
                      name="message"
                      rows={4}
                      className="mt-2 w-full rounded-xl border border-brand-steel/25 px-4 py-3 text-brand-slate outline-none transition focus:border-brand-gold/50 focus:ring-2 focus:ring-brand-gold/25"
                      placeholder="Leaks, storm damage, timeline, or questions."
                    />
                  </label>
                  <button
                    type="submit"
                    disabled={status === "loading"}
                    className="min-h-[52px] w-full rounded-xl bg-brand-navy py-3.5 text-base font-bold tracking-wide text-white shadow-lg transition hover:bg-brand-slate disabled:cursor-wait disabled:opacity-80"
                  >
                    {status === "loading" ? "Sending…" : isCounty ? "Send message" : "Submit request"}
                  </button>
                  <p className="text-center text-xs text-brand-steel">
                    {isCounty ? (
                      <>
                        We&apos;ll contact you within 24 hours. For immediate help, call{" "}
                        <a className="font-semibold text-brand-navy underline-offset-2 hover:underline" href={footerTel}>
                          {footerPhone}
                        </a>
                        .
                      </>
                    ) : (
                      <>
                        For immediate help, call{" "}
                        <a className="font-semibold text-brand-navy" href={COMPANY.tel.main}>
                          {COMPANY.phonesDisplay.main}
                        </a>
                        .
                      </>
                    )}
                  </p>
                </form>
              )}
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}
