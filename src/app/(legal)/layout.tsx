import type { Metadata } from "next";
import Link from "next/link";
import type { ReactNode } from "react";

import { SiteFooter } from "@/components/site-footer";

export const metadata: Metadata = {
  robots: { index: true, follow: true },
};

export default function LegalLayout({ children }: { children: ReactNode }) {
  return (
    <main className="min-h-screen bg-[#101110] px-5 pb-16 pt-10 text-white sm:px-8">
      <div className="mx-auto w-full max-w-2xl">
        <Link
          href="/"
          className="text-xs font-semibold uppercase tracking-[0.18em] text-white/45 hover:text-white/80"
        >
          🔥 StoryBuzz
        </Link>
        {children}
        <SiteFooter />
      </div>
    </main>
  );
}
