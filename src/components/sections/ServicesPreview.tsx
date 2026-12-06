"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { Service } from "@/types";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { AutoGrid } from "@/components/shared/AutoGrid";
import { Reveal } from "@/components/shared/Reveal";
import { LinkButton } from "@/components/ui/Button";
import { getServiceIcon } from "@/lib/service-icons";
import { useStore } from "@/lib/store";

export function ServicesPreview({ initialServices = [] }: { initialServices?: Service[] }) {
  const { services: liveServices, loadingServices } = useStore();
  const services = loadingServices ? initialServices : liveServices;
  // Show every service we have (capped at 6 so the homepage stays scannable)
  // with one Lucide icon card each — a hard slice(0, 3) left a 1-card row in a
  // 3-column grid whenever the catalog had fewer than three.
  const preview = services.slice(0, 6);

  if (preview.length === 0) return null;

  return (
    <section id="services" className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
      <SectionHeading
        eyebrow="What we offer"
        title="Services"
        description="Can't find the exact project? Our team builds it for you, end to end."
      />

      <AutoGrid count={preview.length} className="mt-12">
        {preview.map((service, i) => {
          const Icon = getServiceIcon(service.icon, service.slug);
          return (
            <Reveal key={service.slug} delay={i * 0.1} className="h-full">
              <Link
                // Straight to the contact form: "Get a quote" should start a
                // conversation, not bounce the visitor to another index page.
                href="/contact"
                className="group flex h-full flex-col rounded-2xl border border-white/8 bg-surface p-6 transition-all duration-300 hover:-translate-y-1 hover:border-teal/40 hover:shadow-card-hover"
              >
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-teal/10 text-teal transition-colors group-hover:bg-teal/20">
                  <Icon className="h-6 w-6" />
                </div>
                <h3 className="mt-5 font-display text-lg font-semibold text-heading">
                  {service.title}
                </h3>
                <p className="mt-2 flex-1 text-sm leading-relaxed text-muted-light">
                  {service.description}
                </p>
                <div className="mt-5 flex items-center justify-between border-t border-white/8 pt-4">
                  <span className="text-sm font-medium text-teal">Get a quote</span>
                  <ArrowRight className="h-4 w-4 text-teal transition-transform group-hover:translate-x-1" />
                </div>
              </Link>
            </Reveal>
          );
        })}
      </AutoGrid>

      <Reveal className="mt-12 flex justify-center" delay={0.2}>
        <LinkButton href="/services" variant="outline">
          {services.length > preview.length ? "View All Services" : "Explore Services & Get a Quote"}
        </LinkButton>
      </Reveal>
    </section>
  );
}
