"use client";

import Link from "next/link";
import { useState } from "react";
import { ScrollReveal } from "@/components/ScrollReveal";

const categories = [
  {
    title: "Common questions",
    items: [
      {
        q: "How quickly can you respond after a storm?",
        a: "We prioritize storm calls and can often deploy emergency tarping to protect your interior while a full repair plan is finalized.",
      },
      {
        q: "Do you work with insurance claims?",
        a: "Yes—we document findings clearly and help you understand scope so you can navigate the claims process with confidence.",
      },
    ],
  },
  {
    title: "Roofing estimates",
    items: [
      {
        q: "What’s included in a free estimate?",
        a: "A thorough assessment of visible roofing components, photos when helpful, and a written scope with options—not a high-pressure sales pitch.",
      },
      {
        q: "How long does an estimate take?",
        a: "Most residential estimates are completed in a single visit; larger or commercial scopes may require additional documentation.",
      },
    ],
  },
  {
    title: "Roof repairs",
    items: [
      {
        q: "When is a repair enough vs. a replacement?",
        a: "It depends on age, damage extent, decking condition, and manufacturer life expectancy—we’ll explain the trade-offs clearly.",
      },
    ],
  },
  {
    title: "Roof pitch & tile",
    items: [
      {
        q: "How do you find the pitch of a roof?",
        a: "Pitch is measured as rise over run—our team uses professional methods to document slope for accurate material planning and safety.",
      },
      {
        q: "Is a tile roof right for my home?",
        a: "Tile can be an excellent long-term choice depending on structure, climate exposure, and style—we’ll help you weigh cost, weight, and maintenance.",
      },
      {
        q: "How long do tile roofs last?",
        a: "With quality materials and proper installation, many tile systems can last decades—individual components may need maintenance over time.",
      },
    ],
  },
];

type FaqProps = {
  hideHeading?: boolean;
  hideFooterLink?: boolean;
};

export function FAQPreview({ hideHeading = false, hideFooterLink = false }: FaqProps) {
  const [openKey, setOpenKey] = useState<string | null>("0-0");

  return (
    <section id="faq" className="section-y scroll-mt-24 bg-white">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {!hideHeading && (
          <ScrollReveal>
            <div className="mx-auto max-w-3xl text-center">
              <p className="text-sm font-bold uppercase tracking-widest text-brand-gold">FAQs</p>
              <h2 className="mt-2 font-display text-3xl font-bold text-brand-navy sm:text-4xl">
                Answers homeowners ask most
              </h2>
              <p className="mt-4 text-lg text-brand-steel">
                Straightforward guidance on estimates, repairs, and what to expect from a professional
                roofing partner.
              </p>
            </div>
          </ScrollReveal>
        )}

        <div className={`space-y-10 ${hideHeading ? "mt-0" : "mt-12"}`}>
          {categories.map((cat, ci) => (
            <div key={cat.title}>
              <h3 className="font-display text-xl font-bold text-brand-navy">{cat.title}</h3>
              <div className="mt-4 divide-y divide-brand-steel/10 rounded-2xl border border-brand-steel/10 bg-brand-cream/50">
                {cat.items.map((item, ii) => {
                  const key = `${ci}-${ii}`;
                  const open = openKey === key;
                  return (
                    <div key={item.q}>
                      <button
                        type="button"
                        onClick={() => setOpenKey(open ? null : key)}
                        className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left font-semibold text-brand-navy hover:bg-white/80"
                        aria-expanded={open}
                      >
                        {item.q}
                        <span className="text-brand-gold">{open ? "−" : "+"}</span>
                      </button>
                      {open && (
                        <div className="border-t border-brand-steel/10 bg-white px-5 py-4 text-brand-steel">
                          {item.a}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          ))}
        </div>

        {!hideFooterLink && (
          <div className="mt-10 text-center">
            <Link
              href="/faqs"
              className="inline-flex font-bold text-brand-navy underline-offset-4 hover:underline"
            >
              View all FAQs
            </Link>
          </div>
        )}
      </div>
    </section>
  );
}
