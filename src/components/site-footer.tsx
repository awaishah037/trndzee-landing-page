import Link from "next/link";

const legalLinks = [
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
  { href: "/privacy", label: "Privacy" },
  { href: "/terms", label: "Terms" },
  { href: "/adults-only", label: "Adults Only" },
] as const;

type SiteFooterProps = {
  compact?: boolean;
};

export function SiteFooter({}: SiteFooterProps) {
  const year = new Date().getFullYear();
  return (
    <footer className="mt-10">
      <hr />
      <div className="mx-auto w-full max-w-2xl px-4 py-4 text-sm">
        <p>
          {legalLinks.map((link, i) => (
            <span key={link.href}>
              {i > 0 ? " | " : null}
              <Link href={link.href}>{link.label}</Link>
            </span>
          ))}
        </p>
        <p className="mt-2">© {year} StoryBuzz</p>
      </div>
    </footer>
  );
}
