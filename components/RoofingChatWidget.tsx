"use client";

import Link from "next/link";
import { useCallback, useEffect, useId, useRef, useState } from "react";
import { COMPANY } from "@/lib/constants";
import { ROOFING_CHAT_QUESTIONS, type RoofingChatQA } from "@/lib/roofing-chat-questions";

export function RoofingChatWidget() {
  const panelId = useId();
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState<RoofingChatQA | null>(null);
  const wrapRef = useRef<HTMLDivElement>(null);

  const close = useCallback(() => {
    setOpen(false);
    setActive(null);
  }, []);

  useEffect(() => {
    if (!open) return;
    const onDoc = (e: MouseEvent) => {
      if (wrapRef.current && !wrapRef.current.contains(e.target as Node)) close();
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
    };
    document.addEventListener("mousedown", onDoc);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onDoc);
      document.removeEventListener("keydown", onKey);
    };
  }, [open, close]);

  return (
    <div ref={wrapRef} className="relative flex flex-col items-end">
      {open && (
        <div
          id={panelId}
          role="dialog"
          aria-label="Roofing questions"
          className="absolute bottom-[calc(100%+0.5rem)] right-0 z-50 flex max-h-[min(70vh,26rem)] w-[min(calc(100vw-2rem),22rem)] flex-col overflow-hidden rounded-2xl border border-slate-200/90 bg-white shadow-[0_20px_50px_-12px_rgba(15,23,42,0.35)] ring-1 ring-slate-900/5"
        >
          <div className="flex items-start justify-between gap-2 border-b border-slate-100 bg-brand-navy px-4 py-3">
            <div>
              <p className="text-[11px] font-bold uppercase tracking-widest text-brand-gold-light">Help</p>
              <p className="font-display text-base font-bold text-white">Common roofing questions</p>
            </div>
            <button
              type="button"
              onClick={close}
              className="rounded-lg p-1.5 text-white/80 transition hover:bg-white/10 hover:text-white"
              aria-label="Close"
            >
              <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>

          <div className="flex min-h-0 flex-1 flex-col">
            {!active ? (
              <ul className="max-h-[min(52vh,22rem)] overflow-y-auto overscroll-contain px-2 py-2">
                {ROOFING_CHAT_QUESTIONS.map((item) => (
                  <li key={item.id} className="border-b border-slate-100 last:border-0">
                    <button
                      type="button"
                      onClick={() => setActive(item)}
                      className="flex w-full gap-2 rounded-lg px-3 py-2.5 text-left text-sm font-semibold text-brand-navy transition hover:bg-slate-50"
                    >
                      <span className="mt-0.5 shrink-0 text-brand-gold" aria-hidden>
                        →
                      </span>
                      <span>{item.q}</span>
                    </button>
                  </li>
                ))}
              </ul>
            ) : (
              <div className="flex max-h-[min(52vh,22rem)] flex-col overflow-hidden">
                <button
                  type="button"
                  onClick={() => setActive(null)}
                  className="flex shrink-0 items-center gap-1 border-b border-slate-100 px-3 py-2 text-xs font-bold uppercase tracking-wide text-brand-sky transition hover:bg-slate-50"
                >
                  <span aria-hidden>←</span> All questions
                </button>
                <div className="min-h-0 overflow-y-auto overscroll-contain px-4 py-3">
                  <p className="text-sm font-bold text-brand-navy">{active.q}</p>
                  <p className="mt-3 text-sm leading-relaxed text-brand-steel">{active.a}</p>
                </div>
              </div>
            )}
          </div>

          <div className="border-t border-slate-100 bg-slate-50 px-4 py-3">
            <p className="text-xs text-brand-steel">
              Still unsure?{" "}
              <Link href="/faqs" className="font-bold text-brand-navy underline-offset-2 hover:underline">
                FAQs
              </Link>{" "}
              or{" "}
              <Link href="/free-estimate" className="font-bold text-brand-navy underline-offset-2 hover:underline">
                free estimate
              </Link>
              .
            </p>
            <a
              href={COMPANY.tel.main}
              className="mt-2 inline-flex text-xs font-bold text-brand-sky hover:text-brand-navy"
            >
              Call {COMPANY.phonesDisplay.main}
            </a>
          </div>
        </div>
      )}

      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        aria-expanded={open}
        aria-controls={open ? panelId : undefined}
        className="flex h-12 w-12 items-center justify-center rounded-full bg-brand-navy text-white shadow-lg ring-1 ring-white/10 transition hover:bg-brand-slate"
        aria-label={open ? "Close roofing questions" : "Open roofing questions"}
      >
        {open ? (
          <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
          </svg>
        ) : (
          <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z"
            />
          </svg>
        )}
      </button>
    </div>
  );
}
