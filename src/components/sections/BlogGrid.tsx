"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Newspaper } from "lucide-react";
import type { BlogPost } from "@/types";
import { Reveal } from "@/components/shared/Reveal";
import { Button } from "@/components/ui/Button";
import { useStore } from "@/lib/store";
import { dedupeBlogPosts, sortBlogPostsByDate } from "@/lib/blog-content";
import { shouldBypassImageOptimizer } from "@/lib/utils";

/** Posts shown per "page" — 20 up front, then 20 more per click. */
const PAGE_SIZE = 20;

export function BlogGrid({ initialPosts = [] }: { initialPosts?: BlogPost[] }) {
  const { blogPosts: livePosts, loadingBlogPosts } = useStore();
  // The live store includes drafts when the viewer is an admin (so the admin
  // panel can list them) — the public listing must only ever show published
  // posts, regardless of who's currently signed in.
  // Dedupe here rather than in the store: the admin panel shares that
  // listener and must keep seeing both copies so a duplicate can be deleted.
  // Newest first. The store's listener has no orderBy — Firestore hands back
  // documents in id (slug) order — so without this the grid silently
  // reshuffled into alphabetical order the moment the live snapshot replaced
  // the server-rendered list.
  const posts = sortBlogPostsByDate(
    dedupeBlogPosts(
      (loadingBlogPosts ? initialPosts : livePosts).filter((p) => p.status === "published")
    ).posts
  );

  const [visible, setVisible] = useState(PAGE_SIZE);
  const shown = posts.slice(0, visible);
  const remaining = posts.length - shown.length;

  if (posts.length === 0) {
    return <p className="mt-12 text-sm text-muted-light">No posts published yet — check back soon.</p>;
  }

  return (
    <>
      <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {shown.map((post, i) => (
          // Stagger only within the batch being revealed, so clicking
          // "More Blogs" on page 5 doesn't wait on a 100-step delay ramp.
          <Reveal key={post.slug} delay={(i % PAGE_SIZE) * 0.04} className="h-full">
            <Link
              href={`/blog/${post.slug}`}
              className="group flex h-full flex-col overflow-hidden rounded-2xl border border-white/8 bg-surface transition-all duration-300 hover:-translate-y-1 hover:border-teal/40 hover:shadow-card-hover"
            >
              <div className="relative aspect-[16/9] w-full shrink-0 overflow-hidden bg-navy-dark">
                {post.thumbnail ? (
                  <Image
                    src={post.thumbnail}
                    alt={post.title}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, (max-width: 1280px) 33vw, 25vw"
                    unoptimized={shouldBypassImageOptimizer(post.thumbnail)}
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                ) : (
                  <div className="flex h-full items-center justify-center text-muted">
                    <Newspaper className="h-8 w-8" />
                  </div>
                )}
              </div>

              <div className="flex flex-1 flex-col p-5">
                <span className="w-fit rounded-full border border-teal/30 bg-teal/5 px-2.5 py-0.5 text-[11px] font-medium text-teal">
                  {post.category}
                </span>
                {/* Clamped with a matching min-height so cards in a row of
                    four line up no matter how long the title runs. */}
                <h2 className="mt-3 line-clamp-2 min-h-[2.75rem] font-display text-base font-semibold leading-snug text-heading group-hover:text-teal">
                  {post.title}
                </h2>
                <p className="mt-2 line-clamp-3 flex-1 text-sm leading-relaxed text-muted-light">
                  {post.excerpt}
                </p>
                <div className="mt-4 flex items-center justify-between border-t border-white/8 pt-3 text-xs text-muted">
                  <span className="num">{post.readTime}</span>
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

      {remaining > 0 && (
        <div className="mt-12 flex flex-col items-center gap-3">
          <Button variant="outline" size="lg" onClick={() => setVisible((v) => v + PAGE_SIZE)}>
            More Blogs
          </Button>
          <p className="num text-xs text-muted">
            Showing {shown.length} of {posts.length}
          </p>
        </div>
      )}
    </>
  );
}
