/**
 * Central outbound URL validation for marketing destinations.
 * Applied on admin save and again before public render.
 */

function hostnameOf(host: string): string {
  return host.replace(/\.$/, "").toLowerCase();
}

function isIpv4Host(host: string): boolean {
  return /^(?:\d{1,3}\.){3}\d{1,3}$/.test(host);
}

function isIpv6Host(host: string): boolean {
  return host.startsWith("[") || host.includes(":");
}

function isPrivateOrLocalHost(host: string): boolean {
  if (
    host === "localhost" ||
    host.endsWith(".localhost") ||
    host === "0.0.0.0" ||
    host === "::1"
  ) {
    return true;
  }

  if (!isIpv4Host(host)) {
    return false;
  }

  const parts = host.split(".").map(Number);
  if (parts.length !== 4 || parts.some((n) => Number.isNaN(n) || n > 255)) {
    return true;
  }

  const [a, b] = parts;
  if (a === 10 || a === 127 || a === 0) return true;
  if (a === 169 && b === 254) return true;
  if (a === 172 && b >= 16 && b <= 31) return true;
  if (a === 192 && b === 168) return true;
  return false;
}

export function getRedirectUrlError(value: string): string | null {
  const trimmed = value.trim();

  if (!trimmed) {
    return "Redirect URL is required.";
  }

  if (trimmed.length > 2048) {
    return "Redirect URL must be 2048 characters or fewer.";
  }

  let url: URL;
  try {
    url = new URL(trimmed);
  } catch {
    return "Redirect URL must be a valid https URL.";
  }

  if (url.protocol !== "https:") {
    return "Redirect URL must use https.";
  }

  if (url.username || url.password) {
    return "Redirect URL cannot include a username or password.";
  }

  if (url.port && url.port !== "443") {
    return "Redirect URL cannot use a custom port.";
  }

  const host = hostnameOf(url.hostname);

  if (!host) {
    return "Redirect URL host is not allowed.";
  }

  if (isPrivateOrLocalHost(host) || isIpv4Host(host) || isIpv6Host(host)) {
    return "Redirect URL cannot point to a local, private, or IP address host.";
  }

  if (!host.includes(".")) {
    return "Redirect URL must use a public domain.";
  }

  return null;
}

export function isSafeRedirectUrl(value: string): boolean {
  return getRedirectUrlError(value) === null;
}
