/**
 * Adsterra ad units for dating.trendzee.info (category Social).
 * NOTE: these units were created with Adult ads ON in Adsterra and that
 * flag is locked per unit — switching to non-adult ads needs new units
 * created in the Adsterra panel. Banners/native/social kept as-is.
 * Placement: parser-inserted exact codes directly in page DOM, no
 * frame wrapping by our code (Adsterra support rule).
 */
export type AdSlotName =
  | "nativeBanner" | "socialBar" | "banner300x250"
  | "banner320x50" | "banner728x90" | "banner468x60"
  | "banner160x600" | "banner160x300";

export const adConfig = {
  // Popunder removed 2026-12-13 (audit fix): it intercepted the first
  // click and opened adult ads, which Facebook reads as a deceptive
  // redirect and a link-removal trigger. Banners/native/social kept.
  socialBar: { enabled: true, src: "https://bicea.org/14/525834ac8cf0cae31b997251f814bbf7" },
  nativeBanner: {
    enabled: true,
    src: "https://bicea.org/21/4ba2ed52ecebfe8c15e8f9b3e9055ba9",
    containerId: "container-4ba2ed52ecebfe8c15e8f9b3e9055ba9",
  },
  banner300x250: { enabled: true, key: "8e575fd87f6e7063e19cb903d4462957", width: 300, height: 250, src: "https://bicea.org/22/8e575fd87f6e7063e19cb903d4462957" },
  banner320x50: { enabled: true, key: "095386cf03c2b2e085fae0468b85e3ef", width: 320, height: 50, src: "https://bicea.org/22/095386cf03c2b2e085fae0468b85e3ef" },
  banner728x90: { enabled: true, key: "fa1992459665511bba8ac25729a78fb7", width: 728, height: 90, src: "https://bicea.org/22/fa1992459665511bba8ac25729a78fb7" },
  banner468x60: { enabled: true, key: "394a10c12b0464a492e9f684e528b561", width: 468, height: 60, src: "https://bicea.org/22/394a10c12b0464a492e9f684e528b561" },
  banner160x600: { enabled: true, key: "599984e8e3961144c76a875ee269fe4b", width: 160, height: 600, src: "https://bicea.org/22/599984e8e3961144c76a875ee269fe4b" },
  banner160x300: { enabled: true, key: "6ed15991843fc5276fcab3035c778034", width: 160, height: 300, src: "https://bicea.org/22/6ed15991843fc5276fcab3035c778034" },
} as const;
