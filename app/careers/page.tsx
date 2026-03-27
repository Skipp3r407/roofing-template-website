import type { Metadata } from "next";
import { SiteShell } from "@/components/SiteShell";
import { CareersIndexContent } from "@/components/careers/CareersIndexContent";
import { COMPANY } from "@/lib/constants";

export const metadata: Metadata = {
  title: "Careers — Join Our Team",
  description: `Careers at ${COMPANY.name}. Competitive pay, training, company vehicle, and growth opportunities in Central Florida roofing.`,
};

export default function CareersPage() {
  return (
    <SiteShell>
      <CareersIndexContent />
    </SiteShell>
  );
}
