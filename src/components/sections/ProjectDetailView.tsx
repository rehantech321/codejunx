"use client";

import Link from "next/link";
import { ExternalLink, FileCode2, FileText, ListChecks, PlayCircle } from "lucide-react";
import type { Project } from "@/types";
import { Badge } from "@/components/ui/Badge";
import { Rating } from "@/components/ui/Rating";
import { TechChip } from "@/components/shared/TechChip";
import { ScreenshotCarousel } from "@/components/shared/ScreenshotCarousel";
import { ProjectActions } from "@/components/shared/ProjectActions";
import { ReviewsSection } from "@/components/shared/ReviewsSection";
import { ReviewForm } from "@/components/shared/ReviewForm";
import { ProjectCard } from "@/components/shared/ProjectCard";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { Reveal } from "@/components/shared/Reveal";
import { LinkButton } from "@/components/ui/Button";
import { formatPrice } from "@/lib/utils";
import { useStore } from "@/lib/store";
import { useAuth } from "@/lib/auth-context";

const includeIcons = [FileCode2, FileText, ListChecks];

export function ProjectDetailView({ slug, initialProjects = [] }: { slug: string; initialProjects?: Project[] }) {
  const { projects: liveProjects, loadingProjects, orders } = useStore();
  const { user } = useAuth();
  const projects = loadingProjects ? initialProjects : liveProjects;
  const project = projects.find((p) => p.slug === slug);

  if (!project) {
    return (
      <div className="mx-auto flex max-w-3xl flex-col items-center px-4 py-24 text-center sm:px-6 lg:px-8">
        <p className="font-display text-2xl font-bold text-white">Project not found</p>
        <p className="mt-3 text-sm text-muted-light">
          This project doesn&apos;t exist or may have been removed.
        </p>
        <LinkButton href="/projects" className="mt-8">
          Back to Projects
        </LinkButton>
      </div>
    );
  }

  const related = projects
    .filter((p) => p.slug !== project.slug && p.category === project.category)
    .slice(0, 3);

  const isLoggedIn = Boolean(user && !user.isAnonymous);
  const hasDownloaded = isLoggedIn && orders.some((o) => o.itemSlug === project.slug && o.userId === user!.uid);
  const alreadyReviewed = Boolean(user && project.reviews.some((r) => r.userId === user.uid));

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
      <nav className="mb-6 text-sm text-muted-light" aria-label="Breadcrumb">
        <Link href="/projects" className="hover:text-teal">
          Projects
        </Link>
        <span className="mx-2">/</span>
        <span className="text-white/70">{project.title}</span>
      </nav>

      <div className="grid gap-10 lg:grid-cols-3">
        <div className="lg:col-span-2">
          <Reveal>
            <ScreenshotCarousel images={project.screenshots} title={project.title} />
          </Reveal>

          <Reveal delay={0.05} className="mt-8">
            <div className="flex flex-wrap items-center gap-3">
              {project.pricing === "free" ? (
                <Badge variant="free">Free</Badge>
              ) : (
                <Badge variant="pro">{formatPrice(project.price ?? 0)} PRO</Badge>
              )}
              <Rating value={project.rating} count={project.reviewCount} size="md" />
            </div>
            <h1 className="mt-3 font-display text-3xl font-bold text-heading sm:text-4xl">{project.title}</h1>
            <p className="mt-3 max-w-2xl text-base leading-relaxed text-muted-light">{project.longDescription}</p>

            <div className="mt-5 flex flex-wrap gap-2">
              {project.techStack.map((tech) => (
                <TechChip key={tech} tech={tech} />
              ))}
            </div>

            <div className="mt-5 flex flex-wrap items-center gap-5">
              {project.demoUrl && (
                <a
                  href={project.demoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-sm font-medium text-teal hover:underline"
                >
                  View Live Demo
                  <ExternalLink className="h-3.5 w-3.5" />
                </a>
              )}
              {project.demoVideoUrl && (
                <a
                  href={project.demoVideoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-sm font-medium text-teal hover:underline"
                >
                  <PlayCircle className="h-3.5 w-3.5" />
                  Watch Demo Video
                </a>
              )}
            </div>
          </Reveal>

          <Reveal delay={0.1} className="mt-10">
            <h2 className="font-display text-xl font-semibold text-heading">Features</h2>
            <ul className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
              {project.features.map((feature) => (
                <li
                  key={feature}
                  className="flex items-start gap-2 rounded-xl border border-white/8 bg-surface px-4 py-3 text-sm text-white/80"
                >
                  <span className="mt-1 h-1.5 w-1.5 shrink-0 rounded-full bg-teal" />
                  {feature}
                </li>
              ))}
            </ul>
          </Reveal>

          <Reveal delay={0.15} className="mt-10">
            <h2 className="font-display text-xl font-semibold text-heading">What&apos;s Included</h2>
            <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-3">
              {project.included.map((item, i) => {
                const Icon = includeIcons[i % includeIcons.length];
                return (
                  <div key={item} className="rounded-xl border border-white/8 bg-surface p-4 text-center">
                    <Icon className="mx-auto h-6 w-6 text-teal" />
                    <p className="mt-2 text-sm text-white/80">{item}</p>
                  </div>
                );
              })}
            </div>
          </Reveal>

          <Reveal delay={0.2} className="mt-12 border-t border-white/8 pt-10">
            <h2 className="font-display text-xl font-semibold text-heading">Reviews</h2>

            {hasDownloaded && !alreadyReviewed && (
              <div className="mt-6">
                <ReviewForm projectSlug={project.slug} />
              </div>
            )}
            {hasDownloaded && alreadyReviewed && (
              <p className="mt-6 text-sm text-muted-light">Thanks — you&apos;ve already reviewed this project.</p>
            )}

            <div className="mt-6">
              <ReviewsSection reviews={project.reviews} rating={project.rating} count={project.reviewCount} />
            </div>
          </Reveal>
        </div>

        <div className="lg:col-span-1">
          <div className="sticky top-24 space-y-4">
            <ProjectActions project={project} />
            <div className="rounded-2xl border border-white/8 bg-surface p-5 text-center">
              <p className="text-sm font-medium text-white">Need it customized or deployed?</p>
              <p className="mt-1 text-xs text-muted-light">
                Our team offers {project.category} development, custom features, and deployment services.
              </p>
              <LinkButton href="/services" variant="outline" size="sm" className="mt-4 w-full">
                View Development Services
              </LinkButton>
            </div>
          </div>
        </div>
      </div>

      {related.length > 0 && (
        <div className="mt-16 border-t border-white/8 pt-12">
          <SectionHeading eyebrow="More like this" title="Related Projects" align="left" />
          <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {related.map((p) => (
              <ProjectCard key={p.slug} project={p} />
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
