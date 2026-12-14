/**
 * Adsterra ad units for dating.trendzee.info (category Social).
 * NOTE: these units were created with Adult ads ON in Adsterra and that
 * flag is locked per unit — switching to non-adult ads needs new units
 * created in the Adsterra panel.
 * Placement: parser-inserted exact code directly in page DOM, no
 * frame wrapping by our code (Adsterra support rule).
 *
 * 2026-12-14 — German (Adsterra support) advised one banner per page:
 * many banners / mixed sizes split traffic and lower CPM. Only the
 * 300x250 banner is kept, one placement per article page, same banner
 * on every article. Native, Social Bar, Popunder and all other banner
 * sizes removed.
 */
export type AdSlotName = "banner300x250";

export const adConfig = {
  // Popunder removed 2026-12-13 (audit fix): it intercepted the first
  // click and opened adult ads, which Facebook reads as a deceptive
  // redirect and a link-removal trigger. Banners/native/social kept
  // until 2026-12-14, then removed per Adsterra support's single-
  // banner advice (only the 300x250 below remains).
  banner300x250: { enabled: true, key: "8e575fd87f6e7063e19cb903d4462957", width: 300, height: 250, src: "https://bicea.org/22/8e575fd87f6e7063e19cb903d4462957" },
} as const;
