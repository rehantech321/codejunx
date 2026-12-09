import type { BlogPost, CustomPage, Project, Service } from "@/types";

/**
 * Site-wide search over everything a visitor can reach: catalog projects,
 * services, blog posts, and pages (both the built-in routes and the ones the
 * admin creates in Firestore).
 *
 * Deliberately client-side and index-free. Every collection is already
 * streamed into the store by `onSnapshot`, so searching in the browser means
 * results stay in sync with the catalog with no API route, no server round
 * trip, and nothing extra to deploy. The corpus is a few hundred documents,
 * which is nowhere near enough to justify a search service.
 */

export type SearchKind = "project" | "service" | "blog" | "page";

export interface SearchDoc {
  id: string;
  kind: SearchKind;
  title: string;
  description: string;
  href: string;
  /** Extra text that should match but isn't worth displaying. */
  keywords: string[];
  /** Short trailing label, e.g. a price or a category. */
  badge?: string;
}

export interface SearchResult extends SearchDoc {
  score: number;
}

export const KIND_LABELS: Record<SearchKind, string> = {
  project: "Projects",
  service: "Services",
  blog: "Blog",
  page: "Pages",
};

/** Group display order, and the tiebreak order for equally-scoring hits. */
export const KIND_ORDER: SearchKind[] = ["project", "service", "blog", "page"];

/**
 * Built-in routes. Admin-created pages are appended at index time; these are
 * the ones that live in the app directory and have no database record.
 * `/dashboard` and `/admin` are omitted deliberately — both are gated, and
 * robots.txt already disallows them.
 */
export const STATIC_PAGES: { title: string; href: string; description: string; keywords: string[] }[] = [
  {
    title: "Home",
    href: "/",
    description: "Ready-made source code and development services.",
    keywords: ["homepage", "start"],
  },
  {
    title: "Projects",
    href: "/projects",
    description: "Browse every ready-to-ship project in the catalog.",
    keywords: ["catalog", "source code", "templates", "buy"],
  },
  {
    title: "Services",
    href: "/services",
    description: "Custom development, deployment and support services.",
    keywords: ["hire", "quote", "custom", "development"],
  },
  {
    title: "Blog",
    href: "/blog",
    description: "Guides and articles on web and mobile development.",
    keywords: ["articles", "guides", "tutorials", "news"],
  },
  {
    title: "About",
    href: "/about",
    description: "What CodeJunx is and why developers buy from us.",
    keywords: ["about us", "company", "who we are"],
  },
  {
    title: "Team",
    href: "/team",
    description: "The people behind CodeJunx.",
    keywords: ["people", "staff", "developers"],
  },
  {
    title: "Contact",
    href: "/contact",
    description: "Get in touch about a project, service or quote.",
    keywords: ["support", "email", "help", "get in touch"],
  },
  {
    title: "Privacy Policy",
    href: "/privacy",
    description: "How we handle your data, cookies and advertising.",
    keywords: ["gdpr", "cookies", "data", "adsense"],
  },
  {
    title: "Terms of Service",
    href: "/terms",
    description: "Licence, refunds and acceptable use.",
    keywords: ["licence", "license", "refund", "legal"],
  },
];

function normalize(value: string): string {
  return value.toLowerCase().replace(/\s+/g, " ").trim();
}

