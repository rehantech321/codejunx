import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight } from "lucide-react";
import { ProjectCard } from "@/components/shared/ProjectCard";
import { LinkButton } from "@/components/ui/Button";
import { BlogPostingJsonLd, BreadcrumbJsonLd } from "@/components/shared/JsonLd";
import { getServerBlogPosts, getServerProjects, getServerServices } from "@/lib/server-data";
import { SITE_URL } from "@/lib/constants";
import { shouldBypassImageOptimizer } from "@/lib/utils";

export const revalidate = 1800;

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
  if (!post) notFound();

  const [allProjects, allServices] = await Promise.all([getServerProjects(), getServerServices()]);
  const relatedProjects = post.relatedProjectCategory
    ? allProjects.filter((p) => p.category === post.relatedProjectCategory).slice(0, 3)
    : [];
  const relatedServices = allServices.filter((s) => post.relatedServiceSlugs?.includes(s.slug));

  return (
    <div className="grid-pattern relative">
      <div className="mx-auto max-w-3xl px-4 py-16 sm:px-6 lg:px-8">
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
          className="prose prose-invert prose-sm sm:prose-base mt-10 max-w-none [&_img]:rounded-xl"
          dangerouslySetInnerHTML={{ __html: post.content }}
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
