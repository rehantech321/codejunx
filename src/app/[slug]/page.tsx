import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getServerPage, getServerPages } from "@/lib/server-data";
import { SITE_URL } from "@/lib/constants";

// ISR: 24h. Kept long deliberately to stay inside Vercel's 200k/month
// ISR-write limit — see the ISR note in src/lib/server-data.ts.
export const revalidate = 86400;

export async function generateStaticParams() {
  const pages = await getServerPages();
  return pages.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: { slug: string } }): Promise<Metadata> {
  const page = await getServerPage(params.slug);
  if (!page) return {};

  return {
    title: `${page.title} | CodeJunx`,
    description: page.metaDescription,
    alternates: { canonical: `${SITE_URL}/${page.slug}` },
    openGraph: {
      title: page.title,
      description: page.metaDescription,
      url: `${SITE_URL}/${page.slug}`,
    },
  };
}

export default async function CustomPageRoute({ params }: { params: { slug: string } }) {
  const page = await getServerPage(params.slug);
  if (!page) notFound();

  return (
    <div className="grid-pattern relative">
      <div className="mx-auto max-w-3xl px-4 py-16 sm:px-6 lg:px-8">
        <h1 className="font-display text-3xl font-bold text-heading sm:text-4xl">{page.title}</h1>
        <div
          className="prose prose-invert prose-sm sm:prose-base mt-10 max-w-none [&_img]:rounded-xl"
          dangerouslySetInnerHTML={{ __html: page.content }}
        />
      </div>
    </div>
  );
}
