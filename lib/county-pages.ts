export type CountyPhoneKey = "brevard" | "volusia";

export type ServiceCardIcon = "install" | "repair" | "maintenance" | "storm" | "emergency" | "inspection";

export type WhyFeatureIcon = "experience" | "local" | "materials" | "value" | "satisfaction";

export type CountyPageConfig = {
  path: string;
  metaTitle: string;
  metaDescription: string;
  /** County line e.g. Brevard County, FL */
  eyebrow: string;
  /** Primary SEO-friendly page title / legacy */
  headline: string;
  /** Large conversion headline in hero */
  heroHeadline: string;
  /** One supporting sentence under hero headline */
  heroSubtext: string;
  phoneKey: CountyPhoneKey;
  mapEmbedQuery: string;
  /** Short intro (2–3 lines) for Section 1 */
  introShort: string;
  /** Scannable trust bullets */
  trustBullets: string[];
  /** Highlight callout under bullets */
  introCallout: { title: string; body: string };
  quickStats: { label: string; value: string }[];
  /** “Proudly serving…” heading */
  serviceAreaHeading: string;
  cities: string[];
  /** Visual service cards */
  serviceCards: { title: string; description: string; icon: ServiceCardIcon }[];
  /** Legacy checklist strings preserved for SEO in expandable or meta context */
  serviceChecklist: string[];
  whyTitle: string;
  whyFeatureGrid: { icon: WhyFeatureIcon; title: string; description: string }[];
  /** Legacy structured why (content merged into grid; kept for reference) */
  whyPoints: { title: string; description: string }[];
  localSeo: {
    eyebrow: string;
    title: string;
    lead: string;
    bullets: string[];
    moreLabel: string;
    expandedParagraphs: string[];
  };
  faqs: { q: string; a: string }[];
  heroImage: string;
  heroImageAlt: string;
  visualBreak: {
    image: string;
    imageAlt: string;
    headline: string;
    subtext: string;
  };
};

