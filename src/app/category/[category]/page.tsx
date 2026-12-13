import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";

import { AdSlot } from "@/components/ad-slot";
import { ArticleCard } from "@/components/article-card";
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

  const items = articlesByCategory(found.name);

  return (
    <div>
      <SiteHeader active={found.slug} />
      <main className="mx-auto w-full max-w-2xl px-4">
        <h1 className="mt-4 text-2xl font-bold">{found.name}</h1>
        {found.slug === "dating" ? (
          <p className="mt-2 text-sm text-neutral-600">
            Dating, romance and intimacy stories for adults. No explicit
            content.{" "}
            <Link href="/adults-only">Adults-only notice</Link>.
          </p>
        ) : null}
        <AdSlot slot="banner728x90" />
        {items.map((article) => (
          <ArticleCard key={article.slug} article={article} />
        ))}
        <AdSlot slot="nativeBanner" />
        <AdSlot slot="banner468x60" />
        <AdSlot slot="banner320x50" />
      </main>
      <SiteFooter />
    </div>
  );
}
