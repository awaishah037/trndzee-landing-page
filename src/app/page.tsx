import type { Metadata } from "next";
import Link from "next/link";

import { AdSlot } from "@/components/ad-slot";
import { ArticleCard } from "@/components/article-card";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { VideoSection } from "@/components/video-section";
import { articles, categories, formatDate } from "@/lib/articles";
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
  const [featured, ...rest] = articles;
  const trending = articles.slice(0, 5);
  const latest = rest.slice(0, 6);
  const more = rest.slice(6);

  return (
    <div className="flex min-h-screen flex-col bg-[var(--background)] text-[var(--ink)]">
      <SiteHeader active="home" />
      <main className="mx-auto w-full max-w-6xl flex-1 px-5 sm:px-8">
        {/* Trending ticker */}
        <section
          aria-label="Trending now"
          className="mt-6 flex items-center gap-3 overflow-x-auto rounded-full border border-[var(--border)] bg-[var(--surface)] px-4 py-2.5"
        >
          <span className="shrink-0 rounded-full bg-red-600 px-3 py-1 text-[11px] font-bold uppercase tracking-[0.14em] text-white">
            🔥 Trending
          </span>
          {trending.map((a) => (
            <Link
              key={a.slug}
              href={`/story/${a.slug}`}
              className="shrink-0 text-sm font-semibold hover:underline"
            >
              {a.emoji} {a.title}
            </Link>
          ))}
        </section>

        <section className="py-10 sm:py-14">
          <p className="text-xs font-bold uppercase tracking-[0.22em] text-[var(--lavender)]">
            Stories · Entertainment · Lifestyle · Viral
          </p>
          <h1 className="mt-4 max-w-3xl text-4xl font-bold leading-[1.05] tracking-tight sm:text-6xl">
            Stories worth your scroll.
          </h1>
          <p className="mt-5 max-w-2xl text-base leading-7 text-[var(--muted)] sm:text-lg">
            Remarkable true stories, curious facts, entertainment explainers,
            and everyday lifestyle ideas — short, clear reads you will want
            to share.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            {categories.map((c) => (
              <Link
                key={c.slug}
                href={`/category/${c.slug}`}
                className="rounded-full border border-[var(--border-strong)] bg-[var(--surface)] px-4 py-2 text-sm font-bold transition-colors hover:border-[var(--ink)]"
              >
                {c.name}
              </Link>
            ))}
          </div>
        </section>

        <AdSlot slot="banner728x90" />

        {/* Featured + top list */}
        <section aria-label="Featured story" className="grid gap-6 pb-4 lg:grid-cols-3">
          <div className="lg:col-span-2">
            <ArticleCard article={featured} />
          </div>
          <aside className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-5">
            <h2 className="text-sm font-bold uppercase tracking-[0.18em]">
              Most read
            </h2>
            <ol className="mt-4 space-y-4">
              {trending.map((a, i) => (
                <li key={a.slug} className="flex gap-3">
                  <span className="text-2xl font-extrabold leading-none text-[var(--lavender)]">
                    {i + 1}
                  </span>
                  <div>
                    <Link
                      href={`/story/${a.slug}`}
                      className="font-bold leading-snug hover:underline"
                    >
                      {a.title}
                    </Link>
                    <p className="mt-1 text-xs font-semibold uppercase tracking-wide text-[var(--muted)]">
                      {a.category} · {formatDate(a.publishedAt)}
                    </p>
                  </div>
                </li>
              ))}
            </ol>
          </aside>
        </section>

        <AdSlot slot="nativeBanner" />

        <section aria-label="Latest stories" className="py-8">
          <h2 className="text-2xl font-bold tracking-tight">Latest stories</h2>
          <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {latest.map((article) => (
              <ArticleCard key={article.slug} article={article} />
            ))}
          </div>
        </section>

        <VideoSection />

        <AdSlot slot="banner468x60" />

        {more.length > 0 ? (
          <section aria-label="More to explore" className="py-8">
            <h2 className="text-2xl font-bold tracking-tight">
              More to explore
            </h2>
            <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {more.map((article) => (
                <ArticleCard key={article.slug} article={article} />
              ))}
            </div>
          </section>
        ) : null}

        <AdSlot slot="banner300x250" />

        <AdSlot slot="banner320x50" />
      </main>
      <SiteFooter />
    </div>
  );
}
