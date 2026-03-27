import type { Metadata } from "next";
import { DM_Sans, Oswald } from "next/font/google";
import "./globals.css";
import { COMPANY } from "@/lib/constants";
import { SITE } from "@/lib/site-content";

const dmSans = DM_Sans({
  subsets: ["latin"],
  variable: "--font-geist-sans",
  display: "swap",
});

const oswald = Oswald({
  subsets: ["latin"],
  variable: "--font-display",
  display: "swap",
  weight: ["500", "600", "700"],
});

export const metadata: Metadata = {
  title: {
    default: `${COMPANY.name} | Central Florida Roofing & Repair`,
    template: `%s | ${COMPANY.name}`,
  },
  description: `${SITE.mission.body.split(".")[0]}. ${COMPANY.tagline} Licensed #${COMPANY.license}.`,
  keywords: [
    "roofing Orlando",
    "roof repair Central Florida",
    "roof replacement",
    "metal roofing",
    "storm damage roof repair",
    COMPANY.name,
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${dmSans.variable} ${oswald.variable}`}>
      <body className="min-h-screen font-sans">{children}</body>
    </html>
  );
}
