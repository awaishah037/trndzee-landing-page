import type { Metadata } from "next";

import { adConfig } from "@/lib/ad-config";
import { JsonLd } from "@/components/json-ld";
import { getRequestSiteUrl } from "@/lib/site";

import "./globals.css";

const googleVerification = process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION?.trim();

const title = "StoryBuzz | Dating & Romance Stories for Adults";
const description =
  "Dating, romance and relationship stories for adults.";

export async function generateMetadata(): Promise<Metadata> {
  const siteUrl = await getRequestSiteUrl();
  return {
    metadataBase: new URL(siteUrl),
    title: {
      default: title,
      template: "%s | StoryBuzz",
    },
    applicationName: "StoryBuzz",
    authors: [{ name: "StoryBuzz Team" }],
    creator: "StoryBuzz",
    description,
    robots: {
      index: true,
      follow: true,
      googleBot: { index: true, follow: true },
    },
    icons: {
      icon: [{ url: "/icon.svg", type: "image/svg+xml" }],
      shortcut: "/icon.svg",
      apple: "/icon.svg",
    },
    openGraph: {
      title,
      description,
      type: "website",
      url: "/",
      siteName: "StoryBuzz",
      locale: "en_US",
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
    },
    category: "entertainment",
    ...(googleVerification
      ? { verification: { google: googleVerification } }
      : {}),
  };
}

export default async function RootLayout({ children }: LayoutProps<"/">) {
  const siteUrl = await getRequestSiteUrl();

  return (
    <html
      lang="en"
      className="h-full"
    >
      <body className="min-h-full flex flex-col">
        <JsonLd siteUrl={siteUrl} />
        {children}
        {/* Social Bar: parser-inserted before body end, as supplied. */}
        <script
          data-cfasync="false"
          src={adConfig.socialBar.src}
        />
      </body>
    </html>
  );
}
