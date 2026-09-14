import type { Metadata } from "next";
import { TikTok_Sans } from "next/font/google";
import { headers } from "next/headers";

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

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Trendzee | Reels worth stopping for",
    template: "%s | trendzee",
  },
  applicationName: "trendzee",
  authors: [{ name: "trendzee" }],
  creator: "trendzee",
  description:
    "A playful destination for short-form stories, creators, and visual culture.",
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true },
  },
  icons: {
    icon: [{ url: "/brand/trendzee-favicon.png", type: "image/png" }],
    shortcut: "/brand/trendzee-favicon.png",
    apple: "/brand/trendzee-favicon.png",
  },
  openGraph: {
    title: "trendzee | Reels worth stopping for",
    description:
      "Discover short-form stories, creators, and visual culture on trendzee.",
    type: "website",
    url: "/",
    siteName: "trendzee",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: "trendzee | Reels worth stopping for",
    description:
      "Discover short-form stories, creators, and visual culture on trendzee.",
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
        <JsonLd nonce={nonce} />
        {children}
      </body>
    </html>
  );
}
