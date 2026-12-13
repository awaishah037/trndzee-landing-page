import Link from "next/link";

import type { Article } from "@/lib/articles";
import { categorySlug, formatDate } from "@/lib/articles";

/**
 * Grid card for the homepage: one generic thumbnail tile (gradient +
 * emoji, no photo — articles stay text-only inside), title, date and a
 * short excerpt.
 */
export function ArticleCard({ article }: { article: Article }) {
  return (
    <article className="flex flex-col overflow-hidden rounded-lg border border-neutral-200 bg-white">
      <Link
        href={`/story/${article.slug}`}
        className="block"
        aria-label={article.title}
      >
        <div
          className={`flex h-40 items-center justify-center bg-gradient-to-br ${article.gradient}`}
        >
          <span aria-hidden="true" className="text-5xl">
            {article.emoji}
          </span>
        </div>
      </Link>
      <div className="flex flex-1 flex-col p-4">
        <p className="text-xs font-semibold uppercase tracking-wide">
          <Link href={`/category/${categorySlug(article.category)}`}>
            {article.category}
          </Link>
        </p>
        <h2 className="mt-1 text-lg font-bold leading-snug">
          <Link
            href={`/story/${article.slug}`}
            className="text-black no-underline hover:underline"
          >
            {article.title}
          </Link>
        </h2>
        <p className="mt-1 text-xs text-neutral-500">
          {formatDate(article.publishedAt)} · {article.readMinutes} min read
        </p>
        <p className="mt-2 text-sm leading-6 text-neutral-700">
          {article.excerpt}
        </p>
        <p className="mt-auto pt-3 text-sm font-semibold">
          <Link href={`/story/${article.slug}`}>Read more →</Link>
        </p>
      </div>
    </article>
  );
}