export const brevardCounty: CountyPageConfig = {
  path: "/brevard-county",
  metaTitle: "Brevard County Roofing",
  metaDescription:
    "Summit Ridge Roofing (Demo) — Brevard County’s premier residential roofer. Roof replacement, repair, storm damage, and metal roofing. Call 555-010-0299 for a free estimate (demo).",
  eyebrow: "Brevard County, FL",
  headline: "Brevard County’s premier residential roofer",
  heroHeadline: "Brevard County Roofing Experts You Can Trust",
  heroSubtext:
    "Serving homeowners across the Space Coast with reliable roof repairs, replacements, storm response, and thorough inspections.",
  phoneKey: "brevard",
  mapEmbedQuery: "323+S+Washington+Ave+Suite+14+Titusville+FL+32796",
  introShort:
    "Coastal wind, salt air, and fast-moving storms demand more than a generic quote. Summit Ridge Roofing (Demo) documents thoroughly, explains clearly, and stands behind every project.",
  trustBullets: [
    "Family-owned & Central Florida–based",
    "Licensed & insured — Florida license #CCC1333138",
    "Serving all of Brevard County from our Titusville office",
  ],
  introCallout: {
    title: "Local office, insurance-ready documentation",
    body: "Our Brevard office keeps scheduling close to home. After storms, we inspect with photos and plain-language notes so you can move forward with confidence—not confusion.",
  },
  quickStats: [
    { label: "Google reviews", value: "488+" },
    { label: "Florida license", value: "#CCC1333138" },
    { label: "Space Coast office", value: "Titusville" },
  ],
  serviceAreaHeading: "Proudly serving all of Brevard County",
  cities: [
    "Cocoa Beach",
    "Melbourne",
    "Palm Bay",
    "Titusville",
    "Rockledge",
    "Merritt Island",
    "Viera",
  ],
  serviceCards: [
    {
      icon: "install",
      title: "Roof installation",
      description: "Shingle, metal & modified systems—replacement and re-roofing with manufacturer-aligned installation.",
    },
    {
      icon: "repair",
      title: "Roof repair",
      description: "Leak diagnosis, flashing repairs, and targeted fixes before small issues become major damage.",
    },
    {
      icon: "maintenance",
      title: "Roof maintenance",
      description: "Inspections and upkeep plans that extend roof life—especially important along the coast.",
    },
    {
      icon: "storm",
      title: "Storm damage repair",
      description: "Wind and storm response with documentation that supports insurance conversations.",
    },
    {
      icon: "emergency",
      title: "Emergency roofing",
      description: "Tarping and fast response when the Space Coast weather turns—protect your interior first.",
    },
    {
      icon: "inspection",
      title: "Roof inspections",
      description: "Attic-aware assessments and clear reports—ideal before buying, selling, or after severe weather.",
    },
  ],
  serviceChecklist: [
    "Roof replacement & re-roofing",
    "Shingle, metal & modified systems",
    "Roof repairs & leak diagnosis",
    "Storm & wind damage response",
    "Roof inspections & maintenance",
    "Commercial roofing & coatings",
  ],
  whyTitle: "Why Brevard homeowners choose Summit Ridge Roofing (Demo)",
  whyFeatureGrid: [
    {
      icon: "experience",
      title: "Experienced roofers",
      description:
        "Factory-trained crews and proven installation practices—Dependability. Integrity. Loyalty. on every roof.",
    },
    {
      icon: "local",
      title: "Local experts",
      description:
        "Titusville-based scheduling and Space Coast crews who understand coastal wind, salt air, and Florida codes.",
    },
    {
      icon: "materials",
      title: "High-quality materials",
      description: "Leading shingle, metal, and modified systems installed to manufacturer standards.",
    },
    {
      icon: "value",
      title: "Fair, transparent pricing",
      description: "Clear estimates that spell out scope and materials—no surprise add-ons.",
    },
    {
      icon: "satisfaction",
      title: "Customer satisfaction",
      description: "Hundreds of Central Florida reviews and workmanship backed by strong warranties.",
    },
  ],
  whyPoints: [
    {
      title: "No-pressure guidance",
      description:
        "Dependability, integrity, and loyalty on every project—clear options instead of a hard sell.",
    },
    {
      title: "Workmanship you can stand on",
      description: "Estimates spell out scope and materials, backed by strong warranties and proven installation practices.",
    },
    {
      title: "Storm-season peace of mind",
      description: "Emergency response and tarping when the Space Coast gets hit—so your home stays protected while repairs are planned.",
    },
  ],
  localSeo: {
    eyebrow: "Local roofing expertise",
    title: "Roofing services throughout Brevard County, FL",
    lead: "From Melbourne and Palm Bay to the barrier islands, we install and repair roofs for Florida’s coastal reality—wind, rain, and heat included.",
    bullets: [
      "Manufacturer-aligned installation and respectful crews on every job site.",
      "Coastal wind and driving rain call for flashing, ventilation, and details done right—the first time.",
      "Ask about Blue Shield Loyalty for extended workmanship coverage, annual inspections, and priority storm-season scheduling.",
    ],
    moreLabel: "Read full service area details",
    expandedParagraphs: [
      "Whether you’re in Melbourne, Palm Bay, Titusville, or along the barrier islands, you deserve a roofing partner who understands coastal wind, driving rain, and Florida building considerations. We bring manufacturer-trained installation practices and respectful crews to every job site.",
      "Ask about Blue Shield Loyalty for enhanced workmanship coverage, annual inspections, and priority storm-season scheduling.",
    ],
  },
  faqs: [
    {
      q: "How quickly can you inspect my roof after a storm in Brevard County?",
      a: "We prioritize storm-related calls and aim to get eyes on your roof as soon as it’s safe. Emergency tarping is available when needed to protect your interior while we document damage and plan permanent repairs.",
    },
    {
      q: "Do you help with insurance claims?",
      a: "Yes. We provide thorough inspections, photos, and clear documentation of findings so you can work with your carrier from a position of clarity—not guesswork.",
    },
    {
      q: "Which Brevard communities do you serve?",
      a: "We serve homeowners and businesses across the county—including Cocoa Beach, Melbourne, Palm Bay, Titusville, Rockledge, Merritt Island, Viera, and surrounding areas. Call our local office to confirm scheduling for your address.",
    },
  ],
  heroImage:
    "https://images.unsplash.com/photo-1600585154526-990dced4db0d?auto=format&fit=crop&w=2400&q=85",
  heroImageAlt: "Residential home with quality roof in Florida",
  visualBreak: {
    image:
      "https://images.unsplash.com/photo-1632759145351-265297988b91?auto=format&fit=crop&w=2400&q=85",
    imageAlt: "Residential roofline under Florida skies (stock photo)",
    headline: "Roofing built for coastal Florida",
    subtext: "Wind, salt, and sun—we plan every detail so your roof performs season after season.",
  },
};

