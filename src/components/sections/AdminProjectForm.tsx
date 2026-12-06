"use client";

import { useState } from "react";
import { toast } from "sonner";
import type { Project, ProjectCategory, TechStack } from "@/types";
import { Input, Select, Textarea } from "@/components/ui/Input";
import { Button } from "@/components/ui/Button";
import { ImageUploadSingle, ImageUploadMulti } from "@/components/ui/ImageUpload";
import { ListEditor } from "@/components/ui/ListEditor";
import { useStore } from "@/lib/store";
import { cn } from "@/lib/utils";

const CATEGORIES: ProjectCategory[] = ["MERN", "Next.js", "React", "Flutter", "Node.js", "PHP", "MySQL", "UI Kits"];
const TECH_OPTIONS: TechStack[] = [
  "React",
  "Next.js",
  "Node.js",
  "MongoDB",
  "Flutter",
  "Firebase",
  "Tailwind",
  "TypeScript",
  "Express",
  "PostgreSQL",
  "PHP",
  "MySQL",
];

const PLACEHOLDER_THUMB =
  "data:image/svg+xml;utf8," +
  encodeURIComponent(
    `<svg xmlns="http://www.w3.org/2000/svg" width="800" height="500"><rect width="800" height="500" fill="#232A3A"/></svg>`
  );

