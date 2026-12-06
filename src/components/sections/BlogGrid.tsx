"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Newspaper } from "lucide-react";
import type { BlogPost } from "@/types";
import { Reveal } from "@/components/shared/Reveal";
import { useStore } from "@/lib/store";
import { shouldBypassImageOptimizer } from "@/lib/utils";

export function BlogGrid({ initialPosts = [] }: { initialPosts?: BlogPost[] }) {
  const { blogPosts: livePosts, loadingBlogPosts } = useStore();
  // The live store includes drafts when the viewer is an admin (so the admin
  // panel can list them) — the public listing must only ever show published
  // posts, regardless of who's currently signed in.
  const posts = (loadingBlogPosts ? initialPosts : livePosts).filter((p) => p.status === "published");

  if (posts.length === 0) {
    return <p className="mt-12 text-sm text-muted-light">No posts published yet — check back soon.</p>;
  }

  return (
    <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2">
      {posts.map((post, i) => (
        <Reveal key={post.slug} delay={i * 0.08}>
          <Link
            href={`/blog/${post.slug}`}
            className="group flex h-full flex-col overflow-hidden rounded-2xl border border-white/8 bg-surface transition-all duration-300 hover:-translate-y-1 hover:border-teal/40 hover:shadow-card-hover"
          >
            <div className="relative aspect-[2/1] w-full overflow-hidden bg-navy-dark">
              {post.thumbnail ? (
                <Image
                  src={post.thumbnail}
                  alt={post.title}
                  fill
                  sizes="(max-width: 640px) 100vw, 50vw"
                  unoptimized={shouldBypassImageOptimizer(post.thumbnail)}
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                />
              ) : (
                <div className="flex h-full items-center justify-center text-muted">
                  <Newspaper className="h-8 w-8" />
                </div>
              )}
            </div>
            <div className="flex flex-1 flex-col p-6">
              <span className="w-fit rounded-full border border-teal/30 bg-teal/5 px-3 py-1 text-xs font-medium text-teal">
                {post.category}
              </span>
              <h2 className="mt-4 font-display text-lg font-semibold text-heading group-hover:text-teal">
                {post.title}
              </h2>
              <p className="mt-2 flex-1 text-sm leading-relaxed text-muted-light">{post.excerpt}</p>
              <div className="mt-5 flex items-center justify-between border-t border-white/8 pt-4 text-xs text-muted">
                <span>{post.readTime}</span>
                <span className="flex items-center gap-1 text-teal">
                  Read more
                  <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
                </span>
              </div>
            </div>
          </Link>
        </Reveal>
      ))}
    </div>
  );
}
