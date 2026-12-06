import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";

import { AdSlot } from "@/components/ad-slot";
import { ArticleCard } from "@/components/article-card";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import {
  articles,
  categorySlug,
  formatDate,
  getArticle,
  relatedArticles,
} from "@/lib/articles";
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
  const image = `${CANONICAL_LANDING_SITE_URL}/story/${article.slug}/opengraph-image`;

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
      images: [{ url: image, width: 1200, height: 630, alt: article.title }],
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
    return <h2 className="pt-3 text-xl font-bold">{text.slice(3)}</h2>;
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
    <div className="flex min-h-screen flex-col bg-white text-[#1a1a1a]">
      <SiteHeader active={categorySlug(article.category)} />
      <main className="mx-auto w-full max-w-5xl flex-1 px-4 pb-16">
        <div className="xl:grid xl:grid-cols-[minmax(0,44rem)_160px] xl:justify-center xl:gap-8">
          <article className="py-6">
            <p className="text-xs font-bold uppercase tracking-wide text-[#d32f2f]">
              <Link href={`/category/${categorySlug(article.category)}`}>
                {article.category}
              </Link>
            </p>
            <h1 className="mt-3 text-3xl font-bold leading-tight">
              {article.title}
            </h1>
            <p className="mt-3 text-sm text-[#666666]">
              By {article.author} · {formatDate(article.publishedAt)} ·{" "}
              {article.readMinutes} min read
            </p>

            {/* Original generated artwork for this story */}
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={`/images/${article.slug}.svg`}
              alt={`${article.category} story artwork`}
              width={1200}
              height={675}
              className="mt-5 aspect-[16/9] w-full object-cover"
            />

            <AdSlot slot="banner728x90" />

            <div className="mt-5 space-y-5 text-[17px] leading-8">
              {firstPart.map((paragraph) => (
                <BodyBlock key={paragraph.slice(0, 40)} text={paragraph} />
              ))}
            </div>

            <AdSlot slot="nativeBanner" />

            <div className="space-y-5 text-[17px] leading-8">
              {secondPart.map((paragraph) => (
                <BodyBlock key={paragraph.slice(0, 40)} text={paragraph} />
              ))}
            </div>

            <AdSlot slot="banner300x250" />

            <div className="space-y-5 text-[17px] leading-8">
              {restPart.map((paragraph) => (
                <BodyBlock key={paragraph.slice(0, 40)} text={paragraph} />
              ))}
            </div>

            {article.health ? (
              <aside className="mt-8 border border-[#e5e5e5] bg-[#f9f9f9] p-4 text-sm leading-6 text-[#666666]">
                <p className="font-bold text-[#1a1a1a]">Please note</p>
                <p className="mt-1">
                  This article is general information, not medical advice.
                  If you have a health or skin concern, please see a
                  qualified professional for advice about your own
                  situation.
                </p>
              </aside>
            ) : null}

            <AdSlot slot="banner468x60" />
          </article>

          <aside aria-label="Advertisement" className="hidden xl:block">
            <div className="py-6">
              <AdSlot slot="banner160x600" />
              <div className="sticky top-6 mt-6">
                <AdSlot slot="banner160x300" />
              </div>
            </div>
          </aside>
        </div>

        <section aria-label="Related articles" className="border-t border-[#e5e5e5] pt-6">
          <h2 className="text-xl font-bold">Related Articles</h2>
          <div className="mt-4 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {related.map((item) => (
              <ArticleCard key={item.slug} article={item} />
            ))}
          </div>
        </section>
      </main>

      {/* Mobile sticky bottom banner */}
      <div className="fixed inset-x-0 bottom-0 z-40 flex justify-center bg-white/95 py-1 sm:hidden">
        <AdSlot slot="banner320x50" />
      </div>

      <SiteFooter />
    </div>
  );
}
