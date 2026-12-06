import { headers } from "next/headers";

import { AdUnitClient } from "@/components/ad-unit-client";
import { adConfig, type AdSlotName } from "@/lib/ad-config";

/**
 * Renders a real Adsterra unit from src/lib/ad-config.ts.
 *
 * Injection happens client-side at the placement (see
 * ad-unit-client.tsx): next/script afterInteractive injects into
 * <head>, and iframe banner loaders place their creative next to
 * their own script tag, so head injection left the reserved
 * containers blank.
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
      <AdUnitClient slot={slot} src={adConfig.popunder.src} nonce={nonce} />
    );
  }

  if (slot === "socialBar" && adConfig.socialBar.enabled) {
    return (
      <AdUnitClient slot={slot} src={adConfig.socialBar.src} nonce={nonce} />
    );
  }

  if (slot === "nativeBanner" && adConfig.nativeBanner.enabled) {
    return (
      <AdUnitClient
        slot={slot}
        src={adConfig.nativeBanner.src}
        nonce={nonce}
        containerId={adConfig.nativeBanner.containerId}
      />
    );
  }

  if (slot === "banner300x250" || slot === "banner320x50") {
    const banner = adConfig[slot];
    if (!banner.enabled) {
      return null;
    }
    return (
      <AdUnitClient
        slot={slot}
        src={banner.src}
        nonce={nonce}
        bannerKey={banner.key}
        width={banner.width}
        height={banner.height}
      />
    );
  }

  return null;
}
