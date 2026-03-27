import { SiteShell } from "@/components/SiteShell";
import { Hero } from "@/components/Hero";
import { ServiceCards } from "@/components/ServiceCards";
import { MissionSection } from "@/components/MissionSection";
import { ProfessionalsSection } from "@/components/ProfessionalsSection";
import { ServiceAreaSection } from "@/components/ServiceAreaSection";
import { CertificationsSection } from "@/components/CertificationsSection";
import { ReviewsSection } from "@/components/ReviewsSection";
import { ChooseBestSection } from "@/components/ChooseBestSection";
import { ProcessSteps } from "@/components/ProcessSteps";
import { LoyaltySection } from "@/components/LoyaltySection";
import { GalleryPreview } from "@/components/GalleryPreview";
import { FAQPreview } from "@/components/FAQPreview";
import { CTASection } from "@/components/CTASection";
import { EstimateForm } from "@/components/EstimateForm";
import { ContactMapSection } from "@/components/ContactMapSection";

export default function HomePage() {
  return (
    <SiteShell>
      <Hero />
      <ServiceCards />
      <MissionSection />
      <ProfessionalsSection />
      <ServiceAreaSection />
      <CertificationsSection />
      <ReviewsSection />
      <ChooseBestSection />
      <ProcessSteps />
      <LoyaltySection />
      <GalleryPreview maxItems={6} />
      <FAQPreview />
      <CTASection />
      <EstimateForm />
      <ContactMapSection />
    </SiteShell>
  );
}
