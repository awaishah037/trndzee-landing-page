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
 * All iframe banners share the global `atOptions`; they load
 * direct in-page, serialized through a queue in ad-unit-client.tsx
 * so multiple banners on one page cannot clash.
 * - banner728x90 / banner468x60 / banner160x600 / banner160x300:
 *   desktop only,
 *   gated by viewport width so they never load on mobile.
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

  if (
    slot === "banner300x250" ||
    slot === "banner320x50" ||
    slot === "banner728x90" ||
    slot === "banner468x60" ||
    slot === "banner160x600" ||
    slot === "banner160x300"
  ) {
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
        minWidth={"minWidth" in banner ? banner.minWidth : undefined}
      />
    );
  }

  return null;
}
