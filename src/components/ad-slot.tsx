import { adConfig, type AdSlotName } from "@/lib/ad-config";

/**
 * Server-rendered Adsterra code, exactly as supplied, in the initial
 * HTML so the browser parser executes it in DOM order. Client-side
 * createElement/innerHTML insertion breaks loaders that rely on
 * parser insertion / document.write. CSP allows inline atOptions.
 */
export function AdSlot({ slot }: { slot: AdSlotName }) {
  if (slot === "popunder" || slot === "socialBar") return null;

  if (slot === "nativeBanner") {
    if (!adConfig.nativeBanner.enabled) return null;
    const html = `<script async fetchpriority="high" data-cfasync="false" src="${adConfig.nativeBanner.src}"></script><div id="${adConfig.nativeBanner.containerId}"></div>`;
    return (
      <div
        aria-label="Advertisement"
        style={{ maxWidth: "100%", overflow: "hidden", margin: "16px 0" }}
        dangerouslySetInnerHTML={{ __html: html }}
      />
    );
  }

  const banner = adConfig[slot];
  if (!banner.enabled) return null;
  const html = `<script>atOptions={'key':'${banner.key}','format':'iframe','height':${banner.height},'width':${banner.width},'params':{}};</script><script data-cfasync="false" src="${banner.src}"></script>`;
  return (
    <div
      aria-label="Advertisement"
      style={{
        maxWidth: "100%",
        overflow: "hidden",
        margin: "16px auto",
        textAlign: "center",
      }}
      dangerouslySetInnerHTML={{ __html: html }}
    />
  );
}
