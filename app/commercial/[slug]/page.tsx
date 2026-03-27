import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { SiteShell } from "@/components/SiteShell";
import { InnerHero } from "@/components/InnerHero";
import { commercialContent, commercialSlugs } from "@/lib/service-pages";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return commercialSlugs.map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const page = commercialContent[slug as keyof typeof commercialContent];
  if (!page) return {};
  return { title: page.title, description: page.summary };
}

export default async function CommercialServicePage({ params }: Props) {
  const { slug } = await params;
  const page = commercialContent[slug as keyof typeof commercialContent];
  if (!page) notFound();

  return (
    <SiteShell>
      <InnerHero eyebrow="Commercial" title={page.title} description={page.summary} />
      <section className="bg-brand-cream py-16 lg:py-24">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
          <p className="text-lg text-brand-steel">
            Share your building goals and constraints—we’ll recommend a scope that balances
            performance, timeline, and budget.
          </p>
          <div className="mt-8 flex flex-wrap gap-4">
            <Link
              href="/free-estimate"
              className="inline-flex rounded-xl bg-brand-navy px-6 py-3 font-bold text-white hover:bg-brand-slate"
            >
              Request a free estimate
            </Link>
            <Link href="/commercial" className="inline-flex font-semibold text-brand-navy hover:text-brand-gold">
              ← Commercial overview
            </Link>
          </div>
        </div>
      </section>
    </SiteShell>
  );
}
