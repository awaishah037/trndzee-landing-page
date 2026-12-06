import { getLandingSiteUrl } from "@/lib/site";

type JsonLdProps = {
  nonce?: string;
};

export function JsonLd({ nonce }: JsonLdProps) {
  const siteUrl = getLandingSiteUrl();
  const payload = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebSite",
        name: "StoryBuzz",
        url: siteUrl,
        description:
          "StoryBuzz publishes curious stories, entertainment explainers, lifestyle ideas, and viral facts worth sharing.",
      },
      {
        "@type": "Organization",
        name: "StoryBuzz",
        url: siteUrl,
        logo: `${siteUrl}/icon.svg`,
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
