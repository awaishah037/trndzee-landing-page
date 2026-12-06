"use client";

import { useEffect, useRef } from "react";

type AdUnitClientProps = {
  slot: "popunder" | "socialBar" | "nativeBanner" | "banner300x250" | "banner320x50";
  src: string;
  nonce?: string;
  containerId?: string;
  bannerKey?: string;
  width?: number;
  height?: number;
};

declare global {
  interface Window {
    atOptions?: Record<string, unknown>;
    __trendzeeGlobalAds?: Set<string>;
  }
}

/**
 * Injects an Adsterra script at its placement in the DOM.
 *
 * next/script (afterInteractive) injects into <head>, which breaks
 * iframe banner units: their loader places the creative next to its
 * own <script> tag (document.currentScript), so a head-injected
 * banner renders nowhere near the reserved container. Appending the
 * script element inside the placement container keeps the creative
 * in the slot. Popunder/Social Bar are overlays and load once per
 * page view from <body>.
 */
export function AdUnitClient({
  slot,
  src,
  nonce,
  containerId,
  bannerKey,
  width,
  height,
}: AdUnitClientProps) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const isGlobal = slot === "popunder" || slot === "socialBar";

    if (isGlobal) {
      window.__trendzeeGlobalAds ??= new Set();
      if (window.__trendzeeGlobalAds.has(slot)) {
        return;
      }
      window.__trendzeeGlobalAds.add(slot);
    }

    const host = isGlobal ? document.body : ref.current;
    if (!host || host.querySelector(`script[data-ad-slot="${slot}"]`)) {
      return;
    }

    if (bannerKey && width && height) {
      window.atOptions = {
        key: bannerKey,
        format: "iframe",
        height,
        width,
        params: {},
      };
    }

    const script = document.createElement("script");
    script.src = src;
    script.async = true;
    script.dataset.cfasync = "false";
    script.dataset.adSlot = slot;
    if (nonce) {
      script.nonce = nonce;
    }
    host.appendChild(script);
  }, [slot, src, nonce, bannerKey, width, height]);

  if (slot === "popunder" || slot === "socialBar") {
    return null;
  }

  if (slot === "nativeBanner") {
    return (
      <div
        aria-label="Advertisement"
        className="my-4 min-h-[60px] w-full overflow-hidden"
        ref={ref}
      >
        <div id={containerId} />
      </div>
    );
  }

  return (
    <div
      aria-label="Advertisement"
      className="my-4 flex w-full justify-center overflow-hidden"
    >
      <div
        className={`max-w-full overflow-hidden ${
          slot === "banner300x250" ? "min-h-[90px]" : "min-h-[50px]"
        }`}
        style={{ width }}
        ref={ref}
      />
    </div>
  );
}
