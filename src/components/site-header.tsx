import Link from "next/link";

import { categories } from "@/lib/articles";

type SiteHeaderProps = {
  active?: string;
  dark?: boolean;
  watchHref?: string;
};

export function SiteHeader({ active }: SiteHeaderProps) {
  const links = [
    { href: "/", label: "Home", key: "home" },
    ...categories.map((c) => ({
      href: `/category/${c.slug}`,
      label: c.name,
      key: c.slug,
    })),
  ];

  return (
    <header className="border-b border-[#e5e5e5] bg-white">
      <div className="mx-auto w-full max-w-5xl px-4">
        <div className="py-4 text-center sm:text-left">
          <Link href="/" className="text-3xl font-bold text-[#1a1a1a]">
            Story<span className="text-[#d32f2f]">Buzz</span>
          </Link>
          <p className="mt-1 text-sm text-[#666666]">
            Interesting stories, entertainment, lifestyle and viral facts
          </p>
        </div>
        <nav
          aria-label="Categories"
          className="flex flex-wrap justify-center gap-x-6 gap-y-2 border-t border-[#e5e5e5] py-3 text-[15px] font-semibold sm:justify-start"
        >
          {links.map((link) => (
            <Link
              key={link.key}
              href={link.href}
              className={
                active === link.key
                  ? "text-[#d32f2f]"
                  : "text-[#1a1a1a] hover:text-[#d32f2f]"
              }
            >
              {link.label}
            </Link>
          ))}
        </nav>
      </div>
    </header>
  );
}
