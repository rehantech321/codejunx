import type { Project, Stat } from "@/types";

/**
 * THE single source of truth for every headline number and claim shown on the
 * marketing site (hero strip, stats band, about page, CTAs, JSON-LD).
 *
 * Rules:
 *  - Nothing outside this file may hard-code a site statistic. If a number
 *    appears in the UI, it is read from here or derived from the live catalog
 *    via `getHeroStats()` / `getCatalogStats()`.
 *  - EVERY number must be derivable from real data. There are deliberately no
 *    "lifetime" or aggregate vanity figures here: a previous version of this
 *    file hard-coded "1,240+ projects delivered / 8,600+ happy developers /
 *    42,000+ downloads / 63+ countries" while the catalog held two projects.
 *    That reads as fabricated social proof to a human reviewer and to ad
 *    networks. Do not reintroduce figures that cannot be computed from the
 *    database.
 */

/** Non-numeric claims reused across pages. */
export const SITE_CLAIMS = {
  avgResponseTime: "24h",
  supportWindow: "within 24 hours",
} as const;

/** Only used if a catalog read comes back empty (offline build, outage). */
export const CATALOG_FALLBACK = {
  projects: 0,
  services: 0,
} as const;

/**
 * The three-up strip under the hero CTAs, also reused on the About page.
 * `projectCount`/`serviceCount` come from the same server catalog read that
 * feeds Featured Projects and Services, so the hero always agrees with the
 * rest of the site.
 */
export function getHeroStats({
  projectCount,
  serviceCount,
}: {
  projectCount?: number;
  serviceCount?: number;
} = {}): { label: string; value: string }[] {
  const projects = projectCount ?? CATALOG_FALLBACK.projects;
  const services = serviceCount ?? CATALOG_FALLBACK.services;

  return [
    { label: "Ready-to-ship projects", value: `${projects}` },
    { label: "Professional services", value: `${services}` },
    { label: "Avg. response time", value: SITE_CLAIMS.avgResponseTime },
  ];
}

/**
 * The stats band on the homepage, computed entirely from the live project
 * catalog. Deliberately reports metrics the hero strip does NOT already show
 * (the hero covers project count, service count and response time), so the
 * page never prints the same figure twice.
 *
 * Returns an empty array when there is nothing truthful to report — the
 * caller renders nothing rather than showing zeroes.
 */
export function getCatalogStats(projects: Project[]): Stat[] {
  if (projects.length === 0) return [];

  const downloads = projects.reduce((sum, p) => sum + (p.downloads ?? 0), 0);
  const reviewCount = projects.reduce((sum, p) => sum + (p.reviewCount ?? 0), 0);

  // Rating averaged across projects that actually carry a rating.
  const rated = projects.filter((p) => (p.rating ?? 0) > 0);
  const avgRating =
    rated.length > 0 ? rated.reduce((sum, p) => sum + p.rating, 0) / rated.length : 0;

  const stats: Stat[] = [];

  if (downloads > 0) {
    stats.push({ label: "Project Downloads", value: downloads, suffix: "" });
  }
  if (reviewCount > 0) {
    stats.push({ label: "Verified Reviews", value: reviewCount, suffix: "" });
  }
  if (avgRating > 0) {
    stats.push({
      label: "Average Rating",
      value: Math.round(avgRating * 10) / 10,
      suffix: " / 5",
      decimals: 1,
    });
  }

  return stats;
}
