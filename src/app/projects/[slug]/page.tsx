import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ProjectDetailView } from "@/components/sections/ProjectDetailView";
import { ProductJsonLd, BreadcrumbJsonLd } from "@/components/shared/JsonLd";
import { getServerProjects } from "@/lib/server-data";
import { SITE_URL } from "@/lib/constants";
import { formatPrice } from "@/lib/utils";

// ISR: 24h. Kept long deliberately to stay inside Vercel's 200k/month
// ISR-write limit — see the ISR note in src/lib/server-data.ts.
export const revalidate = 86400;

export async function generateStaticParams() {
  const projects = await getServerProjects();
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: { slug: string } }): Promise<Metadata> {
  const projects = await getServerProjects();
  const project = projects.find((p) => p.slug === params.slug);
  if (!project) return {};

  const priceLabel = project.pricing === "free" ? "Free" : formatPrice(project.price ?? 0);
  const title = `${project.title} — ${project.category} Source Code (${priceLabel}) | CodeJunx`;
  const description = `${project.description} Includes full source code, setup docs, and ${project.techStack
    .slice(0, 3)
    .join(", ")}. ${project.pricing === "free" ? "Download free." : `Buy for ${priceLabel}.`}`.slice(0, 160);

  return {
    title,
    description,
    alternates: { canonical: `${SITE_URL}/projects/${project.slug}` },
    openGraph: {
      title,
      description,
      url: `${SITE_URL}/projects/${project.slug}`,
      type: "website",
      images: [project.thumbnail.startsWith("http") ? project.thumbnail : `${SITE_URL}${project.thumbnail}`],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
    },
  };
}

export default async function ProjectDetailPage({ params }: { params: { slug: string } }) {
  const projects = await getServerProjects();
  const project = projects.find((p) => p.slug === params.slug);
  if (!project) notFound();

  return (
    <>
      <ProductJsonLd project={project} />
      <BreadcrumbJsonLd
        items={[
          { name: "Home", url: "/" },
          { name: "Projects", url: "/projects" },
          { name: project.title, url: `/projects/${project.slug}` },
        ]}
      />
      <ProjectDetailView slug={params.slug} initialProjects={projects} />
    </>
  );
}
