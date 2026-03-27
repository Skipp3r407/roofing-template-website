"use client";

import Link from "next/link";
import { useCallback, useEffect, useMemo, useState } from "react";
import { SafeImage } from "@/components/SafeImage";
import { ScrollReveal } from "@/components/ScrollReveal";
import { COMPANY } from "@/lib/constants";
import {
  GALLERY_LOAD_MORE_STEP,
  type GalleryFilterId,
  GALLERY_FILTERS,
  galleryPageCopy,
  galleryVideos,
  getGalleryShots,
  type GalleryShot,
} from "@/lib/gallery-content";

function LiteYouTubeCard({ youtubeId, title }: { youtubeId: string; title: string }) {
  const [playing, setPlaying] = useState(false);

  return (
    <div className="group relative overflow-hidden rounded-2xl shadow-[0_12px_40px_-12px_rgba(15,23,42,0.45)] ring-1 ring-slate-200/80 transition duration-300 hover:-translate-y-1 hover:shadow-[0_20px_50px_-12px_rgba(15,23,42,0.35)] hover:ring-brand-sky/40">
      <div className="aspect-video w-full bg-slate-900">
        {!playing ? (
          <button
            type="button"
            onClick={() => setPlaying(true)}
            className="relative flex h-full w-full items-stretch text-left"
            aria-label={`Play video: ${title}`}
          >
            {/* eslint-disable-next-line @next/next/no-img-element -- lite embed poster */}
            <img
              src={`https://i.ytimg.com/vi/${youtubeId}/hqdefault.jpg`}
              alt=""
              className="h-full w-full object-cover transition duration-500 group-hover:scale-[1.03]"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-brand-navy/85 via-brand-navy/20 to-transparent" />
            <div className="absolute inset-0 bg-brand-navy/10 transition group-hover:bg-brand-navy/0" />
            <span className="absolute inset-0 flex items-center justify-center">
              <span className="flex h-16 w-16 items-center justify-center rounded-full bg-white text-brand-navy shadow-xl ring-4 ring-white/30 transition duration-300 group-hover:scale-110 group-hover:ring-brand-gold/40">
                <svg className="ml-1 h-7 w-7" viewBox="0 0 24 24" fill="currentColor" aria-hidden>
                  <path d="M8 5v14l11-7z" />
                </svg>
              </span>
            </span>
            <span className="absolute bottom-0 left-0 right-0 px-4 pb-4 pt-12 text-sm font-bold leading-snug text-white sm:text-base">
              {title}
            </span>
          </button>
        ) : (
          <iframe
            className="h-full min-h-[200px] w-full"
            src={`https://www.youtube-nocookie.com/embed/${youtubeId}?autoplay=1&rel=0`}
            title={title}
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
            allowFullScreen
          />
        )}
      </div>
    </div>
  );
}

function GalleryPhotoCard({
  shot,
  index,
  onOpen,
}: {
  shot: GalleryShot;
  index: number;
  onOpen: () => void;
}) {
  const [loaded, setLoaded] = useState(false);

  return (
    <button
      type="button"
      onClick={onOpen}
      className="group relative aspect-square w-full overflow-hidden rounded-xl bg-slate-200 shadow-md ring-1 ring-slate-200/80 transition duration-300 hover:z-[1] hover:shadow-xl hover:ring-brand-sky/25 sm:aspect-[4/3]"
      style={{ animationDelay: `${Math.min(index, 12) * 35}ms` }}
    >
      <SafeImage
        src={shot.src}
        alt={shot.alt}
        fill
        sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 20vw"
        loading="lazy"
        onLoad={() => setLoaded(true)}
        className={`object-cover transition duration-500 ease-out group-hover:scale-105 ${
          loaded ? "opacity-100 translate-y-0" : "opacity-0 translate-y-3"
        }`}
      />
      {!loaded && <div className="absolute inset-0 animate-pulse bg-slate-200" aria-hidden />}
      <span className="pointer-events-none absolute inset-0 bg-gradient-to-t from-brand-navy/55 via-transparent to-transparent opacity-0 transition duration-300 group-hover:opacity-100" />
      <span className="absolute bottom-2 left-2 rounded-md bg-white/95 px-2 py-0.5 text-[10px] font-bold uppercase tracking-wide text-brand-navy opacity-0 shadow-sm transition group-hover:opacity-100 sm:text-xs">
        View
      </span>
    </button>
  );
}

