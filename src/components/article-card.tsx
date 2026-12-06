import Link from "next/link";

import type { Article } from "@/lib/articles";
import { articleImage } from "@/lib/article-images";

export function ArticleCard({ article }: { article: Article }) {
  return (
    <article className="py-4">
      <Link href={`/story/${article.slug}`} className="block text-black no-underline">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={articleImage(article.slug)}
          alt=""
          width={1200}
          height={675}
          loading="lazy"
          className="w-full"
        />
        {article.adult ? (
          <p className="mt-2 text-sm font-bold text-red-700">18+ ADULTS ONLY</p>
        ) : null}
        <h2 className="mt-1 text-xl font-bold leading-snug">{article.title}</h2>
      </Link>
    </article>
  );
}
