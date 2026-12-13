import type { Metadata } from "next";
import Link from "next/link";

import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { getRequestSiteUrl } from "@/lib/site";

export async function generateMetadata(): Promise<Metadata> {
  const siteUrl = await getRequestSiteUrl();
  const title = "Adults-Only Notice | StoryBuzz";
  const description =
    "Dating and romance stories on StoryBuzz are written for adult readers aged 18 and over.";
  return {
    title,
    description,
    alternates: { canonical: `${siteUrl}/adults-only` },
    openGraph: {
      title,
      description,
      url: `${siteUrl}/adults-only`,
      type: "website",
      siteName: "StoryBuzz",
      locale: "en_US",
    },
    twitter: {
      card: "summary",
      title,
      description,
    },
  };
}

export default function AdultsOnlyPage() {
  return (
    <div>
      <SiteHeader />
      <main className="mx-auto w-full max-w-2xl px-4">
        <article className="py-4">
          <h1 className="text-3xl font-bold leading-tight">
            Adults-Only Notice
          </h1>
          <div className="mt-4 space-y-4 text-[17px] leading-8">
            <p>
              StoryBuzz publishes dating, romance and relationship stories
              written for adult readers aged 18 and over. If you are under
              18, please do not read the dating and romance articles on this
              site.
            </p>
            <p>
              The dating articles discuss adult relationships, attraction and
              intimacy in plain, non-explicit language. They contain no
              explicit photos, videos or graphic sexual content, and they do
              not ask readers for personal information.
            </p>
            <p>
              If you came here from a social media story, what you read on
              this site is what the story linked to: the same headline, the
              same article, and no surprise redirect. Advertising shown on
              this site is provided by our ad partner and is separate from
              our articles.
            </p>
            <p>
              Questions about this notice can be sent through our{" "}
              <Link href="/contact">contact page</Link>.
            </p>
          </div>
        </article>
      </main>
      <SiteFooter />
    </div>
  );
}