export function AdminProjectForm({
  project,
  onDone,
}: {
  project?: Project;
  onDone: () => void;
}) {
  const { addProject, updateProject } = useStore();
  const isEdit = !!project;

  const [title, setTitle] = useState(project?.title ?? "");
  const [description, setDescription] = useState(project?.description ?? "");
  const [longDescription, setLongDescription] = useState(project?.longDescription ?? "");
  const [category, setCategory] = useState<ProjectCategory>(project?.category ?? "MERN");
  const [techStack, setTechStack] = useState<TechStack[]>(project?.techStack ?? []);
  const [pricing, setPricing] = useState<"free" | "paid">(project?.pricing ?? "free");
  const [price, setPrice] = useState(project?.price?.toString() ?? "");
  const [thumbnail, setThumbnail] = useState(project?.thumbnail ?? "");
  const [screenshots, setScreenshots] = useState<string[]>(project?.screenshots ?? []);
  const [features, setFeatures] = useState<string[]>(project?.features ?? []);
  const [included, setIncluded] = useState<string[]>(project?.included ?? []);
  const [demoUrl, setDemoUrl] = useState(project?.demoUrl ?? "");
  const [demoVideoUrl, setDemoVideoUrl] = useState(project?.demoVideoUrl ?? "");
  const [downloadUrl, setDownloadUrl] = useState(project?.downloadUrl ?? "");
  const [featured, setFeatured] = useState(project?.featured ?? false);
  const [submitting, setSubmitting] = useState(false);

  const toggleTech = (tech: TechStack) => {
    setTechStack((prev) => (prev.includes(tech) ? prev.filter((t) => t !== tech) : [...prev, tech]));
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!title.trim() || !description.trim() || techStack.length === 0) {
      toast.error("Please fill in title, description, and at least one tech stack tag.");
      return;
    }
    setSubmitting(true);

    const payload = {
      title: title.trim(),
      description: description.trim(),
      longDescription: longDescription.trim() || description.trim(),
      category,
      techStack,
      pricing,
      price: pricing === "paid" ? Number(price) || 0 : undefined,
      thumbnail: thumbnail || PLACEHOLDER_THUMB,
      screenshots: screenshots.length > 0 ? screenshots : [thumbnail || PLACEHOLDER_THUMB],
      features: features.length > 0 ? features : ["Production-ready source code"],
      included: included.length > 0 ? included : ["Full source code"],
      demoUrl: demoUrl.trim() || undefined,
      demoVideoUrl: demoVideoUrl.trim() || undefined,
      downloadUrl: downloadUrl.trim() || undefined,
      featured,
    };

    try {
      if (isEdit && project) {
        await updateProject(project.slug, payload);
        toast.success("Project updated");
      } else {
        await addProject(payload);
        toast.success("Project published", { description: "It's now live on the Projects page." });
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
          id="p-title"
          label="Project Title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="e.g. Aura Landing"
          required
        />
        <Select
          id="p-category"
          label="Category"
          value={category}
          onChange={(e) => setCategory(e.target.value as ProjectCategory)}
        >
          {CATEGORIES.map((c) => (
            <option key={c} value={c}>
              {c}
            </option>
          ))}
        </Select>
      </div>

      <Textarea
        id="p-description"
        label="Short Description"
        value={description}
        onChange={(e) => setDescription(e.target.value)}
        placeholder="One or two sentences shown on project cards"
        required
      />

      <Textarea
        id="p-long-description"
        label="Full Description"
        value={longDescription}
        onChange={(e) => setLongDescription(e.target.value)}
        placeholder="Detailed description shown on the project page"
      />

      <div>
        <p className="mb-1.5 text-sm font-medium text-white/80">
          Tech Stack <span className="text-teal">*</span>
        </p>
        <div className="flex flex-wrap gap-2">
          {TECH_OPTIONS.map((tech) => (
            <button
              key={tech}
              type="button"
              onClick={() => toggleTech(tech)}
              className={cn(
                "rounded-full border px-3 py-1.5 text-xs font-medium transition-colors",
                techStack.includes(tech)
                  ? "border-teal bg-teal/15 text-teal"
                  : "border-white/10 text-muted-light hover:border-teal/40 hover:text-white"
              )}
            >
              {tech}
            </button>
          ))}
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <p className="mb-1.5 text-sm font-medium text-white/80">Pricing</p>
          <div className="flex rounded-xl border border-white/10 bg-navy-dark/60 p-1">
            {(["free", "paid"] as const).map((p) => (
              <button
                key={p}
                type="button"
                onClick={() => setPricing(p)}
                className={cn(
                  "flex-1 rounded-lg py-2 text-xs font-semibold uppercase tracking-wide transition-colors",
                  pricing === p ? "bg-teal-gradient text-navy-dark" : "text-muted-light hover:text-white"
                )}
              >
                {p}
              </button>
            ))}
          </div>
        </div>
        {pricing === "paid" && (
          <Input
            id="p-price"
            type="number"
            min={0}
            label="Price (USD)"
            value={price}
            onChange={(e) => setPrice(e.target.value)}
            placeholder="49"
            required
          />
        )}
      </div>

      <ImageUploadSingle label="Thumbnail Image" value={thumbnail} onChange={setThumbnail} />
      <ImageUploadMulti label="Screenshots" values={screenshots} onChange={setScreenshots} max={4} />

      <ListEditor label="Features" items={features} onChange={setFeatures} placeholder="e.g. JWT authentication" />
      <ListEditor
        label="What's Included"
        items={included}
        onChange={setIncluded}
        placeholder="e.g. Full source code"
      />

      <div className="rounded-xl border border-white/8 bg-navy-dark/30 p-4">
        <p className="mb-4 text-sm font-medium text-white/80">Links</p>
        <div className="flex flex-col gap-4">
          <Input
            id="p-download"
            label="Download URL"
            value={downloadUrl}
            onChange={(e) => setDownloadUrl(e.target.value)}
            placeholder="https://drive.google.com/... or GitHub release link"
          />
          <p className="-mt-2 text-xs text-muted">
            Shown to the buyer as the &quot;Download&quot; button once they get this project. Leave blank if not
            ready yet — the button just won&apos;t appear.
          </p>
          <Input
            id="p-demo"
            label="Live Demo URL (optional)"
            value={demoUrl}
            onChange={(e) => setDemoUrl(e.target.value)}
            placeholder="https://demo.codejunx.dev/your-project"
          />
          <Input
            id="p-demo-video"
            label="Demo Video URL (optional)"
            value={demoVideoUrl}
            onChange={(e) => setDemoVideoUrl(e.target.value)}
            placeholder="https://youtube.com/watch?v=..."
          />
        </div>
      </div>

      <label className="flex items-center gap-2 text-sm text-white/80">
        <input
          type="checkbox"
          checked={featured}
          onChange={(e) => setFeatured(e.target.checked)}
          className="h-4 w-4 rounded border-white/20 bg-navy-dark text-teal focus:ring-teal/40"
        />
        Feature this project on the homepage
      </label>

      <div className="flex gap-3 border-t border-white/8 pt-6">
        <Button type="submit" size="lg" disabled={submitting}>
          {submitting ? "Saving..." : isEdit ? "Save Changes" : "Publish Project"}
        </Button>
        <Button type="button" variant="ghost" size="lg" onClick={onDone}>
          Cancel
        </Button>
      </div>
    </form>
  );
}
