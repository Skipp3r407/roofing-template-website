import type { Metadata } from "next";
import { SiteShell } from "@/components/SiteShell";
import { CountyLandingTemplate } from "@/components/county/CountyLandingTemplate";
import { volusiaCounty } from "@/lib/county-pages";

export const metadata: Metadata = {
  title: volusiaCounty.metaTitle,
  description: volusiaCounty.metaDescription,
};

export default function VolusiaCountyPage() {
  return (
    <SiteShell>
      <CountyLandingTemplate county={volusiaCounty} />
    </SiteShell>
  );
}
