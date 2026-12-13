import Link from "next/link";

import { categories } from "@/lib/articles";

type SiteHeaderProps = {
  active?: string;
  dark?: boolean;
  watchHref?: string;
};

const legalLinks = [
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
  { href: "/privacy", label: "Privacy" },
  { href: "/terms", label: "Terms" },
] as const;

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
        <p className="mt-1 text-sm text-neutral-500">
          Stories worth your scroll — fresh reads every day
        </p>
        <nav
          aria-label="Site"
          className="mt-4 flex flex-wrap items-center justify-center gap-x-4 gap-y-2 text-sm"
        >
          <Link href="/" className={linkClass(active === "home")}>
            Home
          </Link>
          {categories.map((c) => (
            <Link
              key={c.slug}
              href={`/category/${c.slug}`}
              className={linkClass(active === c.slug)}
            >
              {c.name}
            </Link>
          ))}
          <span aria-hidden="true" className="text-neutral-300">
            |
          </span>
          {legalLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={linkClass(active === link.href)}
            >
              {link.label}
            </Link>
          ))}
        </nav>
      </div>
    </header>
  );
}
