export function createNonce(): string {
  return btoa(crypto.randomUUID());
}

export function buildContentSecurityPolicy(nonce: string): string {
  const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL?.replace(/\/$/, "");
  const supabaseOrigins = [
    "https://*.supabase.co",
    "wss://*.supabase.co",
    ...(supabaseUrl ? [supabaseUrl, supabaseUrl.replace(/^https:/, "wss:")] : []),
  ].join(" ");

  // Adsterra monetization (stories.trendzee.info): the unit loaders
  // (abscloud.org / bauval.org) pull creatives, iframes, images and
  // tracking calls from unpredictable advertiser domains, and the
  // obfuscated loaders use eval-style decoding. Restricting
  // frame/img/connect/script hosts to the loader domains left every
  // unit blank, so https: is allowed for ad-delivery directives and
  // 'unsafe-eval' is enabled. 'strict-dynamic' is dropped because it
  // blocks parser-inserted downstream scripts the loaders write.
  // Structural protections stay: frame-ancestors 'none',
  // object-src 'none', base-uri 'self'.
  const scriptSrc = [
    "'self'",
    `'nonce-${nonce}'`,
    "https:",
    "'unsafe-eval'",
  ].join(" ");

  return [
    "default-src 'self'",
    `script-src ${scriptSrc}`,
    "style-src 'self' 'unsafe-inline' https:",
    "img-src 'self' blob: data: https:",
    "font-src 'self' data: https:",
    `connect-src 'self' ${supabaseOrigins} https: wss:`,
    "media-src 'self' blob: data: https:",
    "worker-src 'self' blob:",
    "manifest-src 'self'",
    "object-src 'none'",
    "base-uri 'self'",
    "form-action 'self' https:",
    // 'self' allows the srcdoc iframes that isolate desktop
    // banner units (each with its own atOptions); https: allows
    // the advertiser creatives those loaders frame.
    "frame-src 'self' https:",
    "frame-ancestors 'none'",
    ...(process.env.NODE_ENV === "development"
      ? []
      : ["upgrade-insecure-requests"]),
  ]
    .join("; ")
    .replace(/\s{2,}/g, " ")
    .trim();
}
