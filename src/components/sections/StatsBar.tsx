import { stats } from "@/lib/data";
import { Counter } from "@/components/shared/Counter";
import { Reveal } from "@/components/shared/Reveal";

export function StatsBar() {
  return (
    <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
      <Reveal>
        <div className="grid grid-cols-2 gap-8 rounded-3xl border border-white/5 bg-surface px-6 py-10 sm:grid-cols-4 sm:px-10">
          {stats.map((stat) => (
            <div key={stat.label} className="flex flex-col items-center text-center">
              <span className="font-display text-3xl font-extrabold text-teal sm:text-4xl">
                <Counter value={stat.value} suffix={stat.suffix} />
              </span>
              <span className="mt-2 text-xs font-medium uppercase tracking-wide text-muted-light sm:text-sm">
                {stat.label}
              </span>
            </div>
          ))}
        </div>
      </Reveal>
    </section>
  );
}
