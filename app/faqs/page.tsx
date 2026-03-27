import type { Metadata } from "next";
import { SiteShell } from "@/components/SiteShell";
import { InnerHero } from "@/components/InnerHero";
import { FAQPreview } from "@/components/FAQPreview";

export const metadata: Metadata = {
  title: "FAQs",
  description:
    "Frequently asked questions about roofing estimates, repairs, pitch, and tile roofs (demo content).",
};

export default function FAQsPage() {
  return (
    <SiteShell>
      <InnerHero
        eyebrow="FAQs"
        title="Clear answers—before you climb a ladder"
        description="Common questions about estimates, repairs, roof pitch, and tile—organized for quick reading."
      />
      <FAQPreview hideHeading hideFooterLink />
    </SiteShell>
  );
}
