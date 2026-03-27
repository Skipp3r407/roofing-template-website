/**
 * Demo / placeholder data for portfolio & template previews.
 * Replace with real client info before production launch.
 */
export const COMPANY = {
  name: "Summit Ridge Roofing (Demo)",
  tagline: "Quality roofs. Clear estimates. Local crews.",
  license: "DEMO-0000",
  email: "hello@example.com",
  phones: {
    main: "(555) 010-0199",
    brevard: "(555) 010-0299",
    volusia: "(555) 010-0399",
  },
  phonesDisplay: {
    main: "555-010-0199",
    brevard: "555-010-0299",
    volusia: "555-010-0399",
  },
  tel: {
    main: "tel:+15550100199",
    brevard: "tel:+15550100299",
    volusia: "tel:+15550100399",
  },
} as const;

/** Main office phone schedule (demo — replace for production). */
export const BUSINESS_HOURS = {
  title: "Office hours",
  schedule: [
    { days: "Monday – Friday", hours: "8:00 AM – 5:00 PM" },
    { days: "Saturday", hours: "9:00 AM – 1:00 PM" },
    { days: "Sunday", hours: "Closed" },
  ],
  note: "Emergency storm response may be available outside these hours—call and ask.",
} as const;

export const MAP_EMBED_QUERY = "Demo+City+FL+32801";

export const OFFICES = [
  {
    label: "Main office",
    address: "100 Demo Street",
    city: "Demo City, FL 32801",
    phoneKey: "main" as const,
  },
  {
    label: "North branch",
    address: "200 Sample Ave Suite 5",
    city: "Sample Town, FL 32700",
    phoneKey: "brevard" as const,
  },
  {
    label: "Coastal office",
    address: "300 Placeholder Blvd",
    city: "Coastal City, FL 32100",
    phoneKey: "volusia" as const,
  },
];

export const COUNTIES = [
  "Orange County",
  "Seminole County",
  "Lake County",
  "Volusia County",
  "Brevard County",
  "Osceola County",
  "Polk County",
];

export const REVIEW_STATS = {
  rating: "EXCELLENT",
  count: 488,
  summary: "Example review stats for demo purposes",
};

export const CERTIFICATION_ITEMS = [
  { title: "BBB A+ Rating", subtitle: "Accredited business" },
  { title: "Google Guaranteed", subtitle: "Verified home services" },
  { title: "Licensed & Insured", subtitle: `License #${COMPANY.license}` },
  { title: "CertainTeed ShingleMaster", subtitle: "Select ShingleMaster program" },
  { title: "CertainTeed", subtitle: "Authorized installer" },
  { title: "HomeAdvisor", subtitle: "Screened & approved" },
  { title: "Haag Certified", subtitle: "Residential inspector certified" },
  { title: "FRSA", subtitle: "Florida Roofing & Sheet Metal Association" },
  { title: "Owens Corning", subtitle: "Preferred Contractor" },
  { title: "Thumbtack Guarantee", subtitle: "Backed engagement" },
  { title: "EOCC", subtitle: "Regional trade & community partners" },
] as const;

export const SAMPLE_REVIEWS = [
  {
    quote:
      "Professional from estimate to cleanup. They explained every option and stood behind the warranty. Our new roof looks incredible.",
    name: "Jennifer M.",
    location: "Demo City, FL",
  },
  {
    quote:
      "Fast response after a storm, honest assessment, and quality work. The crew earned our trust—and our referral to neighbors.",
    name: "Marcus T.",
    location: "Sample County",
  },
  {
    quote:
      "Clear communication, fair pricing, and crews that respect your property. Exactly what you want in a roofing contractor.",
    name: "Sarah L.",
    location: "Coastal County",
  },
] as const;
