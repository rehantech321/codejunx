"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { toast } from "sonner";
import { Pencil, Trash2, Plus, ExternalLink, Newspaper, FileUp, ChevronLeft, ChevronRight } from "lucide-react";
import type { BlogPost, BlogStatus, ProjectCategory } from "@/types";
import { Card } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { AdminBlogForm } from "./AdminBlogForm";
import { useStore, type NewBlogPostInput } from "@/lib/store";
import { sortBlogPostsByDate } from "@/lib/blog-content";
import { cn } from "@/lib/utils";

const PAGE_SIZE = 10;

/** How many page numbers to show either side of the current one. */
const PAGE_SIBLINGS = 1;

function range(start: number, end: number): number[] {
  return Array.from({ length: end - start + 1 }, (_, i) => start + i);
}

/**
 * Builds a windowed pager: first page, last page, the current page with
 * `siblings` either side, and "…" wherever pages are skipped.
 *
 * Rendering every page number put ~30 buttons (over 1300px) in one row, which
 * overflowed the admin panel horizontally and dragged the whole page sideways.
 * This caps the row at `siblings * 2 + 5` items — seven at the default — so it
 * fits a phone screen no matter how many posts exist.
 */
export function getPageItems(
  current: number,
  total: number,
  siblings: number = PAGE_SIBLINGS
): (number | "ellipsis")[] {
  const maxSlots = siblings * 2 + 5;
  if (total <= maxSlots) return range(1, total);

  const leftSibling = Math.max(current - siblings, 1);
  const rightSibling = Math.min(current + siblings, total);
  const showLeftEllipsis = leftSibling > 2;
  const showRightEllipsis = rightSibling < total - 1;
  const edgeCount = siblings * 2 + 3;

  if (!showLeftEllipsis && showRightEllipsis) {
    return [...range(1, edgeCount), "ellipsis", total];
  }
  if (showLeftEllipsis && !showRightEllipsis) {
    return [1, "ellipsis", ...range(total - edgeCount + 1, total)];
  }
  return [1, "ellipsis", ...range(leftSibling, rightSibling), "ellipsis", total];
}
const STATUS_FILTERS: { value: BlogStatus; label: string }[] = [
  { value: "published", label: "Published" },
  { value: "draft", label: "Unpublished" },
];
const RELATED_CATEGORIES: ProjectCategory[] = ["MERN", "Next.js", "React", "Flutter", "Node.js", "PHP", "MySQL", "UI Kits"];
const MAX_IMPORT_SIZE = 5 * 1024 * 1024;
const MAX_IMPORT_POSTS = 501;

function isProjectCategory(value: string): value is ProjectCategory {
  return RELATED_CATEGORIES.some((category) => category === value);
}

function estimateReadTime(html: string): string {
  const words = html
    .replace(/<[^>]*>/g, " ")
    .trim()
    .split(/\s+/)
    .filter(Boolean).length;
  return `${Math.max(1, Math.ceil(words / 200))} min read`;
}

function optionalString(post: Record<string, unknown>, key: string, index: number): string | undefined {
  const value = post[key];
  if (value === undefined || value === null) return undefined;
  if (typeof value !== "string") throw new Error(`Post ${index}: "${key}" must be a string.`);
  return value.trim() || undefined;
}

