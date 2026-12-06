import { Star } from "lucide-react";
import { cn } from "@/lib/utils";

export function Rating({
  value,
  count,
  size = "sm",
  className,
}: {
  value: number;
  count?: number;
  size?: "sm" | "md";
  className?: string;
}) {
  const iconSize = size === "sm" ? "h-3.5 w-3.5" : "h-5 w-5";
  return (
    <div className={cn("flex items-center gap-1.5", className)} aria-label={`Rated ${value} out of 5`}>
      <div className="flex items-center gap-0.5">
        {Array.from({ length: 5 }).map((_, i) => {
          const filled = i < Math.round(value);
          return (
            <Star
              key={i}
              className={cn(
                iconSize,
                // Amber is the secondary accent, reserved for ratings, prices
                // and premium badges — teal stays the primary/action color.
                filled ? "fill-gold text-gold" : "fill-transparent text-muted"
              )}
            />
          );
        })}
      </div>
      <span className="num text-xs text-muted-light">
        {value.toFixed(1)}
        {count !== undefined && <span> ({count})</span>}
      </span>
    </div>
  );
}
