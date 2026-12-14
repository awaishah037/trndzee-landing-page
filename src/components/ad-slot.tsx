import { adConfig, type AdSlotName } from "@/lib/ad-config";

/**
 * Server-rendered Adsterra code, exactly as supplied, in the initial
 * HTML so the browser parser executes it in DOM order. Client-side
 * createElement/innerHTML insertion breaks loaders that rely on
 * parser insertion / document.write. CSP allows inline atOptions.
 *
 * Single placement only (2026-12-14, per Adsterra support): one
 * 300x250 banner per article page, same banner on every article.
 */
export function AdSlot({ slot }: { slot: AdSlotName }) {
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
