import type { Metadata } from "next";
import { Hero } from "@/components/sections/Hero";
import { TechMarquee } from "@/components/sections/TechMarquee";
import { FeaturedProjects } from "@/components/sections/FeaturedProjects";
import { ServicesPreview } from "@/components/sections/ServicesPreview";
import { InviteSteps } from "@/components/sections/InviteSteps";
import { StatsBar } from "@/components/sections/StatsBar";
import { TestimonialsCarousel } from "@/components/sections/TestimonialsCarousel";
import { FinalCTA } from "@/components/sections/FinalCTA";
import { SITE_DESCRIPTION } from "@/lib/constants";

export const metadata: Metadata = {
  title: "Real Projects. Real Code. Ship Faster.",
  description: SITE_DESCRIPTION,
};

export default function Home() {
  return (
    <>
      <Hero />
      <TechMarquee />
      <FeaturedProjects />
      <ServicesPreview />
      <InviteSteps />
      <StatsBar />
      <TestimonialsCarousel />
      <FinalCTA />
    </>
  );
}
