import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { Reveal } from "@/components/shared/Reveal";
import { blogPosts } from "@/lib/blog-data";
import { SITE_URL } from "@/lib/constants";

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

export default function BlogIndexPage() {
  return (
    <div className="grid-pattern relative">
      <div className="mx-auto max-w-5xl px-4 py-16 sm:px-6 lg:px-8">
        <SectionHeading
          as="h1"
          eyebrow="Resources"
          title="The CodeJunx Blog"
          description="Buying guides, stack comparisons, and tips for shipping faster with ready-made source code."
          align="left"
        />

        <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2">
          {blogPosts.map((post, i) => (
            <Reveal key={post.slug} delay={i * 0.08}>
              <Link
                href={`/blog/${post.slug}`}
                className="group flex h-full flex-col rounded-2xl border border-white/5 bg-surface p-6 transition-all duration-300 hover:-translate-y-1 hover:border-teal/30 hover:shadow-teal-glow"
              >
                <span className="w-fit rounded-full border border-teal/30 bg-teal/5 px-3 py-1 text-xs font-medium text-teal">
                  {post.category}
                </span>
                <h2 className="mt-4 font-display text-lg font-semibold text-white group-hover:text-teal">
                  {post.title}
                </h2>
                <p className="mt-2 flex-1 text-sm leading-relaxed text-muted-light">{post.excerpt}</p>
                <div className="mt-5 flex items-center justify-between border-t border-white/5 pt-4 text-xs text-muted">
                  <span>{post.readTime}</span>
                  <span className="flex items-center gap-1 text-teal">
                    Read more
                    <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
                  </span>
                </div>
              </Link>
            </Reveal>
          ))}
        </div>
      </div>
    </div>
  );
}
