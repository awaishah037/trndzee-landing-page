import type { Metadata } from "next";
import Link from "next/link";

import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { articles } from "@/lib/articles";

export const metadata: Metadata = {
  title: "Search",
  description: "Search stories on StoryBuzz.",
};

type SearchPageProps = {
  searchParams: Promise<{ q?: string }>;
};

export default async function SearchPage({ searchParams }: SearchPageProps) {
  const { q } = await searchParams;
  const query = (q ?? "").trim();
  const needle = query.toLowerCase();
  const results = needle
    ? articles.filter((a) =>
        `${a.title} ${a.excerpt} ${a.category}`
          .toLowerCase()
          .includes(needle),
      )
    : [];

  return (
    <div>
      <SiteHeader />
      <main className="mx-auto w-full max-w-2xl px-4 py-4">
        <h1 className="text-2xl font-bold">
          {query ? `Search results for “${query}”` : "Search stories"}
        </h1>
        {query && results.length === 0 ? (
          <p className="mt-4 text-neutral-600">
            No stories matched your search. Try another word.
          </p>
        ) : null}
        {!query ? (
          <p className="mt-4 text-neutral-600">
            Type a word in the search box to find a story.
          </p>
        ) : null}
        <ul>
          {results.map((article) => (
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