/** Strips HTML so blog bodies can be matched as plain prose. */
function stripHtml(html: string): string {
  return html
    .replace(/<[^>]*>/g, " ")
    .replace(/&[a-z]+;|&#\d+;/gi, " ")
    .replace(/\s+/g, " ")
    .trim();
}

export function buildSearchIndex({
  projects = [],
  services = [],
  blogPosts = [],
  pages = [],
}: {
  projects?: Project[];
  services?: Service[];
  blogPosts?: BlogPost[];
  pages?: CustomPage[];
}): SearchDoc[] {
  const docs: SearchDoc[] = [];

  for (const p of projects) {
    docs.push({
      id: `project:${p.slug}`,
      kind: "project",
      title: p.title,
      description: p.description,
      href: `/projects/${p.slug}`,
      keywords: [p.category, ...(p.techStack ?? []), p.pricing === "free" ? "free" : "paid"],
      badge: p.pricing === "free" ? "Free" : p.price ? `$${p.price}` : undefined,
    });
  }

  for (const s of services) {
    docs.push({
      id: `service:${s.slug}`,
      kind: "service",
      title: s.title,
      // No per-service route exists; deep-link to its card on /services.
      href: `/services#${s.slug}`,
      description: s.description,
      keywords: [...(s.deliverables ?? []), "service", "hire", "quote"],
    });
  }

  for (const b of blogPosts) {
    if (b.status !== "published") continue;
    docs.push({
      id: `blog:${b.slug}`,
      kind: "blog",
      title: b.title,
      description: b.excerpt || b.metaDescription,
      href: `/blog/${b.slug}`,
      keywords: [b.category, b.targetKeyword, stripHtml(b.content ?? "").slice(0, 600)].filter(Boolean),
      badge: b.category || undefined,
    });
  }

  for (const page of STATIC_PAGES) {
    docs.push({
      id: `page:${page.href}`,
      kind: "page",
      title: page.title,
      description: page.description,
      href: page.href,
      keywords: page.keywords,
    });
  }

  for (const page of pages) {
    if (page.status !== "published") continue;
    docs.push({
      id: `page:${page.slug}`,
      kind: "page",
      title: page.title,
      description: page.metaDescription || stripHtml(page.content ?? "").slice(0, 160),
      href: `/${page.slug}`,
      keywords: [stripHtml(page.content ?? "").slice(0, 600)],
    });
  }

  return docs;
}

/**
 * Scores one document against one search term. Returns 0 when the term is
 * absent, which the caller treats as disqualifying — every term must match
 * somewhere (AND semantics), so "next admin" finds the Next.js admin template
 * rather than everything mentioning either word.
 */
function scoreTerm(doc: SearchDoc, term: string): number {
  const title = normalize(doc.title);

  if (title === term) return 120;
  if (title.startsWith(term)) return 70;
  // Match at the start of any word in the title ("portal" in "City Portal").
  if (new RegExp(`\\b${escapeRegExp(term)}`).test(title)) return 50;
  if (title.includes(term)) return 32;

  for (const keyword of doc.keywords) {
    const value = normalize(String(keyword));
    if (value === term) return 24;
    if (value.includes(term)) return 16;
  }

  if (normalize(doc.description).includes(term)) return 10;

  return 0;
}

function escapeRegExp(value: string): string {
  return value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

export function searchDocs(docs: SearchDoc[], rawQuery: string, limitPerKind = 5): SearchResult[] {
  const query = normalize(rawQuery);
  if (query.length < 2) return [];

  const terms = query.split(" ").filter(Boolean);
  const scored: SearchResult[] = [];

  for (const doc of docs) {
    let total = 0;
    for (const term of terms) {
      const score = scoreTerm(doc, term);
      if (score === 0) {
        total = 0;
        break;
      }
      total += score;
    }
    if (total > 0) scored.push({ ...doc, score: total });
  }

  scored.sort(
    (a, b) =>
      b.score - a.score ||
      KIND_ORDER.indexOf(a.kind) - KIND_ORDER.indexOf(b.kind) ||
      a.title.localeCompare(b.title)
  );

  // Cap each group so one large collection (the blog has hundreds of posts)
  // can't crowd out every project and service.
  const perKind = new Map<SearchKind, number>();
  return scored.filter((result) => {
    const used = perKind.get(result.kind) ?? 0;
    if (used >= limitPerKind) return false;
    perKind.set(result.kind, used + 1);
    return true;
  });
}

/**
 * Groups results by kind, strongest group first. `results` arrives sorted by
 * score, so each group's first entry is its best and stands in for the group.
 *
 * Ordering by score rather than by a fixed kind order matters: searching
 * "privacy" should lead with the Privacy Policy page, not bury it under five
 * blog posts that merely mention the word.
 */
export function groupResults(results: SearchResult[]): { kind: SearchKind; results: SearchResult[] }[] {
  return KIND_ORDER.map((kind) => ({ kind, results: results.filter((r) => r.kind === kind) }))
    .filter((group) => group.results.length > 0)
    .sort(
      (a, b) =>
        b.results[0].score - a.results[0].score ||
        KIND_ORDER.indexOf(a.kind) - KIND_ORDER.indexOf(b.kind)
    );
}

/**
 * Splits text into segments so the matched part can be emphasised. Matches the
 * longest query term present, which is the one the reader is most likely
 * looking at.
 */
export function highlightSegments(text: string, rawQuery: string): { text: string; match: boolean }[] {
  const terms = normalize(rawQuery)
    .split(" ")
    .filter((t) => t.length >= 2)
    .sort((a, b) => b.length - a.length);

  // Lowercase only — `normalize()` collapses whitespace, which would shift
  // the indices out of step with the original string we slice.
  const haystack = text.toLowerCase();
  for (const term of terms) {
    const index = haystack.indexOf(term);
    if (index === -1) continue;
    return [
      { text: text.slice(0, index), match: false },
      { text: text.slice(index, index + term.length), match: true },
      { text: text.slice(index + term.length), match: false },
    ].filter((segment) => segment.text.length > 0);
  }

  return [{ text, match: false }];
}
