import { headers } from "next/headers";
import Script from "next/script";

import { adConfig, type AdSlotName } from "@/lib/ad-config";

/**
 * Renders a real Adsterra unit from src/lib/ad-config.ts.
 *
 * Scripts are loaded with next/script (afterInteractive) and carry the
 * per-request CSP nonce, so they execute under the nonce +
 * strict-dynamic policy in src/lib/csp.ts. Scripts injected through
 * dangerouslySetInnerHTML would never run.
 *
 * Placements:
 * - popunder + socialBar: site-wide from the root layout, once per page.
 * - nativeBanner: homepage and article pages, once per page.
 * - banner300x250: article pages only.
 * - banner320x50: homepage only.
 * The two iframe banners share the global `atOptions`, so they must
 * never appear on the same page view.
 */
export async function AdSlot({ slot }: { slot: AdSlotName }) {
  const nonce = (await headers()).get("x-nonce") ?? undefined;

  if (slot === "popunder" && adConfig.popunder.enabled) {
    return (
      <Script
        id="adsterra-popunder"
        src={adConfig.popunder.src}
        strategy="afterInteractive"
        nonce={nonce}
        data-cfasync="false"
      />
    );
  }

  if (slot === "socialBar" && adConfig.socialBar.enabled) {
    return (
      <Script
        id="adsterra-social-bar"
        src={adConfig.socialBar.src}
        strategy="afterInteractive"
        nonce={nonce}
        data-cfasync="false"
      />
    );
  }

  if (slot === "nativeBanner" && adConfig.nativeBanner.enabled) {
    return (
      <div aria-label="Advertisement" className="my-8 w-full overflow-hidden">
        <Script
          id="adsterra-native-banner"
          src={adConfig.nativeBanner.src}
          strategy="afterInteractive"
          nonce={nonce}
          data-cfasync="false"
        />
        <div id={adConfig.nativeBanner.containerId} />
      </div>
    );
  }

  if (slot === "banner300x250" || slot === "banner320x50") {
    const banner = adConfig[slot];
    if (!banner.enabled) {
      return null;
    }
    const optionsScript = `atOptions = { 'key' : '${banner.key}', 'format' : 'iframe', 'height' : ${banner.height}, 'width' : ${banner.width}, 'params' : {} };`;
    return (
      <div
        aria-label="Advertisement"
        className="my-8 flex w-full justify-center overflow-hidden"
      >
        <div
          className="max-w-full overflow-hidden"
          style={{ width: banner.width, minHeight: banner.height }}
        >
          <Script
            id={`adsterra-${slot}-options`}
            strategy="afterInteractive"
            nonce={nonce}
          >
            {optionsScript}
          </Script>
          <Script
            id={`adsterra-${slot}`}
            src={banner.src}
            strategy="afterInteractive"
            nonce={nonce}
            data-cfasync="false"
          />
        </div>
      </div>
    );
  }

  return null;
}
