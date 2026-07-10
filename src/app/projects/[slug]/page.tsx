import type { Metadata } from "next";
import { projects as seedProjects } from "@/lib/data";
import { ProjectDetailView } from "@/components/sections/ProjectDetailView";

export function generateStaticParams() {
  return seedProjects.map((p) => ({ slug: p.slug }));
}

export function generateMetadata({ params }: { params: { slug: string } }): Metadata {
  const project = seedProjects.find((p) => p.slug === params.slug);
  if (!project) return {};
  return {
    title: project.title,
    description: project.description,
    openGraph: {
      title: project.title,
      description: project.description,
      images: [project.thumbnail],
    },
  };
}

export default function ProjectDetailPage({ params }: { params: { slug: string } }) {
  return <ProjectDetailView slug={params.slug} />;
}
