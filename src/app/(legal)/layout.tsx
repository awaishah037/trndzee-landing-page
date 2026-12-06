import type { Metadata } from "next";
import type { ReactNode } from "react";

import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";

export const metadata: Metadata = {
  robots: { index: true, follow: true },
};

export default function LegalLayout({ children }: { children: ReactNode }) {
  return (
    <div className="flex min-h-screen flex-col bg-white text-[#1a1a1a]">
      <SiteHeader />
      <main className="legal-simple mx-auto w-full max-w-3xl flex-1 px-4 pb-10">
        {children}
      </main>
      <SiteFooter />
    </div>
  );
}
