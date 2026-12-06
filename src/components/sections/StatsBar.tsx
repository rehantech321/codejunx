import type { Project } from "@/types";
import { Counter } from "@/components/shared/Counter";
import { getCatalogStats } from "@/lib/site-stats";

/**
 * Homepage stats band.
 *
 * Every figure is computed from the live project catalog (see
 * `getCatalogStats`) — there are no hard-coded lifetime totals. If the
 * catalog has nothing truthful to report, the band renders nothing at all
 * rather than printing zeroes or inflated placeholders.
 */
export function StatsBar({ projects = [] }: { projects?: Project[] }) {
  const stats = getCatalogStats(projects);

  if (stats.length === 0) return null;

  return (
    <section id="stats" className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
      {/* Deliberately NOT wrapped in <Reveal>: the band must be fully visible
          and show its real values in the first server-rendered paint. */}
      <div
        className={`mx-auto grid w-full gap-8 rounded-3xl border border-white/8 bg-navy-light px-6 py-10 sm:px-10 ${
          stats.length === 1
            ? "max-w-xs grid-cols-1"
            : stats.length === 2
              ? "max-w-xl grid-cols-2"
              : "max-w-3xl grid-cols-1 sm:grid-cols-3"
        }`}
      >
        {stats.map((stat) => (
          <div key={stat.label} className="flex flex-col items-center text-center">
            <span className="num text-3xl font-semibold text-teal sm:text-4xl">
              {stat.decimals ? (
                <>
                  {stat.value.toFixed(stat.decimals)}
                  {stat.suffix}
                </>
              ) : (
                <Counter value={stat.value} suffix={stat.suffix} />
              )}
            </span>
            <span className="mt-2 text-xs font-medium uppercase tracking-wide text-muted-light sm:text-sm">
              {stat.label}
            </span>
          </div>
        ))}
      </div>
    </section>
  );
}
