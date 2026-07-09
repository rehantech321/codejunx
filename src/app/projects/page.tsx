import type { Metadata } from "next";
import { projects } from "@/lib/data";
import { ProjectsExplorer } from "@/components/sections/ProjectsExplorer";
import { SectionHeading } from "@/components/shared/SectionHeading";

export const metadata: Metadata = {
  title: "Projects",
  description:
    "Browse free and premium MERN, Next.js, React, Flutter and Node.js source code projects — filter by tech stack, search, and download instantly.",
};

export default function ProjectsPage() {
  return (
    <div className="grid-pattern relative">
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Catalog"
          title="Explore Projects"
          description="Production-ready source code, ready to download and ship — free or premium."
          align="left"
        />

        <div className="mt-10">
          <ProjectsExplorer projects={projects} />
        </div>
      </div>
    </div>
  );
}
