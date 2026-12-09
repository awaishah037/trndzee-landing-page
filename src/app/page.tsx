import type { Metadata } from "next";
import { Fragment } from "react";

import { AdSlot } from "@/components/ad-slot";
import { ArticleCard } from "@/components/article-card";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { articles } from "@/lib/articles";
import { smartlinkUrl } from "@/lib/ad-config";
import { CANONICAL_LANDING_SITE_URL } from "@/lib/site";

const title = "StoryBuzz | Dating & Romance Stories for Adults";
const description =
  "Dating, romance and relationship stories for adults — fresh reads every day on StoryBuzz.";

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
  const dating = articles.filter((a) => a.category === "Dating 18+");
  const rest = articles.filter((a) => a.category !== "Dating 18+");
  const mixed: typeof articles = [];
  rest.forEach((a, i) => {
    mixed.push(a);
    if (i % 2 === 1 && dating.length) mixed.push(dating.shift()!);
  });
  mixed.push(...dating);
  return (
    <div>
      <SiteHeader active="home" />
      <main className="mx-auto w-full max-w-2xl px-4">
        <AdSlot slot="banner728x90" />
        <p style={{ textAlign: "center", margin: "16px 0" }}>
          <a href={smartlinkUrl} target="_blank" rel="noopener sponsored" style={{ display: "inline-block", background: "#e11d48", color: "#fff", padding: "12px 28px", borderRadius: 999, fontWeight: 700, textDecoration: "none" }}>
            Sponsored: See More
          </a>
        </p>
        {mixed.map((article, index) => (
          <Fragment key={article.slug}>
            <ArticleCard article={article} />
            {index === 2 ? <AdSlot slot="nativeBanner" /> : null}
            {index === 5 ? <AdSlot slot="banner468x60" /> : null}
            {index === 8 ? <AdSlot slot="banner300x250" /> : null}
          </Fragment>
        ))}
        <AdSlot slot="banner320x50" />
      </main>
      <SiteFooter />
    </div>
  );
}
