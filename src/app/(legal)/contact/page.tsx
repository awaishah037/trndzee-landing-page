import type { Metadata } from "next";

import { CANONICAL_LANDING_SITE_URL } from "@/lib/site";

export const metadata: Metadata = {
  title: "Contact",
  description: "How to contact Trendzee about articles, corrections, and advertising.",
  alternates: { canonical: `${CANONICAL_LANDING_SITE_URL}/contact` },
  openGraph: {
    title: "Contact | Trendzee",
    description:
      "How to contact Trendzee about articles, corrections, and advertising.",
    url: `${CANONICAL_LANDING_SITE_URL}/contact`,
    type: "website",
    siteName: "Trendzee",
  },
};

export default function ContactPage() {
  return (
    <article className="mt-8 space-y-5 text-sm leading-7 text-white/70">
      <h1 className="text-3xl font-bold tracking-tight text-white">
        Contact Trendzee
      </h1>
      <p>
        Trendzee publishes general information about tooth care, dental
        health, and smile care. We welcome corrections: if you spot an error
        in an article, please let us know which story it is and what should
        change, and we will review it.
      </p>
      <p>
        For advertising questions, please include your company name and the
        type of campaign you have in mind.
      </p>
      <p>
        Please note that we cannot provide personal dental or medical advice
        by message. If you have tooth pain, swelling, or another urgent
        concern, contact a qualified dentist or urgent care service in your
        area.
      </p>
      <p>
        Contact details for the site operator will be added here before the
        public launch of this article section.
      </p>
    </article>
  );
}
