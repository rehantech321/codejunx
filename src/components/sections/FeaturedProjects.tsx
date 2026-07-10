"use client";

import { ArrowRight } from "lucide-react";
import type { Project } from "@/types";
import { ProjectCard } from "@/components/shared/ProjectCard";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { Reveal } from "@/components/shared/Reveal";
import { LinkButton } from "@/components/ui/Button";
import { useStore } from "@/lib/store";

export function FeaturedProjects({ initialProjects = [] }: { initialProjects?: Project[] }) {
  const { projects: liveProjects, loadingProjects } = useStore();
  const projects = loadingProjects ? initialProjects : liveProjects;
  const featured = projects.filter((p) => p.featured).slice(0, 6);

  return (
    <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
      <SectionHeading
        eyebrow="Handpicked"
        title="Featured Projects"
        description="Production-ready source code across MERN, Next.js, React and Flutter — ready to download and ship."
      />

      <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {featured.map((project, i) => (
          <Reveal key={project.slug} delay={i * 0.08}>
            <ProjectCard project={project} priority={i < 3} />
          </Reveal>
        ))}
      </div>

      <Reveal className="mt-12 flex justify-center" delay={0.2}>
        <LinkButton href="/projects" variant="outline" className="group">
          View All Projects
          <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
        </LinkButton>
      </Reveal>
    </section>
  );
}
