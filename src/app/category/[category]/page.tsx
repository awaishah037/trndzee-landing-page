import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";

import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import {
  articlesByCategory,
  categories,
  categoryBySlug,
} from "@/lib/articles";
import { getRequestSiteUrl } from "@/lib/site";

type CategoryPageProps = {
  params: Promise<{ category: string }>;
};

export function generateStaticParams() {
  return categories.map((c) => ({ category: c.slug }));
}

export async function generateMetadata({
  params,
}: CategoryPageProps): Promise<Metadata> {
  const { category } = await params;
  const found = categoryBySlug(category);
  if (!found) {
    return { title: "Category not found" };
  }

  const url = `${await getRequestSiteUrl()}/category/${found.slug}`;
  return {
    title: found.name,
    description: `${found.blurb} Read ${found.name} stories on StoryBuzz.`,
    alternates: { canonical: url },
    openGraph: {
      title: `${found.name} | StoryBuzz`,
      description: found.blurb,
      url,
      type: "website",
      siteName: "StoryBuzz",
      locale: "en_US",
    },
    twitter: {
      card: "summary_large_image",
      title: `${found.name} | StoryBuzz`,
      description: found.blurb,
    },
  };
}

export default async function CategoryPage({ params }: CategoryPageProps) {
  const { category } = await params;
  const found = categoryBySlug(category);
  if (!found) {
    notFound();
  }

  const items = [...articlesByCategory(found.name)].sort(
    (a, b) =>
      b.publishedAt.localeCompare(a.publishedAt) ||
      a.title.localeCompare(b.title),
  );

  return (
    <div>
      <SiteHeader active={found.slug} />
      <main className="mx-auto w-full max-w-2xl px-4 py-4">
        <h1 className="mt-4 text-2xl font-bold">{found.name}</h1>
        <ul>
          {items.map((article) => (
            <li
              key={article.slug}
              className="border-b border-neutral-200 py-3"
            >
              <Link
                href={`/story/${article.slug}`}
                className="text-black no-underline hover:underline"
              >
                {article.title}
              </Link>
            </li>
          ))}
        </ul>
      </main>
      <SiteFooter />
    </div>
  );
}
