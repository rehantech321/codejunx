import { cn } from "@/lib/utils";

export function Card({
  className,
  children,
  hoverGlow = true,
}: {
  className?: string;
  children: React.ReactNode;
  hoverGlow?: boolean;
}) {
  return (
    <div
      className={cn(
        "rounded-2xl border border-white/8 bg-surface p-6 transition-all duration-300",
        hoverGlow && "hover:-translate-y-1 hover:border-teal/40 hover:shadow-card-hover",
        className
      )}
    >
      {children}
    </div>
  );
}
