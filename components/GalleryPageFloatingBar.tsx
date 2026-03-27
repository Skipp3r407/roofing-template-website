"use client";

import Link from "next/link";
import { COMPANY } from "@/lib/constants";
import { galleryPageCopy } from "@/lib/gallery-content";

/** Mobile-first sticky conversion bar for the gallery page (call + estimate + trust + urgency). */
export function GalleryPageFloatingBar() {
  return (
    <div className="fixed bottom-0 left-0 right-0 z-[45] border-t border-white/10 bg-brand-navy/95 p-3 shadow-[0_-8px_32px_rgba(0,0,0,0.2)] backdrop-blur-md lg:hidden">
      <p className="mb-2 text-center text-[11px] font-medium leading-snug text-white/90">
        <span className="text-brand-gold-light">{galleryPageCopy.trustLine}</span>
        <span className="mx-2 text-white/30" aria-hidden>
          ·
        </span>
        <span>{galleryPageCopy.urgencyLine}</span>
      </p>
      <div className="flex gap-2">
        <a
          href={COMPANY.tel.main}
          className="flex min-h-[48px] flex-1 items-center justify-center gap-2 rounded-xl border-2 border-white/25 bg-white/10 px-3 text-sm font-bold text-white transition hover:bg-white/15"
        >
          <svg className="h-5 w-5 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"
            />
          </svg>
          Call now
        </a>
        <Link
          href="/free-estimate"
          className="flex min-h-[48px] flex-[1.15] items-center justify-center rounded-xl bg-brand-gold px-3 text-sm font-bold text-brand-navy shadow-md transition hover:bg-brand-gold-light"
        >
          {galleryPageCopy.estimateButton}
        </Link>
      </div>
    </div>
  );
}
