import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ListTree, Newspaper, Sparkles } from "lucide-react";
import type { BlogPost } from "@/types";
import type { BlogHeading } from "@/lib/blog-content";
import { LinkButton } from "@/components/ui/Button";
import { shouldBypassImageOptimizer } from "@/lib/utils";

function Panel({
  title,
  icon: Icon,
  children,
}: {
  title: string;
  icon: typeof ListTree;
  children: React.ReactNode;
}) {
  return (
    <section className="rounded-2xl border border-white/8 bg-surface p-5">
      <h2 className="flex items-center gap-2 font-display text-sm font-semibold uppercase tracking-wider text-heading">
        <Icon className="h-4 w-4 shrink-0 text-teal" aria-hidden="true" />
        {title}
      </h2>
      <div className="mt-4">{children}</div>
    </section>
  );
}

/**
 * Sidebar for a blog post: a table of contents built from the post's own
 * headings, related reading, and a route back into the catalog.
 *
 * Sticky from `lg` up; below that it stacks under the article.
 */
export function BlogSidebar({
  headings,
  related,
}: {
  headings: BlogHeading[];
  related: BlogPost[];
}) {
  return (
    // Long posts produce long tables of contents. Capping the stuck sidebar
    // to the viewport and letting it scroll keeps the lower panels reachable
    // instead of stranding them below the fold.
    <aside className="flex flex-col gap-6 lg:sticky lg:top-24 lg:max-h-[calc(100vh-7rem)] lg:self-start lg:overflow-y-auto lg:pr-1">
      {/* A one-item "contents" list is noise, so only render from 2 up. */}
      {headings.length > 1 && (
        <Panel title="On this page" icon={ListTree}>
          <nav aria-label="Table of contents">
            <ul className="space-y-2 border-l border-white/8">
              {headings.map((heading) => (
                <li key={heading.id}>
                  <a
                    href={`#${heading.id}`}
                    className={`-ml-px block border-l border-transparent py-0.5 text-sm leading-snug text-muted-light transition-colors hover:border-teal hover:text-teal ${
                      heading.level === 3 ? "pl-7" : "pl-4"
                    }`}
                  >
                    {heading.text}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        </Panel>
      )}

      {related.length > 0 && (
        <Panel title="Related reading" icon={Newspaper}>
          <ul className="space-y-4">
            {related.map((post) => (
              <li key={post.slug}>
                <Link href={`/blog/${post.slug}`} className="group flex gap-3">
                  <span className="relative h-14 w-20 shrink-0 overflow-hidden rounded-lg border border-white/8 bg-navy-dark">
                    {post.thumbnail ? (
                      <Image
                        src={post.thumbnail}
                        alt=""
                        fill
                        sizes="80px"
                        unoptimized={shouldBypassImageOptimizer(post.thumbnail)}
                        className="object-cover transition-transform duration-500 group-hover:scale-105"
                      />
                    ) : (
                      <span className="flex h-full items-center justify-center text-muted">
                        <Newspaper className="h-4 w-4" />
                      </span>
                    )}
                  </span>
                  <span className="min-w-0">
                    <span className="line-clamp-2 text-sm font-medium leading-snug text-white/85 transition-colors group-hover:text-teal">
                      {post.title}
                    </span>
                    <span className="num mt-1 block text-xs text-muted">{post.readTime}</span>
                  </span>
                </Link>
              </li>
            ))}
          </ul>

          <Link
            href="/blog"
            className="mt-5 inline-flex items-center gap-1.5 text-sm font-medium text-teal hover:underline"
          >
            All articles
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </Panel>
      )}

      <section className="rounded-2xl border border-teal/20 bg-teal/5 p-5">
        <h2 className="flex items-center gap-2 font-display text-sm font-semibold uppercase tracking-wider text-heading">
          <Sparkles className="h-4 w-4 shrink-0 text-teal" aria-hidden="true" />
          Skip the build
        </h2>
        <p className="mt-3 text-sm leading-relaxed text-muted-light">
          Browse production-ready Next.js, MERN and Flutter source code — free and premium.
        </p>
        <LinkButton href="/projects" size="sm" className="group mt-4 w-full">
          Explore Projects
          <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
        </LinkButton>
      </section>
    </aside>
  );
}
