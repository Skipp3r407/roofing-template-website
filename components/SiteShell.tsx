import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { FloatingAssistDock } from "@/components/FloatingAssistDock";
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
      <FloatingAssistDock variant={floatingCta === "gallery" ? "gallery" : "default"} />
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
