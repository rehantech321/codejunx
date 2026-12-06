import type { Stat } from "@/types";

/**
 * THE single source of truth for every headline number and claim shown on the
 * marketing site (hero strip, stats band, CTAs, JSON-LD, …).
 *
 * Rules:
 *  - Nothing outside this file may hard-code a site statistic. If a number
 *    appears in the UI, it is read from here or derived from the catalog via
 *    `getHeroStats()` / `getStatsBand()`.
 *  - Catalog-shaped numbers (how many projects, how many services) are
 *    *derived from the live catalog* so the hero can never contradict the
 *    Projects or Services pages. The `_FALLBACK` values are only used when a
 *    server read returns nothing (offline build, Firestore outage).
 */

/** Lifetime, business-wide totals. Not derivable from the catalog. */
export const LIFETIME_STATS = {
  projectsDelivered: 1240,
  happyDevelopers: 8600,
  downloads: 42000,
  countriesReached: 63,
} as const;

/** Non-numeric claims reused across pages. */
export const SITE_CLAIMS = {
  avgResponseTime: "24h",
  supportWindow: "within 24 hours",
} as const;

/** Only used if the catalog read comes back empty. */
export const CATALOG_FALLBACK = {
  projects: 10,
  services: 5,
} as const;

/**
 * The stats band under the services preview. Values are final here — the
 * component renders them straight into the server HTML and the count-up is a
 * progressive enhancement layered on top.
 */
export function getStatsBand(): Stat[] {
  return [
    { label: "Projects Delivered", value: LIFETIME_STATS.projectsDelivered, suffix: "+" },
    { label: "Happy Developers", value: LIFETIME_STATS.happyDevelopers, suffix: "+" },
    { label: "Downloads", value: LIFETIME_STATS.downloads, suffix: "+" },
    { label: "Countries Reached", value: LIFETIME_STATS.countriesReached, suffix: "+" },
  ];
}

/**
 * The three-up strip under the hero CTAs. `projectCount`/`serviceCount` come
 * from the same server catalog read that feeds the Featured Projects and
 * Services sections, so the hero always agrees with the rest of the page.
 */
export function getHeroStats({
  projectCount,
  serviceCount,
}: {
  projectCount?: number;
  serviceCount?: number;
} = {}): { label: string; value: string }[] {
  const projects = projectCount && projectCount > 0 ? projectCount : CATALOG_FALLBACK.projects;
  const services = serviceCount && serviceCount > 0 ? serviceCount : CATALOG_FALLBACK.services;

  return [
    { label: "Ready-to-ship projects", value: `${projects}` },
    { label: "Professional services", value: `${services}` },
    { label: "Avg. response time", value: SITE_CLAIMS.avgResponseTime },
  ];
}
