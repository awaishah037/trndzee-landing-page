/**
 * Adsterra ad units for stories.trendzee.info (Approved, Active).
 * Adult ads are OFF except Banner 160x300 (adult ON, Awais
 * approved). No Smartlink / direct link.
 *
 * Original codes from Adsterra:
 *
 * Popunder:
 * <script data-cfasync="false" src="https://abscloud.org/1/69bf5e3f6a73d8a1d58a65451d5a9011"></script>
 *
 * Native Banner:
 * <script async fetchpriority="high" data-cfasync="false" src="https://bauval.org/21/6beaf32889f728ece5045ad5e1447303"></script>
 * <div id="container-6beaf32889f728ece5045ad5e1447303"></div>
 *
 * Social Bar:
 * <script data-cfasync="false" src="https://bauval.org/14/a38282d191ecefda2e0e73ce6c5b4003"></script>
 *
 * Banner 300x250:
 * <script>
 *   atOptions = {
 *     'key' : 'cc03aa6a13878236f8b0fc51b68b2e6a',
 *     'format' : 'iframe',
 *     'height' : 250,
 *     'width' : 300,
 *     'params' : {}
 *   };
 * </script>
 * <script data-cfasync="false" src="https://bauval.org/22/cc03aa6a13878236f8b0fc51b68b2e6a"></script>
 *
 * Banner 320x50:
 * <script>
 *   atOptions = {
 *     'key' : 'bd93abe3ebdac12c923d57ae11a6debe',
 *     'format' : 'iframe',
 *     'height' : 50,
 *     'width' : 320,
 *     'params' : {}
 *   };
 * </script>
 * <script data-cfasync="false" src="https://bauval.org/22/bd93abe3ebdac12c923d57ae11a6debe"></script>
 *
 * Desktop banners (adult OFF, added for laptop fill; mobile units
 * above already fill and are unchanged):
 * Banner 728x90 key 98bdac29dc3964dd0509570cde0f8d4a
 *   src https://bauval.org/22/98bdac29dc3964dd0509570cde0f8d4a
 * Banner 468x60 key 0a1e961dcb393216fd2d30ae797857ca
 *   src https://bauval.org/22/0a1e961dcb393216fd2d30ae797857ca
 * Banner 160x600 key 7e09a0b851af18dea7f277562b3274a2
 *   src https://bauval.org/22/7e09a0b851af18dea7f277562b3274a2
 * Each uses the same atOptions iframe code shape as above.
 *
 * Banner 160x300 (adult ads ON on this unit only, approved by
 * Awais; all other units adult OFF):
 * key 7355bf2e360804d875a14ff6bb499a32
 *   src https://bauval.org/22/7355bf2e360804d875a14ff6bb499a32
 * Same atOptions iframe code shape, height 300 width 160.
 *
 * The parsed fields below are rendered with next/script in
 * src/components/ad-slot.tsx so the scripts actually execute under the
 * nonce + strict-dynamic CSP in src/lib/csp.ts (raw innerHTML script
 * tags would be inert).
 *
 * Placement rule: the original 300x250 / 320x50 banners inject
 * directly and share the global `atOptions`, so only one of those
 * runs per page view (300x250 article, 320x50 homepage) — unchanged,
 * mobile fill depends on it. Desktop banners render inside isolated
 * srcdoc iframes with their own `atOptions`, load only at/above
 * their minWidth viewport, and never load on mobile.
 */

export type AdSlotName =
  | "nativeBanner"
  | "socialBar"
  | "popunder"
  | "banner300x250"
  | "banner320x50"
  | "banner728x90"
  | "banner468x60"
  | "banner160x600"
  | "banner160x300";

export const adConfig = {
  popunder: {
    enabled: true,
    src: "https://abscloud.org/1/69bf5e3f6a73d8a1d58a65451d5a9011",
  },
  socialBar: {
    enabled: true,
    src: "https://bauval.org/14/a38282d191ecefda2e0e73ce6c5b4003",
  },
  nativeBanner: {
    enabled: true,
    src: "https://bauval.org/21/6beaf32889f728ece5045ad5e1447303",
    containerId: "container-6beaf32889f728ece5045ad5e1447303",
  },
  banner300x250: {
    enabled: true,
    key: "cc03aa6a13878236f8b0fc51b68b2e6a",
    width: 300,
    height: 250,
    src: "https://bauval.org/22/cc03aa6a13878236f8b0fc51b68b2e6a",
  },
  banner320x50: {
    enabled: true,
    key: "bd93abe3ebdac12c923d57ae11a6debe",
    width: 320,
    height: 50,
    src: "https://bauval.org/22/bd93abe3ebdac12c923d57ae11a6debe",
  },
  banner728x90: {
    enabled: true,
    key: "98bdac29dc3964dd0509570cde0f8d4a",
    width: 728,
    height: 90,
    minWidth: 768,
    src: "https://bauval.org/22/98bdac29dc3964dd0509570cde0f8d4a",
  },
  banner468x60: {
    enabled: true,
    key: "0a1e961dcb393216fd2d30ae797857ca",
    width: 468,
    height: 60,
    minWidth: 500,
    src: "https://bauval.org/22/0a1e961dcb393216fd2d30ae797857ca",
  },
  banner160x600: {
    enabled: true,
    key: "7e09a0b851af18dea7f277562b3274a2",
    width: 160,
    height: 600,
    minWidth: 1024,
    src: "https://bauval.org/22/7e09a0b851af18dea7f277562b3274a2",
  },
  banner160x300: {
    enabled: true,
    key: "7355bf2e360804d875a14ff6bb499a32",
    width: 160,
    height: 300,
    minWidth: 1024,
    src: "https://bauval.org/22/7355bf2e360804d875a14ff6bb499a32",
  },
} as const;
