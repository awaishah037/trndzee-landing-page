import type { Metadata } from "next";

import { AdminDashboard } from "@/components/admin/dashboard";
import { LoginForm } from "@/components/admin/login-form";
import { SiteHeader } from "@/components/site-header";
import { getAdminMarketingItems } from "@/lib/marketing";
import {
  getStoredActiveVideoSubdomain,
  getVideoSubdomainUrl,
} from "@/lib/site-settings";
import { createClient } from "@/lib/supabase/server";
import type { MarketingItem } from "@/lib/types";

export const metadata: Metadata = { title: "Admin", description: "Protected administrator panel.", robots: { index: false, follow: false } };
export const dynamic = "force-dynamic";

export default async function AdminPage() {
  const supabase = await createClient();
  const { data, error } = await supabase.auth.getClaims();
  const isAuthenticated = !error && Boolean(data?.claims?.sub);
  let initialItems: MarketingItem[] = [];
  let initialActiveDomain = "";
  let watchHref = "";

  if (isAuthenticated) {
    try { initialItems = await getAdminMarketingItems(); } catch { initialItems = []; }
    initialActiveDomain = (await getStoredActiveVideoSubdomain()) ?? "";
    watchHref = await getVideoSubdomainUrl();
  }

  if (!isAuthenticated) {
    return <main className="grid min-h-screen place-items-center bg-[#101110] px-6 py-12"><LoginForm /></main>;
  }

  return <><SiteHeader active="admin" dark watchHref={watchHref} /><main className="min-h-screen flex-1 bg-[#101110]"><AdminDashboard initialItems={initialItems} initialActiveDomain={initialActiveDomain} /></main></>;
}
