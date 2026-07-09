import type { TechStack } from "@/types";
import { TechIcon } from "./TechIcon";
import { cn } from "@/lib/utils";

export function TechChip({ tech, className }: { tech: TechStack; className?: string }) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-navy-dark/60 px-2.5 py-1 text-xs font-medium text-white/80",
        className
      )}
    >
      <TechIcon name={tech} />
      {tech}
    </span>
  );
}
