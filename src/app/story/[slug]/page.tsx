import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";

import { AdSlot } from "@/components/ad-slot";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { articles, getArticle, relatedArticles } from "@/lib/articles";
import { articleImage } from "@/lib/article-images";
import { CANONICAL_LANDING_SITE_URL } from "@/lib/site";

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

  const url = `${CANONICAL_LANDING_SITE_URL}/story/${article.slug}`;
  const image = articleImage(article.slug);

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
      images: [{ url: image, width: 1200, height: 675, alt: article.title }],
    },
    twitter: {
      card: "summary_large_image",
      title: article.title,
      description: article.excerpt,
      images: [image],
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
            {article.adult ? (
              <p className="mt-2 font-bold text-red-700">
                18+ — Adult dating &amp; romance content for grown-ups only.
              </p>
            ) : null}

            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={articleImage(article.slug)}
              alt=""
              width={1200}
              height={675}
              className="mt-4 w-full"
            />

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

          <aside aria-label="Advertisement" className="hidden xl:block">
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

      <div className="fixed inset-x-0 bottom-0 flex justify-center bg-white sm:hidden">
        <AdSlot slot="banner320x50" />
      </div>

      <SiteFooter />
    </div>
  );
}
