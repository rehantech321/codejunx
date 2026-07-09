import type { Metadata } from "next";
import { ServicesGrid } from "@/components/sections/ServicesGrid";
import { SectionHeading } from "@/components/shared/SectionHeading";

export const metadata: Metadata = {
  title: "Services",
  description:
    "Hire the CodeJunx team for website development, Flutter apps, deployment, UI/UX design, and bug fixing & optimization.",
};

export default function ServicesPage() {
  return (
    <div className="grid-pattern relative">
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Hire the team"
          title="Services"
          description="From idea to deployment — our team builds, ships, and optimizes your product."
          align="left"
        />
        <div className="mt-10">
          <ServicesGrid />
        </div>
      </div>
    </div>
  );
}
