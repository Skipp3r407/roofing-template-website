/**
 * Roof repair page — demo copy
 * Wording lightly polished for clarity; facts and scope preserved.
 */

export const ROOF_REPAIR_META = {
  title: "Roof Repair — Central Florida",
  description:
    "Leak repair, storm damage, shingle/tile/metal & flat roof fixes, inspections & maintenance. Local Central Florida roofers. Licensed & insured. Free estimates.",
};

export const roofRepairHero = {
  eyebrow: "Roof repair",
  headline: "Fast, Precise Repairs—Built for Florida Weather",
  body:
    "From leak detection and storm restoration to preventative maintenance, Summit Ridge Roofing (Demo) provides dependable roof repair for homes and businesses across Central Florida—with clear scopes and workmanship you can trust.",
  primaryCta: "Request a Free Estimate",
  secondaryCta: "Call our team",
};

export const roofRepairServicesIntro = {
  heading: "Our Roof Repair Services Include",
  subheading:
    "Every repair starts with a clear assessment—so you know what failed, what we recommend, and what it takes to protect your property.",
  midCta: "Get a repair assessment",
};

export type RoofRepairServiceId =
  | "leak"
  | "storm"
  | "multi"
  | "flat"
  | "inspection";

export type RoofRepairService = {
  id: RoofRepairServiceId;
  title: string;
  body: string;
};

export const roofRepairServices: RoofRepairService[] = [
  {
    id: "leak",
    title: "Leak Detection & Repair",
    body:
      "Our experts quickly locate and repair leaks to prevent further damage to your home or business. Whether caused by heavy rain, storms, or aging materials, we ensure your roof is properly sealed and protected.",
  },
  {
    id: "storm",
    title: "Storm Damage Repair",
    body:
      "Central Florida’s unpredictable weather can take a toll on your roof. We provide fast, reliable repairs after hurricanes, tropical storms, and high winds to restore your roof’s integrity.",
  },
  {
    id: "multi",
    title: "Shingle, Tile, & Metal Roof Repairs",
    body:
      "From missing shingles to cracked tiles and damaged metal panels, we repair all roof types. We carefully match materials and colors to ensure a seamless, long-lasting result.",
  },
  {
    id: "flat",
    title: "Flat Roof Repair",
    body:
      "Our specialists handle leaks, cracks, and drainage issues for flat roofs, ensuring your residential or commercial property remains water-tight and secure.",
  },
  {
    id: "inspection",
    title: "Roof Inspections & Preventative Maintenance",
    body:
      "Routine inspections help catch problems early before they become costly repairs. We provide detailed assessments and expert recommendations to keep your roof in top condition.",
  },
];

export const roofRepairWhyChoose = {
  heading: "Why Choose Us for Roof Repair in Central Florida?",
  intro:
    "Repair work should be honest, local, and built to last in our climate. Here is how we approach every job.",
  points: [
    {
      title: "Local Experts",
      body:
        "As a locally owned company, we understand the unique roofing challenges Central Florida homeowners face, from intense sun exposure to seasonal storms.",
    },
  ],
};

export const roofRepairClosing = {
  heading: "Ready to Fix Your Roof the Right Way?",
  body:
    "Tell us what you are seeing—water stains, missing shingles, or storm damage—and we will schedule a thorough assessment. Request your free estimate today and get clear options for Central Florida roof repair you can rely on.",
  cta: "Schedule Service",
};
