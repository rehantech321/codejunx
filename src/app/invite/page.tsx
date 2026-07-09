import type { Metadata } from "next";
import { InviteDashboard } from "@/components/sections/InviteDashboard";
import { SectionHeading } from "@/components/shared/SectionHeading";

export const metadata: Metadata = {
  title: "Invite & Earn",
  description:
    "Invite friends to CodeJunx and unlock paid projects for free. Share your referral code and track your rewards.",
};

export default function InvitePage() {
  return (
    <div className="grid-pattern relative">
      <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8">
        <SectionHeading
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
