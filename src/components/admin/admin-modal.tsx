"use client";

import { X } from "@phosphor-icons/react";
import { useEffect, type ReactNode } from "react";

type AdminModalProps = {
  open: boolean;
  title: string;
  onClose: () => void;
  children: ReactNode;
  width?: "sm" | "lg";
};

export function AdminModal({
  open,
  title,
  onClose,
  children,
  width = "lg",
}: AdminModalProps) {
  useEffect(() => {
    if (!open) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") onClose();
    }

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-[80] flex items-end justify-center bg-black/55 p-0 backdrop-blur-[2px] sm:items-center sm:p-6"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <section
        role="dialog"
        aria-modal="true"
        aria-label={title}
        className={`max-h-[92dvh] w-full overflow-y-auto rounded-t-[var(--radius-card)] bg-[var(--surface)] shadow-2xl sm:rounded-[var(--radius-card)] ${
          width === "sm" ? "sm:max-w-md" : "sm:max-w-3xl"
        }`}
      >
        <header className="sticky top-0 z-10 flex items-center justify-between border-b border-[var(--border)] bg-[var(--surface)] px-5 py-4">
          <h2 className="font-[family-name:var(--font-display)] text-xl font-bold text-[var(--ink)]">
            {title}
          </h2>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close modal"
            className="grid size-9 place-items-center rounded-full border border-[var(--border-strong)] text-[var(--ink)] transition-colors hover:bg-[var(--surface-muted)]"
          >
            <X size={18} weight="bold" />
          </button>
        </header>
        <div className="p-4 sm:p-5">{children}</div>
      </section>
    </div>
  );
}
