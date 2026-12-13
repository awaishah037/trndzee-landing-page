import type { Metadata } from "next";
import Link from "next/link";

import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { articles } from "@/lib/articles";
import { getRequestSiteUrl } from "@/lib/site";

const title = "StoryBuzz | Dating & Romance Stories";
const description =
  "Dating, romance and relationship stories — fresh reads every day on StoryBuzz.";

export async function generateMetadata(): Promise<Metadata> {
  const siteUrl = await getRequestSiteUrl();
  return {
    title,
    description,
    alternates: { canonical: `${siteUrl}/` },
    openGraph: {
      title,
      description,
      url: `${siteUrl}/`,
      type: "website",
      siteName: "StoryBuzz",
      locale: "en_US",
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
    },
  };
}

export default function HomePage() {
  const sorted = [...articles].sort(
    (a, b) =>
      b.publishedAt.localeCompare(a.publishedAt) ||
      a.title.localeCompare(b.title),
  );
  return (
    <div>
      <SiteHeader active="home" />
      <main className="mx-auto w-full max-w-2xl px-4 py-4">
        <ul>
          {sorted.map((article) => (
            <li
              key={article.slug}
              className="border-b border-neutral-200 py-3"
            >
              <Link
                href={`/story/${article.slug}`}
                className="text-black no-underline hover:underline"
              >
                {article.title}
              </Link>
            </li>
          ))}
        </ul>
      </main>
      <SiteFooter />
    </div>
  );
}
