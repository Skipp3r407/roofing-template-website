export type NavChild = { label: string; href: string };

export type AboutColumn = {
  heading: string;
  links: NavChild[];
};

/** Three-column About mega-menu — counties get their own column so long labels stay on one line */
export const aboutMegaMenu: AboutColumn[] = [
  {
    heading: "Company",
    links: [
      { label: "About Us", href: "/about" },
      { label: "Referral Program", href: "/referral-program" },
      { label: "Careers", href: "/careers" },
    ],
  },
  {
    heading: "Service areas",
    links: [{ label: "Our Service Areas", href: "/our-service-areas" }],
  },
  {
    heading: "County pages",
    links: [
      { label: "Brevard County", href: "/brevard-county" },
      { label: "Volusia County", href: "/volusia-county" },
    ],
  },
];

export type NavItem = {
  label: string;
  href?: string;
  children?: NavChild[];
};

/** Flat list for mobile menu — same destinations, logical order */
const aboutChildrenFlat: NavChild[] = [
  { label: "About Us", href: "/about" },
  { label: "Our Service Areas", href: "/our-service-areas" },
  { label: "Referral Program", href: "/referral-program" },
  { label: "Careers", href: "/careers" },
  { label: "Brevard County", href: "/brevard-county" },
  { label: "Volusia County", href: "/volusia-county" },
];

export const mainNav: NavItem[] = [
  {
    label: "About",
    children: aboutChildrenFlat,
  },
  {
    label: "Residential",
    children: [
      { label: "Roof Installation", href: "/residential/roof-installation" },
      { label: "Roof Inspection", href: "/residential/roof-inspection" },
      { label: "Roof Replacements", href: "/residential/roof-replacements" },
      { label: "Roof Repair", href: "/residential/roof-repair" },
      { label: "Financing", href: "/financing" },
    ],
  },
  {
    label: "Commercial",
    children: [
      { label: "Commercial Metal Roofing", href: "/commercial/metal-roofing" },
      { label: "Aluminum Roof Coating", href: "/commercial/aluminum-roof-coating" },
    ],
  },
  {
    label: "Storm Damage",
    children: [
      { label: "Hail Damage Roof Repair", href: "/storm-damage/hail-damage" },
      { label: "Storm Damage Repair", href: "/storm-damage/repair" },
    ],
  },
  { label: "Gallery", href: "/gallery" },
  { label: "FAQs", href: "/faqs" },
  { label: "Free Estimate", href: "/free-estimate" },
];
