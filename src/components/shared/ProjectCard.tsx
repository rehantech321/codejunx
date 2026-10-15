import Image from "next/image";
import Link from "next/link";
import { Download } from "lucide-react";
import type { Project } from "@/types";
import { Badge } from "@/components/ui/Badge";
import { Rating } from "@/components/ui/Rating";
import { TechChip } from "./TechChip";
import { formatNumber, formatPrice } from "@/lib/utils";

export function ProjectCard({ project, priority = false }: { project: Project; priority?: boolean }) {
  return (
    <Link
      href={`/projects/${project.slug}`}
      className="group flex flex-col overflow-hidden rounded-2xl border border-white/5 bg-surface transition-all duration-300 hover:-translate-y-1 hover:border-teal/30 hover:shadow-teal-glow"
    >
      <div className="relative aspect-video w-full overflow-hidden bg-navy-dark">
        <Image
          src={project.thumbnail}
          alt={`${project.title} preview`}
          fill
          priority={priority}
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          className="object-cover transition-transform duration-500 group-hover:scale-105"
        />
        <div className="absolute left-3 top-3">
          {project.pricing === "free" ? (
            <Badge variant="free">Free</Badge>
          ) : (
            <Badge variant="pro">{formatPrice(project.price ?? 0)} PRO</Badge>
          )}
        </div>
      </div>

      <div className="flex flex-1 flex-col gap-3 p-5">
        <div className="flex items-start justify-between gap-2">
          <h3
            title={project.title}
            className="line-clamp-2 h-12 font-display text-base font-semibold leading-6 text-white transition-colors group-hover:text-teal"
          >
            {project.title}
          </h3>
        </div>
        <p className="line-clamp-2 text-sm text-muted-light">{project.description}</p>

        <div className="flex flex-wrap gap-1.5">
          {project.techStack.slice(0, 3).map((tech) => (
            <TechChip key={tech} tech={tech} />
          ))}
        </div>

        <div className="mt-auto flex items-center justify-between pt-2 text-xs text-muted-light">
          <Rating value={project.rating} count={project.reviewCount} />
          <span className="flex items-center gap-1">
            <Download className="h-3.5 w-3.5" />
            {formatNumber(project.downloads)}
          </span>
        </div>
      </div>
    </Link>
  );
}
