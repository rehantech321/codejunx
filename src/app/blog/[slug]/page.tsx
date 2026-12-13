import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound, permanentRedirect } from "next/navigation";
import { ArrowRight } from "lucide-react";
import { ProjectCard } from "@/components/shared/ProjectCard";
import { LinkButton } from "@/components/ui/Button";
import { BlogPostingJsonLd, BreadcrumbJsonLd } from "@/components/shared/JsonLd";
import { BlogSidebar } from "@/components/sections/BlogSidebar";
import { withHeadingAnchors } from "@/lib/blog-content";
import {
  getServerBlogAliases,
  getServerBlogPosts,
  getServerProjects,
  getServerServices,
} from "@/lib/server-data";
import { SITE_URL } from "@/lib/constants";
import { shouldBypassImageOptimizer } from "@/lib/utils";

// ISR: 24h, to stay inside Vercel's 200k/month ISR-write limit (267 blog
// pages dominate that budget). Unlike the listings, this body has no live
// client listener, so redeploy to publish an edit immediately.
// See the ISR note in src/lib/server-data.ts.
export const revalidate = 86400;

export async function generateStaticParams() {
  const posts = await getServerBlogPosts();
  return posts.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: { slug: string } }): Promise<Metadata> {
  const posts = await getServerBlogPosts();
  const post = posts.find((p) => p.slug === params.slug);
  if (!post) return {};

  const image = post.thumbnail
    ? [post.thumbnail.startsWith("http") ? post.thumbnail : `${SITE_URL}${post.thumbnail}`]
    : undefined;

  return {
    title: post.metaTitle,
    description: post.metaDescription,
    alternates: { canonical: `${SITE_URL}/blog/${post.slug}` },
    openGraph: {
      title: post.metaTitle,
      description: post.metaDescription,
      url: `${SITE_URL}/blog/${post.slug}`,
      type: "article",
      publishedTime: post.publishedAt,
      images: image,
    },
    twitter: {
      card: "summary_large_image",
      title: post.metaTitle,
      description: post.metaDescription,
      images: image,
    },
  };
}

export default async function BlogPostPage({ params }: { params: { slug: string } }) {
  const posts = await getServerBlogPosts();
  const post = posts.find((p) => p.slug === params.slug);

  if (!post) {
    // The slug may be a duplicate that `dedupeBlogPosts` collapsed away. Send
    // those (possibly already-indexed) URLs to the surviving post with a 308
    // rather than serving a 404.
    const canonical = (await getServerBlogAliases())[params.slug];
    if (canonical) permanentRedirect(`/blog/${canonical}`);
    notFound();
  }

  const [allProjects, allServices] = await Promise.all([getServerProjects(), getServerServices()]);
  const relatedProjects = post.relatedProjectCategory
    ? allProjects.filter((p) => p.category === post.relatedProjectCategory).slice(0, 3)
    : [];
  const relatedServices = allServices.filter((s) => post.relatedServiceSlugs?.includes(s.slug));

  // Anchor the post's own headings so the sidebar's table of contents can
  // link into them.
  const { html: contentHtml, headings } = withHeadingAnchors(post.content);

  // Sidebar reading list: same category first, topped up with the most
  // recent posts so it is never short.
  const others = posts.filter((p) => p.slug !== post.slug);
  const relatedPosts = [
    ...others.filter((p) => p.category === post.category),
    ...others.filter((p) => p.category !== post.category),
  ].slice(0, 4);

  return (
    <div className="grid-pattern relative">
      <div className="mx-auto grid max-w-6xl gap-12 px-4 py-16 sm:px-6 lg:grid-cols-[minmax(0,1fr)_18rem] lg:gap-14 lg:px-8">
        <article className="min-w-0">
        <nav className="mb-6 text-sm text-muted-light" aria-label="Breadcrumb">
          <Link href="/blog" className="hover:text-teal">
            Blog
          </Link>
          <span className="mx-2">/</span>
          <span className="text-white/70">{post.title}</span>
        </nav>

        <span className="w-fit rounded-full border border-teal/30 bg-teal/5 px-3 py-1 text-xs font-medium text-teal">
          {post.category}
        </span>
        <h1 className="mt-4 font-display text-3xl font-bold text-heading sm:text-4xl">{post.title}</h1>
        <p className="mt-3 text-sm text-muted-light">
          {new Date(post.publishedAt).toLocaleDateString("en-US", { year: "numeric", month: "long", day: "numeric" })}
          {" · "}
          {post.readTime}
        </p>

        {post.thumbnail && (
          <div className="relative mt-8 aspect-[2/1] w-full overflow-hidden rounded-2xl border border-white/8">
            <Image
              src={post.thumbnail}
              alt={post.title}
              fill
              sizes="(max-width: 768px) 100vw, 768px"
              className="object-cover"
              priority
              unoptimized={shouldBypassImageOptimizer(post.thumbnail)}
            />
          </div>
        )}

        <div
          className="prose prose-invert prose-sm sm:prose-base mt-10 max-w-none [&_img]:rounded-xl [&_h2]:scroll-mt-24 [&_h3]:scroll-mt-24"
          dangerouslySetInnerHTML={{ __html: contentHtml }}
        />

        {relatedServices.length > 0 && (
          <div className="mt-12 rounded-2xl border border-teal/20 bg-teal/5 p-6">
            <p className="text-sm font-medium text-white">Want this built for you?</p>
            <p className="mt-1 text-xs text-muted-light">
              Our team offers {relatedServices.map((s) => s.title).join(" and ")} — get a free quote.
            </p>
            <LinkButton href="/services" size="sm" className="mt-4 group">
              View Services
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </LinkButton>
          </div>
        )}

        {relatedProjects.length > 0 && (
          <div className="mt-16 border-t border-white/8 pt-10">
            <h2 className="font-display text-xl font-semibold text-heading">
              Related {post.relatedProjectCategory} Source Code
            </h2>
            <div className="mt-6 grid grid-cols-1 gap-6 sm:grid-cols-2">
              {relatedProjects.map((p) => (
                <ProjectCard key={p.slug} project={p} />
              ))}
            </div>
          </div>
        )}
        </article>

        <BlogSidebar headings={headings} related={relatedPosts} />
      </div>

      <BlogPostingJsonLd
        title={post.title}
        description={post.metaDescription}
        slug={post.slug}
        publishedAt={post.publishedAt}
        image={post.thumbnail}
      />
      <BreadcrumbJsonLd
        items={[
          { name: "Home", url: "/" },
          { name: "Blog", url: "/blog" },
          { name: post.title, url: `/blog/${post.slug}` },
        ]}
      />
    </div>
  );
}
