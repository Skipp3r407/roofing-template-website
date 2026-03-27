import type { Metadata } from "next";
import { SiteShell } from "@/components/SiteShell";
import { InnerHero } from "@/components/InnerHero";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Referral Program",
  description:
    "Referral program overview—demo placeholder. Replace with real program terms before launch.",
};

export default function ReferralPage() {
  return (
    <SiteShell>
      <InnerHero
        eyebrow="Referrals"
        title="Earn rewards for referrals you trust"
        description="Our referral program includes a $300 cash bonus for every signed contract referred—because the best leads come from neighbors who already know our work."
      />
      <section className="bg-brand-cream py-16 lg:py-24">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
          <p className="text-lg text-brand-steel">
            If you’ve had a great experience with our team, we’d be honored to earn your
            recommendation. Ask our team for current referral terms and how payouts are processed
            after contract signing.
          </p>
          <Link
            href="/free-estimate"
            className="mt-10 inline-flex rounded-xl bg-brand-navy px-6 py-3 font-bold text-white hover:bg-brand-slate"
          >
            Get started with an estimate
          </Link>
        </div>
      </section>
    </SiteShell>
  );
}
