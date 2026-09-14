"use client";

import { Gauge, House, List, PlayCircle, X } from "@phosphor-icons/react";
import Image from "next/image";
import Link from "next/link";
import { useState } from "react";

import { useAdminSession } from "@/hooks/use-admin-session";
import { getVideosSiteHref } from "@/lib/site";

type SiteHeaderProps = {
  active?: "home" | "reels" | "explore" | "admin";
  dark?: boolean;
  watchHref?: string;
};

export function SiteHeader({
  active,
  dark = false,
  watchHref = getVideosSiteHref("/"),
}: SiteHeaderProps) {
  const isAdmin = useAdminSession();
  const [menuOpen, setMenuOpen] = useState(false);
  const links = [
    { href: "/", label: "Home", key: "home", external: false },
    { href: watchHref, label: "Watch Now", key: "reels", external: true },
  ] as const;

  return (
    <header className={`sticky top-0 z-50 border-b backdrop-blur-lg ${dark ? "border-white/10 bg-[#101110]/95 text-white" : "border-black/10 bg-[var(--background)]/95"}`}>
      <div className="mx-auto flex h-[68px] w-full max-w-[1400px] items-center justify-between px-5 sm:h-[72px] sm:px-8 lg:px-12">
        <Link href="/" className="relative block h-11 w-[118px] shrink-0 opacity-95 transition-opacity hover:opacity-70 sm:w-[178px]" aria-label="trendzee home"><Image src={dark ? "/brand/trendzee-logo-white.png" : "/brand/trendzee-logo-transparent.png"} alt="trendzee" fill priority sizes="(max-width: 640px) 118px, 178px" className="object-contain object-left" /></Link>
        <nav className="hidden items-center gap-9 text-[15px] font-semibold md:flex" aria-label="Primary navigation">
          {links.filter((link) => active !== "admin" || link.key !== "reels").map((link) => {
            const className = `border-b-2 py-2 transition-colors ${active === link.key ? "border-[var(--lime)]" : "border-transparent hover:border-[var(--border-strong)]"}`;
            return link.external ? (
              <a key={link.label} href={link.href} className={className}>{link.label}</a>
            ) : (
              <Link key={link.label} href={link.href} className={className}>{link.label}</Link>
            );
          })}
          {isAdmin ? <Link href="/admin" className={`inline-flex items-center gap-2 border-b-2 py-2 transition-colors ${active === "admin" ? "border-[var(--lime)]" : "border-transparent hover:border-[var(--border-strong)]"}`}><Gauge size={18} weight={active === "admin" ? "fill" : "bold"} />Dashboard</Link> : null}
        </nav>
        <div className="flex items-center gap-3">
          <a href={watchHref} className="inline-flex items-center justify-center rounded-md border border-[var(--ink)] bg-[var(--lime)] px-3 py-2 text-[11px] font-bold text-[var(--ink)] transition-colors hover:bg-[var(--peach)] sm:px-5 sm:py-2.5 sm:text-sm">Watch Now</a>
          <button type="button" onClick={() => setMenuOpen((open) => !open)} aria-expanded={menuOpen} aria-controls="mobile-menu" aria-label={menuOpen ? "Close menu" : "Open menu"} className={`grid size-10 place-items-center rounded-[7px] border md:hidden ${dark ? "border-white/30 text-white" : "border-[var(--ink)] text-[var(--ink)]"}`}>
            {menuOpen ? <X size={22} weight="bold" /> : <List size={23} weight="bold" />}
          </button>
        </div>
      </div>
      {menuOpen ? (
        <nav id="mobile-menu" aria-label="Mobile navigation" className={`border-t px-5 py-4 md:hidden ${dark ? "border-white/10 bg-[#101110]" : "border-black/10 bg-[var(--background)]"}`}>
          <div className="mx-auto grid max-w-[1400px] gap-2">
            <Link href="/" onClick={() => setMenuOpen(false)} className={`flex items-center gap-3 rounded-[8px] px-4 py-3 text-sm font-bold ${active === "home" ? "bg-[var(--ink)] text-[var(--lime)]" : "hover:bg-black/5"}`}><House size={20} weight={active === "home" ? "fill" : "bold"} />Home</Link>
            {active !== "admin" ? <a href={watchHref} onClick={() => setMenuOpen(false)} className={`flex items-center gap-3 rounded-[8px] px-4 py-3 text-sm font-bold ${active === "reels" ? "bg-[var(--ink)] text-[var(--lime)]" : "hover:bg-black/5"}`}><PlayCircle size={20} weight={active === "reels" ? "fill" : "bold"} />Watch Now</a> : null}
            {isAdmin ? <Link href="/admin" onClick={() => setMenuOpen(false)} className={`flex items-center gap-3 rounded-[8px] px-4 py-3 text-sm font-bold ${active === "admin" ? "bg-[var(--ink)] text-[var(--lime)]" : "hover:bg-black/5"}`}><Gauge size={20} weight={active === "admin" ? "fill" : "bold"} />Dashboard</Link> : null}
          </div>
        </nav>
      ) : null}
    </header>
  );
}
