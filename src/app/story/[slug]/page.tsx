import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";

import { AdSlot } from "@/components/ad-slot";
import { adConfig } from "@/lib/ad-config";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { articles, getArticle, relatedArticles } from "@/lib/articles";
import { getRequestSiteUrl } from "@/lib/site";

type StoryPageProps = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return articles.map((a) => ({ slug: a.slug }));
}

export async function generateMetadata({
  params,
}: StoryPageProps): Promise<Metadata> {
  const { slug } = await params;
  const article = getArticle(slug);
  if (!article) {
    return { title: "Story not found" };
  }

  const siteUrl = await getRequestSiteUrl();
  const url = `${siteUrl}/story/${article.slug}`;
  const ogImage = article.ogImage ? `${siteUrl}${article.ogImage}` : undefined;

  return {
    title: article.title,
    description: article.excerpt,
    authors: [{ name: article.author }],
    alternates: { canonical: url },
    openGraph: {
      title: article.title,
      description: article.excerpt,
      url,
      type: "article",
      siteName: "StoryBuzz",
      locale: "en_US",
      publishedTime: article.publishedAt,
      authors: [article.author],
      section: article.category,
      ...(ogImage
        ? { images: [{ url: ogImage, width: 720, height: 834, type: "image/jpeg" }] }
        : {}),
    },
    twitter: {
      card: "summary_large_image",
      title: article.title,
      description: article.excerpt,
      ...(ogImage ? { images: [ogImage] } : {}),
    },
  };
}

function BodyBlock({ text }: { text: string }) {
  if (text.startsWith("## ")) {
    return <h2 className="pt-2 text-xl font-bold">{text.slice(3)}</h2>;
  }
  return <p>{text}</p>;
}

export default async function StoryPage({ params }: StoryPageProps) {
  const { slug } = await params;
  const article = getArticle(slug);
  if (!article) {
    notFound();
  }

  const related = relatedArticles(article);
  const firstPart = article.body.slice(0, 3);
  const secondPart = article.body.slice(3, 6);
  const restPart = article.body.slice(6);

  return (
    <div>
      <SiteHeader />
      <main className="mx-auto w-full max-w-2xl px-4 pb-16">
        <div className="xl:grid xl:grid-cols-[minmax(0,42rem)_160px] xl:justify-center xl:gap-8">
          <article className="py-4">
            <h1 className="text-3xl font-bold leading-tight">{article.title}</h1>

            <AdSlot slot="banner728x90" />

            <div className="mt-4 space-y-4 text-[17px] leading-8">
              {firstPart.map((paragraph) => (
                <BodyBlock key={paragraph.slice(0, 40)} text={paragraph} />
              ))}
            </div>

            <AdSlot slot="nativeBanner" />

            <div className="space-y-4 text-[17px] leading-8">
              {secondPart.map((paragraph) => (
                <BodyBlock key={paragraph.slice(0, 40)} text={paragraph} />
              ))}
            </div>

            <AdSlot slot="banner300x250" />

            <div className="space-y-4 text-[17px] leading-8">
              {restPart.map((paragraph) => (
                <BodyBlock key={paragraph.slice(0, 40)} text={paragraph} />
              ))}
            </div>

            {article.health ? (
              <p className="mt-6 text-sm">
                This article is general information, not medical advice.
              </p>
            ) : null}

            <AdSlot slot="banner468x60" />
          </article>

          <aside aria-label="Advertisement" className="block">
            <div className="py-4">
              <AdSlot slot="banner160x600" />
              <div className="sticky top-4 mt-4">
                <AdSlot slot="banner160x300" />
              </div>
            </div>
          </aside>
        </div>

        <hr />
        <h2 className="mt-4 text-xl font-bold">More Stories</h2>
        <ul className="mt-2 list-disc space-y-2 pl-5">
          {related.map((item) => (
            <li key={item.slug}>
              <Link href={`/story/${item.slug}`}>{item.title}</Link>
            </li>
          ))}
        </ul>
      </main>

      <div className="flex justify-center bg-white">
        <AdSlot slot="banner320x50" />
      </div>

      {/* Social Bar lives only on article pages — no ads on the homepage. */}
      <script data-cfasync="false" src={adConfig.socialBar.src} />

      <SiteFooter />
    </div>
  );
}
