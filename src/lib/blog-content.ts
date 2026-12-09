import type { BlogPost } from "@/types";

/**
 * Orders posts newest first.
 *
 * `publishedAt` is a date only (`YYYY-MM-DD`, enforced by the JSON importer),
 * so it cannot separate posts published on the same day — and bulk imports
 * give whole batches the same date. `createdAt` is a millisecond timestamp
 * written when a post is created, and breaks those ties by actual time.
 * Posts imported before `createdAt` existed simply fall through to the title,
 * which at least keeps their order stable rather than arbitrary.
 *
 * The SAME comparator has to run on the server read and on the live client
 * list. Firestore's `orderBy("publishedAt")` resolves same-day ties by
 * document id, so without this the hydrated list would visibly reshuffle
 * same-day posts a moment after the page loads.
 */
export function sortBlogPostsByDate(posts: BlogPost[]): BlogPost[] {
  return [...posts].sort((a, b) => {
    const dateDiff = (b.publishedAt ?? "").localeCompare(a.publishedAt ?? "");
    if (dateDiff !== 0) return dateDiff;

    const createdDiff = (b.createdAt ?? 0) - (a.createdAt ?? 0);
    if (createdDiff !== 0) return createdDiff;

    return (a.title ?? "").localeCompare(b.title ?? "");
  });
}

/**
 * Collapses blog posts that are the same article published twice.
 *
 * The CMS has historically produced duplicates — e.g.
 * `ai-in-software-development` and `ai-in-software-development-2`, same title
 * and date, different read-time — which show up twice in the listing and
 * twice in the sitemap, and read as duplicate content to search engines and
 * ad-network reviewers.
 *
 * Posts are keyed by normalised title. The surviving copy is the one with the
 * "cleanest" slug (no trailing `-2`/`-3` disambiguator), falling back to the
 * shorter slug, then alphabetical order, so the choice is stable across
 * builds. Dropped slugs are returned as aliases so their URLs can be
 * redirected to the canonical post instead of 404ing.
 *
 * This runs on read, so it fixes the public site without needing write access
 * to the database. To actually delete the duplicate documents, run
 * `npm run dedupe-blog` with admin credentials.
 */
export function dedupeBlogPosts(posts: BlogPost[]): {
  posts: BlogPost[];
  aliases: Record<string, string>;
} {
  const groups = new Map<string, BlogPost[]>();

  for (const post of posts) {
    const key = (post.title ?? "").trim().toLowerCase().replace(/\s+/g, " ");
    // A post with no usable title can't be grouped — key it by slug so it
    // always survives on its own.
    const groupKey = key || `__slug__${post.slug}`;
    const group = groups.get(groupKey);
    if (group) group.push(post);
    else groups.set(groupKey, [post]);
  }

  const kept: BlogPost[] = [];
  const aliases: Record<string, string> = {};

  // Array.from rather than `for...of groups.values()` — the project's
  // tsconfig target predates downlevel map-iterator iteration.
  for (const group of Array.from(groups.values())) {
    if (group.length === 1) {
      kept.push(group[0]);
      continue;
    }

    const ranked = [...group].sort((a, b) => {
      const suffixed = (slug: string) => (/-\d+$/.test(slug) ? 1 : 0);
      const bySuffix = suffixed(a.slug) - suffixed(b.slug);
      if (bySuffix !== 0) return bySuffix;
      const byLength = a.slug.length - b.slug.length;
      if (byLength !== 0) return byLength;
      return a.slug.localeCompare(b.slug);
    });

    const [canonical, ...dropped] = ranked;
    kept.push(canonical);
    for (const post of dropped) aliases[post.slug] = canonical.slug;
  }

  // Preserve the caller's ordering (the Firestore query sorts by date).
  const keptSlugs = new Set(kept.map((p) => p.slug));
  return { posts: posts.filter((p) => keptSlugs.has(p.slug)), aliases };
}

export interface BlogHeading {
  id: string;
  text: string;
  level: 2 | 3;
}

const ENTITIES: Record<string, string> = {
  "&amp;": "&",
  "&lt;": "<",
  "&gt;": ">",
  "&quot;": '"',
  "&#39;": "'",
  "&apos;": "'",
  "&nbsp;": " ",
};

/** Strip inline markup and decode the handful of entities the editor emits. */
function toPlainText(html: string): string {
  return html
    .replace(/<[^>]*>/g, "")
    .replace(/&#(\d+);/g, (_, code) => String.fromCharCode(Number(code)))
    .replace(/&[a-z]+;/gi, (entity) => ENTITIES[entity.toLowerCase()] ?? entity)
    .replace(/\s+/g, " ")
    .trim();
}

function slugify(text: string): string {
  return (
    text
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-+|-+$/g, "")
      .slice(0, 60) || "section"
  );
}

/**
 * Adds stable `id` anchors to the `<h2>`/`<h3>` tags in a post's stored HTML
 * and returns the headings so the sidebar can render a table of contents that
 * links to them.
 *
 * The content comes from the Tiptap editor in the admin panel, so it is
 * well-formed, shallow markup — a regex pass is enough here and avoids pulling
 * a DOM parser into the server bundle. Headings that already carry an `id`
 * keep it.
 */
export function withHeadingAnchors(html: string): { html: string; headings: BlogHeading[] } {
  const headings: BlogHeading[] = [];
  const used = new Set<string>();

  const withIds = html.replace(
    /<h([23])([^>]*)>([\s\S]*?)<\/h\1>/gi,
    (match, levelRaw: string, attrs: string, inner: string) => {
      const text = toPlainText(inner);
      if (!text) return match;

      const existing = /\bid=["']([^"']+)["']/i.exec(attrs);
      let id = existing?.[1] ?? slugify(text);

      // Two sections called "Conclusion" must not collide.
      let n = 2;
      while (used.has(id)) {
        id = `${slugify(text)}-${n}`;
        n += 1;
      }
      used.add(id);

      headings.push({ id, text, level: Number(levelRaw) === 3 ? 3 : 2 });

      const level = levelRaw;
      return existing
        ? `<h${level}${attrs}>${inner}</h${level}>`
        : `<h${level}${attrs} id="${id}">${inner}</h${level}>`;
    }
  );

  return { html: withIds, headings };
}
