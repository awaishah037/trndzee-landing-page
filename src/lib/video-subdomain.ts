import { getVideosHostname, getVideosSiteHref } from "@/lib/site";

/** Fallback URL when no subdomain is stored in site_settings. */
export const VIDEO_SUBDOMAIN_URL = getVideosSiteHref("/");

const HOSTNAME_PATTERN =
  /^(?=.{1,253}$)[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?(?:\.[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?)+$/;

export function normalizeHostname(value: string): string {
  const trimmed = value.trim().toLowerCase();
  if (!trimmed) {
    return "";
  }

  try {
    const hostname = trimmed.includes("://")
      ? new URL(trimmed).hostname
      : trimmed.replace(/\/.*$/, "");
    return hostname.replace(/\.$/, "");
  } catch {
    return "";
  }
}

export function parseSelectableHostname(value: string): string | null {
  const trimmed = value.trim().toLowerCase();
  if (!trimmed || /[:/?#@\s]/.test(trimmed)) {
    return null;
  }

  const hostname = normalizeHostname(trimmed);
  if (!hostname || hostname !== trimmed || !HOSTNAME_PATTERN.test(hostname)) {
    return null;
  }

  return hostname;
}

export function getFallbackVideoSubdomainHostname(): string {
  return getVideosHostname();
}

export function getStableVideoHostname(): string {
  return getVideosHostname();
}

export function toVideoSubdomainUrl(hostname: string): string {
  const normalized = normalizeHostname(hostname);
  return normalized ? `https://${normalized}/` : VIDEO_SUBDOMAIN_URL;
}
