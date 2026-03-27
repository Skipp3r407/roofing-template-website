/** Short answers for the floating help chat (demo template). */

export type RoofingChatQA = {
  id: string;
  q: string;
  a: string;
};

export const ROOFING_CHAT_QUESTIONS: RoofingChatQA[] = [
  {
    id: "lifespan",
    q: "How long does a typical roof last in Florida?",
    a: "Asphalt shingles often last 15–25 years depending on ventilation, sun exposure, and storm history. Tile and metal can last decades longer with proper care. An inspection is the best way to know where your roof is in its life cycle.",
  },
  {
    id: "replace",
    q: "How do I know if I need a full replacement vs. a repair?",
    a: "Repairs make sense when damage is localized—few missing shingles, small leaks, or flashing issues. Replacement is more likely when there’s widespread granule loss, multiple leak areas, deck sagging, or the roof is near end of life. We document findings so you can decide with confidence.",
  },
  {
    id: "estimate",
    q: "Do you offer free estimates?",
    a: "Yes—this demo site is built around clear, no-obligation estimates. Request one online or call our demo number and we’ll outline scope and next steps.",
  },
  {
    id: "timeline",
    q: "How long does a roof replacement take?",
    a: "Many residential re-roofs take one to three days depending on size, pitch, materials, and weather. We’ll give you a realistic timeline before work begins.",
  },
  {
    id: "insurance",
    q: "Do you work with insurance on storm damage?",
    a: "Yes. We can inspect the roof, document damage with photos, and help you understand what to share with your carrier. Final coverage decisions are always between you and your insurer.",
  },
  {
    id: "materials",
    q: "What roofing materials do you install?",
    a: "Common options include asphalt shingles, metal, tile, and flat systems (e.g. TPO) for commercial or low-slope areas. The right choice depends on architecture, budget, HOA rules, and wind-zone requirements.",
  },
];
