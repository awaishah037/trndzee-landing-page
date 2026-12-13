import Link from "next/link";

import type { Article } from "@/lib/articles";

export function ArticleCard({ article }: { article: Article }) {
  return (
    <article className="py-4">
      <Link href={`/story/${article.slug}`} className="block text-black no-underline">
        <h2 className="mt-1 text-xl font-bold leading-snug">{article.title}</h2>
      </Link>
    </article>
  );
}
