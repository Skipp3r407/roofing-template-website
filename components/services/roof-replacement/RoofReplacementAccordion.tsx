"use client";

import { useState } from "react";
import { roofReplacementAccordionItems, roofReplacementAccordionTitle } from "@/lib/roof-replacement-content";

export function RoofReplacementAccordion() {
  const [openId, setOpenId] = useState<string | null>(roofReplacementAccordionItems[0]?.id ?? null);

  return (
    <section className="border-b border-brand-steel/10 bg-white py-16 lg:py-24">
      <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
        <h2 className="text-center font-display text-2xl font-bold text-brand-navy sm:text-3xl lg:text-4xl">
          {roofReplacementAccordionTitle}
        </h2>
        <div className="mt-10 space-y-3">
          {roofReplacementAccordionItems.map((item) => {
            const isOpen = openId === item.id;
            return (
              <div
                key={item.id}
                className={`overflow-hidden rounded-2xl border transition-shadow duration-300 ${
                  isOpen
                    ? "border-brand-sky/40 shadow-[0_12px_40px_-16px_rgba(15,23,42,0.18)] ring-1 ring-brand-sky/20"
                    : "border-brand-steel/12 bg-brand-cream/40 shadow-sm hover:border-brand-steel/20"
                }`}
              >
                <button
                  type="button"
                  onClick={() => setOpenId(isOpen ? null : item.id)}
                  className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left sm:px-6 sm:py-5"
                  aria-expanded={isOpen}
                >
                  <span className="font-display text-lg font-bold text-brand-navy sm:text-xl">{item.title}</span>
                  <span
                    className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-brand-steel/15 bg-white text-brand-navy transition duration-300 ${
                      isOpen ? "rotate-180 bg-brand-navy text-white" : ""
                    }`}
                    aria-hidden
                  >
                    <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                    </svg>
                  </span>
                </button>
                <div
                  className={`grid transition-[grid-template-rows] duration-300 ease-out ${
                    isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
                  }`}
                >
                  <div className="overflow-hidden">
                    <p className="border-t border-brand-steel/10 px-5 pb-5 pt-1 text-base leading-relaxed text-brand-steel sm:px-6 sm:pb-6">
                      {item.body}
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
