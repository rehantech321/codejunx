import type { Metadata } from "next";
import { Hero } from "@/components/sections/Hero";
import { TechMarquee } from "@/components/sections/TechMarquee";
import { FeaturedProjects } from "@/components/sections/FeaturedProjects";
import { ServicesPreview } from "@/components/sections/ServicesPreview";
import { StatsBar } from "@/components/sections/StatsBar";
import { TestimonialsCarousel } from "@/components/sections/TestimonialsCarousel";
import { FinalCTA } from "@/components/sections/FinalCTA";
import { OrganizationJsonLd, WebSiteJsonLd } from "@/components/shared/JsonLd";
import { getServerProjects, getServerServices } from "@/lib/server-data";
import { SITE_DESCRIPTION, SITE_URL } from "@/lib/constants";

// ISR: 24h. Kept long deliberately to stay inside Vercel's 200k/month
// ISR-write limit — see the ISR note in src/lib/server-data.ts.
export const revalidate = 86400;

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

  // The hero mockup reuses a real catalog thumbnail (preferring a
  // dashboard-style project) rather than a stock screenshot. Falls back to the
  // CSS mockup in <Hero> when the catalog has no usable thumbnail.
  const showcaseProject =
    projects.find((p) => p.featured && /dashboard|admin|panel/i.test(p.title) && p.thumbnail) ??
    projects.find((p) => p.featured && p.thumbnail) ??
    projects.find((p) => p.thumbnail);

  return (
    <>
      <OrganizationJsonLd />
      <WebSiteJsonLd />
      <Hero
        projectCount={projects.length}
        serviceCount={services.length}
        showcase={
          showcaseProject
            ? {
                title: showcaseProject.title,
                thumbnail: showcaseProject.thumbnail,
                slug: showcaseProject.slug,
              }
            : null
        }
      />
      <TechMarquee />
      <FeaturedProjects initialProjects={projects} />
      <ServicesPreview initialServices={services} />
      <StatsBar projects={projects} />
      <TestimonialsCarousel />
      <FinalCTA />
    </>
  );
}
