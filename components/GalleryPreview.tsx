"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { ScrollReveal } from "@/components/ScrollReveal";
import { SafeImage } from "@/components/SafeImage";
import { getGalleryShots } from "@/lib/gallery-content";

type GalleryProps = {
  hideHeading?: boolean;
  /** When set, only the first N photos are shown (e.g. home page teaser). */
  maxItems?: number;
};

export function GalleryPreview({ hideHeading = false, maxItems }: GalleryProps) {
  const [active, setActive] = useState<number | null>(null);

  const shots = useMemo(() => {
    const all = getGalleryShots();
    return maxItems != null ? all.slice(0, maxItems) : all;
  }, [maxItems]);

  return (
    <section id="gallery" className="section-y scroll-mt-24 bg-brand-cream">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {!hideHeading && (
          <ScrollReveal>
            <div className="flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-end">
              <div className="max-w-2xl">
                <p className="text-sm font-bold uppercase tracking-widest text-brand-gold">Gallery</p>
                <h2 className="mt-2 font-display text-3xl font-bold text-brand-navy sm:text-4xl">
                  Real projects. Real craftsmanship.
                </h2>
                <p className="mt-3 text-brand-steel">
                  Browse a sample of our work—then open the full gallery for more Central Florida projects.
                </p>
              </div>
              <Link
                href="/gallery"
                className="inline-flex shrink-0 rounded-xl bg-brand-navy px-6 py-3 font-bold text-white transition hover:bg-brand-slate"
              >
                View full gallery
              </Link>
            </div>
          </ScrollReveal>
        )}

        <div
          className={`grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 ${hideHeading ? "" : "mt-10 md:mt-12"}`}
        >
          {shots.map((img, i) => (
            <ScrollReveal key={img.src}>
              <button
                type="button"
                onClick={() => setActive(i)}
                className="group relative block aspect-[4/3] w-full overflow-hidden rounded-xl ring-1 ring-brand-steel/10"
              >
                <SafeImage
                  src={img.src}
                  alt={img.alt}
                  fill
                  priority={i < 3}
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  className="object-cover transition duration-500 group-hover:scale-[1.02]"
                />
                <span className="pointer-events-none absolute inset-0 bg-brand-navy/0 transition group-hover:bg-brand-navy/20" />
                <span className="absolute bottom-3 left-3 rounded-full bg-white/95 px-3 py-1 text-xs font-semibold text-brand-navy opacity-0 shadow-sm transition group-hover:opacity-100">
                  Enlarge
                </span>
              </button>
            </ScrollReveal>
          ))}
        </div>
      </div>

      {active !== null && (
        <div
          className="fixed inset-0 z-[100] flex items-center justify-center bg-brand-navy/92 p-4 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-label="Gallery image enlarged"
          onClick={() => setActive(null)}
        >
          <div
            className="relative h-[min(88dvh,800px)] w-full max-w-5xl"
            onClick={(e) => e.stopPropagation()}
          >
            <SafeImage
              src={shots[active].src}
              alt={shots[active].alt}
              fill
              className="object-contain"
              sizes="100vw"
              priority
            />
            <button
              type="button"
              className="absolute right-2 top-2 z-10 rounded-full bg-white px-3 py-1.5 text-sm font-bold text-brand-navy shadow-md"
              onClick={() => setActive(null)}
            >
              Close
            </button>
          </div>
        </div>
      )}
    </section>
  );
}
