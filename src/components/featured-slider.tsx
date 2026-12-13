"use client";

import { useEffect, useState } from "react";
import Link from "next/link";

import type { Article } from "@/lib/articles";
import { formatDate } from "@/lib/articles";

/** Featured slider: the 5 latest stories, auto-advancing with controls. */
export function FeaturedSlider({ articles }: { articles: Article[] }) {
  const [index, setIndex] = useState(0);
  const count = articles.length;

  useEffect(() => {
    if (count <= 1) return;
    const timer = setInterval(
      () => setIndex((i) => (i + 1) % count),
      5000,
    );
    return () => clearInterval(timer);
  }, [count]);

  if (count === 0) return null;

  const go = (next: number) => setIndex((next + count) % count);

  return (
    <section
      aria-label="Featured stories"
      className="relative overflow-hidden rounded-lg border border-neutral-200"
    >
      <div
        className="flex transition-transform duration-500 ease-in-out"
        style={{ transform: `translateX(-${index * 100}%)` }}
      >
        {articles.map((article) => (
          <div key={article.slug} className="w-full shrink-0">
            <Link href={`/story/${article.slug}`} className="block no-underline">
              <div
                className={`flex min-h-64 flex-col justify-end bg-gradient-to-br ${article.gradient} p-6 text-white`}
              >
                <p className="text-xs font-semibold uppercase tracking-wide opacity-90">
                  Featured · {article.category}
                </p>
                <h2 className="mt-2 text-2xl font-bold leading-snug">
                  {article.title}
                </h2>
                <p className="mt-2 text-sm leading-6 opacity-90">
                  {article.excerpt}
                </p>
                <p className="mt-2 text-xs opacity-75">
                  {formatDate(article.publishedAt)} · {article.readMinutes}{" "}
                  min read
                </p>
              </div>
            </Link>
          </div>
        ))}
      </div>
      <div className="absolute inset-x-0 bottom-3 flex items-center justify-center gap-2">
        {articles.map((article, i) => (
          <button
            key={article.slug}
            type="button"
            aria-label={`Go to featured story ${i + 1}`}
            onClick={() => setIndex(i)}
            className={`h-2.5 w-2.5 rounded-full ${
              i === index ? "bg-white" : "bg-white/50"
            }`}
          />
        ))}
      </div>
      <button
        type="button"
        aria-label="Previous featured story"
        onClick={() => go(index - 1)}
        className="absolute left-2 top-1/2 -translate-y-1/2 rounded-full bg-black/40 px-3 py-1 text-lg text-white"
      >
        ‹
      </button>
      <button
        type="button"
        aria-label="Next featured story"
        onClick={() => go(index + 1)}
        className="absolute right-2 top-1/2 -translate-y-1/2 rounded-full bg-black/40 px-3 py-1 text-lg text-white"
      >
        ›
      </button>
    </section>
  );
}
