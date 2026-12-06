"use client";

import { ArrowRight } from "lucide-react";
import type { Project } from "@/types";
import { ProjectCard } from "@/components/shared/ProjectCard";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { AutoGrid } from "@/components/shared/AutoGrid";
import { Reveal } from "@/components/shared/Reveal";
import { LinkButton } from "@/components/ui/Button";
import { useStore } from "@/lib/store";

export function FeaturedProjects({ initialProjects = [] }: { initialProjects?: Project[] }) {
  const { projects: liveProjects, loadingProjects } = useStore();
  const projects = loadingProjects ? initialProjects : liveProjects;
  // Fall back to the newest projects when nothing is flagged `featured`, so
  // the section is never empty while the catalog has something to show.
  const flagged = projects.filter((p) => p.featured);
  const featured = (flagged.length > 0 ? flagged : projects).slice(0, 6);

  if (featured.length === 0) return null;

  return (
    <section id="featured-projects" className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
      <SectionHeading
        eyebrow="Handpicked"
        title="Featured Projects"
        description="Production-ready source code across MERN, Next.js, React and Flutter — ready to download and ship."
      />

      {/* Columns follow the item count, so 2 projects render as a centered
          2-up rather than a 3-column grid with an empty third cell. */}
      <AutoGrid count={featured.length} className="mt-12">
        {featured.map((project, i) => (
          <Reveal key={project.slug} delay={i * 0.08} className="h-full">
            <ProjectCard project={project} priority={i < 3} />
          </Reveal>
        ))}
      </AutoGrid>

      <Reveal className="mt-12 flex justify-center" delay={0.2}>
        <LinkButton href="/projects" variant="outline" className="group">
          View All Projects
          <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
        </LinkButton>
      </Reveal>
    </section>
  );
}
