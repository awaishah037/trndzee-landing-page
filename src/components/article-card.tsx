import Link from "next/link";

import { formatDate, type Article } from "@/lib/articles";

export function ArticleCard({ article }: { article: Article }) {
  return (
    <article className="group overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--surface)] shadow-sm transition-shadow hover:shadow-md">
      <Link href={`/story/${article.slug}`} className="block">
        <div
          className={`flex h-40 items-end bg-gradient-to-br p-4 ${article.gradient}`}
          aria-hidden="true"
        >
          <span className="rounded-full bg-white/90 px-3 py-1 text-[11px] font-bold uppercase tracking-[0.14em] text-[var(--ink)]">
            {article.category}
          </span>
        </div>
        <div className="p-5">
          <h3 className="text-lg font-bold leading-snug tracking-tight text-[var(--ink)] group-hover:underline">
            {article.title}
          </h3>
          <p className="mt-2 line-clamp-3 text-sm leading-6 text-[var(--muted)]">
            {article.excerpt}
          </p>
          <p className="mt-4 text-xs font-semibold uppercase tracking-wide text-[var(--muted)]">
            {formatDate(article.publishedAt)} · {article.readMinutes} min read
          </p>
        </div>
      </Link>
    </article>
  );
}
