"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { toast } from "sonner";
import { Pencil, Trash2, Plus, ExternalLink, AlertTriangle } from "lucide-react";
import type { Project } from "@/types";
import { Card } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { AdminProjectForm } from "./AdminProjectForm";
import { useStore } from "@/lib/store";
import { formatPrice } from "@/lib/utils";

export function AdminProjectsPanel() {
  const { projects, deleteProject } = useStore();
  const [editing, setEditing] = useState<Project | "new" | null>(null);

  if (editing) {
    return (
      <Card hoverGlow={false}>
        <h3 className="font-display text-lg font-semibold text-heading">
          {editing === "new" ? "Add New Project" : `Edit — ${editing.title}`}
        </h3>
        <div className="mt-6">
          <AdminProjectForm project={editing === "new" ? undefined : editing} onDone={() => setEditing(null)} />
        </div>
      </Card>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <p className="text-sm text-muted-light">{projects.length} project(s) live on the site</p>
        <Button size="sm" onClick={() => setEditing("new")}>
          <Plus className="h-4 w-4" />
          Add Project
        </Button>
      </div>

      <div className="space-y-3">
        {projects.map((project) => (
          <Card key={project.slug} hoverGlow={false} className="flex flex-col gap-4 sm:flex-row sm:items-center">
            <div className="relative h-20 w-32 shrink-0 overflow-hidden rounded-lg border border-white/8">
              <Image src={project.thumbnail} alt="" fill unoptimized className="object-cover" />
            </div>
            <div className="flex-1">
              <div className="flex flex-wrap items-center gap-2">
                <p className="font-medium text-white">{project.title}</p>
                {project.pricing === "free" ? (
                  <Badge variant="free">Free</Badge>
                ) : (
                  <Badge variant="pro">{formatPrice(project.price ?? 0)}</Badge>
                )}
                {project.featured && <Badge variant="outline">Featured</Badge>}
                {!project.downloadUrl && (
                  <span
                    className="flex items-center gap-1 rounded-full border border-amber-400/30 bg-amber-400/10 px-2.5 py-1 text-xs font-medium text-amber-400"
                    title="No download link set — the download button won't work for buyers yet"
                  >
                    <AlertTriangle className="h-3 w-3" />
                    No download link
                  </span>
                )}
              </div>
              <p className="mt-1 text-xs text-muted-light">
                {project.category} · {project.downloads} downloads · {project.rating.toFixed(1)}★
              </p>
            </div>
            <div className="flex shrink-0 items-center gap-2">
              <Link
                href={`/projects/${project.slug}`}
                target="_blank"
                aria-label="View live"
                className="flex h-9 w-9 items-center justify-center rounded-full border border-white/10 text-muted-light transition-colors hover:border-teal/40 hover:text-teal"
              >
                <ExternalLink className="h-4 w-4" />
              </Link>
              <button
                onClick={() => setEditing(project)}
                aria-label="Edit project"
                className="flex h-9 w-9 items-center justify-center rounded-full border border-white/10 text-muted-light transition-colors hover:border-teal/40 hover:text-teal"
              >
                <Pencil className="h-4 w-4" />
              </button>
              <button
                onClick={async () => {
                  try {
                    await deleteProject(project.slug);
                    toast.success(`${project.title} removed`);
                  } catch {
                    toast.error("Could not remove project");
                  }
                }}
                aria-label="Delete project"
                className="flex h-9 w-9 items-center justify-center rounded-full border border-white/10 text-muted-light transition-colors hover:border-red-400/40 hover:text-red-400"
              >
                <Trash2 className="h-4 w-4" />
              </button>
            </div>
          </Card>
        ))}
        {projects.length === 0 && (
          <p className="py-10 text-center text-sm text-muted-light">No projects yet. Add your first one.</p>
        )}
      </div>
    </div>
  );
}
