import Link from "next/link";

const links = [
  { href: "/about", label: "About" },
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
        <span>© {year} trendzee</span>
        <span className="mx-2" aria-hidden="true">
          ·
        </span>
        {links.map((link, index) => (
          <span key={link.href}>
            {index > 0 ? (
              <span className="mx-2" aria-hidden="true">
                ·
              </span>
            ) : null}
            <Link href={link.href} className="hover:text-white/85">
              {link.label}
            </Link>
          </span>
        ))}
      </p>
    );
  }

  return (
    <footer className="mt-20 border-t border-white/10 py-6 text-center text-xs text-white/40">
      <p>© {year} trendzee. All rights reserved.</p>
      <nav className="mt-2 flex items-center justify-center gap-3" aria-label="Legal">
        {links.map((link) => (
          <Link key={link.href} href={link.href} className="hover:text-white/70">
            {link.label}
          </Link>
        ))}
      </nav>
    </footer>
  );
}
