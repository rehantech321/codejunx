"use client";

import { useState } from "react";
import Link from "next/link";
import { toast } from "sonner";
import { Pencil, Trash2, Plus, ExternalLink, FileText } from "lucide-react";
import type { CustomPage } from "@/types";
import { Card } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { AdminPageForm } from "./AdminPageForm";
import { useStore } from "@/lib/store";

export function AdminPagesPanel() {
  const { pages, deletePage } = useStore();
  const [editing, setEditing] = useState<CustomPage | "new" | null>(null);

  if (editing) {
    return (
      <Card hoverGlow={false}>
        <h3 className="font-display text-lg font-semibold text-heading">
          {editing === "new" ? "Add New Page" : `Edit — ${editing.title}`}
        </h3>
        <div className="mt-6">
          <AdminPageForm page={editing === "new" ? undefined : editing} onDone={() => setEditing(null)} />
        </div>
      </Card>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <p className="text-sm text-muted-light">{pages.length} page(s)</p>
        <Button size="sm" onClick={() => setEditing("new")}>
          <Plus className="h-4 w-4" />
          Add Page
        </Button>
      </div>

      <div className="space-y-3">
        {pages.map((page) => {
          const placements = [page.showInNavbar && "Navbar", page.showInFooter && "Footer"].filter(Boolean);
          return (
            <Card key={page.slug} hoverGlow={false} className="flex flex-col gap-4 sm:flex-row sm:items-center">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-teal/10 text-teal">
                <FileText className="h-6 w-6" />
              </div>
              <div className="flex-1">
                <div className="flex flex-wrap items-center gap-2">
                  <p className="font-medium text-white">{page.title}</p>
                  {page.status === "published" ? (
                    <Badge variant="free">Published</Badge>
                  ) : (
                    <Badge variant="outline">Draft</Badge>
                  )}
                </div>
                <p className="mt-1 text-xs text-muted-light">
                  /{page.slug} · {placements.length > 0 ? `Linked in ${placements.join(" & ")}` : "Not linked in menus"}
                </p>
              </div>
              <div className="flex shrink-0 items-center gap-2">
                {page.status === "published" && (
                  <Link
                    href={`/${page.slug}`}
                    target="_blank"
                    aria-label="View live"
                    className="flex h-9 w-9 items-center justify-center rounded-full border border-white/10 text-muted-light transition-colors hover:border-teal/40 hover:text-teal"
                  >
                    <ExternalLink className="h-4 w-4" />
                  </Link>
                )}
                <button
                  onClick={() => setEditing(page)}
                  aria-label="Edit page"
                  className="flex h-9 w-9 items-center justify-center rounded-full border border-white/10 text-muted-light transition-colors hover:border-teal/40 hover:text-teal"
                >
                  <Pencil className="h-4 w-4" />
                </button>
                <button
                  onClick={async () => {
                    try {
                      await deletePage(page.slug);
                      toast.success(`${page.title} removed`);
                    } catch {
                      toast.error("Could not remove page");
                    }
                  }}
                  aria-label="Delete page"
                  className="flex h-9 w-9 items-center justify-center rounded-full border border-white/10 text-muted-light transition-colors hover:border-red-400/40 hover:text-red-400"
                >
                  <Trash2 className="h-4 w-4" />
                </button>
              </div>
            </Card>
          );
        })}
        {pages.length === 0 && (
          <p className="py-10 text-center text-sm text-muted-light">No pages yet. Create your first one.</p>
        )}
      </div>
    </div>
  );
}
