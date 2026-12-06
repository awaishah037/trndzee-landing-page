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
      <p className="text-[11px] text-white/55">
        <span>© {year} StoryBuzz</span>
        {legalLinks.map((link) => (
          <span key={link.href}>
            <span className="mx-2" aria-hidden="true">
              ·
            </span>
            <Link href={link.href} className="hover:text-white/85">
              {link.label}
            </Link>
          </span>
        ))}
      </p>
    );
  }

  return (
    <footer className="mt-20 bg-[var(--ink)] text-white">
      <div className="mx-auto grid w-full max-w-6xl gap-10 px-5 py-12 sm:px-8 md:grid-cols-3">
        <div>
          <p className="text-xl font-extrabold tracking-tight">
            🔥 Story<span className="text-red-500">Buzz</span>
          </p>
          <p className="mt-3 max-w-xs text-sm leading-6 text-white/60">
            Curious stories, entertainment, lifestyle ideas, and viral
            facts worth sharing.
          </p>
        </div>
        <nav aria-label="Categories">
          <p className="text-xs font-bold uppercase tracking-[0.18em] text-white/45">
            Categories
          </p>
          <ul className="mt-4 space-y-2 text-sm font-semibold">
            {categories.map((c) => (
              <li key={c.slug}>
                <Link href={`/category/${c.slug}`} className="hover:text-red-400">
                  {c.name}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <nav aria-label="Legal">
          <p className="text-xs font-bold uppercase tracking-[0.18em] text-white/45">
            StoryBuzz
          </p>
          <ul className="mt-4 space-y-2 text-sm font-semibold">
            {legalLinks.map((link) => (
              <li key={link.href}>
                <Link href={link.href} className="hover:text-red-400">
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>
      <div className="border-t border-white/10 py-5 text-center text-xs text-white/45">
        <p>© {year} StoryBuzz. All rights reserved.</p>
        <p className="mt-1">
          Articles are general information, not medical advice.
        </p>
      </div>
    </footer>
  );
}
