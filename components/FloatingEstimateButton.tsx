"use client";

import Link from "next/link";

/** Sticky conversion CTA — used on high-intent service landings */
export function FloatingEstimateButton() {
  return (
    <Link
      href="/free-estimate"
      className="fixed bottom-4 right-4 z-[42] flex min-h-[52px] min-w-[12rem] max-w-[calc(100vw-2rem)] items-center justify-center rounded-full bg-brand-gold px-5 py-3.5 text-sm font-bold text-brand-navy shadow-[0_12px_40px_-8px_rgba(0,0,0,0.35)] ring-2 ring-brand-navy/15 transition hover:bg-brand-gold-light sm:text-base"
    >
      Get Free Estimate
    </Link>
  );
}
