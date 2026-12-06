import type { Metadata } from "next";
import Link from "next/link";

import { AdSlot } from "@/components/ad-slot";
import { ArticleCard } from "@/components/article-card";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { articles, categories } from "@/lib/articles";
import { CANONICAL_LANDING_SITE_URL } from "@/lib/site";

export const metadata: Metadata = {
  title: "Trendzee | Tooth Care, Dental Tips and Smile Stories",
  description:
    "Practical, easy-to-read stories about tooth care, dental tips, smile care, and oral health from Trendzee.",
  alternates: { canonical: `${CANONICAL_LANDING_SITE_URL}/` },
  openGraph: {
    title: "Trendzee | Tooth Care, Dental Tips and Smile Stories",
    description:
      "Practical, easy-to-read stories about tooth care, dental tips, smile care, and oral health from Trendzee.",
    url: `${CANONICAL_LANDING_SITE_URL}/`,
    type: "website",
    siteName: "Trendzee",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: "Trendzee | Tooth Care, Dental Tips and Smile Stories",
    description:
      "Practical stories about tooth care, dental tips, smile care, and oral health.",
  },
};

export default function HomePage() {
  const [featured, ...rest] = articles;

  return (
    <div className="flex min-h-screen flex-col bg-[var(--background)] text-[var(--ink)]">
      <SiteHeader active="home" />
      <main className="mx-auto w-full max-w-6xl flex-1 px-5 sm:px-8">
        <section className="py-12 sm:py-16">
          <p className="text-xs font-bold uppercase tracking-[0.22em] text-[var(--lavender)]">
            Tooth care · Dental tips · Smile care
          </p>
          <h1 className="mt-4 max-w-3xl text-4xl font-bold leading-[1.05] tracking-tight sm:text-6xl">
            Simple stories for a healthier smile.
          </h1>
          <p className="mt-5 max-w-2xl text-base leading-7 text-[var(--muted)] sm:text-lg">
            Clear, practical articles about brushing, flossing, sensitivity,
            whitening, and knowing when to see a dentist. No miracle claims,
            just guidance you can use every day.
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

        <section aria-label="Featured story" className="pb-4">
          <ArticleCard article={featured} />
        </section>

        <AdSlot slot="nativeBanner" />

        <section aria-label="Latest stories" className="py-8">
          <h2 className="text-2xl font-bold tracking-tight">Latest stories</h2>
          <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {rest.map((article) => (
              <ArticleCard key={article.slug} article={article} />
            ))}
          </div>
        </section>

        <AdSlot slot="banner468x60" />

        <AdSlot slot="banner320x50" />
      </main>
      <SiteFooter />
    </div>
  );
}
