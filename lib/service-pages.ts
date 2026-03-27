export const residentialSlugs = [
  "roof-installation",
  "metal-roofing",
  "roof-inspection",
  "roof-replacements",
  "roof-repair",
] as const;

export const residentialContent: Record<
  (typeof residentialSlugs)[number],
  { title: string; summary: string }
> = {
  "roof-installation": {
    title: "Roof installation",
    summary:
      "Central Florida roof installation—shingle, metal, tile, flat & TPO. Licensed pros, free estimates, roofs built for Florida weather.",
  },
  "metal-roofing": {
    title: "Metal roofing",
    summary:
      "Durable metal systems selected for Florida weather, wind performance, and long-term curb appeal.",
  },
  "roof-inspection": {
    title: "Roof inspection",
    summary:
      "Documented assessments that help you plan maintenance, catch leaks early, and make informed repair or replacement decisions.",
  },
  "roof-replacements": {
    title: "Roof replacements",
    summary:
      "Roof replacements made clear and certain—professional installs, strong warranties, and Central Florida crews. Free estimates.",
  },
  "roof-repair": {
    title: "Roof repair",
    summary:
      "Leak repair, storm damage, shingle/tile/metal & flat roof fixes, inspections & maintenance—Central Florida roofers, licensed & insured. Free estimates.",
  },
};

export const commercialSlugs = ["metal-roofing", "aluminum-roof-coating"] as const;

export const commercialContent: Record<
  (typeof commercialSlugs)[number],
  { title: string; summary: string }
> = {
  "metal-roofing": {
    title: "Commercial metal roofing",
    summary:
      "Performance-focused metal solutions for buildings that need drainage, durability, and minimal downtime.",
  },
  "aluminum-roof-coating": {
    title: "Aluminum roof coating",
    summary:
      "Reflective coatings and restoration options that can extend service life and improve protection on qualifying systems.",
  },
};

export const stormSlugs = ["hail-damage", "repair"] as const;

export const stormContent: Record<(typeof stormSlugs)[number], { title: string; summary: string }> = {
  "hail-damage": {
    title: "Hail damage roof repair",
    summary:
      "Inspection and documentation focused on hail-related wear—paired with clear repair scopes.",
  },
  repair: {
    title: "Storm damage repair",
    summary:
      "Wind and storm restoration with responsive scheduling and emergency protection when conditions require it.",
  },
};
