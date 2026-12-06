"use client";

import { Gauge, List, X } from "@phosphor-icons/react";
import Link from "next/link";
import { useState } from "react";

import { useAdminSession } from "@/hooks/use-admin-session";
import { categories } from "@/lib/articles";

type SiteHeaderProps = {
  active?: string;
  dark?: boolean;
  watchHref?: string;
};

export function SiteHeader({ active, dark = false }: SiteHeaderProps) {
  const isAdmin = useAdminSession();
  const [menuOpen, setMenuOpen] = useState(false);

  const links = [
    { href: "/", label: "Home", key: "home" },
    ...categories.map((c) => ({
      href: `/category/${c.slug}`,
      label: c.name,
      key: c.slug,
    })),
    { href: "/contact", label: "Contact", key: "contact" },
  ];

  return (
    <header
      className={`sticky top-0 z-50 border-b backdrop-blur-lg ${
        dark
          ? "border-white/10 bg-[#101110]/95 text-white"
          : "border-black/10 bg-[var(--background)]/95"
      }`}
    >
      <div className="mx-auto flex h-[68px] w-full max-w-6xl items-center justify-between px-5 sm:h-[72px] sm:px-8">
        <Link
          href="/"
          className="flex shrink-0 items-center gap-2 text-2xl font-extrabold tracking-tight"
          aria-label="StoryBuzz home"
        >
          <span className="grid size-10 place-items-center rounded-xl bg-red-600 text-xl">
            🔥
          </span>
          Story<span className="text-red-600">Buzz</span>
        </Link>
        <nav
          className="hidden items-center gap-6 text-[15px] font-semibold lg:flex"
          aria-label="Primary navigation"
        >
          {links.map((link) => (
            <Link
              key={link.key}
              href={link.href}
              className={`border-b-2 py-2 transition-colors ${
                active === link.key
                  ? "border-red-600"
                  : "border-transparent hover:border-[var(--border-strong)]"
              }`}
            >
              {link.label}
            </Link>
          ))}
          {isAdmin ? (
            <Link
              href="/admin"
              className="inline-flex items-center gap-2 border-b-2 border-transparent py-2 transition-colors hover:border-[var(--border-strong)]"
            >
              <Gauge size={18} weight="bold" />
              Dashboard
            </Link>
          ) : null}
        </nav>
        <button
          type="button"
          onClick={() => setMenuOpen((open) => !open)}
          aria-expanded={menuOpen}
          aria-controls="mobile-menu"
          aria-label={menuOpen ? "Close menu" : "Open menu"}
          className="grid size-10 place-items-center rounded-[7px] border border-[var(--ink)] text-[var(--ink)] lg:hidden"
        >
          {menuOpen ? (
            <X size={22} weight="bold" />
          ) : (
            <List size={23} weight="bold" />
          )}
        </button>
      </div>
      {menuOpen ? (
        <nav
          id="mobile-menu"
          aria-label="Mobile navigation"
          className={`border-t px-5 py-4 lg:hidden ${
            dark
              ? "border-white/10 bg-[#101110]"
              : "border-black/10 bg-[var(--background)]"
          }`}
        >
          <div className="mx-auto grid max-w-6xl gap-2">
            {links.map((link) => (
              <Link
                key={link.key}
                href={link.href}
                onClick={() => setMenuOpen(false)}
                className={`rounded-[8px] px-4 py-3 text-sm font-bold ${
                  active === link.key
                    ? "bg-[var(--ink)] text-white"
                    : "hover:bg-black/5"
                }`}
              >
                {link.label}
              </Link>
            ))}
            {isAdmin ? (
              <Link
                href="/admin"
                onClick={() => setMenuOpen(false)}
                className="rounded-[8px] px-4 py-3 text-sm font-bold hover:bg-black/5"
              >
                Dashboard
              </Link>
            ) : null}
          </div>
        </nav>
      ) : null}
    </header>
  );
}
