import { createClient } from "@/lib/supabase/server";
import {
  getFallbackVideoSubdomainHostname,
  normalizeHostname,
  toVideoSubdomainUrl,
} from "@/lib/video-subdomain";

const SETTINGS_ROW_ID = 1;

export async function getStoredActiveVideoSubdomain(): Promise<string | null> {
  try {
    const supabase = await createClient();
    const { data, error } = await supabase
      .from("site_settings")
      .select("video_subdomain")
      .eq("id", SETTINGS_ROW_ID)
      .maybeSingle();

    if (error) {
      return null;
    }

    return normalizeHostname(data?.video_subdomain ?? "") || null;
  } catch {
    return null;
  }
}

export async function getActiveVideoSubdomain(): Promise<string> {
  return (
    (await getStoredActiveVideoSubdomain()) ??
    getFallbackVideoSubdomainHostname()
  );
}

export async function getVideoSubdomainUrl(): Promise<string> {
  return toVideoSubdomainUrl(await getActiveVideoSubdomain());
}

export async function getActiveDomainUrl(path = "/"): Promise<string> {
  const origin = (await getVideoSubdomainUrl()).replace(/\/$/, "");
  if (!path || path === "/") {
    return `${origin}/`;
  }

  return `${origin}${path.startsWith("/") ? path : `/${path}`}`;
}

export async function saveActiveVideoSubdomain(
  hostname: string,
): Promise<string> {
  const normalized = normalizeHostname(hostname);
  if (!normalized) {
    throw new Error("A valid subdomain is required.");
  }

  const supabase = await createClient();
  const { error: writeError } = await supabase.from("site_settings").upsert(
    {
      id: SETTINGS_ROW_ID,
      video_subdomain: normalized,
    },
    { onConflict: "id" },
  );

  if (writeError) {
    throw new Error(writeError.message);
  }

  const stored = await getStoredActiveVideoSubdomain();
  if (!stored) {
    throw new Error("Unable to persist the selected subdomain.");
  }

  return stored;
}
