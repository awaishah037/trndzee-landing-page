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
    <div className="flex min-h-screen flex-col bg-[var(--background)] text-[var(--ink)]">
      <SiteHeader active={found.slug} />
      <main className="mx-auto w-full max-w-6xl flex-1 px-5 sm:px-8">
        <section className="py-12 sm:py-16">
          <p className="text-xs font-bold uppercase tracking-[0.22em] text-red-600">
            Category
          </p>
          <h1 className="mt-4 text-4xl font-bold tracking-tight sm:text-5xl">
            {found.name}
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-7 text-[var(--muted)]">
            {found.blurb}
          </p>
        </section>

        <AdSlot slot="banner728x90" />

        <section aria-label={`${found.name} stories`} className="pb-8">
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {items.map((article) => (
              <ArticleCard key={article.slug} article={article} />
            ))}
          </div>
        </section>

        <AdSlot slot="nativeBanner" />
        <AdSlot slot="banner468x60" />
        <AdSlot slot="banner320x50" />
      </main>
      <SiteFooter />
    </div>
  );
}
