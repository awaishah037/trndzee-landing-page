import type { MetadataRoute } from "next";

import { CANONICAL_LANDING_SITE_URL } from "@/lib/site";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
        disallow: ["/admin", "/admin/"],
      },
    ],
    sitemap: `${CANONICAL_LANDING_SITE_URL}/sitemap.xml`,
    host: CANONICAL_LANDING_SITE_URL,
  };
}
