"use client";

import { useEffect, useRef } from "react";

import { adConfig, type AdSlotName } from "@/lib/ad-config";

/**
 * Adsterra placement that actually executes on every visitor device.
 *
 * Root cause of the previous failure: ad <script> tags rendered via
 * dangerouslySetInnerHTML / React streaming are inert — browsers do
 * not execute script elements inserted through innerHTML, and
 * Next.js streaming inserts late HTML that way. That is why ads
 * showed only sometimes (cached/first-parse) and not for other
 * visitors.
 *
 * Fix: create real script elements with document.createElement and
 * append them to the placement container. Scripts created this way
 * DO execute. Banners share the global `atOptions`, so banner
 * loaders run one at a time through a module-level chain: set
 * window.atOptions, append loader, wait for load/error (bounded),
 * then allow the next banner. No iframe/srcdoc wrapping by our
 * code, no viewport gating.
 */

type AtOptions = {
  key: string;
  format: string;
  height: number;
  width: number;
  params: Record<string, never>;
};

declare global {
  interface Window {
    atOptions?: AtOptions;
  }
}

// Serializes banner loaders so shared atOptions cannot clash.
let bannerChain: Promise<void> = Promise.resolve();

function loadScript(
  container: HTMLElement,
  src: string,
  attrs: Record<string, string> = {},
): Promise<void> {
  return new Promise((resolve) => {
    const script = document.createElement("script");
    script.src = src;
    script.setAttribute("data-cfasync", "false");
    for (const [name, value] of Object.entries(attrs)) {
      script.setAttribute(name, value);
    }
    let done = false;
    const finish = () => {
      if (!done) {
        done = true;
        resolve();
      }
    };
    script.onload = finish;
    script.onerror = finish;
    // Bounded wait: never block later banners forever.
    window.setTimeout(finish, 4000);
    container.appendChild(script);
  });
}

export function AdSlot({ slot }: { slot: AdSlotName }) {
  const ref = useRef<HTMLDivElement>(null);
  const started = useRef(false);

  useEffect(() => {
    const container = ref.current;
    if (!container || started.current) return;
    started.current = true;

    if (slot === "nativeBanner" && adConfig.nativeBanner.enabled) {
      const target = document.createElement("div");
      target.id = adConfig.nativeBanner.containerId;
      container.appendChild(target);
      void loadScript(container, adConfig.nativeBanner.src, {
        async: "",
        fetchpriority: "high",
      });
      return;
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
      if (!banner.enabled) return;
      bannerChain = bannerChain.then(async () => {
        window.atOptions = {
          key: banner.key,
          format: "iframe",
          height: banner.height,
          width: banner.width,
          params: {},
        };
        await loadScript(container, banner.src);
        // Give the loader a moment to read atOptions / write its
        // creative before the next banner overwrites atOptions.
        await new Promise((r) => window.setTimeout(r, 600));
      });
    }
  }, [slot]);

  if (slot === "popunder" || slot === "socialBar") return null;

  return (
    <div
      ref={ref}
      aria-label="Advertisement"
      style={{ maxWidth: "100%", overflow: "hidden", margin: "16px 0" }}
    />
  );
}
