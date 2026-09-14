import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "trendzee",
    short_name: "trendzee",
    description:
      "A public directory of creator categories and short-form culture on trendzee.",
    start_url: "/",
    display: "browser",
    background_color: "#151614",
    theme_color: "#151614",
    icons: [
      {
        src: "/brand/trendzee-favicon.png",
        sizes: "any",
        type: "image/png",
      },
    ],
  };
}
