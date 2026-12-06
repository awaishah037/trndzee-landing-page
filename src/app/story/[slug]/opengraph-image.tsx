import { ImageResponse } from "next/og";

import { getArticle } from "@/lib/articles";

export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export const alt = "StoryBuzz story";

type OgImageProps = {
  params: Promise<{ slug: string }>;
};

export default async function OpenGraphImage({ params }: OgImageProps) {
  const { slug } = await params;
  const article = getArticle(slug);
  const title = article?.title ?? "StoryBuzz";
  const category = article?.category ?? "Stories";
  const emoji = article?.emoji ?? "🔥";

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          background: "linear-gradient(135deg, #7c2d12 0%, #dc2626 55%, #7c3aed 100%)",
          color: "#ffffff",
          padding: "64px",
          fontFamily: "sans-serif",
        }}
      >
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
          }}
        >
          <div
            style={{
              display: "flex",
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
          <div style={{ fontSize: 72 }}>{emoji}</div>
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 24 }}>
          <div style={{ fontSize: 64, fontWeight: 800, lineHeight: 1.12 }}>
            {title}
          </div>
          <div style={{ fontSize: 32, fontWeight: 700, color: "#fecaca" }}>
            🔥 StoryBuzz
          </div>
        </div>
      </div>
    ),
    size,
  );
}
