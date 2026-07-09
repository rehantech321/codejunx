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
        "rounded-2xl border border-white/5 bg-surface p-6 transition-all duration-300",
        hoverGlow && "hover:-translate-y-1 hover:border-teal/30 hover:shadow-teal-glow",
        className
      )}
    >
      {children}
    </div>
  );
}
