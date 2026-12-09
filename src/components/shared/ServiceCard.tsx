"use client";

import { Check } from "lucide-react";
import type { Service } from "@/types";
import { Button } from "@/components/ui/Button";
import { getServiceIcon } from "@/lib/service-icons";

export function ServiceCard({
  service,
  onRequestQuote,
}: {
  service: Service;
  onRequestQuote: (service: Service) => void;
}) {
  const Icon = getServiceIcon(service.icon, service.slug);

  return (
    // id + scroll-mt: site search has no per-service route, so its results
    // deep-link to /services#<slug> and must clear the sticky header.
    <div
      id={service.slug}
      className="group flex h-full scroll-mt-28 flex-col rounded-2xl border border-white/8 bg-surface p-6 transition-all duration-300 hover:-translate-y-1 hover:border-teal/40 hover:shadow-card-hover"
    >
      <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-teal/10 text-teal transition-colors group-hover:bg-teal/20">
        <Icon className="h-6 w-6" />
      </div>
      <h3 className="mt-5 font-display text-lg font-semibold text-heading">{service.title}</h3>
      <p className="mt-2 text-sm leading-relaxed text-muted-light">{service.description}</p>

      <ul className="mt-4 flex-1 space-y-2">
        {service.deliverables.slice(0, 3).map((item) => (
          <li key={item} className="flex items-start gap-2 text-xs text-white/70">
            <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-teal" />
            {item}
          </li>
        ))}
      </ul>

      <div className="mt-6 flex items-center justify-end border-t border-white/8 pt-4">
        <Button size="sm" onClick={() => onRequestQuote(service)}>
          Request Quote
        </Button>
      </div>
    </div>
  );
}
