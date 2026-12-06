import type { Metadata } from "next";

import { CANONICAL_LANDING_SITE_URL } from "@/lib/site";

export const metadata: Metadata = {
  title: "About",
  description: "What StoryBuzz is and what we publish.",
  alternates: { canonical: `${CANONICAL_LANDING_SITE_URL}/about` },
  openGraph: {
    title: "About | StoryBuzz",
    description: "What StoryBuzz is and what we publish.",
    url: `${CANONICAL_LANDING_SITE_URL}/about`,
    type: "website",
    siteName: "StoryBuzz",
  },
};

export default function AboutPage() {
  return (
    <article className="mt-8 space-y-5 text-sm leading-7 text-white/70">
      <h1 className="text-3xl font-bold tracking-tight text-white">
        About StoryBuzz
      </h1>
      <p>
        StoryBuzz publishes curious stories, entertainment explainers,
        lifestyle ideas, and viral facts worth sharing. Our aim is simple:
        short, clear reads that are interesting and honest, with headlines
        that match what the article actually says.
      </p>
      <p>
        Our articles are general information and entertainment only. They
        are not medical, financial, or professional advice, and they do
        not replace a qualified professional for your own situation.
      </p>
      <p>
        This website is meant to be visited and shared as{" "}
        <strong className="font-semibold text-white">StoryBuzz itself</strong>.
        It is not a login form, payment page, file download, open redirect,
        or public URL-shortening service.
      </p>
    </article>
  );
}
