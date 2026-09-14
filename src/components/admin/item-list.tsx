"use client";

import Image from "next/image";
import { useState } from "react";
import { AdminModal } from "@/components/admin/admin-modal";
import { createClient } from "@/lib/supabase/client";
import type { MarketingItem } from "@/lib/types";

type ItemListProps = {
  items: MarketingItem[];
  loading: boolean;
  onEdit: (item: MarketingItem) => void;
  onChanged: () => void;
};

export function ItemList({ items, loading, onEdit, onChanged }: ItemListProps) {
  const [deletingId, setDeletingId] = useState<string | null>(null);
  const [pendingDelete, setPendingDelete] = useState<MarketingItem | null>(null);
  const [error, setError] = useState<string | null>(null);

  async function handleDelete(item: MarketingItem) {
    setDeletingId(item.id);
    setError(null);
    try {
      const supabase = createClient();
      const { error: deleteError } = await supabase
        .from("marketing_items")
        .delete()
        .eq("id", item.id);
      if (deleteError) throw new Error(deleteError.message);
      setPendingDelete(null);
      onChanged();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Unable to delete item.");
    } finally {
      setDeletingId(null);
    }
  }

  if (loading) {
    return (
      <div className="rounded-[var(--radius-card)] border border-[var(--border)] bg-[var(--surface)] p-5">
        <div className="space-y-3">
          {Array.from({ length: 3 }).map((_, index) => (
            <div
              key={index}
              className="h-20 animate-pulse rounded-[var(--radius-image)] bg-[var(--surface-muted)]"
            />
          ))}
        </div>
      </div>
    );
  }

  return (
    <>
      <div className="rounded-[var(--radius-card)] border border-[var(--border)] bg-[var(--surface)] p-5">
        <h2 className="font-[family-name:var(--font-display)] text-2xl text-[var(--ink)]">
          Existing items
        </h2>
        <p className="mt-1 text-sm text-[var(--muted)]">
          {items.length} item{items.length === 1 ? "" : "s"} in the gallery.
        </p>
        {error ? (
          <p className="mt-4 rounded-[var(--radius-message)] border border-red-200 bg-red-50 px-3 py-2 text-sm text-red-800">
            {error}
          </p>
        ) : null}
        {items.length === 0 ? (
          <p className="mt-8 rounded-[var(--radius-card)] border border-dashed border-[var(--border-strong)] px-4 py-10 text-center text-sm text-[var(--muted)]">
            No marketing items yet. Add your first campaign above.
          </p>
        ) : (
          <ul className="mt-6 divide-y divide-[var(--border)] border-t border-[var(--border)]">
            {items.map((item) => {
              const unpublished = item.is_published === false;
              return (
                <li
                  key={item.id}
                  className="flex flex-col gap-4 py-4 sm:flex-row sm:items-center"
                >
                  <div className="relative h-16 w-24 shrink-0 overflow-hidden rounded-[var(--radius-image)] bg-[var(--surface-muted)]">
                    <Image
                      src={item.image_url}
                      alt={item.title}
                      fill
                      className="object-cover"
                      sizes="96px"
                    />
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <p className="truncate font-medium text-[var(--ink)]">
                        {item.title}
                      </p>
                      {unpublished ? (
                        <span className="rounded-full border border-amber-400/40 bg-amber-500/15 px-2 py-0.5 text-[10px] font-bold uppercase tracking-wide text-amber-100">
                          Unpublished
                        </span>
                      ) : (
                        <span className="rounded-full border border-[var(--lime)]/40 bg-[var(--lime)]/15 px-2 py-0.5 text-[10px] font-bold uppercase tracking-wide text-[var(--lime)]">
                          Live on Watch Now
                        </span>
                      )}
                    </div>
                    <a
                      href={item.redirect_url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-1 block truncate text-xs text-[var(--muted)] hover:text-[var(--accent)]"
                    >
                      {item.redirect_url}
                    </a>
                  </div>
                  <div className="flex gap-2">
                    <button
                      type="button"
                      onClick={() => onEdit(item)}
                      className="h-9 rounded-[var(--radius-control)] border border-[var(--border-strong)] px-3 text-sm text-[var(--ink)] transition-colors hover:border-[var(--ink)]"
                    >
                      Edit
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setError(null);
                        setPendingDelete(item);
                      }}
                      className="h-9 rounded-[var(--radius-control)] border border-red-300 px-3 text-sm text-red-800 transition-colors hover:bg-red-50"
                    >
                      Delete
                    </button>
                  </div>
                </li>
              );
            })}
          </ul>
        )}
      </div>

      <AdminModal
        open={Boolean(pendingDelete)}
        title="Delete content?"
        width="sm"
        onClose={() => {
          if (!deletingId) setPendingDelete(null);
        }}
      >
        {pendingDelete ? (
          <div>
            <div className="flex items-center gap-4">
              <div className="relative size-20 shrink-0 overflow-hidden rounded-[var(--radius-image)] bg-[var(--surface-muted)]">
                <Image
                  src={pendingDelete.image_url}
                  alt=""
                  fill
                  className="object-cover"
                  sizes="80px"
                />
              </div>
              <div className="min-w-0">
                <p className="font-semibold text-[var(--ink)]">
                  {pendingDelete.title}
                </p>
                <p className="mt-1 text-sm leading-5 text-[var(--muted)]">
                  This permanently removes the item from Watch Now. This action
                  cannot be undone.
                </p>
              </div>
            </div>
            <div className="mt-6 flex flex-col-reverse gap-2 sm:flex-row sm:justify-end">
              <button
                type="button"
                disabled={Boolean(deletingId)}
                onClick={() => setPendingDelete(null)}
                className="h-11 rounded-[var(--radius-control)] border border-[var(--border-strong)] px-5 text-sm font-medium text-[var(--ink)] hover:border-[var(--ink)] disabled:opacity-50"
              >
                Cancel
              </button>
              <button
                type="button"
                disabled={Boolean(deletingId)}
                onClick={() => handleDelete(pendingDelete)}
                className="h-11 rounded-[var(--radius-control)] border border-red-700 bg-red-700 px-5 text-sm font-medium text-white transition-colors hover:bg-red-800 disabled:cursor-not-allowed disabled:opacity-60"
              >
                {deletingId ? "Deleting..." : "Delete permanently"}
              </button>
            </div>
          </div>
        ) : null}
      </AdminModal>
    </>
  );
}
