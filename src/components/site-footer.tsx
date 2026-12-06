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
        <span>© {year} Trendzee</span>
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
          <p className="text-xl font-bold tracking-tight">Trendzee</p>
          <p className="mt-3 max-w-xs text-sm leading-6 text-white/60">
            Clear, practical stories about tooth care, dental health, and
            keeping your smile at its best.
          </p>
        </div>
        <nav aria-label="Categories">
          <p className="text-xs font-bold uppercase tracking-[0.18em] text-white/45">
            Categories
          </p>
          <ul className="mt-4 space-y-2 text-sm font-semibold">
            {categories.map((c) => (
              <li key={c.slug}>
                <Link href={`/category/${c.slug}`} className="hover:text-[var(--lime)]">
                  {c.name}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <nav aria-label="Legal">
          <p className="text-xs font-bold uppercase tracking-[0.18em] text-white/45">
            Trendzee
          </p>
          <ul className="mt-4 space-y-2 text-sm font-semibold">
            {legalLinks.map((link) => (
              <li key={link.href}>
                <Link href={link.href} className="hover:text-[var(--lime)]">
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>
      <div className="border-t border-white/10 py-5 text-center text-xs text-white/45">
        <p>© {year} Trendzee. All rights reserved.</p>
        <p className="mt-1">
          Articles are general information, not medical or dental advice.
        </p>
      </div>
    </footer>
  );
}
