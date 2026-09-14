import { createClient } from "@/lib/supabase/server";
import type { MarketingItem } from "@/lib/types";

function isSupabaseConfigured(): boolean {
  return Boolean(
    process.env.NEXT_PUBLIC_SUPABASE_URL &&
      (process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY ||
        process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY),
  );
}

/** Prefer `*` so is_published is returned after migration without 400ing before it. */
const SELECT_FIELDS = "*";
const SELECT_FIELDS_BASE =
  "id, title, image_url, redirect_url, created_at, updated_at";

/** Public gallery shows published items (no URL blocklist filter). */
function isPubliclyVisibleItem(item: MarketingItem): boolean {
  return item.is_published !== false;
}

export async function getMarketingItems(): Promise<MarketingItem[]> {
  if (!isSupabaseConfigured()) {
    return [];
  }

  const supabase = await createClient();

  const { data, error } = await supabase
    .from("marketing_items")
    .select(SELECT_FIELDS)
    .order("created_at", { ascending: false });

  if (error) {
    const fallback = await supabase
      .from("marketing_items")
      .select("id, title, image_url, redirect_url, created_at, updated_at")
      .order("created_at", { ascending: false });
    if (fallback.error) {
      throw new Error(fallback.error.message);
    }
    return ((fallback.data ?? []) as MarketingItem[]).filter(
      isPubliclyVisibleItem,
    );
  }

  return ((data ?? []) as MarketingItem[]).filter(isPubliclyVisibleItem);
}

/** Admin listing includes unpublished rows. */
export async function getAdminMarketingItems(): Promise<MarketingItem[]> {
  if (!isSupabaseConfigured()) {
    return [];
  }

  const supabase = await createClient();
  const { data, error } = await supabase
    .from("marketing_items")
    .select(SELECT_FIELDS)
    .order("created_at", { ascending: false });

  if (error) {
    const fallback = await supabase
      .from("marketing_items")
      .select("id, title, image_url, redirect_url, created_at, updated_at")
      .order("created_at", { ascending: false });
    if (fallback.error) {
      throw new Error(fallback.error.message);
    }
    return (fallback.data ?? []) as MarketingItem[];
  }

  return (data ?? []) as MarketingItem[];
}

type GetMarketingItemsPageOptions = {
  offset?: number;
  limit?: number;
  query?: string;
  /** When true, include unpublished rows (admin only). */
  includeUnsafe?: boolean;
};

export type MarketingItemsPage = {
  items: MarketingItem[];
  total: number;
};

export async function getMarketingItemsPage({
  offset = 0,
  limit = 20,
  query = "",
  includeUnsafe = false,
}: GetMarketingItemsPageOptions = {}): Promise<MarketingItemsPage> {
  if (!isSupabaseConfigured()) return { items: [], total: 0 };

  const supabase = await createClient();
  let request = supabase
    .from("marketing_items")
    .select(SELECT_FIELDS, {
      count: "exact",
    })
    .order("created_at", { ascending: false });

  // Do not SQL-filter on is_published — that column may not exist yet and
  // PostgREST returns 400. Filter with isPubliclyVisibleItem after fetch.
  const normalizedQuery = query.trim();
  if (normalizedQuery) request = request.ilike("title", `%${normalizedQuery}%`);

  const { data, error, count } = await request.range(
    offset,
    offset + limit - 1,
  );

  if (error) {
    let legacy = supabase
      .from("marketing_items")
      .select(SELECT_FIELDS_BASE, {
        count: "exact",
      })
      .order("created_at", { ascending: false });
    if (normalizedQuery) legacy = legacy.ilike("title", `%${normalizedQuery}%`);
    const legacyResult = await legacy.range(offset, offset + limit - 1);
    if (legacyResult.error) throw new Error(legacyResult.error.message);
    const legacyItems = ((legacyResult.data ?? []) as MarketingItem[]).filter(
      (item) => (includeUnsafe ? true : isPubliclyVisibleItem(item)),
    );
    return {
      items: legacyItems,
      total: includeUnsafe
        ? (legacyResult.count ?? legacyItems.length)
        : legacyItems.length,
    };
  }

  const items = ((data ?? []) as MarketingItem[]).filter((item) =>
    includeUnsafe ? true : isPubliclyVisibleItem(item),
  );

  return {
    items,
    total: includeUnsafe ? (count ?? items.length) : items.length,
  };
}