function parseBlogPostsJson(json: string): NewBlogPostInput[] {
  let parsed: unknown;
  try {
    parsed = JSON.parse(json);
  } catch {
    throw new Error("The selected file is not valid JSON.");
  }

  const entries = Array.isArray(parsed)
    ? parsed
    : typeof parsed === "object" && parsed !== null && "posts" in parsed
      ? (parsed as { posts: unknown }).posts
      : [parsed];
  if (!Array.isArray(entries) || entries.length === 0) {
    throw new Error('The JSON must contain a post object, an array of posts, or an object with a "posts" array.');
  }
  if (entries.length > MAX_IMPORT_POSTS) {
    throw new Error(`A JSON import can contain at most ${MAX_IMPORT_POSTS} posts.`);
  }

  return entries.map((entry, offset) => {
    const index = offset + 1;
    if (typeof entry !== "object" || entry === null || Array.isArray(entry)) {
      throw new Error(`Post ${index} must be a JSON object.`);
    }
    const raw = entry as Record<string, unknown>;
    const title = optionalString(raw, "title", index);
    const excerpt = optionalString(raw, "excerpt", index);
    const content = optionalString(raw, "content", index);
    if (!title || !excerpt || !content) {
      throw new Error(`Post ${index} must include non-empty "title", "excerpt", and "content" fields.`);
    }

    const statusValue = raw.status;
    if (statusValue !== undefined && statusValue !== "draft" && statusValue !== "published") {
      throw new Error(`Post ${index}: "status" must be "draft" or "published".`);
    }
    const categoryValue = optionalString(raw, "relatedProjectCategory", index);
    if (categoryValue && !isProjectCategory(categoryValue)) {
      throw new Error(`Post ${index}: "relatedProjectCategory" is not a supported project category.`);
    }
    const servicesValue = raw.relatedServiceSlugs;
    if (
      servicesValue !== undefined &&
      (!Array.isArray(servicesValue) || servicesValue.some((value) => typeof value !== "string" || !value.trim()))
    ) {
      throw new Error(`Post ${index}: "relatedServiceSlugs" must be an array of non-empty strings.`);
    }

    const publishedAtValue = optionalString(raw, "publishedAt", index);
    const publishedAt = publishedAtValue ?? new Date().toISOString().slice(0, 10);
    const parsedDate = new Date(`${publishedAt}T00:00:00Z`);
    if (
      !/^\d{4}-\d{2}-\d{2}$/.test(publishedAt) ||
      Number.isNaN(parsedDate.getTime()) ||
      parsedDate.toISOString().slice(0, 10) !== publishedAt
    ) {
      throw new Error(`Post ${index}: "publishedAt" must be a valid YYYY-MM-DD date.`);
    }

    return {
      title,
      excerpt,
      content,
      slug: optionalString(raw, "slug", index),
      thumbnail: optionalString(raw, "thumbnail", index),
      category: optionalString(raw, "category", index) ?? "General",
      metaTitle: optionalString(raw, "metaTitle", index) ?? title,
      metaDescription: optionalString(raw, "metaDescription", index) ?? excerpt,
      targetKeyword: optionalString(raw, "targetKeyword", index) ?? "",
      publishedAt,
      readTime: estimateReadTime(content),
      status: statusValue ?? "draft",
      relatedProjectCategory: categoryValue,
      relatedServiceSlugs: (servicesValue as string[] | undefined)?.map((slug) => slug.trim()),
    };
  });
}

