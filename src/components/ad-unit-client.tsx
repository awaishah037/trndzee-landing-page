"use client";

import { useEffect, useRef, useState } from "react";

type AdUnitClientProps = {
  slot:
    | "popunder"
    | "socialBar"
    | "nativeBanner"
    | "banner300x250"
    | "banner320x50"
    | "banner728x90"
    | "banner468x60"
    | "banner160x600";
  src: string;
  nonce?: string;
  containerId?: string;
  bannerKey?: string;
  width?: number;
  height?: number;
  /** Desktop units: only load at/above this viewport width. */
  minWidth?: number;
  /**
   * Desktop banners render in an isolated srcdoc iframe with their
   * own `atOptions`, so multiple iframe banners on one page cannot
   * clash on the shared global. The original mobile banners keep
   * direct injection (proven to fill on mobile).
   */
  isolated?: boolean;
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
 *
 * Desktop banner units (728x90 / 468x60 / 160x600) are isolated in
 * srcdoc iframes and gated by matchMedia, so they never load on
 * mobile and never fight over window.atOptions.
 */
export function AdUnitClient({
  slot,
  src,
  nonce,
  containerId,
  bannerKey,
  width,
  height,
  minWidth,
  isolated,
}: AdUnitClientProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [viewportOk, setViewportOk] = useState(!minWidth);

  useEffect(() => {
    if (!minWidth) {
      return;
    }
    const query = window.matchMedia(`(min-width: ${minWidth}px)`);
    const update = () => setViewportOk(query.matches);
    update();
    query.addEventListener("change", update);
    return () => query.removeEventListener("change", update);
  }, [minWidth]);

  useEffect(() => {
    if (isolated || !viewportOk) {
      return;
    }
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
  }, [slot, src, nonce, bannerKey, width, height, isolated, viewportOk]);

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

  if (isolated && bannerKey && width && height) {
    // Hidden below the unit's breakpoint; height reserved only
    // where the unit can actually load, so mobile gets no gap.
    const visibility =
      slot === "banner728x90"
        ? "hidden min-[860px]:flex"
        : slot === "banner468x60"
          ? "hidden min-[540px]:flex"
          : "hidden min-[1280px]:flex";
    const srcDoc = [
      '<!doctype html><html><head><meta charset="utf-8">',
      "<style>html,body{margin:0;padding:0;overflow:hidden;background:transparent}</style>",
      "</head><body>",
      `<script${nonce ? ` nonce="${nonce}"` : ""}>atOptions={'key':'${bannerKey}','format':'iframe','height':${height},'width':${width},'params':{}};</script>`,
      `<script data-cfasync="false" src="${src}"></script>`,
      "</body></html>",
    ].join("");
    return (
      <div
        aria-label="Advertisement"
        className={`my-4 w-full justify-center overflow-hidden ${visibility}`}
      >
        {viewportOk ? (
          <iframe
            title="Advertisement"
            width={width}
            height={height}
            srcDoc={srcDoc}
            scrolling="no"
            style={{ border: 0, maxWidth: "100%" }}
          />
        ) : (
          <div style={{ width, height }} />
        )}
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
