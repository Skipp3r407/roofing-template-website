"use client";

import { useEffect, useState } from "react";

type Props = {
  /** When true, parent handles position (e.g. {@link FloatingAssistDock}). */
  docked?: boolean;
};

export function BackToTopButton({ docked = false }: Props) {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 400);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  if (!visible) return null;

  const positionClass = docked
    ? "relative z-40"
    : "fixed bottom-24 right-4 z-40 lg:bottom-8";

  return (
    <button
      type="button"
      onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
      className={`${positionClass} flex h-12 w-12 items-center justify-center rounded-full bg-brand-navy text-white shadow-lg ring-1 ring-white/10 transition hover:bg-brand-slate`}
      aria-label="Back to top"
    >
      <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 10l7-7m0 0l7 7m-7-7v18" />
      </svg>
    </button>
  );
}
