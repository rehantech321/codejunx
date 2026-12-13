import type { Metadata } from "next";
import { TeamGrid } from "@/components/sections/TeamGrid";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { getServerTeamMembers } from "@/lib/server-data";
import { SITE_URL } from "@/lib/constants";

// ISR: 24h. Kept long deliberately to stay inside Vercel's 200k/month
// ISR-write limit — see the ISR note in src/lib/server-data.ts.
export const revalidate = 86400;

export const metadata: Metadata = {
  title: "Meet the Team | CodeJunx",
  description: "Meet the developers and designers behind CodeJunx — the people who build, ship, and support your projects.",
  alternates: { canonical: `${SITE_URL}/team` },
  openGraph: {
    title: "Meet the Team | CodeJunx",
    description: "The developers and designers behind CodeJunx.",
    url: `${SITE_URL}/team`,
  },
};

export default async function TeamPage() {
  const initialMembers = await getServerTeamMembers();

  return (
    <div className="grid-pattern relative">
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <SectionHeading
          as="h1"
          eyebrow="The people behind CodeJunx"
          title="Meet Our Team"
          description="The developers and designers who build, ship, and support your projects."
          align="left"
        />
        <div className="mt-10">
          <TeamGrid initialMembers={initialMembers} />
        </div>
      </div>
    </div>
  );
}
