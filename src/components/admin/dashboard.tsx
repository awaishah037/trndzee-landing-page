"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";

import { AdminModal } from "@/components/admin/admin-modal";
import { DomainList } from "@/components/admin/domain-list";
import { ItemForm } from "@/components/admin/item-form";
import { ItemList } from "@/components/admin/item-list";
import { createClient } from "@/lib/supabase/client";
import type { MarketingItem } from "@/lib/types";

type AdminDashboardProps = {
  initialItems: MarketingItem[];
  initialActiveDomain: string;
};

export function AdminDashboard({
  initialItems,
  initialActiveDomain,
}: AdminDashboardProps) {
  const router = useRouter();
  const [items, setItems] = useState(initialItems);
  const [editingItem, setEditingItem] = useState<MarketingItem | null>(null);
  const [signingOut, setSigningOut] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function handleChanged() {
    setError(null);
    try {
      const supabase = createClient();
      // Use `*` so is_published is included after migration without 400ing before it.
      const { data, error: fetchError } = await supabase
        .from("marketing_items")
        .select("*")
        .order("created_at", { ascending: false });
      if (fetchError) {
        const legacy = await supabase
          .from("marketing_items")
          .select("id, title, image_url, redirect_url, created_at, updated_at")
          .order("created_at", { ascending: false });
        if (legacy.error) throw new Error(legacy.error.message);
        setItems(legacy.data ?? []);
      } else {
        setItems(data ?? []);
      }
      setEditingItem(null);
      router.refresh();
    } catch (err) { setError(err instanceof Error ? err.message : "Unable to load items."); }
  }

  async function handleSignOut() {
    setSigningOut(true);
    const supabase = createClient();
    await supabase.auth.signOut();
    router.replace("/admin");
    router.refresh();
  }

  return (
    <div className="mx-auto w-full max-w-5xl px-6 py-10 text-[var(--background)] [--border:rgba(255,255,255,.1)] [--border-strong:rgba(255,255,255,.18)] [--ink:#f5f0e6] [--muted:rgba(255,255,255,.5)] [--surface-muted:#242524] [--surface:#181918]">
      <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between"><div><p className="text-xs font-medium uppercase tracking-[0.18em] text-[var(--accent)]">Admin</p><h1 className="mt-2 font-[family-name:var(--font-display)] text-4xl font-black tracking-[-0.04em] text-[var(--ink)]">Content panel</h1><p className="mt-2 text-sm text-[var(--muted)]">Manage the images, titles, and destinations shown on Watch Now.</p></div><button type="button" onClick={handleSignOut} disabled={signingOut} className="h-10 rounded-[var(--radius-control)] border border-[var(--border-strong)] px-4 text-sm text-[var(--ink)] transition-colors hover:border-[var(--ink)] disabled:opacity-60">{signingOut ? "Signing out..." : "Sign out"}</button></div>
      {error ? <p className="mb-5 rounded-[var(--radius-message)] border border-red-200 bg-red-50 px-3 py-2 text-sm text-red-800">{error}</p> : null}
      <div className="space-y-6">
        <DomainList initialActiveDomain={initialActiveDomain} />
        <ItemForm key="create" onSaved={handleChanged} onCancelEdit={() => undefined} />
        <ItemList items={items} loading={false} onEdit={setEditingItem} onChanged={handleChanged} />
      </div>
      <AdminModal
        open={Boolean(editingItem)}
        title="Edit content"
        onClose={() => setEditingItem(null)}
      >
        {editingItem ? (
          <ItemForm
            key={editingItem.id}
            editingItem={editingItem}
            onSaved={handleChanged}
            onCancelEdit={() => setEditingItem(null)}
          />
        ) : null}
      </AdminModal>
    </div>
  );
}
