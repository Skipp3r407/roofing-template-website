/**
 * Gallery — copy, media, and taxonomy (demo placeholders).
 * Each image matches its filter category. URLs use verified Unsplash `photo-*` ids.
 */

const unsplash = (photoId: string, w = 1600) =>
  `https://images.unsplash.com/photo-${photoId}?auto=format&fit=crop&w=${w}&q=85`;

/**
 * Per-gallery-id images aligned with `GALLERY_IMAGE_CATEGORY`.
 * Intentional duplicates (same URL, different id) keep variety in “All” minimal but avoid broken links.
 */
export const GALLERY_SHOT_SRC: Record<number, string> = {
  // Tile
  1: unsplash("1600607687939-ce8a6c25118c"),
  11: unsplash("1564013799919-ab600027ffc6"),
  19: unsplash("1600585154084-4e5fe7c39198"),

  // Flat / low-slope
  2: unsplash("1489515217757-5fd1be406fef"),
  13: unsplash("1600566753190-17f0baa2a6c3"),
  22: unsplash("1489515217757-5fd1be406fef", 1500),
  28: unsplash("1600607687644-c7171b42498b"),

  // Asphalt shingle
  3: unsplash("1600585154340-be6161a56a0c"),
  8: unsplash("1600585154363-67eb9e2e2099"),
  12: unsplash("1600607687920-4e2a09cf159d"),
  17: unsplash("1600047509807-ba8f99d2cdde"),
  21: unsplash("1600585154340-be6161a56a0c", 1550),
  26: unsplash("1502005229762-cf1b2da7c5d6"),

  // Metal
  4: unsplash("1632778149955-e80f8e42cb1b"),
  9: unsplash("1600585152915-d66bec56c9d4"),
  16: unsplash("1600607688969-a5bfcd646154"),
  24: unsplash("1632778149955-e80f8e42cb1b", 1500),

  // Repairs / in progress (storm, deck, work-in-progress look)
  6: unsplash("1632759145351-265297988b91"),
  7: unsplash("1628624747186-55f32b409050"),
  15: unsplash("1632759145351-265297988b91", 1450),
  23: unsplash("1628624747186-55f32b409050", 1450),

  // Completed installs
  5: unsplash("1512917774080-9991f1c4c750"),
  10: unsplash("1600047509807-ba8f99d2cdde"),
  14: unsplash("1600585154526-990dced4db0d"),
  20: unsplash("1600566753190-17f0baa2a6c3", 1550),
  25: unsplash("1512917774080-9991f1c4c750", 1550),
};

/** Gallery filenames on the live site (18 and 27 are not used). */
export const GALLERY_IMAGE_IDS = [
  1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 19, 20, 21, 22, 23, 24, 25, 26, 28,
] as const;

/** Filter categories (each photo has one primary tag for UX). */
export type GalleryFilterId =
  | "all"
  | "shingle"
  | "tile"
  | "metal"
  | "flat"
  | "repairs"
  | "completed";

export const GALLERY_FILTERS: { id: GalleryFilterId; label: string }[] = [
  { id: "all", label: "All" },
  { id: "shingle", label: "Shingle Roofs" },
  { id: "tile", label: "Tile Roofs" },
  { id: "metal", label: "Metal Roofs" },
  { id: "flat", label: "Flat Roofs" },
  { id: "repairs", label: "Repairs / In Progress" },
  { id: "completed", label: "Completed Projects" },
];

/**
 * Primary category per image — aligns with each photo in `GALLERY_SHOT_SRC`.
 */
export const GALLERY_IMAGE_CATEGORY: Record<number, Exclude<GalleryFilterId, "all">> = {
  1: "tile",
  2: "flat",
  3: "shingle",
  4: "metal",
  5: "completed",
  6: "repairs",
  7: "repairs",
  8: "shingle",
  9: "metal",
  10: "completed",
  11: "tile",
  12: "shingle",
  13: "flat",
  14: "completed",
  15: "repairs",
  16: "metal",
  17: "shingle",
  19: "tile",
  20: "completed",
  21: "shingle",
  22: "flat",
  23: "repairs",
  24: "metal",
  25: "completed",
  26: "shingle",
  28: "flat",
};

