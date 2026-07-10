import type { Metadata } from "next";
import { Hero } from "@/components/sections/Hero";
import { TechMarquee } from "@/components/sections/TechMarquee";
import { FeaturedProjects } from "@/components/sections/FeaturedProjects";
import { ServicesPreview } from "@/components/sections/ServicesPreview";
import { InviteSteps } from "@/components/sections/InviteSteps";
import { StatsBar } from "@/components/sections/StatsBar";
import { TestimonialsCarousel } from "@/components/sections/TestimonialsCarousel";
import { FinalCTA } from "@/components/sections/FinalCTA";
import { OrganizationJsonLd, WebSiteJsonLd } from "@/components/shared/JsonLd";
import { getServerProjects, getServerServices } from "@/lib/server-data";
import { SITE_DESCRIPTION, SITE_URL } from "@/lib/constants";

export const revalidate = 1800;

export const metadata: Metadata = {
  title: "Buy Next.js, MERN & Flutter App Source Code | CodeJunx",
  description: SITE_DESCRIPTION,
  alternates: { canonical: SITE_URL },
  openGraph: {
    title: "Buy Next.js, MERN & Flutter App Source Code | CodeJunx",
    description: SITE_DESCRIPTION,
    url: SITE_URL,
  },
};

export default async function Home() {
  const [projects, services] = await Promise.all([getServerProjects(), getServerServices()]);

  return (
    <>
      <OrganizationJsonLd />
      <WebSiteJsonLd />
      <Hero />
      <TechMarquee />
      <FeaturedProjects initialProjects={projects} />
      <ServicesPreview initialServices={services} />
      <InviteSteps />
      <StatsBar />
      <TestimonialsCarousel />
      <FinalCTA />
    </>
  );
}
