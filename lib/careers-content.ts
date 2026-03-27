/**
 * Careers & recruitment content — demo placeholders
 * Source for listing cards and job detail pages; keep in sync when roles change.
 */

export type JobListing = {
  slug: string;
  /** Full job title */
  title: string;
  /** Short title for hiring cards (e.g. Roofing Sales Rep) */
  cardTitle?: string;
  salaryRange: string;
  shortDescription: string;
  location: string;
};

export const JOB_LISTINGS: JobListing[] = [
  {
    slug: "roofing-sales-representative",
    title: "Roofing Sales Representative",
    cardTitle: "Roofing Sales Rep",
    salaryRange: "$75,000 – $175,000+",
    shortDescription:
      "Represent our roofing brand with integrity—run qualified appointments, present solutions, and earn uncapped commission.",
    location: "Central Florida / Remote Hybrid",
  },
];

export type JobDetail = {
  slug: string;
  displayTitle: string;
  metaTitle: string;
  metaDescription: string;
  heroSubtext: string;
  /** Large salary line */
  salaryHeadline: string;
  salarySubline: string;
  /** Second line under salary (e.g. uncapped commission) */
  salaryCommissionHighlight: string;
  heroBadges: string[];
  overview: string[];
  responsibilities: string[];
  requirements: string[];
  /** Icon row / visual benefits */
  benefitsHighlights: { label: string; detail: string }[];
  compensationSectionTitle: string;
  compensationBullets: string[];
  compensationFooter: string;
  schedule: string[];
  topRepStat: string;
  urgencyLine: string;
  testimonial: { quote: string; name: string; role: string };
  dayInLife: string;
};

export const JOB_DETAILS: Record<string, JobDetail> = {
  "roofing-sales-representative": {
    slug: "roofing-sales-representative",
    displayTitle: "Roofing Sales Representative",
    metaTitle: "Roofing Sales Representative — Careers",
    metaDescription:
      "Roofing sales career (demo listing). $75K–$175K+ example range, vehicle, leads, training. Apply today.",
    heroSubtext: "Earn $75,000 – $175,000+ with uncapped commission.",
    salaryHeadline: "$75,000 – $175,000+",
    salarySubline: "per year",
    salaryCommissionHighlight: "Uncapped commission",
    heroBadges: ["Leads Provided", "Company Vehicle", "Flexible Schedule"],
    overview: [
      "Join our team as a Roofing Sales Representative and help homeowners protect what matters most. You’ll meet with pre-qualified leads, conduct roof assessments, present solutions, and close projects—supported by a team that values clear communication and quality work.",
      "This is a field-facing role with real earning potential for motivated professionals who communicate clearly, follow a proven process, and take pride in ethical sales.",
    ],
    responsibilities: [
      "Run in-home or on-site consultations from company-provided leads (no cold door-knocking required for core pipeline).",
      "Inspect and document roof conditions; explain findings and options in plain language.",
      "Present proposals, financing paths, and next steps aligned with manufacturer programs and company standards.",
      "Coordinate with production and office teams to ensure smooth handoffs and customer communication.",
      "Maintain accurate CRM notes, photos, and follow-ups.",
    ],
    requirements: [
      "Strong communication skills and a professional presence in customer homes.",
      "Self-starter comfortable managing a flexible field schedule and local travel.",
      "Valid driver’s license and ability to pass background check; roofing experience a plus—not required for the right candidate.",
      "Comfort learning product and estimating systems with paid training provided.",
    ],
    benefitsHighlights: [
      { label: "Company Vehicle", detail: "Equipped for Central Florida territory work" },
      { label: "Gas Card", detail: "Support for field travel" },
      { label: "Flexible Schedule", detail: "Build your week around appointments" },
      { label: "Paid Training", detail: "Systems, products, and sales process" },
      { label: "Leads Provided", detail: "Focus on qualified opportunities" },
    ],
    compensationSectionTitle: "Compensation",
    compensationBullets: [
      "Competitive base and commission structure with uncapped earning potential.",
      "Target total compensation commonly falls within the $75,000 – $175,000+ range for successful reps, depending on activity and close rate.",
      "Performance-based rewards aligned with company growth.",
    ],
    compensationFooter:
      "Exact structure discussed during interview. We’re transparent about expectations and support.",
    schedule: [
      "Primarily Monday–Saturday availability for appointments; exact schedule coordinated with leadership.",
      "Hybrid model: field appointments plus remote follow-up and CRM work as needed.",
      "Storm season may include additional opportunity windows—we communicate priorities clearly.",
    ],
    topRepStat: "Top reps earn over $150K/year",
    urgencyLine: "Limited positions available — apply today.",
    testimonial: {
      quote:
        "The training and leads set you up to win. Leadership listens, and homeowners trust the process.",
      name: "Team member",
      role: "Sales · Central Florida",
    },
    dayInLife:
      "Start with your scheduled appointments—review the lead notes, arrive on time, and walk the property with the homeowner. Document the roof, explain options, and partner with our office to get contracts and production moving. End the day with clear follow-ups and tomorrow’s pipeline organized.",
  },
};

export const CAREERS_WHY_PERKS = [
  {
    key: "pay",
    label: "Competitive Pay ($75K–$175K+)",
    detail: "Strong earning potential for driven reps",
  },
  {
    key: "vehicle",
    label: "Company vehicle",
    detail: "Field-ready for qualified roles",
  },
  {
    key: "gas",
    label: "Gas card",
    detail: "Fuel support for territory travel",
  },
  {
    key: "commission",
    label: "Uncapped commission",
    detail: "Your effort drives your income",
  },
  {
    key: "schedule",
    label: "Flexible schedule",
    detail: "Built around appointments",
  },
  {
    key: "training",
    label: "Paid training",
    detail: "Products, systems & sales process",
  },
] as const;

export function getJobDetail(slug: string): JobDetail | undefined {
  return JOB_DETAILS[slug];
}

export function getJobSlugs(): string[] {
  return Object.keys(JOB_DETAILS);
}

/** Listing page hero — brand name as commonly marketed (legal entity unchanged in constants) */
export const CAREERS_PAGE_HERO = {
  headline: "Join Our Team at Summit Ridge Roofing (Demo)",
  subtext:
    "Build a career with a growing company offering great pay, training, and opportunities.",
} as const;
