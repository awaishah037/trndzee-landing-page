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
        name: "trendzee",
        url: siteUrl,
        description:
          "trendzee is a public directory of creator categories. Visitors pick a category on this site, then continue to the destination the operator published.",
      },
      {
        "@type": "Organization",
        name: "trendzee",
        url: siteUrl,
        logo: `${siteUrl}/brand/trendzee-logo.png`,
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
