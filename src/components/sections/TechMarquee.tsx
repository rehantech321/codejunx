import { TechIcon } from "@/components/shared/TechIcon";
import { TECH_STACK_LOGOS } from "@/lib/constants";
import type { TechStack } from "@/types";

export function TechMarquee() {
  const items = [...TECH_STACK_LOGOS, ...TECH_STACK_LOGOS] as TechStack[];

  return (
    <section className="relative overflow-hidden border-y border-white/8 bg-navy-light py-8">
      <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-16 bg-gradient-to-r from-navy-light to-transparent sm:w-32" />
      <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-28 bg-gradient-to-l from-navy-light via-navy-light/80 to-transparent sm:w-40" />
      <div className="flex w-max animate-marquee gap-12">
        {items.map((tech, i) => (
          <div key={`${tech}-${i}`} className="flex items-center gap-2.5 text-muted-light">
            <span className="scale-150">
              <TechIcon name={tech} />
            </span>
            <span className="whitespace-nowrap text-sm font-medium">{tech}</span>
          </div>
        ))}
      </div>
    </section>
  );
}
