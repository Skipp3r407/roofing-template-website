import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { SiteShell } from "@/components/SiteShell";
import { InnerHero } from "@/components/InnerHero";
import { RoofInstallationLanding } from "@/components/services/RoofInstallationLanding";
import { RoofRepairLanding } from "@/components/services/RoofRepairLanding";
import { RoofReplacementLanding } from "@/components/services/RoofReplacementLanding";
import { ROOF_INSTALL_META } from "@/lib/roof-installation-content";
import { ROOF_REPAIR_META } from "@/lib/roof-repair-content";
import { ROOF_REPLACEMENT_META } from "@/lib/roof-replacement-content";
import { residentialContent, residentialSlugs } from "@/lib/service-pages";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return residentialSlugs.map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  if (slug === "roof-installation") {
    return {
      title: ROOF_INSTALL_META.title,
      description: ROOF_INSTALL_META.description,
    };
  }
  if (slug === "roof-repair") {
    return {
      title: ROOF_REPAIR_META.title,
      description: ROOF_REPAIR_META.description,
    };
  }
  if (slug === "roof-replacements") {
    return {
      title: ROOF_REPLACEMENT_META.title,
      description: ROOF_REPLACEMENT_META.description,
    };
  }
  const page = residentialContent[slug as keyof typeof residentialContent];
  if (!page) return {};
  return {
    title: page.title,
    description: page.summary,
  };
}

export default async function ResidentialServicePage({ params }: Props) {
  const { slug } = await params;

  if (!residentialSlugs.includes(slug as (typeof residentialSlugs)[number])) {
    notFound();
  }

  if (slug === "roof-installation") {
    return (
      <SiteShell floatingCta="estimate">
        <RoofInstallationLanding />
      </SiteShell>
    );
  }

  if (slug === "roof-repair") {
    return (
      <SiteShell floatingCta="estimate">
        <RoofRepairLanding />
      </SiteShell>
    );
  }

  if (slug === "roof-replacements") {
    return (
      <SiteShell floatingCta="estimate">
        <RoofReplacementLanding />
      </SiteShell>
    );
  }

  const page = residentialContent[slug as keyof typeof residentialContent];

  return (
    <SiteShell>
      <InnerHero eyebrow="Residential" title={page.title} description={page.summary} />
      <section className="bg-brand-cream py-16 lg:py-24">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
          <p className="text-lg text-brand-steel">
            Ready to talk specifics for your home? Request a free estimate and we’ll walk you through
            options, timelines, and what to expect on installation day.
          </p>
          <div className="mt-8 flex flex-wrap gap-4">
            <Link
              href="/free-estimate"
              className="inline-flex rounded-xl bg-brand-navy px-6 py-3 font-bold text-white hover:bg-brand-slate"
            >
              Schedule service
            </Link>
            <Link href="/residential" className="inline-flex font-semibold text-brand-navy hover:text-brand-gold">
              ← All residential services
            </Link>
          </div>
        </div>
      </section>
    </SiteShell>
  );
}
