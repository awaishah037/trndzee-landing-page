import Link from "next/link";

import { formatDate, type Article } from "@/lib/articles";

export function ArticleCard({ article }: { article: Article }) {
  return (
    <article className="group overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--surface)] shadow-sm transition-shadow hover:shadow-md">
      <Link href={`/story/${article.slug}`} className="block">
        {/* Original generated artwork for this story */}
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={`/images/${article.slug}.svg`}
          alt={`${article.category} story artwork`}
          width={1200}
          height={675}
          loading="lazy"
          className="aspect-[16/9] w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
        />
        <div className="p-5">
          <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-red-600">
            {article.category}
          </p>
          <h3 className="mt-2 text-lg font-bold leading-snug tracking-tight text-[var(--ink)] group-hover:underline">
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
