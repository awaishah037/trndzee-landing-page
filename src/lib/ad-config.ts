/**
 * Ad slot configuration.
 *
 * Paste the real Adsterra codes here once the publisher account exists.
 * Leave a code empty to keep that slot inactive: native slots then show a
 * harmless placeholder in preview, social bar and popunder render nothing.
 *
 * Never put a Smartlink / direct-link URL here. Website ad units only.
 *
 * Note: when real codes are added, the Content-Security-Policy in
 * src/lib/csp.ts must also allow the ad network domains, otherwise the
 * browser will block the ad scripts.
 */

export type AdSlotName = "nativeBanner" | "socialBar" | "popunder";

export const adConfig: Record<AdSlotName, { enabled: boolean; code: string }> = {
  nativeBanner: { enabled: false, code: "" },
  socialBar: { enabled: false, code: "" },
  popunder: { enabled: false, code: "" },
};
