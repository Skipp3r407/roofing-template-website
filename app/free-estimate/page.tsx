import type { Metadata } from "next";
import { SiteShell } from "@/components/SiteShell";
import { InnerHero } from "@/components/InnerHero";
import { EstimateForm } from "@/components/EstimateForm";
import { CTASection } from "@/components/CTASection";

export const metadata: Metadata = {
  title: "Free Estimate",
  description:
    "Request a free roofing estimate—demo site for roofers. Placeholder copy only.",
};

export default function FreeEstimatePage() {
  return (
    <SiteShell>
      <InnerHero
        eyebrow="Contact"
        title="Request a free estimate"
        description="Tell us what you’re seeing at your property. We’ll follow up to schedule a no-obligation assessment and provide a clear, written scope."
      />
      <EstimateForm />
      <CTASection />
    </SiteShell>
  );
}
