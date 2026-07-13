"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { toast } from "sonner";
import { Pencil, Trash2, Plus, ExternalLink, Newspaper } from "lucide-react";
import type { BlogPost } from "@/types";
import { Card } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { AdminBlogForm } from "./AdminBlogForm";
import { useStore } from "@/lib/store";

export function AdminBlogPanel() {
  const { blogPosts, deleteBlogPost } = useStore();
  const [editing, setEditing] = useState<BlogPost | "new" | null>(null);

  if (editing) {
    return (
      <Card hoverGlow={false}>
        <h3 className="font-display text-lg font-semibold text-white">
          {editing === "new" ? "Add New Post" : `Edit — ${editing.title}`}
        </h3>
        <div className="mt-6">
          <AdminBlogForm post={editing === "new" ? undefined : editing} onDone={() => setEditing(null)} />
        </div>
      </Card>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <p className="text-sm text-muted-light">{blogPosts.length} post(s)</p>
        <Button size="sm" onClick={() => setEditing("new")}>
          <Plus className="h-4 w-4" />
          Add Post
        </Button>
      </div>

      <div className="space-y-3">
        {blogPosts.map((post) => (
          <Card key={post.slug} hoverGlow={false} className="flex flex-col gap-4 sm:flex-row sm:items-center">
            <div className="relative h-20 w-32 shrink-0 overflow-hidden rounded-lg border border-white/5 bg-navy-dark/60">
              {post.thumbnail ? (
                <Image src={post.thumbnail} alt="" fill unoptimized className="object-cover" />
              ) : (
                <div className="flex h-full items-center justify-center text-muted">
                  <Newspaper className="h-5 w-5" />
                </div>
              )}
            </div>
            <div className="flex-1">
              <div className="flex flex-wrap items-center gap-2">
                <p className="font-medium text-white">{post.title}</p>
                {post.status === "published" ? (
                  <Badge variant="free">Published</Badge>
                ) : (
                  <Badge variant="outline">Draft</Badge>
                )}
              </div>
              <p className="mt-1 text-xs text-muted-light">
                {post.category} · {post.readTime} · {post.publishedAt}
              </p>
            </div>
            <div className="flex shrink-0 items-center gap-2">
              {post.status === "published" && (
                <Link
                  href={`/blog/${post.slug}`}
                  target="_blank"
                  aria-label="View live"
                  className="flex h-9 w-9 items-center justify-center rounded-full border border-white/10 text-muted-light transition-colors hover:border-teal/40 hover:text-teal"
                >
                  <ExternalLink className="h-4 w-4" />
                </Link>
              )}
              <button
                onClick={() => setEditing(post)}
                aria-label="Edit post"
                className="flex h-9 w-9 items-center justify-center rounded-full border border-white/10 text-muted-light transition-colors hover:border-teal/40 hover:text-teal"
              >
                <Pencil className="h-4 w-4" />
              </button>
              <button
                onClick={async () => {
                  try {
                    await deleteBlogPost(post.slug);
                    toast.success(`${post.title} removed`);
                  } catch {
                    toast.error("Could not remove post");
                  }
                }}
                aria-label="Delete post"
                className="flex h-9 w-9 items-center justify-center rounded-full border border-white/10 text-muted-light transition-colors hover:border-red-400/40 hover:text-red-400"
              >
                <Trash2 className="h-4 w-4" />
              </button>
            </div>
          </Card>
        ))}
        {blogPosts.length === 0 && (
          <p className="py-10 text-center text-sm text-muted-light">No posts yet. Write your first one.</p>
        )}
      </div>
    </div>
  );
}
