import Image from "next/image";
import { ArrowRight, Braces, Download, FileCode2, LifeBuoy, RefreshCw, Rocket } from "lucide-react";
import { LinkButton } from "@/components/ui/Button";
import { getHeroStats } from "@/lib/site-stats";
import { shouldBypassImageOptimizer } from "@/lib/utils";

const trustPoints = [
  { label: "Instant download", icon: Download },
  { label: "Full source code", icon: FileCode2 },
  { label: "Free updates", icon: RefreshCw },
  { label: "Support included", icon: LifeBuoy },
];

/**
 * The hero is a server component and every element is painted at full opacity
 * in the initial HTML — the framer-motion `initial={{ opacity: 0 }}` wrappers
 * that left the page briefly blank are gone. Motion is limited to hover/CSS
 * transitions, which animate *from* a visible state.
 */
export function Hero({
  projectCount,
  serviceCount,
  showcase,
}: {
  projectCount?: number;
  serviceCount?: number;
  showcase?: { title: string; thumbnail: string; slug: string } | null;
}) {
  const heroStats = getHeroStats({ projectCount, serviceCount });

  return (
    <section
      id="hero"
      className="relative overflow-hidden bracket-motif grid-pattern pt-14 sm:pt-20"
    >
      <div className="pointer-events-none absolute inset-0 bg-grid-glow" aria-hidden="true" />
      <div
        className="pointer-events-none absolute -top-24 left-1/2 h-[520px] w-[520px] -translate-x-1/2 rounded-full bg-teal/10 blur-[120px]"
        aria-hidden="true"
      />

      <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-4 pb-20 sm:px-6 sm:pb-24 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] lg:gap-10 lg:px-8">
        {/* ---------------------------------------------------------------- */}
        {/* Copy column                                                      */}
        {/* ---------------------------------------------------------------- */}
        <div className="flex flex-col items-center text-center lg:items-start lg:text-left">
          <span className="inline-flex items-center gap-2 rounded-full border border-teal/30 bg-teal/5 px-4 py-1.5 text-xs font-medium text-teal">
            <Braces className="h-3.5 w-3.5" />
            Buy ready-made projects or hire us to build yours
          </span>

          <h1 className="mt-6 font-display text-4xl font-bold leading-[1.1] text-heading sm:text-5xl lg:text-6xl">
            Real Projects. Real Code.
            <br />
            <span className="gradient-text">Ship Faster.</span>
          </h1>

          <p className="mt-5 max-w-xl text-base text-muted-light sm:text-lg">
            Production-ready MERN, Next.js, React &amp; Flutter source code — free or premium.
            Download, customize, and ship. Or hire our team to design, build, and deploy it for
            you.
          </p>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <LinkButton href="/projects" size="lg" className="group">
              Explore Projects
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </LinkButton>
            <LinkButton href="/services" variant="outline" size="lg" className="group">
              <Rocket className="h-4 w-4 transition-transform group-hover:-translate-y-0.5" />
              Hire Us for Services
            </LinkButton>
          </div>

          {/* Trust strip ------------------------------------------------- */}
          <ul className="mt-7 flex flex-wrap items-center justify-center gap-x-5 gap-y-2.5 lg:justify-start">
            {trustPoints.map(({ label, icon: Icon }) => (
              <li key={label} className="flex items-center gap-1.5 text-xs text-muted-light sm:text-sm">
                <Icon className="h-4 w-4 shrink-0 text-teal" aria-hidden="true" />
                {label}
              </li>
            ))}
          </ul>

          <dl className="mt-9 flex w-full max-w-md items-center justify-center gap-8 border-t border-white/8 pt-6 sm:gap-12 lg:justify-start">
            {heroStats.map((stat) => (
              <div key={stat.label} className="text-center lg:text-left">
                <dd className="num text-xl font-semibold text-heading sm:text-2xl">{stat.value}</dd>
                <dt className="mt-0.5 text-xs leading-snug text-muted-light">{stat.label}</dt>
              </div>
            ))}
          </dl>
        </div>

        {/* ---------------------------------------------------------------- */}
        {/* Product visual — browser mockup                                  */}
        {/* ---------------------------------------------------------------- */}
        <div className="relative mx-auto w-full max-w-xl lg:max-w-none">
          <div
            className="pointer-events-none absolute inset-6 rounded-3xl bg-teal/25 blur-[70px]"
            aria-hidden="true"
          />
          <div className="relative rotate-[-1.5deg] overflow-hidden rounded-2xl border border-white/10 bg-navy-light shadow-[0_30px_70px_-25px_rgba(0,0,0,0.8)] transition-transform duration-500 hover:rotate-0">
            {/* Browser chrome */}
            <div className="flex items-center gap-2 border-b border-white/8 bg-navy-dark px-4 py-3">
              <span className="h-2.5 w-2.5 rounded-full bg-[#FF5F57]" aria-hidden="true" />
              <span className="h-2.5 w-2.5 rounded-full bg-gold" aria-hidden="true" />
              <span className="h-2.5 w-2.5 rounded-full bg-teal" aria-hidden="true" />
              <span className="num ml-3 truncate rounded-md bg-white/5 px-3 py-1 text-[11px] text-muted">
                codejunx.com/projects
              </span>
            </div>

            {/* Viewport */}
            <div className="relative aspect-[16/10] w-full bg-navy">
              {showcase ? (
                <Image
                  src={showcase.thumbnail}
                  alt={`${showcase.title} dashboard preview`}
                  fill
                  priority
                  unoptimized={shouldBypassImageOptimizer(showcase.thumbnail)}
                  sizes="(max-width: 1024px) 90vw, 45vw"
                  className="object-cover object-top"
                />
              ) : (
                <MockDashboard />
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/**
 * Pure-CSS dashboard stand-in, used when the catalog has no thumbnail to show.
 * No invented project names or numbers — just abstract UI furniture.
 */
function MockDashboard() {
  return (
    <div className="absolute inset-0 grid grid-cols-[88px_1fr] gap-3 p-3" aria-hidden="true">
      {/* Sidebar */}
      <div className="flex flex-col gap-2 rounded-lg bg-navy-light p-2.5">
        <div className="h-5 w-5 rounded-md bg-teal/70" />
        {[0, 1, 2, 3, 4].map((i) => (
          <div
            key={i}
            className={`h-2 rounded-full ${i === 0 ? "w-full bg-teal/40" : "w-3/4 bg-white/8"}`}
          />
        ))}
      </div>

      {/* Main */}
      <div className="flex flex-col gap-3">
        <div className="flex items-center justify-between">
          <div className="h-3 w-24 rounded-full bg-white/15" />
          <div className="h-6 w-16 rounded-full bg-teal/25" />
        </div>

        {/* KPI tiles */}
        <div className="grid grid-cols-3 gap-2">
          {[0, 1, 2].map((i) => (
            <div key={i} className="rounded-lg border border-white/8 bg-surface p-2.5">
              <div className="h-1.5 w-8 rounded-full bg-white/10" />
              <div
                className={`mt-2 h-3 rounded-full ${i === 1 ? "w-10 bg-gold/70" : "w-12 bg-teal/60"}`}
              />
            </div>
          ))}
        </div>

        {/* Chart */}
        <div className="flex flex-1 items-end gap-1.5 rounded-lg border border-white/8 bg-surface p-3">
          {[38, 62, 46, 78, 55, 88, 70, 94, 64, 82].map((h, i) => (
            <div
              key={i}
              style={{ height: `${h}%` }}
              className={`flex-1 rounded-sm ${i % 3 === 2 ? "bg-teal/35" : "bg-teal/70"}`}
            />
          ))}
        </div>

        {/* Table rows */}
        <div className="space-y-1.5 rounded-lg border border-white/8 bg-surface p-2.5">
          {[0, 1, 2].map((i) => (
            <div key={i} className="flex items-center gap-2">
              <div className="h-4 w-4 rounded-full bg-white/10" />
              <div className="h-1.5 flex-1 rounded-full bg-white/8" />
              <div className="h-1.5 w-6 rounded-full bg-gold/50" />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
