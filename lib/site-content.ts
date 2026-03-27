/**
 * Marketing copy — demo / template placeholders.
 * Use as the content source of truth for UI; business facts (phones, license, addresses) stay in constants.ts
 */

export const SITE = {
  hero: {
    headline: "Dependability. Integrity. Loyalty.",
    supporting:
      "Trusted roof repair and replacement professionals serving Central Florida with honest service, quality workmanship, and free estimates.",
    supportingSchedule:
      "We will work with your schedule to provide a FREE roof replacement estimate.",
    primaryCta: "Request a Free Estimate",
    secondaryCta: "Call Now",
  },

  trustChips: ["Florida (FL)", "Roofing experts", "Licensed & insured", "BBB · Google Guaranteed"],

  services: {
    residential: {
      summary: "Replacement, Repair, Shingle, Modified Bitumen",
    },
    commercial: {
      summary: "Replacement, Repair, Silicone Coating, Modified Bitumen",
    },
  },

  specialtyLabels: [
    { label: "Emergency services", detail: "When you need help fast" },
    { label: "Roof tarping", detail: "Protect your home" },
    { label: "Metal roofing", detail: "Durable systems" },
    { label: "Aluminum roofing", detail: "Coating & restoration" },
  ],

  mission: {
    heading: "Our mission",
    title: "Dependable roofing solutions you can trust",
    body:
      "Our mission is to deliver dependable, high-quality roofing solutions that our clients can trust. We are committed to upholding the highest standards of integrity and loyalty in every project, ensuring that each home and business is protected by a roof built to last. Through exceptional craftsmanship and unparalleled customer service, we aim to build lasting relationships and offer peace of mind to our community.",
  },

  professionals: {
    eyebrow: "Roof replacement & repair professionals",
    title: "Central FL premier roofing experts",
    body:
      "We adhere to the manufacturer's guidelines and regulations throughout our process. We carefully remove old flashing to inspect for any damaged or rotting wood that may require replacement or repair.",
  },

  chooseBest: {
    eyebrow: "Choose the best",
    title: "A dependable roofing company for Orlando & Central Florida",
    body:
      "We are a dependable roofing company with a mission to serve homeowners in the Orlando area, backed by a lifetime of experience in quality roofing and storm repairs. Integrity is at the core of everything we do—trust is earned through honesty, expert craftsmanship, and fair pricing. We are committed to upholding these values with every project. Our focus remains on Central Florida, where we've built a solid reputation and earned the loyalty of our community.",
    cta: "Schedule service",
  },

  process: {
    sectionTitle: "Get started today",
    sectionSubtitle: "Three clear steps from estimate to a roof you can rely on.",
    steps: [
      {
        title: "Request Your Free Estimate",
        body: "Give us a call or fill out our quick online form to schedule your no-obligation roofing estimate.",
      },
      {
        title: "Comprehensive Roof & Attic Inspection",
        body: "Our Professional Roofing Technician will inspect and document any damage, then provide a detailed, transparent estimate.",
      },
      {
        title: "Quality Roofing Work You Can Trust",
        body: "Once approved, our team gets to work delivering a durable, dependable roof backed by a strong warranty.",
      },
    ],
  },

  blueShield: {
    title: "Maximize Your Investment with Blue Shield Loyalty",
    intro:
      "Join our homeowner program and enjoy protection, priority service, and savings designed to make your roof last longer.",
    pillars: [
      {
        title: "Ultimate Protection",
        body:
          "Receive an Enhanced 7-Year Workmanship Warranty and full Material Warranty support. We also include Free Annual Roof Inspections with proactive maintenance, such as courtesy caulking around roof protrusions (boots and vents), to stop leaks before they start.",
      },
      {
        title: "Priority Storm Defense",
        body:
          "When Florida weather hits, you're our first priority. Enjoy Fast-Track Scheduling for inspections and repairs. Plus, members receive FREE emergency tarping services after named storm events while waiting for permanent repairs.",
      },
      {
        title: "Digital Transparency",
        body:
          "Never wonder about the state of your roof again. You'll receive a Digital Roof Health Report after every inspection, featuring detailed photos and professional assessments. We also provide Pre-Storm Alerts with personalized tips to safeguard your home.",
      },
      {
        title: "Exclusive Value & Rewards",
        body:
          "Take 5% Off all future roofing services and upgrades. Plus, take advantage of our Referral Program: earn a $300 Cash Bonus for every signed contract you refer to us.",
      },
    ],
  },

  cta: {
    title: "Call for services",
    estimate: "Request an estimate",
  },
} as const;
