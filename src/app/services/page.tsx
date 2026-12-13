import type { Metadata } from "next";
import { ServicesGrid } from "@/components/sections/ServicesGrid";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { ServiceJsonLd } from "@/components/shared/JsonLd";
import { getServerServices } from "@/lib/server-data";
import { SITE_URL } from "@/lib/constants";

// ISR: 24h. Kept long deliberately to stay inside Vercel's 200k/month
// ISR-write limit — see the ISR note in src/lib/server-data.ts.
export const revalidate = 86400;

export const metadata: Metadata = {
  title: "Next.js, MERN & Flutter Development Services | CodeJunx",
  description:
    "Hire our team for Next.js and MERN stack web development, Flutter app development, deployment, UI/UX design, and bug fixing. Get a free quote today.",
  alternates: { canonical: `${SITE_URL}/services` },
  openGraph: {
    title: "Web & App Development Services | CodeJunx",
    description:
      "Hire our team for Next.js, MERN stack, and Flutter development, deployment, UI/UX design, and optimization.",
    url: `${SITE_URL}/services`,
  },
};

export default async function ServicesPage() {
  const initialServices = await getServerServices();

  return (
    <div className="grid-pattern relative">
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <SectionHeading
          as="h1"
          eyebrow="Hire the team"
          title="Next.js, MERN & Flutter Development Services"
          description="From idea to deployment — our team builds, ships, and optimizes your product."
          align="left"
        />
        <div className="mt-10">
          <ServicesGrid initialServices={initialServices} />
        </div>
      </div>
      {initialServices.map((service) => (
        <ServiceJsonLd key={service.slug} service={service} />
      ))}
    </div>
  );
}
