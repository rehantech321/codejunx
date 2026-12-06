import { Counter } from "@/components/shared/Counter";
import { getStatsBand } from "@/lib/site-stats";

export function StatsBar() {
  const stats = getStatsBand();

  return (
    <section id="stats" className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
      {/* Deliberately NOT wrapped in <Reveal>: the band must be fully visible
          and show its real values in the first server-rendered paint. */}
      <div className="grid grid-cols-2 gap-8 rounded-3xl border border-white/8 bg-navy-light px-6 py-10 sm:grid-cols-4 sm:px-10">
        {stats.map((stat) => (
          <div key={stat.label} className="flex flex-col items-center text-center">
            <span className="num text-3xl font-semibold text-teal sm:text-4xl">
              <Counter value={stat.value} suffix={stat.suffix} />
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
