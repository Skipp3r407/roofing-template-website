"use client";

import { BackToTopButton } from "@/components/BackToTopButton";
import { RoofingChatWidget } from "@/components/RoofingChatWidget";

type DockVariant = "default" | "gallery";

const bottomByVariant: Record<DockVariant, string> = {
  /** Clears mobile “Call now” / sticky estimate button */
  default: "bottom-[5.5rem] lg:bottom-8",
  /** Clears gallery bottom conversion bar on small screens */
  gallery: "bottom-[9.5rem] lg:bottom-8",
};

type Props = {
  variant?: DockVariant;
};

/**
 * Back-to-top (arrow) with the roofing Q&A chat directly underneath on the z-axis.
 */
export function FloatingAssistDock({ variant = "default" }: Props) {
  return (
    <div
      className={`pointer-events-none fixed right-4 z-50 flex flex-col items-end gap-2 ${bottomByVariant[variant]}`}
    >
      <div className="pointer-events-auto flex flex-col items-end gap-2">
        <BackToTopButton docked />
        <RoofingChatWidget />
      </div>
    </div>
  );
}
