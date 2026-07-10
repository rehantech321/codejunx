import type { Metadata } from "next";
import { ProjectsExplorer } from "@/components/sections/ProjectsExplorer";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { getServerProjects } from "@/lib/server-data";
import { SITE_URL } from "@/lib/constants";

export const revalidate = 1800; // ISR: re-fetch the catalog at most every 30 min

export const metadata: Metadata = {
  title: "Buy Next.js, MERN & Flutter Source Code | CodeJunx",
  description:
    "Browse ready-made Next.js, MERN stack, and Flutter app source code projects. Free and premium templates with full documentation — download and ship today.",
  alternates: { canonical: `${SITE_URL}/projects` },
  openGraph: {
    title: "Buy Next.js, MERN & Flutter Source Code | CodeJunx",
    description:
      "Browse ready-made Next.js, MERN stack, and Flutter app source code — free and premium, with full documentation.",
    url: `${SITE_URL}/projects`,
  },
};

export default async function ProjectsPage({
  searchParams,
}: {
  searchParams: { q?: string };
}) {
  const initialProjects = await getServerProjects();

  return (
    <div className="grid-pattern relative">
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <SectionHeading
          as="h1"
          eyebrow="Catalog"
          title="Buy Source Code: Next.js, MERN & Flutter Projects"
          description="Production-ready source code, ready to download and ship — free or premium."
          align="left"
        />

        <div className="mt-10">
          <ProjectsExplorer initialProjects={initialProjects} initialQuery={searchParams.q ?? ""} />
        </div>
      </div>
    </div>
  );
}
