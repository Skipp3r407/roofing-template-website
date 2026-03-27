import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { SiteShell } from "@/components/SiteShell";
import { JobDetailContent } from "@/components/careers/JobDetailContent";
import { getJobDetail, getJobSlugs } from "@/lib/careers-content";

type Props = { params: Promise<{ slug: string }> };

export async function generateStaticParams() {
  return getJobSlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const job = getJobDetail(slug);
  if (!job) return { title: "Careers" };
  return {
    title: job.metaTitle,
    description: job.metaDescription,
  };
}

export default async function CareerJobPage({ params }: Props) {
  const { slug } = await params;
  const job = getJobDetail(slug);
  if (!job) notFound();

  return (
    <SiteShell>
      <JobDetailContent job={job} />
    </SiteShell>
  );
}
