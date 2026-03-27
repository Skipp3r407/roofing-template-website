import type { Metadata } from "next";
import Link from "next/link";
import { SiteShell } from "@/components/SiteShell";
import { GalleryPageExperience } from "@/components/GalleryPageExperience";
import { ScrollReveal } from "@/components/ScrollReveal";
import { COMPANY } from "@/lib/constants";
import {
  GALLERY_META,
  galleryHeroCopy,
  galleryPageCopy,
} from "@/lib/gallery-content";

export const metadata: Metadata = {
  title: GALLERY_META.title,
  description: GALLERY_META.description,
};

export default function GalleryPage() {
  return (
    <SiteShell floatingCta="gallery">
      <section className="relative overflow-hidden bg-gradient-to-br from-slate-900 via-brand-navy to-slate-800 pb-14 pt-[4.75rem] sm:pt-24 lg:pb-20 lg:pt-28">
        <div
          className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_right,rgba(255,255,255,0.04)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.04)_1px,transparent_1px)] bg-[size:40px_40px]"
          aria-hidden
        />
        <div
          className="pointer-events-none absolute -right-24 top-0 h-96 w-96 rounded-full bg-brand-sky/10 blur-3xl"
          aria-hidden
        />
        <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <ScrollReveal>
            <p className="text-xs font-bold uppercase tracking-[0.25em] text-brand-gold-light sm:text-sm">
              {COMPANY.name}
            </p>
            <h1 className="mt-3 max-w-4xl font-display text-3xl font-bold leading-tight text-white sm:text-4xl lg:text-5xl">
              {galleryHeroCopy.title}
            </h1>
            <p className="mt-3 max-w-4xl text-xl font-semibold text-white/90 sm:text-2xl">
              {galleryHeroCopy.subtitle}
            </p>
            <p className="mt-4 max-w-2xl text-base text-white/85 sm:text-lg">
              Real projects across Central Florida—photos, videos, and the same team you can call today.
            </p>
          </ScrollReveal>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link
              href="#recent-projects"
              className="inline-flex min-h-[48px] items-center justify-center rounded-xl bg-brand-gold px-6 text-sm font-bold text-brand-navy shadow-md transition hover:bg-brand-gold-light sm:px-8 sm:text-base"
            >
              View recent projects
            </Link>
            <Link
              href="/free-estimate"
              className="inline-flex min-h-[48px] items-center justify-center rounded-xl border-2 border-white/35 bg-white/10 px-6 text-sm font-bold text-white backdrop-blur-sm transition hover:bg-white/18 sm:px-8 sm:text-base"
            >
              {galleryPageCopy.estimateButton}
            </Link>
          </div>
        </div>
      </section>

      <section
        id="recent-projects"
        className="scroll-mt-28 border-b border-slate-200/90 bg-white py-14 lg:py-20"
      >
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
          <ScrollReveal>
            <p className="text-center text-sm font-bold uppercase tracking-[0.2em] text-brand-sky">
              {galleryPageCopy.sectionHeader}
            </p>
            <h2 className="mt-3 text-center font-display text-3xl font-bold text-brand-navy sm:text-4xl">
              {galleryPageCopy.mainTitle}
            </h2>
            <div className="mt-10 space-y-6 text-lg leading-relaxed text-slate-600">
              {galleryPageCopy.introParagraphs.map((p, i) => (
                <p key={i}>{p}</p>
              ))}
            </div>
          </ScrollReveal>
        </div>
      </section>

      <section className="border-b border-slate-200/90 bg-gradient-to-r from-brand-navy via-slate-800 to-brand-navy py-12 text-white lg:py-14">
        <div className="mx-auto flex max-w-7xl flex-col items-center gap-8 px-4 sm:flex-row sm:justify-between sm:px-6 lg:px-8">
          <div className="text-center sm:text-left">
            <h3 className="font-display text-xl font-bold uppercase tracking-[0.15em] text-brand-gold-light sm:text-2xl">
              {galleryPageCopy.callHeading}
            </h3>
            <a
              href={COMPANY.tel.main}
              className="mt-2 block text-3xl font-bold text-white hover:text-brand-gold-light sm:text-4xl"
            >
              {COMPANY.phonesDisplay.main}
            </a>
            <p className="mt-3 text-sm text-white/80">{galleryPageCopy.trustLine}</p>
            <p className="mt-1 text-sm font-semibold text-brand-gold-light">{galleryPageCopy.urgencyLine}</p>
          </div>
          <div className="flex w-full max-w-md flex-col gap-3 sm:w-auto">
            <Link
              href="/free-estimate"
              className="inline-flex min-h-[56px] items-center justify-center rounded-xl bg-brand-gold px-8 text-base font-bold text-brand-navy shadow-lg transition hover:bg-brand-gold-light"
            >
              {galleryPageCopy.estimateButton}
            </Link>
            <a
              href={COMPANY.tel.main}
              className="inline-flex min-h-[52px] items-center justify-center rounded-xl border-2 border-white/35 px-8 text-base font-bold text-white transition hover:bg-white/10"
            >
              Call now
            </a>
          </div>
        </div>
      </section>

      <GalleryPageExperience />

      <section className="border-t border-slate-200/90 bg-white py-10">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 px-4 sm:flex-row sm:px-6 lg:px-8">
          <Link href="/" className="font-semibold text-brand-navy hover:text-brand-gold">
            ← Back to home
          </Link>
          <Link href="/free-estimate" className="font-bold text-brand-navy hover:text-brand-gold">
            {galleryPageCopy.estimateButton} →
          </Link>
        </div>
      </section>
    </SiteShell>
  );
}
