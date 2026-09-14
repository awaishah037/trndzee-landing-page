import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";

export const alt = "Trending Videos on trendzee";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function OpenGraphImage() {
  const logo = await readFile(
    join(process.cwd(), "public/brand/trendzee-logo-white.png"),
  );
  const logoSrc = `data:image/png;base64,${logo.toString("base64")}`;

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          backgroundColor: "#151614",
          position: "relative",
        }}
      >
        <div
          style={{
            position: "absolute",
            top: 0,
            left: 0,
            right: 0,
            height: 180,
            background:
              "linear-gradient(180deg, rgba(124, 179, 66, 0.28) 0%, transparent 100%)",
          }}
        />
        <img
          src={logoSrc}
          width={280}
          height={77}
          alt="trendzee"
          style={{ marginBottom: 36 }}
        />
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
          }}
        >
          <div
            style={{
              fontSize: 112,
              fontWeight: 800,
              color: "#7cb342",
              letterSpacing: -6,
              lineHeight: 0.9,
            }}
          >
            Trending
          </div>
          <div
            style={{
              fontSize: 112,
              fontWeight: 800,
              color: "#ffffff",
              letterSpacing: -6,
              lineHeight: 0.9,
              marginTop: 10,
            }}
          >
            Videos
          </div>
        </div>
      </div>
    ),
    { ...size },
  );
}
