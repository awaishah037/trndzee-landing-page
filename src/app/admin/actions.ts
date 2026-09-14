"use server";

import { revalidatePath } from "next/cache";

import {
  getStoredActiveVideoSubdomain,
  saveActiveVideoSubdomain,
} from "@/lib/site-settings";
import { createClient } from "@/lib/supabase/server";
import type { VercelProjectDomain } from "@/lib/types";
import { parseSelectableHostname } from "@/lib/video-subdomain";
import { getVercelProjectDomains } from "@/lib/vercel-domains";

async function requireAdmin() {
  const supabase = await createClient();
  const { data, error } = await supabase.auth.getClaims();

  if (error || !data?.claims?.sub) {
    throw new Error("Unauthorized.");
  }
}

export async function listAttachedDomains(options?: {
  fresh?: boolean;
}): Promise<{
  domains: VercelProjectDomain[];
  activeDomain: string | null;
  error: string | null;
}> {
  try {
    await requireAdmin();
  } catch (err) {
    return {
      domains: [],
      activeDomain: null,
      error:
        err instanceof Error ? err.message : "Unable to load Vercel domains.",
    };
  }

  const activeDomain = await getStoredActiveVideoSubdomain();

  try {
    return {
      domains: await getVercelProjectDomains({ fresh: options?.fresh }),
      activeDomain,
      error: null,
    };
  } catch (err) {
    return {
      domains: [],
      activeDomain,
      error:
        err instanceof Error ? err.message : "Unable to load Vercel domains.",
    };
  }
}

export async function selectAttachedDomain(name: string): Promise<{
  activeDomain: string | null;
  error: string | null;
}> {
  try {
    await requireAdmin();

    const hostname = parseSelectableHostname(name);
    if (!hostname) {
      return { activeDomain: null, error: "A valid subdomain is required." };
    }

    const domains = await getVercelProjectDomains({ fresh: true });
    const match = domains.find((domain) => domain.name === hostname);
    if (!match) {
      return {
        activeDomain: null,
        error: "That domain is not attached to this Vercel project.",
      };
    }

    const activeDomain = await saveActiveVideoSubdomain(match.name);
    revalidatePath("/");
    revalidatePath("/admin");
    return { activeDomain, error: null };
  } catch (err) {
    return {
      activeDomain: null,
      error:
        err instanceof Error ? err.message : "Unable to select that subdomain.",
    };
  }
}
