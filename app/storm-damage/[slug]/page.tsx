import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { SiteShell } from "@/components/SiteShell";
import { InnerHero } from "@/components/InnerHero";
import { stormContent, stormSlugs } from "@/lib/service-pages";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return stormSlugs.map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const page = stormContent[slug as keyof typeof stormContent];
  if (!page) return {};
  return { title: page.title, description: page.summary };
}

export default async function StormServicePage({ params }: Props) {
  const { slug } = await params;
  const page = stormContent[slug as keyof typeof stormContent];
  if (!page) notFound();

  return (
    <SiteShell>
      <InnerHero eyebrow="Storm damage" title={page.title} description={page.summary} />
      <section className="bg-brand-cream py-16 lg:py-24">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
          <p className="text-lg text-brand-steel">
            If you suspect storm-related damage, don’t wait—small issues can spread quickly. Request
            an inspection and we’ll help you understand the next steps.
          </p>
          <div className="mt-8 flex flex-wrap gap-4">
            <Link
              href="/free-estimate"
              className="inline-flex rounded-xl bg-brand-navy px-6 py-3 font-bold text-white hover:bg-brand-slate"
            >
              Call for services / schedule
            </Link>
            <Link href="/storm-damage" className="inline-flex font-semibold text-brand-navy hover:text-brand-gold">
              ← Storm overview
            </Link>
          </div>
        </div>
      </section>
    </SiteShell>
  );
}
