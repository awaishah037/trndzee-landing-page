import { ImageResponse } from "next/og";

export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export const alt = "StoryBuzz — stories worth your scroll";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          gap: 28,
          background: "linear-gradient(135deg, #7c2d12 0%, #dc2626 55%, #7c3aed 100%)",
          color: "#ffffff",
          padding: "72px",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ fontSize: 84, fontWeight: 800 }}>
          🔥 StoryBuzz
        </div>
        <div style={{ fontSize: 40, fontWeight: 600, color: "#fecaca" }}>
          Stories · Entertainment · Lifestyle · Viral
        </div>
      </div>
    ),
    size,
  );
}
