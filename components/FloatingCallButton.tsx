"use client";

import { COMPANY } from "@/lib/constants";

export function FloatingCallButton() {
  return (
    <a
      href={COMPANY.tel.main}
      className="fixed bottom-4 right-4 z-40 flex items-center gap-2 rounded-full bg-brand-gold px-4 py-3 text-sm font-bold text-brand-navy shadow-glow ring-2 ring-brand-navy/20 transition hover:bg-brand-gold-light lg:hidden"
      aria-label={`Call ${COMPANY.phones.main}`}
    >
      <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={2}
          d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"
        />
      </svg>
      Call now
    </a>
  );
}
