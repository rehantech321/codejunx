import { cn } from "@/lib/utils";

/**
 * A grid whose column count follows the number of items it actually has, so a
 * section with 1 or 2 entries renders as a centered, correctly-sized row
 * instead of a 3-column grid with a gaping hole in it.
 *
 *   1 item  → single centered card (capped width, not stretched edge to edge)
 *   2 items → centered 2-up
 *   3+      → the full responsive 1 / 2 / 3 column grid
 */
export function AutoGrid({
  count,
  children,
  className,
  maxColumns = 3,
}: {
  count: number;
  children: React.ReactNode;
  className?: string;
  maxColumns?: 2 | 3 | 4;
}) {
  const columns = Math.min(Math.max(count, 1), maxColumns);

  const layout =
    columns <= 1
      ? "max-w-sm"
      : columns === 2
        ? "max-w-3xl sm:grid-cols-2"
        : columns === 3
          ? "sm:grid-cols-2 lg:grid-cols-3"
          : "sm:grid-cols-2 lg:grid-cols-4";

  return (
    <div className={cn("mx-auto grid w-full grid-cols-1 gap-6", layout, className)}>{children}</div>
  );
}
