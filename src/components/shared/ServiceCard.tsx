"use client";

import { Check, Code2, PenTool, Rocket, Smartphone, Wrench, type LucideIcon } from "lucide-react";
import type { Service } from "@/types";
import { Button } from "@/components/ui/Button";
import { formatPrice } from "@/lib/utils";

const SERVICE_ICONS: Record<string, LucideIcon> = {
  Code2,
  Smartphone,
  Rocket,
  PenTool,
  Wrench,
};

export function ServiceCard({
  service,
  onRequestQuote,
}: {
  service: Service;
  onRequestQuote: (service: Service) => void;
}) {
  const Icon = SERVICE_ICONS[service.icon] ?? Code2;

  return (
    <div className="group flex flex-col rounded-2xl border border-white/5 bg-surface p-6 transition-all duration-300 hover:-translate-y-1 hover:border-teal/30 hover:shadow-teal-glow">
      <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-teal/10 text-teal transition-colors group-hover:bg-teal/20">
        <Icon className="h-6 w-6" />
      </div>
      <h3 className="mt-5 font-display text-lg font-semibold text-white">{service.title}</h3>
      <p className="mt-2 text-sm leading-relaxed text-muted-light">{service.description}</p>

      <ul className="mt-4 space-y-2">
        {service.deliverables.slice(0, 3).map((item) => (
          <li key={item} className="flex items-start gap-2 text-xs text-white/70">
            <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-teal" />
            {item}
          </li>
        ))}
      </ul>

      <div className="mt-6 flex items-center justify-between border-t border-white/5 pt-4">
        <div>
          <span className="text-xs text-muted">Starting at</span>
          <p className="font-display text-lg font-bold text-teal">{formatPrice(service.startingPrice)}</p>
        </div>
        <Button size="sm" onClick={() => onRequestQuote(service)}>
          Request Quote
        </Button>
      </div>
    </div>
  );
}
