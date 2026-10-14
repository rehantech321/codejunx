"use client";

import { useState } from "react";
import { toast } from "sonner";
import type { BlogPost, BlogStatus, ProjectCategory } from "@/types";
import { Input, Select, Textarea } from "@/components/ui/Input";
import { Button } from "@/components/ui/Button";
import { ImageUploadSingle } from "@/components/ui/ImageUpload";
import { RichTextEditor } from "@/components/ui/RichTextEditor";
import { useStore } from "@/lib/store";
import { cn } from "@/lib/utils";

const RELATED_CATEGORIES: ProjectCategory[] = ["MERN", "Next.js", "React", "Flutter", "Node.js", "PHP", "MySQL", "UI Kits"];

function estimateReadTime(html: string): string {
  const words = html
    .replace(/<[^>]*>/g, " ")
    .trim()
    .split(/\s+/)
    .filter(Boolean).length;
  return `${Math.max(1, Math.ceil(words / 200))} min read`;
}

export function AdminBlogForm({ post, onDone }: { post?: BlogPost; onDone: () => void }) {
  const { services, addBlogPost, updateBlogPost } = useStore();
  const isEdit = !!post;

  const [title, setTitle] = useState(post?.title ?? "");
  const [thumbnail, setThumbnail] = useState(post?.thumbnail ?? "");
  const [category, setCategory] = useState(post?.category ?? "");
  const [excerpt, setExcerpt] = useState(post?.excerpt ?? "");
  const [content, setContent] = useState(post?.content ?? "");
  const [metaTitle, setMetaTitle] = useState(post?.metaTitle ?? "");
  const [metaDescription, setMetaDescription] = useState(post?.metaDescription ?? "");
  const [targetKeyword, setTargetKeyword] = useState(post?.targetKeyword ?? "");
  const [publishedAt, setPublishedAt] = useState(post?.publishedAt ?? new Date().toISOString().slice(0, 10));
  const [status, setStatus] = useState<BlogStatus>(post?.status ?? "draft");
  const [relatedProjectCategory, setRelatedProjectCategory] = useState(post?.relatedProjectCategory ?? "");
  const [relatedServiceSlugs, setRelatedServiceSlugs] = useState<string[]>(post?.relatedServiceSlugs ?? []);
  const [submitting, setSubmitting] = useState(false);

  const toggleService = (slug: string) => {
    setRelatedServiceSlugs((prev) => (prev.includes(slug) ? prev.filter((s) => s !== slug) : [...prev, slug]));
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!title.trim() || !excerpt.trim() || !content.trim()) {
      toast.error("Please fill in title, excerpt, and post content.");
      return;
    }
    setSubmitting(true);

    const payload = {
      title: title.trim(),
      thumbnail: thumbnail || undefined,
      category: category.trim() || "General",
      excerpt: excerpt.trim(),
      content,
      metaTitle: metaTitle.trim() || title.trim(),
      metaDescription: metaDescription.trim() || excerpt.trim(),
      targetKeyword: targetKeyword.trim(),
      publishedAt,
      readTime: estimateReadTime(content),
      status,
      relatedProjectCategory: (relatedProjectCategory || undefined) as ProjectCategory | undefined,
      relatedServiceSlugs: relatedServiceSlugs.length > 0 ? relatedServiceSlugs : undefined,
    };

    try {
      if (isEdit && post) {
        await updateBlogPost(post.slug, payload);
        toast.success("Post updated");
      } else {
        await addBlogPost(payload);
        toast.success(status === "published" ? "Post published" : "Draft saved", {
          description: status === "published" ? "It's now live on the blog." : "Publish it whenever you're ready.",
        });
      }
      onDone();
    } catch {
      toast.error("Something went wrong", { description: "Please try again." });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-6">
      <div className="grid gap-4 sm:grid-cols-2">
        <Input
          id="b-title"
          label="Post Title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="e.g. How to Choose a Next.js Template"
          required
        />
        <Input
          id="b-category"
          label="Category"
          value={category}
          onChange={(e) => setCategory(e.target.value)}
          placeholder="e.g. Next.js, Tutorials, Announcements"
        />
      </div>

      <Textarea
        id="b-excerpt"
        label="Excerpt"
        value={excerpt}
        onChange={(e) => setExcerpt(e.target.value)}
        placeholder="One or two sentences shown on the blog listing page"
        required
      />

      <ImageUploadSingle label="Thumbnail Image" value={thumbnail} onChange={setThumbnail} folder="blog" />

      <div>
        <p className="mb-1.5 text-sm font-medium text-white/80">
          Content <span className="text-teal">*</span>
        </p>
        <RichTextEditor value={content} onChange={setContent} placeholder="Write your post..." />
      </div>

      <div className="rounded-xl border border-white/5 bg-navy-dark/30 p-4">
        <p className="mb-4 text-sm font-medium text-white/80">SEO</p>
        <div className="flex flex-col gap-4">
          <Input
            id="b-meta-title"
            label="Meta Title (optional)"
            value={metaTitle}
            onChange={(e) => setMetaTitle(e.target.value)}
            placeholder="Defaults to the post title if left blank"
          />
          <Textarea
            id="b-meta-description"
            label="Meta Description (optional)"
            value={metaDescription}
            onChange={(e) => setMetaDescription(e.target.value)}
            placeholder="Defaults to the excerpt if left blank"
          />
          <Input
            id="b-keyword"
            label="Target Keyword (optional)"
            value={targetKeyword}
            onChange={(e) => setTargetKeyword(e.target.value)}
            placeholder="e.g. next js project source code"
          />
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <Input
          id="b-published-at"
          type="date"
          label="Published Date"
          value={publishedAt}
          onChange={(e) => setPublishedAt(e.target.value)}
        />
        <div>
          <p className="mb-1.5 text-sm font-medium text-white/80">Status</p>
          <div className="flex rounded-xl border border-white/10 bg-navy-dark/60 p-1">
            {(["draft", "published"] as const).map((s) => (
              <button
                key={s}
                type="button"
                onClick={() => setStatus(s)}
                className={cn(
                  "flex-1 rounded-lg py-2 text-xs font-semibold uppercase tracking-wide transition-colors",
                  status === s ? "bg-teal-gradient text-navy-dark" : "text-muted-light hover:text-white"
                )}
              >
                {s}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="rounded-xl border border-white/5 bg-navy-dark/30 p-4">
        <p className="mb-4 text-sm font-medium text-white/80">Related content (optional)</p>
        <div className="flex flex-col gap-4">
          <Select
            id="b-related-category"
            label="Related Project Category"
            value={relatedProjectCategory}
            onChange={(e) => setRelatedProjectCategory(e.target.value)}
          >
            <option value="">None</option>
            {RELATED_CATEGORIES.map((c) => (
              <option key={c} value={c}>
                {c}
              </option>
            ))}
          </Select>
          {services.length > 0 && (
            <div>
              <p className="mb-1.5 text-sm font-medium text-white/80">Related Services</p>
              <div className="flex flex-wrap gap-2">
                {services.map((s) => (
                  <button
                    key={s.slug}
                    type="button"
                    onClick={() => toggleService(s.slug)}
                    className={cn(
                      "rounded-full border px-3 py-1.5 text-xs font-medium transition-colors",
                      relatedServiceSlugs.includes(s.slug)
                        ? "border-teal bg-teal/15 text-teal"
                        : "border-white/10 text-muted-light hover:border-teal/40 hover:text-white"
                    )}
                  >
                    {s.title}
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>

      <div className="flex gap-3 border-t border-white/5 pt-6">
        <Button type="submit" size="lg" disabled={submitting}>
          {submitting ? "Saving..." : isEdit ? "Save Changes" : status === "published" ? "Publish Post" : "Save Draft"}
        </Button>
        <Button type="button" variant="ghost" size="lg" onClick={onDone}>
          Cancel
        </Button>
      </div>
    </form>
  );
}