export function GalleryPageExperience() {
  const allShots = useMemo(() => getGalleryShots(), []);
  const [filter, setFilter] = useState<GalleryFilterId>("all");
  const [lightbox, setLightbox] = useState<number | null>(null);
  const [shown, setShown] = useState(GALLERY_LOAD_MORE_STEP);

  const filtered = useMemo(() => {
    if (filter === "all") return allShots;
    return allShots.filter((s) => s.category === filter);
  }, [allShots, filter]);

  const visible = useMemo(() => filtered.slice(0, shown), [filtered, shown]);

  const openAt = useCallback(
    (shot: GalleryShot) => {
      const i = filtered.findIndex((s) => s.id === shot.id);
      setLightbox(i >= 0 ? i : 0);
    },
    [filtered],
  );

  const closeLightbox = useCallback(() => setLightbox(null), []);

  const goPrev = useCallback(() => {
    setLightbox((i) => (i === null || i <= 0 ? i : i - 1));
  }, []);

  const goNext = useCallback(() => {
    setLightbox((i) =>
      i === null || i >= filtered.length - 1 ? i : i + 1,
    );
  }, [filtered.length]);

  useEffect(() => {
    if (lightbox === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeLightbox();
      if (e.key === "ArrowLeft") goPrev();
      if (e.key === "ArrowRight") goNext();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [lightbox, closeLightbox, goPrev, goNext]);

  const onFilterChange = (id: GalleryFilterId) => {
    setFilter(id);
    setShown(GALLERY_LOAD_MORE_STEP);
  };

  return (
    <>
      <section className="relative border-b border-slate-200/90 bg-gradient-to-b from-slate-50 via-white to-slate-50 py-14 lg:py-20">
        <div
          className="pointer-events-none absolute inset-0 opacity-[0.4]"
          style={{
            backgroundImage: `radial-gradient(circle at 1px 1px, rgb(148 163 184 / 0.35) 1px, transparent 0)`,
            backgroundSize: "24px 24px",
          }}
          aria-hidden
        />
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <ScrollReveal>
            <div className="mx-auto max-w-3xl text-center">
              <p className="text-sm font-bold uppercase tracking-[0.2em] text-brand-sky">Videos</p>
              <h2 className="mt-3 font-display text-2xl font-bold text-brand-navy sm:text-3xl">
                See our work in motion
              </h2>
              <p className="mt-3 text-brand-steel">
                {galleryVideos.length > 0
                  ? "Featured videos—tap play to watch."
                  : "Video spotlights are disabled in this demo build. Browse project photos below."}
              </p>
            </div>
          </ScrollReveal>
          {galleryVideos.length > 0 && (
            <div className="mt-10 grid gap-8 md:grid-cols-2 md:gap-10">
              {galleryVideos.map((v) => (
                <LiteYouTubeCard key={v.youtubeId} youtubeId={v.youtubeId} title={v.title} />
              ))}
            </div>
          )}
        </div>
      </section>

      <section
        id="project-photos"
        className="relative scroll-mt-28 border-b border-slate-200/90 bg-white py-14 lg:py-20"
      >
        <div
          className="pointer-events-none absolute inset-0 bg-[linear-gradient(135deg,rgba(248,250,252,0.9)_0%,transparent_40%,rgba(241,245,249,0.5)_100%)]"
          aria-hidden
        />
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <div>
              <p className="text-sm font-bold uppercase tracking-widest text-brand-sky">Project gallery</p>
              <h2 className="mt-2 font-display text-2xl font-bold text-brand-navy sm:text-3xl">
                Explore recent jobs
              </h2>
              <p className="mt-2 max-w-xl text-brand-steel">
                Filter by roof type or project stage. Demo gallery—replace imagery with your real project photos.
              </p>
            </div>
            <p className="text-sm font-semibold text-brand-navy lg:text-right">
              <span className="block text-brand-gold">{galleryPageCopy.trustLine}</span>
              <span className="mt-1 block text-slate-600">{galleryPageCopy.urgencyLine}</span>
            </p>
          </div>

          <div
            className="mt-8 flex flex-wrap gap-2"
            role="tablist"
            aria-label="Filter gallery by category"
          >
            {GALLERY_FILTERS.map((f) => {
              const active = filter === f.id;
              return (
                <button
                  key={f.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => onFilterChange(f.id)}
                  className={`rounded-full border px-4 py-2 text-sm font-semibold transition ${
                    active
                      ? "border-brand-navy bg-brand-navy text-white shadow-md"
                      : "border-slate-200 bg-white text-brand-navy hover:border-brand-sky/50 hover:bg-slate-50"
                  }`}
                >
                  {f.label}
                </button>
              );
            })}
          </div>

          <div className="mt-10 grid grid-cols-2 gap-3 sm:grid-cols-2 md:gap-4 lg:grid-cols-4 xl:grid-cols-5 2xl:grid-cols-6">
            {visible.map((shot, i) => (
              <GalleryPhotoCard key={shot.id} shot={shot} index={i} onOpen={() => openAt(shot)} />
            ))}
          </div>

          {visible.length === 0 && (
            <p className="mt-8 text-center text-brand-steel">No photos in this category yet—try another filter.</p>
          )}

          {shown < filtered.length && (
            <div className="mt-10 flex justify-center">
              <button
                type="button"
                onClick={() => setShown((s) => Math.min(s + GALLERY_LOAD_MORE_STEP, filtered.length))}
                className="rounded-xl border-2 border-brand-navy/15 bg-white px-8 py-3 text-sm font-bold text-brand-navy shadow-sm transition hover:border-brand-gold/50 hover:bg-brand-cream"
              >
                Load more ({filtered.length - shown} remaining)
              </button>
            </div>
          )}
        </div>
      </section>

      <section className="border-b border-slate-200/90 bg-slate-50 py-12 pb-28 lg:py-16 lg:pb-16">
        <div className="mx-auto flex max-w-4xl flex-col items-center gap-6 px-4 text-center sm:px-6">
          <p className="text-lg font-medium text-brand-navy">{galleryPageCopy.urgencyLine}</p>
          <div className="flex flex-col gap-3 sm:flex-row sm:justify-center">
            <Link
              href="/free-estimate"
              className="inline-flex min-h-[52px] items-center justify-center rounded-xl bg-brand-gold px-8 text-base font-bold text-brand-navy shadow-md transition hover:bg-brand-gold-light"
            >
              {galleryPageCopy.estimateButton}
            </Link>
            <a
              href={COMPANY.tel.main}
              className="inline-flex min-h-[52px] items-center justify-center rounded-xl border-2 border-brand-navy/15 bg-white px-8 text-base font-bold text-brand-navy transition hover:border-brand-gold/45"
            >
              Call {COMPANY.phonesDisplay.main}
            </a>
          </div>
        </div>
      </section>

      {lightbox !== null && filtered[lightbox] && (
        <div
          className="fixed inset-0 z-[100] flex items-center justify-center bg-brand-navy/95 p-4 backdrop-blur-md"
          role="dialog"
          aria-modal="true"
          aria-label="Photo viewer"
          onClick={closeLightbox}
        >
          <div
            className="relative flex h-[min(90dvh,880px)] w-full max-w-6xl flex-col"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="relative min-h-0 flex-1">
              <SafeImage
                src={filtered[lightbox].src}
                alt={filtered[lightbox].alt}
                fill
                className="object-contain"
                sizes="100vw"
                priority
              />
            </div>
            <p className="mt-3 text-center text-sm text-white/90">{filtered[lightbox].alt}</p>
            <div className="mt-4 flex items-center justify-center gap-3">
              <button
                type="button"
                onClick={goPrev}
                disabled={lightbox <= 0}
                className="rounded-full border border-white/30 px-4 py-2 text-sm font-bold text-white disabled:opacity-30"
              >
                Previous
              </button>
              <button
                type="button"
                onClick={closeLightbox}
                className="rounded-full bg-white px-5 py-2 text-sm font-bold text-brand-navy"
              >
                Close
              </button>
              <button
                type="button"
                onClick={goNext}
                disabled={lightbox >= filtered.length - 1}
                className="rounded-full border border-white/30 px-4 py-2 text-sm font-bold text-white disabled:opacity-30"
              >
                Next
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
