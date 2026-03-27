import type { Metadata } from "next";
import { SiteShell } from "@/components/SiteShell";
import { CountyLandingTemplate } from "@/components/county/CountyLandingTemplate";
import { brevardCounty } from "@/lib/county-pages";

export const metadata: Metadata = {
  title: brevardCounty.metaTitle,
  description: brevardCounty.metaDescription,
};

export default function BrevardCountyPage() {
  return (
    <SiteShell>
      <CountyLandingTemplate county={brevardCounty} />
    </SiteShell>
  );
}
