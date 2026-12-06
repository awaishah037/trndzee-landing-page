import { ImageResponse } from "next/og";

import { getArticle } from "@/lib/articles";

export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export const alt = "Trendzee story";

type OgImageProps = {
  params: Promise<{ slug: string }>;
};

export default async function OpenGraphImage({ params }: OgImageProps) {
  const { slug } = await params;
  const article = getArticle(slug);
  const title = article?.title ?? "Trendzee";
  const category = article?.category ?? "Tooth Care";

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          background: "linear-gradient(135deg, #14532d 0%, #0f766e 100%)",
          color: "#ffffff",
          padding: "64px",
          fontFamily: "sans-serif",
        }}
      >
        <div
          style={{
            display: "flex",
            alignSelf: "flex-start",
            background: "#ffffff",
            color: "#151614",
            borderRadius: "999px",
            padding: "10px 22px",
            fontSize: 26,
            fontWeight: 700,
            letterSpacing: 2,
            textTransform: "uppercase",
          }}
        >
          {category}
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 24 }}>
          <div style={{ fontSize: 64, fontWeight: 800, lineHeight: 1.12 }}>
            {title}
          </div>
          <div style={{ fontSize: 32, fontWeight: 700, color: "#bef264" }}>
            Trendzee · stories.trendzee.info
          </div>
        </div>
      </div>
    ),
    size,
  );
}
