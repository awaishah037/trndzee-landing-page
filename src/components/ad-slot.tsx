import { adConfig, type AdSlotName } from "@/lib/ad-config";

/**
 * Renders an ad unit from src/lib/ad-config.ts.
 * With no code configured, native banner slots show a clearly labelled
 * placeholder so layout can be reviewed in preview; social bar and
 * popunder slots render nothing until real codes are added.
 */
export function AdSlot({ slot }: { slot: AdSlotName }) {
  const config = adConfig[slot];

  if (config.enabled && config.code.trim()) {
    return (
      <div
        aria-label="Advertisement"
        dangerouslySetInnerHTML={{ __html: config.code }}
      />
    );
  }

  if (slot === "nativeBanner") {
    return (
      <div
        aria-label="Advertisement placeholder"
        className="my-8 grid min-h-28 place-items-center rounded-xl border border-dashed border-[var(--border-strong)] bg-[var(--surface-muted)] px-4 py-6 text-center"
      >
        <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-[var(--muted)]">
          Advertisement
        </p>
        <p className="mt-1 text-xs text-[var(--muted)]">
          Ad space reserved. Ads will appear here.
        </p>
      </div>
    );
  }

  return null;
}
