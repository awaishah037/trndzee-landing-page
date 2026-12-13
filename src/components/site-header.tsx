import Link from "next/link";

import { categories } from "@/lib/articles";

type SiteHeaderProps = {
  active?: string;
  dark?: boolean;
  watchHref?: string;
};

export function SiteHeader({ active }: SiteHeaderProps) {
  const linkClass = (isActive: boolean) =>
    isActive ? "font-bold text-black" : "text-neutral-700";

  return (
    <header className="border-b border-neutral-200 bg-white">
      <div className="mx-auto w-full max-w-5xl px-4 py-6 text-center">
        <Link
          href="/"
          className="text-4xl font-extrabold tracking-tight text-black no-underline"
        >
          StoryBuzz
        </Link>
        <nav
          aria-label="Site"
          className="mt-4 flex flex-wrap items-center justify-center gap-x-4 gap-y-2 text-sm"
        >
          {categories.map((c) => (
            <Link
              key={c.slug}
              href={`/category/${c.slug}`}
              className={linkClass(active === c.slug)}
            >
              {c.name}
            </Link>
          ))}
        </nav>
      </div>
    </header>
  );
}
