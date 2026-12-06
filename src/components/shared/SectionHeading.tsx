import { cn } from "@/lib/utils";
import { Reveal } from "./Reveal";

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = "center",
  className,
  as: Heading = "h2",
}: {
  eyebrow?: string;
  title: React.ReactNode;
  description?: string;
  align?: "center" | "left";
  className?: string;
  as?: "h1" | "h2";
}) {
  return (
    <Reveal
      className={cn(
        "flex flex-col gap-3",
        align === "center" ? "items-center text-center" : "items-start text-left",
        className
      )}
    >
      {eyebrow && (
        <span className="font-display text-xs font-semibold uppercase tracking-[0.25em] text-teal">
          {eyebrow}
        </span>
      )}
      <Heading className="font-display text-3xl font-bold text-heading sm:text-4xl">{title}</Heading>
      {description && (
        <p className={cn("max-w-2xl text-base text-muted-light", align === "center" && "mx-auto")}>
          {description}
        </p>
      )}
    </Reveal>
  );
}
