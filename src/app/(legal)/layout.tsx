import type { Metadata } from "next";
import type { ReactNode } from "react";

import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";

export const metadata: Metadata = {
  robots: { index: true, follow: true },
};

export default function LegalLayout({ children }: { children: ReactNode }) {
  return (
    <div >
      <SiteHeader />
      <main className="mx-auto w-full max-w-2xl px-4 pb-10">
        {children}
      </main>
      <SiteFooter />
    </div>
  );
}
