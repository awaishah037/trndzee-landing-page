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

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Trendzee | Tooth Care, Dental Tips and Smile Stories",
    template: "%s | Trendzee",
  },
  applicationName: "Trendzee",
  authors: [{ name: "Trendzee Team" }],
  creator: "Trendzee",
  description:
    "Practical, easy-to-read stories about tooth care, dental tips, smile care, and oral health.",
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
    title: "Trendzee | Tooth Care, Dental Tips and Smile Stories",
    description:
      "Practical stories about tooth care, dental tips, smile care, and oral health.",
    type: "website",
    url: "/",
    siteName: "Trendzee",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: "Trendzee | Tooth Care, Dental Tips and Smile Stories",
    description:
      "Practical stories about tooth care, dental tips, smile care, and oral health.",
  },
  category: "health",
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
            Adsterra supplies it, executes immediately (no React
            hydration wait). */}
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
