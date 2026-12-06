import type { Metadata } from "next";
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
import { CANONICAL_LANDING_SITE_URL } from "@/lib/site";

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

  const url = `${CANONICAL_LANDING_SITE_URL}/category/${found.slug}`;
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
    <div className="flex min-h-screen flex-col bg-white text-[#1a1a1a]">
      <SiteHeader active={found.slug} />
      <main className="mx-auto w-full max-w-5xl flex-1 px-4">
        <h1 className="mt-6 text-2xl font-bold">{found.name}</h1>
        <p className="mt-2 text-[15px] text-[#666666]">{found.blurb}</p>

        <AdSlot slot="banner728x90" />

        <div className="mt-5 grid gap-5 pb-4 sm:grid-cols-2 lg:grid-cols-3">
          {items.map((article) => (
            <ArticleCard key={article.slug} article={article} />
          ))}
        </div>

        <AdSlot slot="nativeBanner" />
        <AdSlot slot="banner468x60" />
        <AdSlot slot="banner320x50" />
      </main>
      <SiteFooter />
    </div>
  );
}
