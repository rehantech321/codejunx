import type { MetadataRoute } from "next";
import { getServerProjects, getServerBlogPosts, getServerPages } from "@/lib/server-data";
import { SITE_URL } from "@/lib/constants";

// ISR: 24h. Kept long deliberately to stay inside Vercel's 200k/month
// ISR-write limit — see the ISR note in src/lib/server-data.ts.
export const revalidate = 86400;

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const staticRoutes = [
    { path: "", priority: 1, freq: "weekly" as const },
    { path: "/projects", priority: 0.9, freq: "daily" as const },
    { path: "/services", priority: 0.9, freq: "weekly" as const },
    { path: "/about", priority: 0.7, freq: "monthly" as const },
    { path: "/team", priority: 0.6, freq: "monthly" as const },
    { path: "/blog", priority: 0.7, freq: "weekly" as const },
    { path: "/contact", priority: 0.6, freq: "monthly" as const },
    { path: "/login", priority: 0.3, freq: "yearly" as const },
    { path: "/signup", priority: 0.3, freq: "yearly" as const },
    { path: "/privacy", priority: 0.2, freq: "yearly" as const },
    { path: "/terms", priority: 0.2, freq: "yearly" as const },
  ].map(({ path, priority, freq }) => ({
    url: `${SITE_URL}${path}`,
    lastModified: new Date(),
    changeFrequency: freq,
    priority,
  }));

  const [projects, blogPosts, pages] = await Promise.all([
    getServerProjects(),
    getServerBlogPosts(),
    getServerPages(),
  ]);
  const pageRoutes = pages.map((p) => ({
    url: `${SITE_URL}/${p.slug}`,
    lastModified: new Date(),
    changeFrequency: "monthly" as const,
    priority: 0.5,
  }));
  const projectRoutes = projects.map((p) => ({
    url: `${SITE_URL}/projects/${p.slug}`,
    lastModified: new Date(),
    changeFrequency: "weekly" as const,
    priority: 0.8,
  }));

  const blogRoutes = blogPosts.map((post) => ({
    url: `${SITE_URL}/blog/${post.slug}`,
    lastModified: new Date(post.publishedAt),
    changeFrequency: "monthly" as const,
    priority: 0.5,
  }));

  return [...staticRoutes, ...pageRoutes, ...projectRoutes, ...blogRoutes];
}
