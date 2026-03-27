import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { BackToTopButton } from "@/components/BackToTopButton";
import { FloatingCallButton } from "@/components/FloatingCallButton";
import { FloatingEstimateButton } from "@/components/FloatingEstimateButton";
import { GalleryPageFloatingBar } from "@/components/GalleryPageFloatingBar";

type SiteShellProps = {
  children: React.ReactNode;
  /** default: mobile call button; estimate: sticky “Get Free Estimate” (all breakpoints); gallery: mobile call + estimate bar */
  floatingCta?: "default" | "estimate" | "gallery";
};

export function SiteShell({ children, floatingCta = "default" }: SiteShellProps) {
  return (
    <>
      <Header />
      <main>{children}</main>
      <Footer />
      <BackToTopButton />
      {floatingCta === "estimate" ? (
        <FloatingEstimateButton />
      ) : floatingCta === "gallery" ? (
        <GalleryPageFloatingBar />
      ) : (
        <FloatingCallButton />
      )}
    </>
  );
}
