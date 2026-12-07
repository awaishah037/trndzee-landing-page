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
 * Sequential queue for banner units. Adsterra support (German,
 * 2026-12-07): do not put the banner in a frame. No frame element
 * is created by this code. Each banner is placed directly in the
 * page DOM exactly as supplied: an inline atOptions script
 * immediately followed by its loader script, adjacent in the
 * placement container. Banners share global atOptions, so they
 * load one at a time through this queue.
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

    // Direct supplied code, adjacent in DOM: inline atOptions
    // script first, loader script immediately after it.
    const optionsScript = document.createElement("script");
    optionsScript.dataset.adSlot = `${slot}-options`;
    if (nonce) optionsScript.nonce = nonce;
    optionsScript.textContent =
      `atOptions = {'key':'${bannerKey}','format':'iframe',` +
      `'height':${height},'width':${width},'params':{}};`;
    host.appendChild(optionsScript);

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

    // Wait (bounded) for loader to insert its creative next to
    // the script tags before next banner sets atOptions.
    const waitForCreative = () => {
      const deadline = Date.now() + 2500;
      const check = () => {
        if (host.children.length > 2 || Date.now() >= deadline) {
          finish();
          return;
        }
        window.setTimeout(check, 100);
      };
      check();
    };

    script.addEventListener("load", waitForCreative);
    script.addEventListener("error", finish);
    // Hard cap in case neither load nor error fires.
    window.setTimeout(finish, 6000);

    host.appendChild(script);
  });
}

/**
 * Injects an Adsterra script at its placement in the DOM.
 *
 * Scripts are appended directly inside the placement container,
 * never inside a frame. Popunder/Social Bar are parser-inserted
 * direct scripts in the root layout. Banners load direct in-page,
 * serialized through the queue above. Desktop banners are gated
 * by matchMedia, so they never load on mobile.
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
    if (slot === "nativeBanner") {
      script.async = true;
      script.fetchPriority = "high";
    } else {
      script.async = false;
    }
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
