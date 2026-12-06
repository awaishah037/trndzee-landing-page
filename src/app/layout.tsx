import type { Metadata } from "next";
import { TikTok_Sans } from "next/font/google";
import { headers } from "next/headers";

import { adConfig } from "@/lib/ad-config";
import { JsonLd } from "@/components/json-ld";
import { getLandingSiteUrl } from "@/lib/site";

import "./globals.css";

const display = TikTok_Sans({
  variable: "--font-display",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  display: "swap",
  fallback: ["Segoe UI", "Helvetica Neue", "Arial", "sans-serif"],
});

const body = TikTok_Sans({
  variable: "--font-body",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  display: "swap",
  fallback: ["Segoe UI", "Helvetica Neue", "Arial", "sans-serif"],
});

const siteUrl = getLandingSiteUrl();
const googleVerification = process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION?.trim();

const title = "StoryBuzz | Stories, Entertainment, Lifestyle & Viral Facts";
const description =
  "Curious stories, entertainment explainers, lifestyle ideas, and viral facts worth sharing.";

export const metadata: Metadata = {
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

export default async function RootLayout({ children }: LayoutProps<"/">) {
  const nonce = (await headers()).get("x-nonce") ?? undefined;

  return (
    <html
      lang="en"
      className={`${display.variable} ${body.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col font-[family-name:var(--font-body)]">
        {/* Popunder: parser-inserted script at body start, exactly as
            Adsterra supplies it, executes immediately. */}
        <script
          data-cfasync="false"
          nonce={nonce}
          src={adConfig.popunder.src}
        />
        <JsonLd nonce={nonce} />
        {children}
        {/* Social Bar: parser-inserted before body end, as supplied. */}
        <script
          data-cfasync="false"
          nonce={nonce}
          src={adConfig.socialBar.src}
        />
      </body>
    </html>
  );
}
