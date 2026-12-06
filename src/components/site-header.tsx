import Link from "next/link";

import { categories } from "@/lib/articles";

type SiteHeaderProps = {
  active?: string;
  dark?: boolean;
  watchHref?: string;
};

export function SiteHeader({}: SiteHeaderProps) {
  return (
    <header>
      <div className="mx-auto w-full max-w-2xl px-4 py-4">
        <Link href="/" className="text-2xl font-bold text-black no-underline">
          StoryBuzz
        </Link>
        <nav aria-label="Categories" className="mt-2 text-sm">
          <Link href="/">Home</Link>
          {categories.map((c) => (
            <span key={c.slug}>
              {" | "}
              <Link href={`/category/${c.slug}`}>{c.name}</Link>
            </span>
          ))}
        </nav>
      </div>
      <hr />
    </header>
  );
}
