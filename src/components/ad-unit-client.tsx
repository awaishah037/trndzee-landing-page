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
    | "banner160x600"
    | "banner160x300";
  src: string;
  nonce?: string;
  containerId?: string;
  bannerKey?: string;
  width?: number;
  height?: number;
  /** Desktop units: only load at/above this viewport width. */
  minWidth?: number;
};

declare global {
  interface Window {
    atOptions?: Record<string, unknown>;
    __trendzeeGlobalAds?: Set<string>;
  }
}

/**
 * Sequential queue for iframe banner units.
 *
 * Every Adsterra iframe banner reads the shared global
 * `window.atOptions` when its loader executes, so banners on the
 * same page (e.g. article: 728x90 + 468x60 + 160x600 + 300x250)
 * must load one at a time: set atOptions, append the loader inside
 * its placement container, wait for the loader to run and create
 * its iframe, only then move to the next banner.
 *
 * Desktop banners previously rendered in isolated srcdoc iframes;
 * Adsterra registered zero impressions for them while the directly
 * injected original units registered impressions, so all banners
 * now use the same direct in-page injection, serialized by this
 * queue instead of iframe isolation.
 */
let bannerQueue: Promise<void> = Promise.resolve();

function enqueueBanner(task: () => Promise<void>): void {
  bannerQueue = bannerQueue.then(task, task);
}

function loadBanner(
  host: HTMLElement,
  slot: string,
  src: string,
  nonce: string | undefined,
  bannerKey: string,
  width: number,
  height: number,
): Promise<void> {
  return new Promise((resolve) => {
    if (host.querySelector(`script[data-ad-slot="${slot}"]`)) {
      resolve();
      return;
    }

    window.atOptions = {
      key: bannerKey,
      format: "iframe",
      height,
      width,
      params: {},
    };

    const script = document.createElement("script");
    script.src = src;
    script.async = false;
    script.dataset.cfasync = "false";
    script.dataset.adSlot = slot;
    if (nonce) {
      script.nonce = nonce;
    }

    let settled = false;
    const finish = () => {
      if (!settled) {
        settled = true;
        resolve();
      }
    };

    // The loader reads atOptions when it executes and inserts its
    // creative iframe next to the script tag. Wait for that iframe
    // (bounded, so a no-fill unit cannot stall the queue) before
    // the next banner overwrites window.atOptions.
    const waitForIframe = () => {
      const deadline = Date.now() + 2500;
      const check = () => {
        if (host.querySelector("iframe") || Date.now() >= deadline) {
          finish();
          return;
        }
        window.setTimeout(check, 100);
      };
      check();
    };

    script.addEventListener("load", waitForIframe);
    script.addEventListener("error", finish);
    // Hard cap in case neither load nor error fires.
    window.setTimeout(finish, 6000);

    host.appendChild(script);
  });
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
 * page view from <body>. Iframe banners load direct in-page,
 * serialized through the banner queue above. Desktop banners are
 * additionally gated by matchMedia, so they never load on mobile.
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
    if (!viewportOk) {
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
      enqueueBanner(() =>
        loadBanner(host, slot, src, nonce, bannerKey, width, height),
      );
      return;
    }

    const script = document.createElement("script");
    script.src = src;
    script.async = false;
    script.dataset.cfasync = "false";
    script.dataset.adSlot = slot;
    if (nonce) {
      script.nonce = nonce;
    }
    host.appendChild(script);
  }, [slot, src, nonce, bannerKey, width, height, viewportOk]);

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

  // Desktop units stay hidden below their breakpoint and reserve
  // no height there, so mobile layout is untouched. Reserved
  // height is modest; the creative expands the slot when it fills,
  // so a no-fill unit leaves no large blank gap.
  const visibility =
    slot === "banner728x90"
      ? "hidden min-[768px]:flex"
      : slot === "banner468x60"
        ? "hidden min-[500px]:flex"
        : slot === "banner160x600" || slot === "banner160x300"
          ? "hidden min-[1024px]:flex"
          : "flex";
  const minHeight =
    slot === "banner300x250" ||
    slot === "banner160x600" ||
    slot === "banner160x300"
      ? "min-h-[90px]"
      : slot === "banner728x90"
        ? "min-h-[90px]"
        : slot === "banner468x60"
          ? "min-h-[60px]"
          : "min-h-[50px]";

  return (
    <div
      aria-label="Advertisement"
      className={`my-4 w-full justify-center overflow-hidden ${visibility}`}
    >
      <div
        className={`max-w-full overflow-hidden ${minHeight}`}
        style={{ width }}
        ref={ref}
      />
    </div>
  );
}
