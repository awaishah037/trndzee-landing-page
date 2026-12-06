export function createNonce(): string {
  return btoa(crypto.randomUUID());
}

export function buildContentSecurityPolicy(nonce: string): string {
  const isDev = process.env.NODE_ENV === "development";
  const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL?.replace(/\/$/, "");
  const supabaseOrigins = [
    "https://*.supabase.co",
    "wss://*.supabase.co",
    ...(supabaseUrl ? [supabaseUrl, supabaseUrl.replace(/^https:/, "wss:")] : []),
  ].join(" ");

  // Adsterra ad units (stories.trendzee.info). Scripts themselves are
  // trusted via the per-request nonce + strict-dynamic; the host list
  // covers older browsers and the frame/img/connect loads the units make.
  const adOrigins =
    "https://abscloud.org https://*.abscloud.org https://bauval.org https://*.bauval.org";

  const scriptSrc = [
    "'self'",
    `'nonce-${nonce}'`,
    "'strict-dynamic'",
    adOrigins,
    ...(isDev ? ["'unsafe-eval'"] : []),
  ].join(" ");

  return [
    "default-src 'self'",
    `script-src ${scriptSrc}`,
    "style-src 'self' 'unsafe-inline'",
    `img-src 'self' blob: data: https://*.supabase.co https://images.unsplash.com ${adOrigins}`,
    "font-src 'self'",
    `connect-src 'self' ${supabaseOrigins} ${adOrigins}`,
    "media-src 'self'",
    "worker-src 'self' blob:",
    "manifest-src 'self'",
    "object-src 'none'",
    "base-uri 'self'",
    "form-action 'self'",
    `frame-src ${adOrigins}`,
    "frame-ancestors 'none'",
    ...(isDev ? [] : ["upgrade-insecure-requests"]),
  ]
    .join("; ")
    .replace(/\s{2,}/g, " ")
    .trim();
}
