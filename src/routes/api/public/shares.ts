import { createFileRoute } from "@tanstack/react-router";
import { getRedisCache, setRedisCache } from "@/lib/redis";

const CORS_HEADERS: Record<string, string> = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Methods": "GET, POST, OPTIONS",
  "Access-Control-Allow-Headers": "Content-Type, Authorization, X-Requested-With",
};

const REDIS_URL = "https://patient-hagfish-75158.upstash.io";
const REDIS_TOKEN = "gQAAAAAAASWWAAIgcDIwZDk0MmM4ZDlhOTU0NDE5ODBkODU1ZGJiNzBhMzU1Yw";
const REDIS_PREFIX = "quran_cache:shares:";
const ONE_YEAR_SECONDS = 31536000;
const MEMORY_TTL_MS = 8000;

export const SHARE_CHANNELS = [
  "facebook",
  "whatsapp",
  "x",
  "telegram",
  "email",
  "copy",
] as const;

export type ShareChannel = (typeof SHARE_CHANNELS)[number];

export interface ShareCounts {
  facebook: number;
  whatsapp: number;
  x: number;
  telegram: number;
  email: number;
  copy: number;
  total: number;
}

const DEFAULT_COUNTS: ShareCounts = {
  facebook: 0,
  whatsapp: 0,
  x: 0,
  telegram: 0,
  email: 0,
  copy: 0,
  total: 0,
};

const inMemoryShares = new Map<string, { counts: ShareCounts; cachedAt: number }>();

function getNormalizedSlug(rawSlug?: string | null): string {
  if (!rawSlug) return "general";
  try {
    return decodeURIComponent(rawSlug).trim().toLowerCase();
  } catch {
    return rawSlug.trim().toLowerCase();
  }
}

function normalizeCounts(raw?: Partial<ShareCounts> | null): ShareCounts {
  const facebook = Math.max(0, Number(raw?.facebook) || 0);
  const whatsapp = Math.max(0, Number(raw?.whatsapp) || 0);
  const x = Math.max(0, Number(raw?.x) || 0);
  const telegram = Math.max(0, Number(raw?.telegram) || 0);
  const email = Math.max(0, Number(raw?.email) || 0);
  const copy = Math.max(0, Number(raw?.copy) || 0);
  return {
    facebook,
    whatsapp,
    x,
    telegram,
    email,
    copy,
    total: facebook + whatsapp + x + telegram + email + copy,
  };
}

async function fetchSharesFromStorage(
  slug: string,
  options?: { bypassMemory?: boolean },
): Promise<ShareCounts> {
  const normSlug = getNormalizedSlug(slug);

  if (!options?.bypassMemory) {
    const cachedMem = inMemoryShares.get(normSlug);
    if (cachedMem && Date.now() - cachedMem.cachedAt < MEMORY_TTL_MS) {
      return { ...cachedMem.counts };
    }
  }

  try {
    const key = `${REDIS_PREFIX}${normSlug}`;
    const cached = await getRedisCache<Partial<ShareCounts>>(REDIS_URL, REDIS_TOKEN, key);
    if (cached && typeof cached === "object") {
      const normalized = normalizeCounts(cached);
      inMemoryShares.set(normSlug, { counts: normalized, cachedAt: Date.now() });
      return normalized;
    }
  } catch (err) {
    console.error("[Shares] Failed to fetch from Redis:", err);
  }

  const fallback = { ...DEFAULT_COUNTS };
  inMemoryShares.set(normSlug, { counts: fallback, cachedAt: Date.now() });
  return fallback;
}

async function persistSharesToStorage(slug: string, counts: ShareCounts): Promise<void> {
  const normSlug = getNormalizedSlug(slug);
  const normalized = normalizeCounts(counts);
  inMemoryShares.set(normSlug, { counts: normalized, cachedAt: Date.now() });

  try {
    const key = `${REDIS_PREFIX}${normSlug}`;
    await setRedisCache(REDIS_URL, REDIS_TOKEN, key, normalized, ONE_YEAR_SECONDS);
  } catch (err) {
    console.error("[Shares] Failed to persist to Redis:", err);
  }
}

export const Route = createFileRoute("/api/public/shares")({
  server: {
    handlers: {
      OPTIONS: async () => {
        return new Response(null, {
          status: 204,
          headers: CORS_HEADERS,
        });
      },

      GET: async ({ request }) => {
        try {
          const url = new URL(request.url);
          const slug = url.searchParams.get("slug") || "general";
          const counts = await fetchSharesFromStorage(slug);

          return Response.json(
            {
              ok: true,
              slug,
              ...counts,
              counts,
            },
            {
              headers: {
                ...CORS_HEADERS,
                "Cache-Control": "public, max-age=5, s-maxage=15, stale-while-revalidate=30",
              },
            },
          );
        } catch (err: any) {
          return Response.json(
            { ok: false, error: err?.message || "Failed to load share counts" },
            { status: 500, headers: CORS_HEADERS },
          );
        }
      },

      POST: async ({ request }) => {
        try {
          const body = (await request.json().catch(() => ({}))) as {
            slug?: string;
            channel?: string;
          };

          const rawSlug = body.slug || "general";
          const channel = body.channel as ShareChannel | undefined;

          if (!channel || !SHARE_CHANNELS.includes(channel)) {
            return Response.json(
              {
                ok: false,
                error: "Invalid share channel. Expected one of: facebook, whatsapp, x, telegram, email, copy.",
              },
              { status: 400, headers: CORS_HEADERS },
            );
          }

          const current = await fetchSharesFromStorage(rawSlug, { bypassMemory: true });
          const next = normalizeCounts({
            ...current,
            [channel]: (current[channel] || 0) + 1,
          });

          await persistSharesToStorage(rawSlug, next);

          return Response.json(
            {
              ok: true,
              slug: rawSlug,
              ...next,
              counts: next,
            },
            {
              headers: {
                ...CORS_HEADERS,
                "Cache-Control": "no-cache, no-store, must-revalidate",
              },
            },
          );
        } catch (err: any) {
          return Response.json(
            { ok: false, error: err?.message || "Failed to record share" },
            { status: 500, headers: CORS_HEADERS },
          );
        }
      },
    },
  },
});
