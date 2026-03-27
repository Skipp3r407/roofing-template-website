"use client";

import Link from "next/link";
import { aboutMegaMenu, mainNav } from "@/lib/nav";
import { BUSINESS_HOURS, COMPANY } from "@/lib/constants";

type Props = {
  open: boolean;
  onClose: () => void;
};

export function MobileMenu({ open, onClose }: Props) {
  return (
    <>
      <div
        className={`fixed inset-0 z-[60] bg-black/50 backdrop-blur-[2px] transition-opacity duration-300 lg:hidden ${
          open ? "pointer-events-auto opacity-100" : "pointer-events-none opacity-0"
        }`}
        aria-hidden={!open}
        onClick={onClose}
      />
      <aside
        className={`fixed inset-y-0 right-0 z-[70] flex w-[min(100%,20.5rem)] flex-col bg-brand-navy shadow-[-12px_0_40px_-10px_rgba(0,0,0,0.45)] transition-transform duration-300 ease-out lg:hidden ${
          open ? "translate-x-0" : "translate-x-full"
        }`}
        aria-label="Mobile navigation"
        aria-hidden={!open}
      >
        <div className="flex items-center justify-between border-b border-white/10 px-4 py-3.5">
          <Link href="/" onClick={onClose} className="flex min-w-0 shrink flex-col leading-tight">
            <span className="font-display text-lg font-bold text-white">Summit Ridge</span>
            <span className="text-[10px] font-bold uppercase tracking-widest text-brand-gold-light">Demo</span>
          </Link>
          <button
            type="button"
            onClick={onClose}
            className="rounded-lg p-2 text-white/90 hover:bg-white/10"
            aria-label="Close menu"
          >
            <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        <div className="flex flex-1 flex-col overflow-hidden">
          <div className="border-b border-white/10 px-4 py-4">
            <div className="flex flex-col gap-2">
              <a
                href={COMPANY.tel.main}
                className="rounded-xl bg-brand-gold py-3 text-center text-sm font-bold text-brand-navy shadow-md"
              >
                Call {COMPANY.phonesDisplay.main}
              </a>
              <Link
                href="/free-estimate"
                onClick={onClose}
                className="rounded-xl border border-white/20 py-3 text-center text-sm font-semibold text-white hover:bg-white/10"
              >
                Request a Free Estimate
              </Link>
            </div>
          </div>

          <nav className="flex-1 overflow-y-auto overscroll-contain px-4 py-4" aria-label="Primary">
            <ul className="flex flex-col gap-5">
              {mainNav.map((item) => (
                <li key={item.label}>
                  {"href" in item && item.href ? (
                    <Link
                      href={item.href}
                      onClick={onClose}
                      className="block text-[15px] font-semibold tracking-tight text-white"
                    >
                      {item.label}
                    </Link>
                  ) : (
                    <>
                      <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-brand-gold-light/90">
                        {item.label}
                      </p>
                      {item.label === "About" ? (
                        <div className="mt-3 space-y-4">
                          {aboutMegaMenu.map((col) => (
                            <div key={col.heading}>
                              <p className="text-[10px] font-semibold uppercase tracking-widest text-white/45">
                                {col.heading}
                              </p>
                              <ul className="mt-2 space-y-1 border-l border-white/10 pl-3">
                                {col.links.map((c) => (
                                  <li key={c.href}>
                                    <Link
                                      href={c.href}
                                      onClick={onClose}
                                      className="block py-1.5 text-[13px] text-white/95 hover:text-white"
                                    >
                                      {c.label}
                                    </Link>
                                  </li>
                                ))}
                              </ul>
                            </div>
                          ))}
                        </div>
                      ) : (
                        item.children && (
                          <ul className="mt-2 space-y-1 border-l border-white/10 pl-3">
                            {item.children.map((c) => (
                              <li key={c.href}>
                                <Link
                                  href={c.href}
                                  onClick={onClose}
                                  className="block py-1.5 text-[13px] text-white/95 hover:text-white"
                                >
                                  {c.label}
                                </Link>
                              </li>
                            ))}
                          </ul>
                        )
                      )}
                    </>
                  )}
                </li>
              ))}
            </ul>
          </nav>

          <div className="border-t border-white/10 px-4 py-4">
            <p className="text-[10px] font-bold uppercase tracking-widest text-brand-gold-light/85">{BUSINESS_HOURS.title}</p>
            <ul className="mt-2 space-y-1 text-[12px] text-white/80">
              {BUSINESS_HOURS.schedule.map((row) => (
                <li key={row.days} className="flex justify-between gap-2">
                  <span className="text-white/55">{row.days}</span>
                  <span className="shrink-0 font-medium tabular-nums">{row.hours}</span>
                </li>
              ))}
            </ul>
            <p className="mt-3 text-[10px] leading-snug text-white/40">{BUSINESS_HOURS.note}</p>
            <p className="mt-4 text-[11px] text-white/45">License #{COMPANY.license}</p>
          </div>
        </div>
      </aside>
    </>
  );
}