export const volusiaCounty: CountyPageConfig = {
  path: "/volusia-county",
  metaTitle: "Volusia County Roofing",
  metaDescription:
    "Summit Ridge Roofing (Demo) serves Volusia County with roof replacement, repair, and storm damage solutions. Holly Hill office. Call 555-010-0399 for a free estimate (demo).",
  eyebrow: "Volusia County, FL",
  headline: "Roofing you can trust in Volusia County",
  heroHeadline: "Volusia County Roofing Experts You Can Trust",
  heroSubtext:
    "Serving homeowners across Volusia County with reliable roof repairs, replacements, inspections, and storm restoration.",
  phoneKey: "volusia",
  mapEmbedQuery: "1617+Ridgewood+Ave+Suite+211+Holly+Hill+FL+32117",
  introShort:
    "Heat, humidity, and seasonal storms test every roof in Volusia County. We combine straight answers with durable materials and installation details built for Florida—not a one-size-fits-all pitch.",
  trustBullets: [
    "Family-owned & Central Florida–based",
    "Licensed & insured — Florida license #CCC1333138",
    "Serving all of Volusia County from our Holly Hill office",
  ],
  introCallout: {
    title: "Coastal & inland experience",
    body: "Atlantic exposure or farther inland—we factor ventilation, drainage, and flashing so your system performs as designed. You’ll know what we found and why—before work begins.",
  },
  quickStats: [
    { label: "Family-owned", value: "Central FL" },
    { label: "Licensed & insured", value: "#CCC1333138" },
    { label: "Volusia office", value: "Holly Hill" },
  ],
  serviceAreaHeading: "Proudly serving all of Volusia County",
  cities: ["Daytona Beach", "Holly Hill", "Ormond Beach", "New Smyrna Beach", "DeLand", "Port Orange", "Deltona"],
  serviceCards: [
    {
      icon: "install",
      title: "Roof installation",
      description: "Residential replacement with metal and shingle systems installed to manufacturer specs.",
    },
    {
      icon: "repair",
      title: "Roof repair",
      description: "Leak tracing, flashing repairs, and fixes that stop damage from spreading.",
    },
    {
      icon: "maintenance",
      title: "Roof maintenance",
      description: "Annual inspections and maintenance plans to protect your investment year-round.",
    },
    {
      icon: "storm",
      title: "Storm damage repair",
      description: "Hail and storm assessments with clear documentation for insurance and repair planning.",
    },
    {
      icon: "emergency",
      title: "Emergency roofing",
      description: "Fast response when storms strike—tarping and protection while permanent repairs are scheduled.",
    },
    {
      icon: "inspection",
      title: "Roof inspections",
      description: "Thorough checks before real estate transactions or after severe weather.",
    },
  ],
  serviceChecklist: [
    "Residential roof replacement",
    "Roof repairs & leak tracing",
    "Metal and shingle systems",
    "Storm & hail damage assessments",
    "Commercial metal & coatings",
    "Annual inspections & maintenance plans",
  ],
  whyTitle: "Why Volusia County homeowners call us first",
  whyFeatureGrid: [
    {
      icon: "experience",
      title: "Experienced roofers",
      description:
        "Decades of combined experience and training on leading manufacturer systems—Dependability. Integrity. Loyalty.",
    },
    {
      icon: "local",
      title: "Local experts",
      description:
        "Holly Hill office for scheduling and follow-up—Daytona Beach to DeLand and every community in between.",
    },
    {
      icon: "materials",
      title: "High-quality materials",
      description: "Durable shingles, metal, and commercial coatings selected for Florida’s climate.",
    },
    {
      icon: "value",
      title: "Affordable, clear pricing",
      description: "Transparent scopes and fair pricing—no obligation estimates built around your schedule.",
    },
    {
      icon: "satisfaction",
      title: "Customer satisfaction",
      description: "Google-verified reviews and workmanship designed to earn referrals across Volusia County.",
    },
  ],
  whyPoints: [
    {
      title: "Values you can feel on the job",
      description:
        "Family-owned Central Florida roots—Dependability. Integrity. Loyalty—in every conversation and every crew visit.",
    },
    {
      title: "Trained on leading systems",
      description: "Licensed, insured, and trained on manufacturer-backed installation practices you can verify.",
    },
    {
      title: "Estimates on your timeline",
      description: "We work around your schedule for no-obligation estimates—clear scopes without the runaround.",
    },
  ],
  localSeo: {
    eyebrow: "Your Volusia roofing partner",
    title: "Roofing contractor serving Volusia County, Florida",
    lead: "Replacement, repair, and storm restoration for homes and businesses—with inspections you can understand and workmanship you can see.",
    bullets: [
      "Detailed assessments and transparent scopes before work begins.",
      "Warranties and manufacturer programs designed to protect your investment.",
      "A dedicated Holly Hill team for scheduling and follow-up—not a distant call center.",
    ],
    moreLabel: "More about our Volusia County service area",
    expandedParagraphs: [
      "Summit Ridge Roofing (Demo) provides roof replacement, repair, and storm restoration for homes and businesses across Volusia County. We combine careful inspections with workmanship you can see—and warranties designed to back it up.",
      "Contact our Volusia office for a free estimate and experience the difference a dedicated local team makes.",
    ],
  },
  faqs: [
    {
      q: "Do you offer free estimates in Volusia County?",
      a: "Yes. Request an estimate online or call our Holly Hill office—we’ll work with your schedule and provide a clear, no-obligation scope for your project.",
    },
    {
      q: "What types of roofs do you work on?",
      a: "We install and repair shingle, metal, and other common residential systems, plus commercial metal and coatings. Tell us what you have—we’ll confirm the right approach during inspection.",
    },
    {
      q: "How do I reach your local Volusia team?",
      a: "Call 555-010-0399 for the fastest response (demo), or use our estimate form and note your city—we’ll route your request to the right scheduler.",
    },
  ],
  heroImage:
    "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=2400&q=85",
  heroImageAlt: "Florida residential property with quality roofing",
  visualBreak: {
    image:
      "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=2400&q=85",
    imageAlt: "Modern Florida home with tile-style roof (stock photo)",
    headline: "Trusted from the coast to DeLand",
    subtext: "Wherever you are in Volusia County, you get the same honest assessments and durable workmanship.",
  },
};