/** Alt text reflects the category subject. */
const ALT_BY_ID: Partial<Record<number, string>> = {
  1: "Clay or concrete tile roof on a Florida-style home (stock)",
  2: "Commercial flat roof and parapet (stock)",
  3: "Architectural asphalt shingles on a suburban home (stock)",
  4: "Standing seam metal roof panels (stock)",
  5: "Completed luxury home with new roof (stock)",
  6: "Storm sky over a residential roof — inspection / repair context (stock)",
  7: "Roof deck and materials during repair work (stock)",
  8: "Dimensional shingle roof, street view (stock)",
  9: "Modern home with metal roofing (stock)",
  10: "Newly completed roof and white exterior (stock)",
  11: "Upscale home with tile roof (stock)",
  12: "Residential shingle roof and gable (stock)",
  13: "Low-slope roof on multi-family building (stock)",
  14: "Completed re-roof — clean shingles and ridge (stock)",
  15: "Storm damage assessment — roof before repairs (stock)",
  16: "Distinctive metal and steep-slope roof (stock)",
  17: "Gray asphalt shingle roof on suburban home (stock)",
  19: "Slate or tile-style roof detail (stock)",
  20: "Finished flat and low-slope sections — completed job (stock)",
  21: "Architectural shingles — completed installation (stock)",
  22: "TPO-style flat roof surface (stock)",
  23: "Roof repair — underlayment and shingle detail (stock)",
  24: "Corrugated metal roof close-up (stock)",
  25: "Completed pool home with new roof (stock)",
  26: "Classic suburban home with shingle roof (stock)",
  28: "Contemporary building with low-slope roof (stock)",
};

export type GalleryShot = {
  id: number;
  src: string;
  alt: string;
  category: Exclude<GalleryFilterId, "all">;
};

export function galleryShotUrl(id: number): string {
  const url = GALLERY_SHOT_SRC[id];
  if (!url) {
    throw new Error(`Missing gallery image mapping for id ${id}`);
  }
  return url;
}

export function getGalleryShots(): GalleryShot[] {
  return GALLERY_IMAGE_IDS.map((id) => ({
    id,
    src: galleryShotUrl(id),
    alt: ALT_BY_ID[id] ?? `Roofing photo ${id} — demo stock image`,
    category: GALLERY_IMAGE_CATEGORY[id],
  }));
}

export const GALLERY_META = {
  title: "Gallery | Summit Ridge Roofing (Demo)",
  description:
    "Recent roofing projects—demo gallery. Tile, shingle, metal, flat roofs, repairs, and installs.",
};

/** Verbatim section labels and body copy from the live gallery page. */
export const galleryPageCopy = {
  sectionHeader: "ROOFING & REPAIR",
  mainTitle: "Recent Projects",
  /** Full intro — word-for-word preservation of meaning and detail. */
  introParagraphs: [
    "Welcome to our gallery page! Here, you can see a selection of our recent roofing projects in the Central Florida area. We take great pride in the work we do and are always striving to exceed our customers’ expectations.",
    "Our team of experienced roofing professionals has the skills and knowledge to handle any type of roofing project, big or small. From repairing damaged shingles to installing a brand new roof, we have the expertise to get the job done right.",
    "As you browse through our gallery, you’ll see a variety of roofing styles and materials, including asphalt shingles, metal roofing, and tile roofing. No matter what type of roof you have or what your style preferences are, we can help you find the perfect solution for your home or business.",
    "We are committed to providing our customers with the highest level of service and quality workmanship. If you have any questions or would like to learn more about our roofing services, please don’t hesitate to contact us. Thank you for considering our team for your roofing needs!",
  ],
  callHeading: "CALL FOR SERVICES",
  estimateButton: "REQUEST AN ESTIMATE",
  trustLine: "Hundreds of satisfied homeowners across Central Florida",
  urgencyLine: "Get your FREE estimate today",
};

/** Hero lines — page title per spec. */
export const galleryHeroCopy = {
  title: "Gallery",
  subtitle: "Summit Ridge Roofing (Demo) — project gallery",
};

/** Optional featured videos — left empty for demo (avoids third-party branding on thumbnails). */
export const galleryVideos: readonly { title: string; youtubeId: string }[] = [];

export const GALLERY_LOAD_MORE_STEP = 12;
