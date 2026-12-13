import type { Metadata } from "next";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { BlogGrid } from "@/components/sections/BlogGrid";
import { getServerBlogPosts } from "@/lib/server-data";
import { SITE_URL } from "@/lib/constants";

// ISR: 24h. Kept long deliberately to stay inside Vercel's 200k/month
// ISR-write limit — see the ISR note in src/lib/server-data.ts.
export const revalidate = 86400;

export const metadata: Metadata = {
  title: "Blog — Source Code Buying Guides & Dev Tips | CodeJunx",
  description:
    "Guides on buying Next.js, MERN stack, and Flutter source code, choosing the right tech stack, and shipping faster — from the CodeJunx team.",
  alternates: { canonical: `${SITE_URL}/blog` },
  openGraph: {
    title: "CodeJunx Blog",
    description: "Guides on buying source code and choosing the right tech stack for your next project.",
    url: `${SITE_URL}/blog`,
  },
};

export default async function BlogIndexPage() {
  const blogPosts = await getServerBlogPosts();

  return (
    <div className="grid-pattern relative">
      {/* Widened from max-w-5xl so the listing can run four cards per row
          on desktop without squeezing them. */}
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <SectionHeading
          as="h1"
          eyebrow="Resources"
          title="The CodeJunx Blog"
          description="Buying guides, stack comparisons, and tips for shipping faster with ready-made source code."
          align="left"
        />

        <BlogGrid initialPosts={blogPosts} />
      </div>
    </div>
  );
}
