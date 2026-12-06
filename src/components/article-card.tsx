import Link from "next/link";

import { formatDate, type Article } from "@/lib/articles";

export function ArticleCard({ article }: { article: Article }) {
  return (
    <article className="border border-[#e5e5e5] bg-white">
      <Link href={`/story/${article.slug}`} className="block">
        {/* Original generated artwork for this story */}
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={`/images/${article.slug}.svg`}
          alt={`${article.category} story artwork`}
          width={1200}
          height={675}
          loading="lazy"
          className="aspect-[16/9] w-full object-cover"
        />
        <div className="p-4">
          <p className="text-xs font-bold uppercase tracking-wide text-[#d32f2f]">
            {article.category}
          </p>
          <h3 className="mt-2 text-lg font-bold leading-snug text-[#1a1a1a] hover:underline">
            {article.title}
          </h3>
          <p className="mt-2 line-clamp-3 text-sm leading-6 text-[#666666]">
            {article.excerpt}
          </p>
          <p className="mt-3 text-xs text-[#999999]">
            {formatDate(article.publishedAt)} · {article.readMinutes} min read
          </p>
        </div>
      </Link>
    </article>
  );
}
