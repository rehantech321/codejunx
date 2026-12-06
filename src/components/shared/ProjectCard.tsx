import Image from "next/image";
import Link from "next/link";
import { Download } from "lucide-react";
import type { Project } from "@/types";
import { Rating } from "@/components/ui/Rating";
import { TechChip } from "./TechChip";
import { formatNumber, formatPrice, shouldBypassImageOptimizer } from "@/lib/utils";

export function ProjectCard({ project, priority = false }: { project: Project; priority?: boolean }) {
  const isFree = project.pricing === "free";

  return (
    <Link
      href={`/projects/${project.slug}`}
      className="group flex h-full flex-col overflow-hidden rounded-2xl border border-white/8 bg-surface transition-all duration-300 hover:-translate-y-1 hover:border-teal/40 hover:shadow-card-hover"
    >
      {/* Fixed 16:9 thumbnail so every card in a row lines up, whatever the
          source image's aspect ratio is. */}
      <div className="relative aspect-[16/9] w-full shrink-0 overflow-hidden bg-navy-dark">
        <Image
          src={project.thumbnail}
          alt={`${project.title} preview`}
          fill
          priority={priority}
          unoptimized={shouldBypassImageOptimizer(project.thumbnail)}
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
          className="object-cover transition-transform duration-500 group-hover:scale-105"
        />

        {/* Scrim behind the badge keeps it legible on busy artwork instead of
            letting it collide with the screenshot's own UI. */}
        <div
          className="pointer-events-none absolute inset-x-0 top-0 h-20 bg-gradient-to-b from-navy-dark/80 via-navy-dark/25 to-transparent"
          aria-hidden="true"
        />
        <span
          className={[
            "absolute left-3 top-3 inline-flex items-center rounded-md px-2.5 py-1 font-mono text-[11px] font-semibold uppercase leading-none tracking-wide backdrop-blur-sm",
            isFree
              ? "bg-teal/20 text-teal ring-1 ring-inset ring-teal/40"
              : "bg-gold/20 text-gold ring-1 ring-inset ring-gold/40",
          ].join(" ")}
        >
          {isFree ? "Free" : formatPrice(project.price ?? 0)}
        </span>
      </div>

      <div className="flex flex-1 flex-col gap-3 p-5">
        {/* Two lines allowed, with a matching min-height so titles of
            different lengths still align the rows below them. */}
        <h3
          title={project.title}
          className="line-clamp-2 min-h-[2.75rem] font-display text-base font-semibold leading-snug text-heading transition-colors group-hover:text-teal"
        >
          {project.title}
        </h3>

        <p className="line-clamp-2 min-h-[2.5rem] text-sm leading-snug text-muted-light">
          {project.description}
        </p>

        <div className="flex flex-wrap gap-1.5">
          {project.techStack.slice(0, 3).map((tech) => (
            <TechChip key={tech} tech={tech} />
          ))}
        </div>

        <div className="mt-auto flex items-center justify-between border-t border-white/8 pt-3 text-xs text-muted-light">
          <Rating value={project.rating} count={project.reviewCount} />
          <span className="num flex items-center gap-1">
            <Download className="h-3.5 w-3.5" />
            {formatNumber(project.downloads)}
          </span>
        </div>
      </div>
    </Link>
  );
}
