import { headers } from "next/headers";

import { adConfig, type AdSlotName } from "@/lib/ad-config";

/**
 * Plain Adsterra placement. No client-side injection, no JS
 * queue, no viewport gating, no React ad component.
 *
 * The exact code Adsterra supplied is server-rendered into the
 * HTML in placement order, so the browser parser executes it
 * in DOM order exactly like a plain static page:
 * - Native: loader script immediately followed by its container.
 * - Banner: inline atOptions script immediately followed by
 *   its loader script. Multiple banners keep DOM order; each
 *   loader reads atOptions when the parser reaches it.
 * - Popunder / Social Bar: direct scripts in the root layout
 *   (body start / before body end).
 * No frame/iframe wrapping, no reserved blank containers.
 */
export async function AdSlot({ slot }: { slot: AdSlotName }) {
  const nonce = (await headers()).get("x-nonce") ?? "";
  const nonceAttr = nonce ? ` nonce="${nonce}"` : "";

  if (slot === "nativeBanner" && adConfig.nativeBanner.enabled) {
    const html =
      `<script async fetchpriority="high" data-cfasync="false"${nonceAttr} ` +
      `src="${adConfig.nativeBanner.src}"></script>` +
      `<div id="${adConfig.nativeBanner.containerId}"></div>`;
    return (
      <div
        aria-label="Advertisement"
        style={{ maxWidth: "100%", overflow: "hidden", margin: "16px 0" }}
        dangerouslySetInnerHTML={{ __html: html }}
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
    const html =
      `<script${nonceAttr}>atOptions = {'key':'${banner.key}',` +
      `'format':'iframe','height':${banner.height},` +
      `'width':${banner.width},'params':{}};</script>` +
      `<script data-cfasync="false"${nonceAttr} src="${banner.src}"></script>`;
    return (
      <div
        aria-label="Advertisement"
        style={{ maxWidth: "100%", overflow: "hidden", margin: "16px 0" }}
        dangerouslySetInnerHTML={{ __html: html }}
      />
    );
  }

  return null;
}
