"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { aboutMegaMenu, mainNav } from "@/lib/nav";
import { COMPANY } from "@/lib/constants";
import { MobileMenu } from "@/components/MobileMenu";

export function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  useEffect(() => {
    setOpen(false);
    setOpenDropdown(null);
  }, [pathname]);

  return (
    <>
      <header
        className={`fixed top-0 z-50 w-full border-b text-white transition-all duration-300 ${
          scrolled
            ? "border-white/10 bg-brand-navy/95 shadow-[0_8px_30px_-10px_rgba(0,0,0,0.45)] backdrop-blur-md"
            : "border-transparent bg-brand-navy/88 backdrop-blur-sm"
        }`}
      >
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-3 px-4 py-2.5 sm:gap-4 lg:px-6 lg:py-3">
          <Link
            href="/"
            className="relative z-10 flex min-w-0 max-w-[11rem] shrink-0 flex-col leading-tight sm:max-w-[13rem]"
          >
            <span className="font-display text-[1.05rem] font-bold tracking-tight text-white drop-shadow-sm sm:text-xl">
              Summit Ridge
            </span>
            <span className="text-[0.65rem] font-bold uppercase tracking-[0.12em] text-brand-gold-light sm:text-[11px]">
              Roofing · Demo build
            </span>
          </Link>

          <nav
            className="hidden items-center gap-0.5 lg:flex"
            onMouseLeave={() => setOpenDropdown(null)}
          >
            {mainNav.map((item) => {
              const hasChildren = Boolean(item.children?.length);
              if (!hasChildren && item.href) {
                return (
                  <Link
                    key={item.label}
                    href={item.href}
                    className={`rounded-md px-2.5 py-2 text-[13px] font-semibold tracking-tight text-white shadow-[0_1px_0_rgba(0,0,0,0.25)] transition ${
                      pathname === item.href
                        ? "bg-white/15 text-white"
                        : "hover:bg-white/12 hover:text-white"
                    }`}
                  >
                    {item.label}
                  </Link>
                );
              }
              const isOpen = openDropdown === item.label;
              const isAbout = item.label === "About";

              return (
                <div
                  key={item.label}
                  className="relative"
                  onMouseEnter={() => setOpenDropdown(item.label)}
                >
                  <button
                    type="button"
                    className={`flex items-center gap-0.5 rounded-md px-2.5 py-2 text-[13px] font-semibold tracking-tight text-white shadow-[0_1px_0_rgba(0,0,0,0.25)] transition ${
                      isOpen ? "bg-white/15 text-white" : "hover:bg-white/12 hover:text-white"
                    }`}
                    aria-expanded={isOpen}
                    aria-haspopup="true"
                    onClick={() => setOpenDropdown((d) => (d === item.label ? null : item.label))}
                  >
                    {item.label}
                    <svg
                      className={`h-3.5 w-3.5 text-white/90 transition duration-200 ${
                        isOpen ? "rotate-180" : ""
                      }`}
                      viewBox="0 0 20 20"
                      fill="currentColor"
                      aria-hidden
                    >
                      <path
                        fillRule="evenodd"
                        d="M5.23 7.21a.75.75 0 011.06.02L10 11.168l3.71-3.94a.75.75 0 111.08 1.04l-4.25 4.5a.75.75 0 01-1.08 0l-4.25-4.5a.75.75 0 01.02-1.06z"
                        clipRule="evenodd"
                      />
                    </svg>
                  </button>
                  {isOpen && item.children && (
                    <div
                      className="absolute left-0 top-full z-[60] max-w-[min(100vw-1.25rem,42rem)] pt-1.5"
                      role="menu"
                    >
                      {isAbout ? (
                        <div className="flex overflow-hidden rounded-xl border border-white/12 bg-[#151d2b] text-white shadow-[0_20px_50px_-12px_rgba(0,0,0,0.65)] ring-1 ring-black/30">
                          {aboutMegaMenu.map((col, ci) => (
                            <div
                              key={col.heading}
                              className={`flex flex-col py-3 ${
                                ci === 0
                                  ? "min-w-[12.5rem] max-w-[14rem] pl-3 pr-3 sm:min-w-[13rem]"
                                  : ci === 1
                                    ? "min-w-[11rem] max-w-[12rem] border-l border-white/10 px-3"
                                    : "min-w-[14rem] max-w-[16rem] border-l border-white/10 pl-3 pr-4 sm:min-w-[15rem]"
                              }`}
                            >
                              <p className="mb-2 px-1 text-[10px] font-bold uppercase tracking-[0.16em] text-brand-gold-light">
                                {col.heading}
                              </p>
                              <ul className="flex flex-col gap-0.5">
                                {col.links.map((c) => (
                                  <li key={c.href}>
                                    <Link
                                      href={c.href}
                                      role="menuitem"
                                      className="block rounded-lg px-2.5 py-2 text-left text-[13px] font-medium leading-snug text-white transition hover:bg-brand-gold/[0.12] hover:text-white"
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
                        <div className="w-[12.25rem] max-w-[calc(100vw-2rem)] overflow-hidden rounded-md border border-white/10 bg-[#1a2332] py-0.5 text-white shadow-[0_12px_32px_-8px_rgba(0,0,0,0.5)] ring-1 ring-black/25">
                          {item.children.map((c) => (
                            <Link
                              key={c.href}
                              href={c.href}
                              role="menuitem"
                              className="block px-2.5 py-1.5 text-left text-[12px] font-medium leading-tight text-white transition hover:bg-brand-gold/15 hover:text-white"
                            >
                              {c.label}
                            </Link>
                          ))}
                        </div>
                      )}
                    </div>
                  )}
                </div>
              );
            })}
          </nav>

          <div className="hidden items-center gap-2.5 lg:flex">
            <a
              href={COMPANY.tel.main}
              className="hidden text-[13px] font-bold tabular-nums text-white xl:inline xl:max-w-[9.5rem] xl:truncate 2xl:max-w-none"
              title={COMPANY.phones.main}
            >
              {COMPANY.phones.main}
            </a>
            <Link
              href="/free-estimate"
              className="rounded-lg bg-brand-gold px-3.5 py-2 text-[13px] font-bold text-brand-navy shadow-md transition hover:bg-brand-gold-light hover:shadow-[0_0_0_1px_rgba(201,162,39,0.35)]"
            >
              Free Estimate
            </Link>
          </div>

          <div className="flex items-center gap-1.5 lg:hidden">
            <a
              href={COMPANY.tel.main}
              className="rounded-lg bg-brand-gold px-2.5 py-2 text-[11px] font-bold text-brand-navy sm:px-3 sm:text-xs"
            >
              Call
            </a>
            <button
              type="button"
              onClick={() => setOpen(true)}
              className="rounded-lg p-2 text-white hover:bg-white/10"
              aria-label="Open menu"
              aria-expanded={open}
            >
              <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            </button>
          </div>
        </div>
      </header>
      <MobileMenu open={open} onClose={() => setOpen(false)} />
    </>
  );
}
