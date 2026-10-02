import { createFileRoute } from "@tanstack/react-router";
import { getRedisCache, setRedisCache } from "@/lib/redis";

const CORS_HEADERS: Record<string, string> = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Methods": "GET, POST, OPTIONS",
  "Access-Control-Allow-Headers": "Content-Type, Authorization, X-Requested-With",
};

const REDIS_URL = "https://patient-hagfish-75158.upstash.io";
const REDIS_TOKEN = "gQAAAAAAASWWAAIgcDIwZDk0MmM4ZDlhOTU0NDE5ODBkODU1ZGJiNzBhMzU1Yw";
const REDIS_PREFIX = "quran_cache:reactions:";
const ONE_YEAR_SECONDS = 31536000;

interface ReactionCounts {
  likes: number;
  dislikes: number;
  loves: number;
}

// In-memory fallback map for sub-millisecond edge response
const inMemoryReactions = new Map<string, ReactionCounts>();

function getNormalizedSlug(rawSlug?: string | null): string {
  if (!rawSlug) return "general";
  try {
    return decodeURIComponent(rawSlug).trim().toLowerCase();
  } catch {
    return rawSlug.trim().toLowerCase();
  }
}

async function fetchCountsFromStorage(slug: string): Promise<ReactionCounts> {
  const normSlug = getNormalizedSlug(slug);

  // 1. Check in-memory first
  if (inMemoryReactions.has(normSlug)) {
    return { ...inMemoryReactions.get(normSlug)! };
  }

  // 2. Check Redis
  try {
    const key = `${REDIS_PREFIX}${normSlug}`;
    const cached = await getRedisCache<ReactionCounts>(REDIS_URL, REDIS_TOKEN, key);
    if (cached && typeof cached === "object") {
      const counts: ReactionCounts = {
        likes: Math.max(0, Number(cached.likes) || 0),
        dislikes: Math.max(0, Number(cached.dislikes) || 0),
        loves: Math.max(0, Number(cached.loves) || 0),
      };
      inMemoryReactions.set(normSlug, counts);
      return counts;
    }
  } catch (err) {
    console.error("[Reactions] Failed to fetch from Redis:", err);
  }

  // 3. Default fallback
  const defaultCounts: ReactionCounts = { likes: 0, dislikes: 0, loves: 0 };
  inMemoryReactions.set(normSlug, defaultCounts);
  return defaultCounts;
}

async function persistCountsToStorage(slug: string, counts: ReactionCounts): Promise<void> {
  const normSlug = getNormalizedSlug(slug);
  inMemoryReactions.set(normSlug, counts);

  try {
    const key = `${REDIS_PREFIX}${normSlug}`;
    await setRedisCache(REDIS_URL, REDIS_TOKEN, key, counts, ONE_YEAR_SECONDS);
  } catch (err) {
    console.error("[Reactions] Failed to persist to Redis:", err);
  }
}

export const Route = createFileRoute("/api/public/reactions")({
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
          const counts = await fetchCountsFromStorage(slug);

          return Response.json(
            {
              ok: true,
              slug,
              likes: counts.likes,
              dislikes: counts.dislikes,
              loves: counts.loves,
              total: counts.likes + counts.dislikes + counts.loves,
            },
            {
              headers: {
                ...CORS_HEADERS,
                "Cache-Control": "public, max-age=10, s-maxage=30, stale-while-revalidate=60",
              },
            }
          );
        } catch (err: any) {
          return Response.json(
            { ok: false, error: err?.message || "Failed to load reactions" },
            { status: 500, headers: CORS_HEADERS }
          );
        }
      },

      POST: async ({ request }) => {
        try {
          const body = (await request.json().catch(() => ({}))) as {
            slug?: string;
            reaction?: "like" | "dislike" | "love";
            action?: "add" | "remove" | "switch";
            previousReaction?: "like" | "dislike" | "love" | null;
            clientId?: string;
          };

          const rawSlug = body.slug || "general";
          const reaction = body.reaction;
          const action = body.action || "add";
          const prev = body.previousReaction;

          if (!reaction || !["like", "dislike", "love"].includes(reaction)) {
            return Response.json(
              { ok: false, error: "Invalid reaction type. Expected 'like', 'dislike', or 'love'." },
              { status: 400, headers: CORS_HEADERS }
            );
          }

          const current = await fetchCountsFromStorage(rawSlug);
          const updated: ReactionCounts = { ...current };

          if (action === "add") {
            if (reaction === "like") updated.likes += 1;
            else if (reaction === "dislike") updated.dislikes += 1;
            else if (reaction === "love") updated.loves += 1;
          } else if (action === "remove") {
            if (reaction === "like") updated.likes = Math.max(0, updated.likes - 1);
            else if (reaction === "dislike") updated.dislikes = Math.max(0, updated.dislikes - 1);
            else if (reaction === "love") updated.loves = Math.max(0, updated.loves - 1);
          } else if (action === "switch") {
            // Decrement previous if valid
            if (prev === "like") updated.likes = Math.max(0, updated.likes - 1);
            else if (prev === "dislike") updated.dislikes = Math.max(0, updated.dislikes - 1);
            else if (prev === "love") updated.loves = Math.max(0, updated.loves - 1);

            // Increment new
            if (reaction === "like") updated.likes += 1;
            else if (reaction === "dislike") updated.dislikes += 1;
            else if (reaction === "love") updated.loves += 1;
          }

          // Persist to storage
          await persistCountsToStorage(rawSlug, updated);

          return Response.json(
            {
              ok: true,
              slug: rawSlug,
              likes: updated.likes,
              dislikes: updated.dislikes,
              loves: updated.loves,
              total: updated.likes + updated.dislikes + updated.loves,
            },
            {
              headers: {
                ...CORS_HEADERS,
                "Cache-Control": "no-cache, no-store, must-revalidate",
              },
            }
          );
        } catch (err: any) {
          return Response.json(
            { ok: false, error: err?.message || "Failed to update reaction" },
            { status: 500, headers: CORS_HEADERS }
          );
        }
      },
    },
  },
});
