import type { Metadata } from "next";
import { Fragment } from "react";

import { AdSlot } from "@/components/ad-slot";
import { ArticleCard } from "@/components/article-card";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { articles } from "@/lib/articles";
import { CANONICAL_LANDING_SITE_URL } from "@/lib/site";

const title = "StoryBuzz | Stories, Entertainment, Lifestyle & Viral Facts";
const description =
  "Curious stories, entertainment explainers, lifestyle ideas, and viral facts worth sharing — fresh reads every day on StoryBuzz.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: `${CANONICAL_LANDING_SITE_URL}/` },
  openGraph: {
    title,
    description,
    url: `${CANONICAL_LANDING_SITE_URL}/`,
    type: "website",
    siteName: "StoryBuzz",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
  },
};

export default function HomePage() {
  return (
    <div className="flex min-h-screen flex-col bg-white text-[#1a1a1a]">
      <SiteHeader active="home" />
      <main className="mx-auto w-full max-w-5xl flex-1 px-4">
        <AdSlot slot="banner728x90" />

        <h1 className="mt-6 text-2xl font-bold">Latest Articles</h1>

        <div className="mt-5 grid gap-5 pb-4 sm:grid-cols-2 lg:grid-cols-3">
          {articles.map((article, index) => (
            <Fragment key={article.slug}>
              <ArticleCard article={article} />
              {index === 2 ? (
                <div className="sm:col-span-2 lg:col-span-3">
                  <AdSlot slot="nativeBanner" />
                </div>
              ) : null}
              {index === 5 ? (
                <div className="sm:col-span-2 lg:col-span-3">
                  <AdSlot slot="banner468x60" />
                </div>
              ) : null}
              {index === 8 ? (
                <div className="sm:col-span-2 lg:col-span-3">
                  <AdSlot slot="banner300x250" />
                </div>
              ) : null}
            </Fragment>
          ))}
        </div>

        <AdSlot slot="banner320x50" />
      </main>
      <SiteFooter />
    </div>
  );
}
