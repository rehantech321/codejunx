"use client";

import { useState } from "react";
import { toast } from "sonner";
import type { CustomPage, PageStatus } from "@/types";
import { Input, Textarea } from "@/components/ui/Input";
import { Button } from "@/components/ui/Button";
import { RichTextEditor } from "@/components/ui/RichTextEditor";
import { useStore } from "@/lib/store";
import { SITE_URL } from "@/lib/constants";
import { cn } from "@/lib/utils";

function plainText(html: string): string {
  return html.replace(/<[^>]*>/g, " ").replace(/\s+/g, " ").trim();
}

export function AdminPageForm({ page, onDone }: { page?: CustomPage; onDone: () => void }) {
  const { addPage, updatePage } = useStore();
  const isEdit = !!page;

  const [title, setTitle] = useState(page?.title ?? "");
  const [slug, setSlug] = useState(page?.slug ?? "");
  const [content, setContent] = useState(page?.content ?? "");
  const [metaDescription, setMetaDescription] = useState(page?.metaDescription ?? "");
  const [status, setStatus] = useState<PageStatus>(page?.status ?? "draft");
  const [showInNavbar, setShowInNavbar] = useState(page?.showInNavbar ?? false);
  const [showInFooter, setShowInFooter] = useState(page?.showInFooter ?? true);
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!title.trim() || !plainText(content)) {
      toast.error("Please fill in the page title and content.");
      return;
    }
    setSubmitting(true);

    const payload = {
      title: title.trim(),
      content,
      metaDescription: metaDescription.trim() || plainText(content).slice(0, 160),
      status,
      showInNavbar,
      showInFooter,
    };

    try {
      if (isEdit && page) {
        await updatePage(page.slug, payload);
        toast.success("Page updated");
      } else {
        const created = await addPage({ ...payload, slug: slug.trim() || undefined });
        toast.success(status === "published" ? "Page published" : "Draft saved", {
          description: status === "published" ? `Live at /${created.slug}` : "Publish it whenever you're ready.",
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
          id="pg-title"
          label="Page Title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="e.g. About Us"
          required
        />
        {isEdit ? (
          <div>
            <p className="mb-1.5 text-sm font-medium text-white/80">Page URL</p>
            <p className="rounded-xl border border-white/10 bg-navy-dark/60 px-4 py-3 text-sm text-muted-light">
              {SITE_URL.replace(/^https?:\/\//, "")}/{page.slug}
            </p>
          </div>
        ) : (
          <Input
            id="pg-slug"
            label="URL Slug (optional)"
            value={slug}
            onChange={(e) => setSlug(e.target.value)}
            placeholder="Defaults to the title, e.g. about-us"
          />
        )}
      </div>

      <div>
        <p className="mb-1.5 text-sm font-medium text-white/80">
          Content <span className="text-teal">*</span>
        </p>
        <RichTextEditor value={content} onChange={setContent} placeholder="Write your page..." />
      </div>

      <Textarea
        id="pg-meta-description"
        label="Meta Description (optional)"
        value={metaDescription}
        onChange={(e) => setMetaDescription(e.target.value)}
        placeholder="Shown in search results. Defaults to the start of the page content."
      />

      <div className="grid gap-4 sm:grid-cols-2">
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
        <div className="flex flex-col justify-end gap-3">
          <label className="flex items-center gap-2 text-sm text-white/80">
            <input
              type="checkbox"
              checked={showInNavbar}
              onChange={(e) => setShowInNavbar(e.target.checked)}
              className="h-4 w-4 rounded border-white/20 bg-navy-dark text-teal focus:ring-teal/40"
            />
            Show link in the navbar
          </label>
          <label className="flex items-center gap-2 text-sm text-white/80">
            <input
              type="checkbox"
              checked={showInFooter}
              onChange={(e) => setShowInFooter(e.target.checked)}
              className="h-4 w-4 rounded border-white/20 bg-navy-dark text-teal focus:ring-teal/40"
            />
            Show link in the footer
          </label>
        </div>
      </div>

      <div className="flex gap-3 border-t border-white/5 pt-6">
        <Button type="submit" size="lg" disabled={submitting}>
          {submitting ? "Saving..." : isEdit ? "Save Changes" : status === "published" ? "Publish Page" : "Save Draft"}
        </Button>
        <Button type="button" variant="ghost" size="lg" onClick={onDone}>
          Cancel
        </Button>
      </div>
    </form>
  );
}
