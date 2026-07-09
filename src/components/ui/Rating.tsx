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
              className={cn(iconSize, filled ? "fill-teal text-teal" : "fill-transparent text-muted")}
            />
          );
        })}
      </div>
      <span className="text-xs text-muted-light">
        {value.toFixed(1)}
        {count !== undefined && <span> ({count})</span>}
      </span>
    </div>
  );
}
