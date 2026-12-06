/**
 * Adsterra ad units for stories.trendzee.info (Approved, Active).
 * Adult ads are OFF on these units. No Smartlink / direct link.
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
 * The parsed fields below are rendered with next/script in
 * src/components/ad-slot.tsx so the scripts actually execute under the
 * nonce + strict-dynamic CSP in src/lib/csp.ts (raw innerHTML script
 * tags would be inert).
 *
 * Placement rule: only ONE iframe banner per page. Both banner units
 * read the same global `atOptions`, so 300x250 runs on article pages
 * and 320x50 runs on the homepage; never both on the same page view.
 */

export type AdSlotName =
  | "nativeBanner"
  | "socialBar"
  | "popunder"
  | "banner300x250"
  | "banner320x50";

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
} as const;
