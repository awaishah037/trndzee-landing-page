import Link from "next/link";

import { articles, categories, formatDate } from "@/lib/articles";

/** Homepage sidebar: search, recent posts, archives, categories. */
export function HomeSidebar() {
  const sorted = [...articles].sort((a, b) =>
    b.publishedAt.localeCompare(a.publishedAt),
  );
  const recent = sorted.slice(0, 5);

  const archiveCounts = new Map<string, number>();
  for (const article of articles) {
    const key = article.publishedAt.slice(0, 7);
    archiveCounts.set(key, (archiveCounts.get(key) ?? 0) + 1);
  }
  const archives = [...archiveCounts.entries()].sort((a, b) =>
    b[0].localeCompare(a[0]),
  );

  return (
    <aside className="space-y-8">
      <section aria-label="Search">
        <h2 className="border-b border-neutral-200 pb-2 text-lg font-bold">
          Search
        </h2>
        <form action="/search" method="get" className="mt-3 flex gap-2">
          <label htmlFor="sidebar-search" className="sr-only">
            Search stories
          </label>
          <input
            id="sidebar-search"
            name="q"
            type="search"
            required
            placeholder="Search stories…"
            className="min-w-0 flex-1 rounded border border-neutral-300 px-3 py-2 text-sm"
          />
          <button
            type="submit"
            className="rounded bg-black px-3 py-2 text-sm font-semibold text-white"
          >
            Search
          </button>
        </form>
      </section>

      <section aria-label="Recent posts">
        <h2 className="border-b border-neutral-200 pb-2 text-lg font-bold">
          Recent Posts
        </h2>
        <ul className="mt-3 space-y-3">
          {recent.map((article) => (
            <li key={article.slug}>
              <Link
                href={`/story/${article.slug}`}
                className="text-sm font-semibold leading-snug text-black no-underline hover:underline"
              >
                {article.title}
              </Link>
              <p className="text-xs text-neutral-500">
                {formatDate(article.publishedAt)}
              </p>
            </li>
          ))}
        </ul>
      </section>

      <section aria-label="Archives">
        <h2 className="border-b border-neutral-200 pb-2 text-lg font-bold">
          Archives
        </h2>
        <ul className="mt-3 space-y-2 text-sm">
          {archives.map(([key, count]) => (
            <li key={key}>
              <Link href={`/?month=${key}`}>
                {new Date(`${key}-01T00:00:00Z`).toLocaleDateString("en-US", {
                  month: "long",
                  year: "numeric",
                  timeZone: "UTC",
                })}{" "}
                ({count})
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <section aria-label="Categories">
        <h2 className="border-b border-neutral-200 pb-2 text-lg font-bold">
          Categories
        </h2>
        <ul className="mt-3 space-y-2 text-sm">
          {categories.map((category) => {
            const count = articles.filter(
              (a) => a.category === category.name,
            ).length;
            return (
              <li key={category.slug}>
                <Link href={`/category/${category.slug}`}>
                  {category.name} ({count})
                </Link>
              </li>
            );
          })}
        </ul>
      </section>
    </aside>
  );
}
