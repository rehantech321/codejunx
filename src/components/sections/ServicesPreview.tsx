import Link from "next/link";
import { ArrowRight, Code2, PenTool, Rocket, Smartphone, Wrench, type LucideIcon } from "lucide-react";
import { services } from "@/lib/data";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { Reveal } from "@/components/shared/Reveal";
import { LinkButton } from "@/components/ui/Button";
import { formatPrice } from "@/lib/utils";

const SERVICE_ICONS: Record<string, LucideIcon> = { Code2, Smartphone, Rocket, PenTool, Wrench };

export function ServicesPreview() {
  const preview = services.slice(0, 3);

  return (
    <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
      <SectionHeading
        eyebrow="What we offer"
        title="Services"
        description="Can't find the exact project? Our team builds it for you, end to end."
      />

      <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-3">
        {preview.map((service, i) => {
          const Icon = SERVICE_ICONS[service.icon] ?? Code2;
          return (
            <Reveal key={service.slug} delay={i * 0.1}>
              <Link
                href="/services"
                className="group flex h-full flex-col rounded-2xl border border-white/5 bg-surface p-6 transition-all duration-300 hover:-translate-y-1 hover:border-teal/30 hover:shadow-teal-glow"
              >
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-teal/10 text-teal transition-colors group-hover:bg-teal/20">
                  <Icon className="h-6 w-6" />
                </div>
                <h3 className="mt-5 font-display text-lg font-semibold text-white">{service.title}</h3>
                <p className="mt-2 flex-1 text-sm leading-relaxed text-muted-light">{service.description}</p>
                <div className="mt-5 flex items-center justify-between border-t border-white/5 pt-4">
                  <span className="text-sm text-muted">
                    From <span className="font-semibold text-teal">{formatPrice(service.startingPrice)}</span>
                  </span>
                  <ArrowRight className="h-4 w-4 text-teal transition-transform group-hover:translate-x-1" />
                </div>
              </Link>
            </Reveal>
          );
        })}
      </div>

      <Reveal className="mt-12 flex justify-center" delay={0.2}>
        <LinkButton href="/services" variant="outline">
          View All Services
        </LinkButton>
      </Reveal>
    </section>
  );
}
