import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "StoryBuzz",
    short_name: "StoryBuzz",
    description:
      "Curious stories, entertainment, lifestyle ideas, and viral facts worth sharing.",
    start_url: "/",
    display: "browser",
    background_color: "#151614",
    theme_color: "#dc2626",
    icons: [
      {
        src: "/icon.svg",
        sizes: "any",
        type: "image/svg+xml",
      },
    ],
  };
}
