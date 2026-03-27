"use client";

import { type FormEvent, useState } from "react";
import { ScrollReveal } from "@/components/ScrollReveal";
import { roofReplacementForm } from "@/lib/roof-replacement-content";

export function RoofReplacementLeadForm() {
  const [status, setStatus] = useState<"idle" | "loading" | "success">("idle");
  const [selectTouched, setSelectTouched] = useState(false);

  function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    const opt = fd.get("serviceOption") as string;
    if (!opt) return;
    setStatus("loading");
    window.setTimeout(() => setStatus("success"), 950);
  }

  return (
    <section id="roof-replacement-estimate" className="scroll-mt-24 border-b border-brand-steel/10 bg-gradient-to-b from-slate-50 via-white to-brand-cream py-16 lg:py-24">
      <div className="mx-auto max-w-2xl px-4 sm:px-6 lg:px-8">
        <ScrollReveal>
          <h2 className="text-center font-display text-2xl font-bold text-brand-navy sm:text-3xl lg:text-4xl">
            {roofReplacementForm.title}
          </h2>
          <p className="mt-3 text-center text-sm font-semibold text-brand-gold">{roofReplacementForm.trustLine}</p>
        </ScrollReveal>

        <ScrollReveal delay={80}>
          <div className="mt-10 rounded-2xl border border-brand-steel/10 bg-white p-6 shadow-[0_24px_60px_-24px_rgba(15,23,42,0.2)] sm:p-8">
            {status === "success" ? (
              <div className="animate-roof-form-success py-12 text-center">
                <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-emerald-500/15 text-3xl text-emerald-600">
                  ✓
                </div>
                <p className="mt-4 font-display text-2xl font-bold text-brand-navy">Thank you!</p>
                <p className="mt-2 text-brand-steel">Your message was received—we&apos;ll be in touch shortly.</p>
              </div>
            ) : (
              <form onSubmit={onSubmit} className="space-y-6">
                <FloatInput id="rr-name" name="name" type="text" label="Name *" autoComplete="name" required />
                <FloatInput id="rr-email" name="email" type="email" label="Email *" autoComplete="email" required />
                <FloatInput id="rr-phone" name="phone" type="tel" label="Phone *" autoComplete="tel" required />
                <FloatInput id="rr-address" name="address" type="text" label="Address *" autoComplete="street-address" required />

                <div className="relative">
                  <select
                    id="rr-option"
                    name="serviceOption"
                    required
                    onFocus={() => setSelectTouched(true)}
                    onChange={() => setSelectTouched(true)}
                    className="peer block w-full appearance-none rounded-xl border border-brand-steel/25 bg-white px-4 pb-3 pt-6 text-base text-brand-slate outline-none transition focus:border-brand-sky/60 focus:shadow-[0_0_0_4px_rgba(14,165,233,0.12)] focus:ring-0"
                    defaultValue=""
                  >
                    {roofReplacementForm.dropdownOptions.map((o) => (
                      <option key={o.value || "placeholder"} value={o.value} disabled={"disabled" in o && o.disabled}>
                        {o.label}
                      </option>
                    ))}
                  </select>
                  <label
                    htmlFor="rr-option"
                    className={`pointer-events-none absolute left-4 transition-all duration-200 ${
                      selectTouched ? "top-2 text-[11px] font-semibold text-brand-navy" : "top-3.5 text-sm text-brand-steel"
                    }`}
                  >
                    {roofReplacementForm.dropdownPlaceholder} *
                  </label>
                  <span className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-brand-steel" aria-hidden>
                    ▾
                  </span>
                </div>

                <button
                  type="submit"
                  disabled={status === "loading"}
                  className="min-h-[54px] w-full rounded-xl bg-brand-navy py-3.5 text-base font-bold tracking-wide text-white shadow-lg transition hover:bg-brand-slate hover:shadow-xl focus:outline-none focus:ring-4 focus:ring-brand-sky/25 disabled:cursor-wait disabled:opacity-85"
                >
                  {status === "loading" ? "Sending…" : roofReplacementForm.submitLabel}
                </button>
              </form>
            )}
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}

function FloatInput({
  id,
  name,
  type,
  label,
  autoComplete,
  required,
}: {
  id: string;
  name: string;
  type: string;
  label: string;
  autoComplete?: string;
  required?: boolean;
}) {
  return (
    <div className="relative">
      <input
        id={id}
        name={name}
        type={type}
        autoComplete={autoComplete}
        required={required}
        placeholder=" "
        className="peer block w-full rounded-xl border border-brand-steel/25 bg-white px-4 pb-3 pt-6 text-base text-brand-slate outline-none transition focus:border-brand-sky/60 focus:shadow-[0_0_0_4px_rgba(14,165,233,0.12)] focus:ring-0"
      />
      <label
        htmlFor={id}
        className="pointer-events-none absolute left-4 top-3.5 origin-left text-sm text-brand-steel transition-all duration-200 peer-focus:top-2 peer-focus:text-[11px] peer-focus:font-semibold peer-focus:text-brand-navy peer-[:not(:placeholder-shown)]:top-2 peer-[:not(:placeholder-shown)]:text-[11px] peer-[:not(:placeholder-shown)]:font-semibold peer-[:not(:placeholder-shown)]:text-brand-navy"
      >
        {label}
      </label>
    </div>
  );
}
