import Link from "next/link";

import { categories } from "@/lib/articles";

const legalLinks = [
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
  { href: "/privacy", label: "Privacy" },
  { href: "/terms", label: "Terms" },
] as const;

type SiteFooterProps = {
  compact?: boolean;
};

export function SiteFooter({ compact = false }: SiteFooterProps) {
  const year = new Date().getFullYear();

  if (compact) {
    return (
      <p className="text-[11px] text-[#666666]">
        <span>© {year} StoryBuzz</span>
        {legalLinks.map((link) => (
          <span key={link.href}>
            <span className="mx-2" aria-hidden="true">
              ·
            </span>
            <Link href={link.href} className="hover:underline">
              {link.label}
            </Link>
          </span>
        ))}
      </p>
    );
  }

  return (
    <footer className="mt-12 border-t border-[#e5e5e5] bg-white">
      <div className="mx-auto w-full max-w-5xl px-4 py-8 text-center text-sm text-[#666666]">
        <p className="text-lg font-bold text-[#1a1a1a]">
          Story<span className="text-[#d32f2f]">Buzz</span>
        </p>
        <nav
          aria-label="Categories"
          className="mt-4 flex flex-wrap justify-center gap-x-5 gap-y-2 font-semibold text-[#1a1a1a]"
        >
          {categories.map((c) => (
            <Link
              key={c.slug}
              href={`/category/${c.slug}`}
              className="hover:text-[#d32f2f]"
            >
              {c.name}
            </Link>
          ))}
        </nav>
        <nav
          aria-label="Legal"
          className="mt-3 flex flex-wrap justify-center gap-x-5 gap-y-2"
        >
          {legalLinks.map((link) => (
            <Link key={link.href} href={link.href} className="hover:underline">
              {link.label}
            </Link>
          ))}
        </nav>
        <p className="mt-5">© {year} StoryBuzz. All rights reserved.</p>
        <p className="mt-1">
          Articles are general information, not medical advice.
        </p>
      </div>
    </footer>
  );
}
