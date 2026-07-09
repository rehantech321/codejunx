import { cn } from "@/lib/utils";

type BadgeVariant = "free" | "pro" | "muted" | "outline";

const variantClasses: Record<BadgeVariant, string> = {
  free: "bg-emerald-500/15 text-emerald-400 border border-emerald-500/30",
  pro: "bg-teal/15 text-teal border border-teal/30",
  muted: "bg-white/5 text-muted-light border border-white/10",
  outline: "border border-teal/40 text-teal",
};

export function Badge({
  children,
  variant = "muted",
  className,
}: {
  children: React.ReactNode;
  variant?: BadgeVariant;
  className?: string;
}) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1 rounded-full px-3 py-1 text-xs font-semibold uppercase tracking-wide",
        variantClasses[variant],
        className
      )}
    >
      {children}
    </span>
  );
}
