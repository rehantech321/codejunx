import type { Metadata } from "next";
import { InviteDashboard } from "@/components/sections/InviteDashboard";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { SITE_URL } from "@/lib/constants";

export const metadata: Metadata = {
  title: "Invite & Earn — Unlock Premium Source Code Free | CodeJunx",
  description:
    "Invite friends to CodeJunx and unlock paid Next.js, MERN & Flutter source code for free. Share your referral code and track your rewards.",
  alternates: { canonical: `${SITE_URL}/invite` },
  openGraph: {
    title: "Invite & Earn | CodeJunx",
    description: "Invite friends and unlock paid source code projects for free.",
    url: `${SITE_URL}/invite`,
  },
};

export default function InvitePage() {
  return (
    <div className="grid-pattern relative">
      <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8">
        <SectionHeading
          as="h1"
          eyebrow="Invite & Earn"
          title="Invite friends. Unlock paid projects for FREE."
          description="Share your code, grow the CodeJunx community, and get premium projects on the house."
        />
        <div className="mt-12">
          <InviteDashboard />
        </div>
      </div>
    </div>
  );
}
