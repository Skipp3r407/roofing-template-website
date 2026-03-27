import type { Metadata } from "next";
import Link from "next/link";
import { SiteShell } from "@/components/SiteShell";
import { InnerHero } from "@/components/InnerHero";

export const metadata: Metadata = {
  title: "Financing",
  description:
    "Financing options for residential roofing projects in Central Florida—ask about plans that fit your budget.",
};

export default function FinancingPage() {
  return (
    <SiteShell>
      <InnerHero
        eyebrow="Financing"
        title="Invest in protection with flexible options"
        description="Roofing is a major investment—we’ll help you understand financing paths that can make the right solution more accessible for your home."
      />
      <section className="bg-brand-cream py-16 lg:py-24">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
          <p className="text-lg text-brand-steel">
            During your estimate, ask our team about current financing programs, terms, and what
            documentation may be required. We’re happy to explain options in plain language—no
            pressure, just clarity.
          </p>
          <Link
            href="/free-estimate"
            className="mt-8 inline-flex rounded-xl bg-brand-navy px-6 py-3 font-bold text-white hover:bg-brand-slate"
          >
            Get a free estimate
          </Link>
        </div>
      </section>
    </SiteShell>
  );
}
