"use client";

import { CaretDown } from "@phosphor-icons/react";
import { useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";

import {
  listAttachedDomains,
  selectAttachedDomain,
} from "@/app/admin/actions";
import type { VercelProjectDomain } from "@/lib/types";
import { normalizeHostname } from "@/lib/video-subdomain";

type DomainListProps = {
  initialActiveDomain: string;
};

export function DomainList({ initialActiveDomain }: DomainListProps) {
  const router = useRouter();
  const selectionRequestId = useRef(0);
  const [open, setOpen] = useState(false);
  const [loaded, setLoaded] = useState(false);
  const [domains, setDomains] = useState<VercelProjectDomain[]>([]);
  const [activeDomain, setActiveDomain] = useState(
    normalizeHostname(initialActiveDomain),
  );
  const [loading, setLoading] = useState(false);
  const [selecting, setSelecting] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [message, setMessage] = useState<{
    type: "success" | "error";
    text: string;
  } | null>(null);

  useEffect(() => {
    if (!open || loaded) {
      return;
    }

    let cancelled = false;

    async function fetchDomains() {
      try {
        const result = await listAttachedDomains({ fresh: true });
        if (cancelled) {
          return;
        }
        setDomains(result.domains);
        setActiveDomain(result.activeDomain ?? "");
        setError(result.error);
        setLoaded(true);
      } catch (err) {
        if (cancelled) {
          return;
        }
        setDomains([]);
        setError(
          err instanceof Error ? err.message : "Unable to load Vercel domains.",
        );
        setLoaded(true);
      } finally {
        if (!cancelled) {
          setLoading(false);
        }
      }
    }

    void fetchDomains();
    return () => {
      cancelled = true;
    };
  }, [open, loaded]);

  async function loadDomains() {
    setLoading(true);
    setError(null);
    try {
      const result = await listAttachedDomains({ fresh: true });
      setDomains(result.domains);
      setActiveDomain(result.activeDomain ?? "");
      setError(result.error);
      setLoaded(true);
    } catch (err) {
      setDomains([]);
      setError(
        err instanceof Error ? err.message : "Unable to load Vercel domains.",
      );
      setLoaded(true);
    } finally {
      setLoading(false);
    }
  }

  async function handleUse(domain: VercelProjectDomain) {
    if (domain.name === activeDomain || selecting) {
      return;
    }

    const requestId = selectionRequestId.current + 1;
    selectionRequestId.current = requestId;
    setSelecting(domain.name);
    setMessage(null);
    setError(null);

    try {
      const result = await selectAttachedDomain(domain.name);
      if (requestId !== selectionRequestId.current) {
        return;
      }

      if (result.error || !result.activeDomain) {
        setMessage({
          type: "error",
          text: result.error ?? "Unable to select that subdomain.",
        });
        return;
      }

      setActiveDomain(result.activeDomain);
      setMessage({
        type: "success",
        text: `${result.activeDomain} is now the active video subdomain.`,
      });
      router.refresh();
    } catch (err) {
      if (requestId !== selectionRequestId.current) {
        return;
      }
      setMessage({
        type: "error",
        text:
          err instanceof Error
            ? err.message
            : "Unable to select that subdomain.",
      });
    } finally {
      if (requestId === selectionRequestId.current) {
        setSelecting(null);
      }
    }
  }

  const busy = loading || Boolean(selecting);

  function handleToggle() {
    const next = !open;
    setOpen(next);
    if (next && !loaded) {
      setLoading(true);
    }
  }

  return (
    <div className="rounded-[var(--radius-card)] border border-[var(--border)] bg-[var(--surface)] p-5">
      <button
        type="button"
        onClick={handleToggle}
        aria-expanded={open}
        aria-controls="video-subdomain-panel"
        className="flex w-full items-start justify-between gap-4 text-left"
      >
        <span>
          <span className="block font-[family-name:var(--font-display)] text-2xl text-[var(--ink)]">
            Video subdomain
          </span>
          {activeDomain ? (
            <span className="mt-1 block text-sm text-[var(--muted)]">
              Currently using{" "}
              <span className="font-medium text-[var(--ink)]">
                {activeDomain}
              </span>
            </span>
          ) : null}
        </span>
        <CaretDown
          size={20}
          weight="bold"
          className={`mt-1 shrink-0 text-[var(--ink)] transition-transform ${open ? "rotate-0" : "-rotate-90"}`}
        />
      </button>

      {open ? (
        <div id="video-subdomain-panel">
          <p className="mt-3 text-sm text-[var(--muted)]">
            Choose a Vercel subdomain. It becomes the Watch Now CTA on the
            landing page.
            {!loading && !error && domains.length > 0
              ? ` ${domains.length} attached.`
              : null}
          </p>

          {error ? (
            <div className="mt-4 rounded-[var(--radius-message)] border border-red-200 bg-red-50 px-3 py-2 text-sm text-red-800">
              <p>{error}</p>
              <button
                type="button"
                onClick={() => {
                  void loadDomains();
                }}
                disabled={loading}
                className="mt-2 text-sm font-medium underline-offset-2 hover:underline disabled:opacity-60"
              >
                Try again
              </button>
            </div>
          ) : null}

          {message ? (
            <p
              className={`mt-4 rounded-[var(--radius-message)] border px-3 py-2 text-sm ${
                message.type === "success"
                  ? "border-[var(--accent)]/30 bg-[var(--accent)]/8 text-[var(--accent)]"
                  : "border-red-200 bg-red-50 text-red-800"
              }`}
            >
              {message.text}
            </p>
          ) : null}

          {loading ? (
            <div className="mt-6 space-y-3">
              {Array.from({ length: 3 }).map((_, index) => (
                <div
                  key={index}
                  className="h-16 animate-pulse rounded-[var(--radius-image)] bg-[var(--surface-muted)]"
                />
              ))}
            </div>
          ) : !error && domains.length === 0 ? (
            <p className="mt-8 rounded-[var(--radius-card)] border border-dashed border-[var(--border-strong)] px-4 py-10 text-center text-sm text-[var(--muted)]">
              No subdomains are attached to this Vercel project.
            </p>
          ) : !error ? (
            <ul className="mt-6 divide-y divide-[var(--border)] border-t border-[var(--border)]">
              {domains.map((domain) => {
                const isActive = domain.name === activeDomain;
                const isSelecting = selecting === domain.name;

                return (
                  <li
                    key={domain.name}
                    className={`flex flex-col gap-3 py-4 sm:flex-row sm:items-center ${
                      isActive
                        ? "sm:-mx-3 sm:rounded-[var(--radius-image)] sm:bg-white/5 sm:px-3"
                        : ""
                    }`}
                  >
                    <div className="min-w-0 flex-1">
                      <div className="flex flex-wrap items-center gap-2">
                        <p className="truncate font-medium text-[var(--ink)]">
                          {domain.name}
                        </p>
                        {isActive ? (
                          <span className="rounded-full border border-[var(--lime)] bg-[var(--lime)] px-2 py-0.5 text-[10px] font-bold uppercase tracking-wide text-[#151614]">
                            Active
                          </span>
                        ) : null}
                      </div>
                      <p className="mt-1 text-xs text-[var(--muted)]">
                        {domain.verified ? "Verified" : "Pending verification"}
                      </p>
                    </div>
                    {isActive ? (
                      <span className="inline-flex h-9 items-center rounded-[var(--radius-control)] border border-[var(--border-strong)] px-3 text-sm text-[var(--muted)]">
                        Used
                      </span>
                    ) : (
                      <button
                        type="button"
                        onClick={() => {
                          void handleUse(domain);
                        }}
                        disabled={busy}
                        className="h-9 rounded-[var(--radius-control)] border border-[var(--lime)] bg-[var(--lime)] px-3 text-sm font-semibold text-[#151614] transition-opacity hover:opacity-85 disabled:cursor-not-allowed disabled:opacity-60"
                      >
                        {isSelecting ? "Using..." : "Use"}
                      </button>
                    )}
                  </li>
                );
              })}
            </ul>
          ) : null}
        </div>
      ) : null}
    </div>
  );
}
