import type { Metadata } from "next";

import { CANONICAL_LANDING_SITE_URL } from "@/lib/site";

export const metadata: Metadata = {
  title: "About",
  description: "What Trendzee is and what we publish.",
  alternates: { canonical: `${CANONICAL_LANDING_SITE_URL}/about` },
  openGraph: {
    title: "About | Trendzee",
    description: "What Trendzee is and what we publish.",
    url: `${CANONICAL_LANDING_SITE_URL}/about`,
    type: "website",
    siteName: "Trendzee",
  },
};

export default function AboutPage() {
  return (
    <article className="mt-8 space-y-5 text-sm leading-7 text-white/70">
      <h1 className="text-3xl font-bold tracking-tight text-white">
        About Trendzee
      </h1>
      <p>
        Trendzee publishes clear, practical articles about tooth care,
        dental tips, smile care, and oral health. Our aim is simple guidance
        that helps readers look after their teeth and gums every day.
      </p>
      <p>
        Our articles are general information only. They are not medical or
        dental advice, and they do not replace a visit to a qualified
        dentist who can examine your own teeth and gums.
      </p>
      <p>
        This website is meant to be visited and shared as{" "}
        <strong className="font-semibold text-white">Trendzee itself</strong>.
        It is not a login form, payment page, file download, open redirect,
        or public URL-shortening service.
      </p>
    </article>
  );
}
