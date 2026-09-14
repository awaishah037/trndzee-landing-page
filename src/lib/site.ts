/**
 * Shared production URL identity for the landing (apex) app.
 * Landing CTA prefers the active subdomain from site_settings when set.
 */

function normalizeOrigin(raw: string | undefined): string | null {
  if (!raw?.trim()) {
    return null;
  }

  const value = raw.trim();
  const withProtocol = /^https?:\/\//i.test(value) ? value : `https://${value}`;

  try {
    return new URL(withProtocol).origin;
  } catch {
    return null;
  }
}

/** Stable apex origin (no trailing slash). */
export const CANONICAL_LANDING_SITE_URL = "https://trendzee.info";

/**
 * Default videos production origin (fallback when site_settings has no row).
 * Prefer NEXT_PUBLIC_VIDEOS_SITE_URL; default is the verified production host.
 */
export const CANONICAL_VIDEOS_SITE_URL =
  "https://videosonlinefree.trendzee.info";

export function getLandingSiteUrl(): string {
  return (
    normalizeOrigin(process.env.NEXT_PUBLIC_SITE_URL) ??
    normalizeOrigin(process.env.VERCEL_PROJECT_PRODUCTION_URL) ??
    CANONICAL_LANDING_SITE_URL
  );
}

export function getVideosSiteUrl(): string {
  return (
    normalizeOrigin(process.env.NEXT_PUBLIC_VIDEOS_SITE_URL) ??
    CANONICAL_VIDEOS_SITE_URL
  );
}

export function getVideosSiteHref(path = "/"): string {
  const origin = getVideosSiteUrl().replace(/\/$/, "");
  if (!path || path === "/") {
    return `${origin}/`;
  }
  return `${origin}${path.startsWith("/") ? path : `/${path}`}`;
}

export function getVideosHostname(): string {
  try {
    return new URL(getVideosSiteUrl()).hostname;
  } catch {
    return "videosonlinefree.trendzee.info";
  }
}
