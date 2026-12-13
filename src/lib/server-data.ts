import "server-only";
import { collection, doc, getDoc, getDocs, orderBy, query, where } from "firebase/firestore";
import { db } from "@/lib/firebase";
import type { BlogPost, CustomPage, Project, Service, TeamMember } from "@/types";
import { dedupeBlogPosts, sortBlogPostsByDate } from "@/lib/blog-content";

/**
 * Server-side (SSR/SSG/ISR) one-time reads of the public catalog, so search
 * engines and social crawlers get fully-rendered HTML on first load. Client
 * components layer live `onSnapshot` updates on top of this initial data
 * (see `useStore()` + the `loadingProjects`/`loadingServices` flags).
 *
 * ── ISR window (why every page uses `revalidate = 86400`) ──────────────────
 *
 * Vercel's Hobby plan allows 200,000 ISR writes a month, and every single
 * page regeneration is one write. This site prerenders ~275 routes (267 of
 * them blog posts). On the 30-minute window used previously that worked out
 * to 275 × 48 = 13,200 regenerations a day — about 396,000 a month, which is
 * what blew the quota and stopped pages updating.
 *
 * A 24-hour window brings that to ~275 a day, roughly 8,000 a month.
 *
 * Going this long costs almost no freshness, because the prerendered HTML is
 * only ever a first paint: every listing (projects, services, team, blog,
 * featured, project detail) re-renders from live Firestore data in the
 * browser as soon as the snapshot arrives. A visitor never sees day-old
 * content — only crawlers and the first frame use the cached HTML.
 *
 * The one exception is `/blog/[slug]`, whose article body is server-rendered
 * with no client listener. An edited post can therefore take up to a day to
 * change for logged-out visitors; redeploy to publish an edit immediately.
 *
 * If you later need instant updates without a redeploy, the fix is on-demand
 * revalidation (`revalidatePath()` from a route handler the admin calls after
 * saving) — not a shorter window, which simply re-breaks the quota.
 */

export async function getServerProjects(): Promise<Project[]> {
  try {
    const snap = await getDocs(collection(db, "projects"));
    return snap.docs.map((d) => ({ ...(d.data() as Omit<Project, "slug">), slug: d.id }));
  } catch (err) {
    console.error("getServerProjects failed:", err);
    return [];
  }
}

export async function getServerServices(): Promise<Service[]> {
  try {
    const snap = await getDocs(collection(db, "services"));
    return snap.docs.map((d) => ({ ...(d.data() as Omit<Service, "slug">), slug: d.id }));
  } catch (err) {
    console.error("getServerServices failed:", err);
    return [];
  }
}

export async function getServerTeamMembers(): Promise<TeamMember[]> {
  try {
    const snap = await getDocs(query(collection(db, "teamMembers"), orderBy("createdAt", "asc")));
    return snap.docs.map((d) => ({ ...(d.data() as Omit<TeamMember, "id">), id: d.id }));
  } catch (err) {
    console.error("getServerTeamMembers failed:", err);
    return [];
  }
}

export async function getServerPages(): Promise<CustomPage[]> {
  try {
    const q = query(collection(db, "pages"), where("status", "==", "published"));
    const snap = await getDocs(q);
    return snap.docs.map((d) => ({ ...(d.data() as Omit<CustomPage, "slug">), slug: d.id }));
  } catch (err) {
    console.error("getServerPages failed:", err);
    return [];
  }
}

export async function getServerPage(slug: string): Promise<CustomPage | null> {
  try {
    const snap = await getDoc(doc(db, "pages", slug));
    if (!snap.exists() || (snap.data() as CustomPage).status !== "published") return null;
    return { ...(snap.data() as Omit<CustomPage, "slug">), slug: snap.id };
  } catch (err) {
    console.error("getServerPage failed:", err);
    return null;
  }
}

export async function getServerProject(slug: string): Promise<Project | null> {
  try {
    const snap = await getDoc(doc(db, "projects", slug));
    if (!snap.exists()) return null;
    return { ...(snap.data() as Omit<Project, "slug">), slug: snap.id };
  } catch (err) {
    console.error("getServerProject failed:", err);
    return null;
  }
}

async function readPublishedBlogPosts(): Promise<BlogPost[]> {
  const q = query(collection(db, "blogPosts"), where("status", "==", "published"), orderBy("publishedAt", "desc"));
  const snap = await getDocs(q);
  return snap.docs.map((d) => ({ ...(d.data() as Omit<BlogPost, "slug">), slug: d.id }));
}

/**
 * Published posts with same-article duplicates collapsed, so the blog index,
 * the sitemap and `generateStaticParams` each list an article exactly once.
 */
export async function getServerBlogPosts(): Promise<BlogPost[]> {
  try {
    // Re-sorted in JS even though the query is already ordered: Firestore
    // breaks same-date ties by document id, and the client list breaks them
    // by createdAt. Running the one comparator in both places keeps the
    // server HTML and the hydrated list identical.
    return sortBlogPostsByDate(dedupeBlogPosts(await readPublishedBlogPosts()).posts);
  } catch (err) {
    console.error("getServerBlogPosts failed:", err);
    return [];
  }
}

/**
 * Maps a duplicate post's slug to the canonical slug that replaced it, so an
 * already-indexed duplicate URL can be redirected instead of 404ing.
 */
export async function getServerBlogAliases(): Promise<Record<string, string>> {
  try {
    return dedupeBlogPosts(await readPublishedBlogPosts()).aliases;
  } catch (err) {
    console.error("getServerBlogAliases failed:", err);
    return {};
  }
}

export async function getServerBlogPost(slug: string): Promise<BlogPost | null> {
  try {
    const snap = await getDoc(doc(db, "blogPosts", slug));
    // Firestore rules already reject a non-admin read of a draft, but the
    // status check here makes the "not found" behavior explicit rather than
    // relying solely on the permission-denied error being swallowed below.
    if (!snap.exists() || (snap.data() as BlogPost).status !== "published") return null;
    return { ...(snap.data() as Omit<BlogPost, "slug">), slug: snap.id };
  } catch (err) {
    console.error("getServerBlogPost failed:", err);
    return null;
  }
}
