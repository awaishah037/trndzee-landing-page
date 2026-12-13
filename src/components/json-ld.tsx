import { getLandingSiteUrl } from "@/lib/site";

type JsonLdProps = {
  nonce?: string;
  /** Host actually serving the request; falls back to canonical origin. */
  siteUrl?: string;
};

export function JsonLd({ nonce, siteUrl }: JsonLdProps) {
  const url = siteUrl ?? getLandingSiteUrl();
  const payload = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebSite",
        name: "StoryBuzz",
        url,
        description:
          "StoryBuzz publishes curious stories, entertainment explainers, lifestyle ideas, and viral facts worth sharing.",
      },
      {
        "@type": "Organization",
        name: "StoryBuzz",
        url,
        logo: `${url}/icon.svg`,
      },
    ],
  };

  return (
    <script
      type="application/ld+json"
      nonce={nonce}
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(payload).replace(/</g, "\\u003c"),
      }}
    />
  );
}
