import type { Metadata } from "next";
import Link from "next/link";

import { ArticleCard } from "@/components/article-card";
import { FeaturedSlider } from "@/components/featured-slider";
import { HomeSidebar } from "@/components/home-sidebar";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { articles } from "@/lib/articles";
import { getRequestSiteUrl } from "@/lib/site";

const PAGE_SIZE = 10;

const title = "StoryBuzz | Dating & Romance Stories";
const description =
  "Dating, romance and relationship stories — fresh reads every day on StoryBuzz.";

export async function generateMetadata(): Promise<Metadata> {
  const siteUrl = await getRequestSiteUrl();
  return {
    title,
    description,
    alternates: { canonical: `${siteUrl}/` },
    openGraph: {
      title,
      description,
      url: `${siteUrl}/`,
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
}

type HomePageProps = {
  searchParams: Promise<{ page?: string; month?: string }>;
};

function monthLabel(month: string): string {
  return new Date(`${month}-01T00:00:00Z`).toLocaleDateString("en-US", {
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  });
}

export default async function HomePage({ searchParams }: HomePageProps) {
  const { page, month } = await searchParams;
  const sorted = [...articles].sort(
    (a, b) =>
      b.publishedAt.localeCompare(a.publishedAt) ||
      a.title.localeCompare(b.title),
  );
  const featured = sorted.slice(0, 5);
  const filtered = month
    ? sorted.filter((a) => a.publishedAt.startsWith(month))
    : sorted;

  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const requestedPage = Number.parseInt(page ?? "1", 10);
  const safePage = Math.min(
    totalPages,
    Math.max(1, Number.isNaN(requestedPage) ? 1 : requestedPage),
  );
  const pageItems = filtered.slice(
    (safePage - 1) * PAGE_SIZE,
    safePage * PAGE_SIZE,
  );

  const pageHref = (p: number) => {
    const params = new URLSearchParams();
    if (month) params.set("month", month);
    if (p > 1) params.set("page", String(p));
    const query = params.toString();
    return query ? `/?${query}` : "/";
  };

  return (
    <div>
      <SiteHeader active="home" />
      <main className="mx-auto w-full max-w-5xl px-4 py-6">
        {!month && safePage === 1 ? (
          <FeaturedSlider articles={featured} />
        ) : null}
        <div className="mt-8 grid gap-8 lg:grid-cols-[minmax(0,1fr)_300px]">
          <div>
            <h1 className="text-2xl font-bold">
              {month ? `Stories from ${monthLabel(month)}` : "Latest Stories"}
            </h1>
            {pageItems.length === 0 ? (
              <p className="mt-4 text-neutral-600">
                No stories found for this month yet.
              </p>
            ) : (
              <div className="mt-4 grid gap-6 sm:grid-cols-2">
                {pageItems.map((article) => (
                  <ArticleCard key={article.slug} article={article} />
                ))}
              </div>
            )}
            {totalPages > 1 ? (
              <nav
                aria-label="Pagination"
                className="mt-8 flex items-center justify-center gap-2 text-sm"
              >
                {safePage > 1 ? (
                  <Link
                    href={pageHref(safePage - 1)}
                    className="rounded border border-neutral-300 px-3 py-2"
                  >
                    ← Newer
                  </Link>
                ) : null}
                {Array.from({ length: totalPages }, (_, i) => i + 1).map(
                  (p) => (
                    <Link
                      key={p}
                      href={pageHref(p)}
                      aria-current={p === safePage ? "page" : undefined}
                      className={`rounded border px-3 py-2 ${
                        p === safePage
                          ? "border-black bg-black font-bold text-white"
                          : "border-neutral-300"
                      }`}
                    >
                      {p}
                    </Link>
                  ),
                )}
                {safePage < totalPages ? (
                  <Link
                    href={pageHref(safePage + 1)}
                    className="rounded border border-neutral-300 px-3 py-2"
                  >
                    Older →
                  </Link>
                ) : null}
              </nav>
            ) : null}
          </div>
          <HomeSidebar />
        </div>
      </main>
      <SiteFooter />
    </div>
  );
}
