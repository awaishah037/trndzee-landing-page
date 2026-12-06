import { unstable_cache } from "next/cache";

import type { VercelProjectDomain } from "@/lib/types";

const VERCEL_DOMAINS_URL = "https://api.vercel.com/v9/projects";
const PAGE_SIZE = 100;
const MAX_PAGES = 50;
const VERCEL_DOMAINS_CACHE_TAG = "vercel-project-domains";
const VERCEL_DOMAINS_REVALIDATE_SECONDS = 300;

type VercelDomainRecord = {
  name?: string;
  apexName?: string;
  projectId?: string;
  verified?: boolean;
};

type VercelDomainsResponse = {
  domains?: VercelDomainRecord[];
  pagination?: {
    count?: number;
    next?: number | null;
    prev?: number | null;
  };
  error?: {
    code?: string;
    message?: string;
  };
};

type VercelConfig = {
  token: string;
  projectId: string;
  teamId?: string;
  baseDomain: string;
};

function hostnameFromUrl(raw: string | undefined): string | null {
  if (!raw?.trim()) {
    return null;
  }

  const value = raw.trim().toLowerCase();

  try {
    const hostname = value.includes("://")
      ? new URL(value).hostname
      : value.replace(/\/.*$/, "");
    const normalized = hostname.replace(/\.$/, "").replace(/^www\./, "");
    return normalized || null;
  } catch {
    return null;
  }
}

function isLocalHostname(hostname: string): boolean {
  return (
    hostname === "localhost" ||
    hostname.endsWith(".localhost") ||
    hostname === "127.0.0.1" ||
    hostname === "::1"
  );
}

function getConfiguredBaseDomain(): string {
  const fromEnv = hostnameFromUrl(process.env.VERCEL_BASE_DOMAIN);
  if (fromEnv) {
    return fromEnv;
  }

  const fromSiteUrl = hostnameFromUrl(process.env.NEXT_PUBLIC_SITE_URL);
  if (fromSiteUrl && !isLocalHostname(fromSiteUrl)) {
    return fromSiteUrl;
  }

  // Base domain for subdomain selection stays the apex, even though
  // the article site canonical origin is the stories subdomain.
  return "trendzee.info";
}

function getVercelConfig(): VercelConfig {
  const token = process.env.VERCEL_TOKEN?.trim();
  const projectId = process.env.VERCEL_DOMAINS_PROJECT_ID?.trim();
  const teamId =
    process.env.VERCEL_TEAM_ID?.trim() ||
    process.env.VERCEL_ORG_ID?.trim() ||
    undefined;

  if (!token) {
    throw new Error(
      "Missing VERCEL_TOKEN. Add a Vercel access token to .env.local (or the hosting env) and restart the app.",
    );
  }

  if (!projectId) {
    throw new Error(
      "Missing VERCEL_DOMAINS_PROJECT_ID. Set this to the videos Vercel project id (the one that already has the subdomains), not the landing project.",
    );
  }

  return {
    token,
    projectId,
    teamId,
    baseDomain: getConfiguredBaseDomain(),
  };
}

function isPlatformHostname(hostname: string): boolean {
  return hostname.endsWith(".vercel.app") || hostname.endsWith(".now.sh");
}

function isSelectableSubdomain(hostname: string, baseDomain: string): boolean {
  const host = hostname.trim().toLowerCase().replace(/\.$/, "");
  const base = baseDomain
    .trim()
    .toLowerCase()
    .replace(/\.$/, "")
    .replace(/^www\./, "");
  if (!host || host.startsWith("*.") || isPlatformHostname(host)) {
    return false;
  }

  if (base && (host === base || host === `www.${base}`)) {
    return false;
  }

  return host.includes(".");
}

function vercelErrorMessage(status: number, body: VercelDomainsResponse): string {
  const message = body.error?.message?.trim();
  if (message) {
    return message;
  }

  if (status === 401 || status === 403) {
    return "Vercel rejected the request. Check VERCEL_TOKEN and project access.";
  }

  if (status === 404) {
    return "Vercel project not found. Check VERCEL_PROJECT_ID.";
  }

  return `Unable to list Vercel domains (${status}).`;
}

function toProjectDomain(record: VercelDomainRecord): VercelProjectDomain | null {
  const name = record.name?.trim().toLowerCase();
  if (!name) {
    return null;
  }

  const verified = Boolean(record.verified);
  return {
    name,
    verified,
    status: verified ? "verified" : "pending",
  };
}

async function fetchProjectDomainPage(
  config: VercelConfig,
  until?: number,
): Promise<VercelDomainsResponse> {
  const url = new URL(
    `${VERCEL_DOMAINS_URL}/${encodeURIComponent(config.projectId)}/domains`,
  );
  url.searchParams.set("limit", String(PAGE_SIZE));
  url.searchParams.set("production", "true");

  if (config.teamId) {
    url.searchParams.set("teamId", config.teamId);
  }

  if (until != null) {
    url.searchParams.set("until", String(until));
  }

  const response = await fetch(url, {
    method: "GET",
    headers: {
      Authorization: `Bearer ${config.token}`,
      Accept: "application/json",
    },
    cache: "no-store",
    signal: AbortSignal.timeout(15_000),
  });

  let body: VercelDomainsResponse = {};
  try {
    body = (await response.json()) as VercelDomainsResponse;
  } catch {
    body = {};
  }

  if (!response.ok) {
    throw new Error(vercelErrorMessage(response.status, body));
  }

  return body;
}

async function listProjectSubdomains(
  config: VercelConfig,
): Promise<VercelProjectDomain[]> {
  const records: VercelDomainRecord[] = [];
  let until: number | undefined;
  let pages = 0;

  while (pages < MAX_PAGES) {
    const page = await fetchProjectDomainPage(config, until);
    records.push(...(page.domains ?? []));
    pages += 1;

    const next = page.pagination?.next;
    const pageSize = page.domains?.length ?? 0;
    if (next == null || next === until || pageSize === 0) {
      break;
    }

    until = next;
  }

  const seen = new Set<string>();
  const domains: VercelProjectDomain[] = [];

  for (const record of records) {
    const domain = toProjectDomain(record);
    if (!domain || seen.has(domain.name)) {
      continue;
    }

    if (!isSelectableSubdomain(domain.name, config.baseDomain)) {
      continue;
    }

    seen.add(domain.name);
    domains.push(domain);
  }

  domains.sort((a, b) => a.name.localeCompare(b.name));
  return domains;
}

const getCachedVercelProjectDomains = unstable_cache(
  async (projectId: string, teamId: string, baseDomain: string) => {
    const token = process.env.VERCEL_TOKEN?.trim();
    if (!token) {
      throw new Error(
        "Missing VERCEL_TOKEN. Add a Vercel access token to .env.local (or the hosting env) and restart the app.",
      );
    }

    return listProjectSubdomains({
      token,
      projectId,
      teamId: teamId || undefined,
      baseDomain,
    });
  },
  ["vercel-project-domains", "all-project-domains-v2"],
  {
    revalidate: VERCEL_DOMAINS_REVALIDATE_SECONDS,
    tags: [VERCEL_DOMAINS_CACHE_TAG],
  },
);

export async function getVercelProjectDomains(
  options?: { fresh?: boolean },
): Promise<VercelProjectDomain[]> {
  const config = getVercelConfig();

  if (options?.fresh) {
    return listProjectSubdomains(config);
  }

  return getCachedVercelProjectDomains(
    config.projectId,
    config.teamId ?? "",
    config.baseDomain,
  );
}