export function AdminBlogPanel() {
  const { blogPosts, deleteBlogPost, addBlogPosts } = useStore();
  const [editing, setEditing] = useState<BlogPost | "new" | null>(null);
  const [importing, setImporting] = useState(false);
  const [statusFilter, setStatusFilter] = useState<BlogStatus>("published");
  const [page, setPage] = useState(1);
  const fileInput = useRef<HTMLInputElement>(null);

  // Same comparator as the public listing, so the admin sees posts in the
  // order visitors do — and so a post with no publishedAt can't throw here.
  const filteredPosts = sortBlogPostsByDate(blogPosts.filter((post) => post.status === statusFilter));
  const totalPages = Math.max(1, Math.ceil(filteredPosts.length / PAGE_SIZE));
  // Clamp so deleting the last post on the final page doesn't strand the
  // admin on an empty page.
  const currentPage = Math.min(page, totalPages);
  const pagePosts = filteredPosts.slice((currentPage - 1) * PAGE_SIZE, currentPage * PAGE_SIZE);

  const goToPage = (n: number) => {
    setPage(n);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleJsonUpload = async (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.currentTarget.files?.[0];
    event.currentTarget.value = "";
    if (!file) return;
    if (!file.name.toLowerCase().endsWith(".json")) {
      toast.error("Choose a .json file.");
      return;
    }
    if (file.size > MAX_IMPORT_SIZE) {
      toast.error("JSON file is too large", { description: "The maximum file size is 5 MB." });
      return;
    }

    setImporting(true);
    try {
      const posts = parseBlogPostsJson(await file.text());
      await addBlogPosts(posts);
      toast.success(`${posts.length} post${posts.length === 1 ? "" : "s"} imported`, {
        description: "Imported posts are drafts unless their JSON status is set to published.",
      });
    } catch (error) {
      toast.error("Could not import posts", {
        description: error instanceof Error ? error.message : "Please check the file and try again.",
      });
    } finally {
      setImporting(false);
    }
  };

  if (editing) {
    return (
      <Card hoverGlow={false}>
        <h3 className="font-display text-lg font-semibold text-heading">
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
        <div className="flex flex-wrap gap-2">
          <input
            ref={fileInput}
            type="file"
            accept=".json,application/json"
            className="hidden"
            onChange={handleJsonUpload}
          />
          <Button
            type="button"
            size="sm"
            variant="outline"
            disabled={importing}
            onClick={() => fileInput.current?.click()}
          >
            <FileUp className="h-4 w-4" />
            {importing ? "Importing..." : "Import JSON"}
          </Button>
          <Button size="sm" onClick={() => setEditing("new")}>
            <Plus className="h-4 w-4" />
            Add Post
          </Button>
        </div>
      </div>
      <p className="text-xs text-muted-light">
        Import one post or an array of posts. Each post needs a title, excerpt, and HTML content; imports default to drafts
      </p>

      <div className="flex flex-wrap gap-2">
        {STATUS_FILTERS.map((f) => (
          <button
            key={f.value}
            onClick={() => {
              setStatusFilter(f.value);
              setPage(1);
            }}
            className={cn(
              "rounded-full border px-3 py-1.5 text-xs font-medium transition-colors",
              statusFilter === f.value
                ? "border-teal bg-teal/15 text-teal"
                : "border-white/10 text-muted-light hover:border-teal/40 hover:text-white"
            )}
          >
            {f.label} ({blogPosts.filter((post) => post.status === f.value).length})
          </button>
        ))}
      </div>

      <div className="space-y-3">
        {pagePosts.map((post) => (
          <Card key={post.slug} hoverGlow={false} className="flex flex-col gap-4 sm:flex-row sm:items-center">
            <div className="relative h-20 w-32 shrink-0 overflow-hidden rounded-lg border border-white/8 bg-navy-dark/60">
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
        {blogPosts.length === 0 ? (
          <p className="py-10 text-center text-sm text-muted-light">No posts yet. Write your first one.</p>
        ) : (
          filteredPosts.length === 0 && (
            <p className="py-10 text-center text-sm text-muted-light">
              No {statusFilter === "published" ? "published" : "unpublished"} posts.
            </p>
          )
        )}
      </div>

      {totalPages > 1 && (
        <div className="flex flex-col items-center justify-between gap-3 sm:flex-row">
          <p className="num shrink-0 text-xs text-muted-light">
            Showing {(currentPage - 1) * PAGE_SIZE + 1}–{Math.min(currentPage * PAGE_SIZE, filteredPosts.length)} of{" "}
            {filteredPosts.length}
          </p>
          <div className="flex flex-wrap items-center justify-center gap-1.5 sm:gap-2">
            <button
              onClick={() => goToPage(currentPage - 1)}
              disabled={currentPage === 1}
              aria-label="Previous page"
              className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-white/10 text-muted-light transition-colors hover:border-teal/40 hover:text-teal disabled:pointer-events-none disabled:opacity-40"
            >
              <ChevronLeft className="h-4 w-4" />
            </button>
            {getPageItems(currentPage, totalPages).map((item, i) =>
              item === "ellipsis" ? (
                <span
                  key={`gap-${i}`}
                  aria-hidden="true"
                  className="flex h-9 w-6 items-center justify-center text-xs text-muted"
                >
                  &hellip;
                </span>
              ) : (
                <button
                  key={item}
                  onClick={() => goToPage(item)}
                  aria-label={`Go to page ${item}`}
                  aria-current={item === currentPage ? "page" : undefined}
                  className={cn(
                    "num flex h-9 min-w-9 shrink-0 items-center justify-center rounded-full border px-2.5 text-xs font-medium transition-colors",
                    item === currentPage
                      ? "border-teal bg-teal/15 text-teal"
                      : "border-white/10 text-muted-light hover:border-teal/40 hover:text-white"
                  )}
                >
                  {item}
                </button>
              )
            )}
            <button
              onClick={() => goToPage(currentPage + 1)}
              disabled={currentPage === totalPages}
              aria-label="Next page"
              className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-white/10 text-muted-light transition-colors hover:border-teal/40 hover:text-teal disabled:pointer-events-none disabled:opacity-40"
            >
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
