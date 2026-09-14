import { Circle, Play } from "@phosphor-icons/react/ssr";
import type { Metadata } from "next";

import { SiteFooter } from "@/components/site-footer";
import { getVideoSubdomainUrl } from "@/lib/site-settings";

export const metadata: Metadata = {
  title: "Trending Videos",
  description: "Watch the latest trending videos on trendzee.",
  alternates: { canonical: "/" },
  openGraph: {
    title: "Trending Videos",
    description: "Watch the latest trending videos on trendzee.",
    url: "/",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Trending Videos",
    description: "Watch the latest trending videos on trendzee.",
  },
};

export const dynamic = "force-dynamic";

export default async function HomePage() {
  const videoSubdomainUrl = await getVideoSubdomainUrl();
  return (
    <main className="relative flex min-h-[100svh] flex-col bg-[var(--ink)] px-5 text-[var(--background)]">
      <div className="absolute right-4 top-4 z-20 inline-flex items-center gap-2 text-[10px] font-bold uppercase tracking-[0.2em] text-white/70 sm:right-6 sm:top-6">
        <Circle size={8} weight="fill" className="text-[var(--lime)]" />
        Live
      </div>

      <div className="flex flex-1 flex-col items-center justify-center py-16 text-center">
        <h1 className="font-[family-name:var(--font-body)] text-[clamp(2.75rem,12vw,7.5rem)] font-bold leading-[0.88] tracking-[-0.065em]">
          <span className="trending-gradient-text block">Trending</span>
          <span className="mt-[0.12em] block text-white">Videos</span>
        </h1>

        <p className="mt-5 max-w-md text-sm leading-6 text-white/55 sm:mt-6 sm:text-base">
          Browse trending categories and watch now.
        </p>

        <a
          href={videoSubdomainUrl}
          className="watch-video-cta mt-8 inline-flex min-h-14 items-center gap-3 rounded-full bg-white px-8 text-base font-bold text-black focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white sm:mt-10 sm:min-h-16 sm:gap-4 sm:px-10 sm:text-xl"
        >
          <span className="relative z-[1] grid size-9 place-items-center rounded-full bg-[var(--lime)] text-[var(--ink)] sm:size-10">
            <Play size={18} weight="fill" />
          </span>
          <span className="relative z-[1]">Watch Now</span>
        </a>
      </div>

      <div className="pb-5 pt-2 text-center">
        <SiteFooter compact />
      </div>
    </main>
  );
}
