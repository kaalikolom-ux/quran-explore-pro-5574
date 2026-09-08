import { createFileRoute } from "@tanstack/react-router";
import { getRedisCache, setRedisCache } from "@/lib/redis";
import { supabase } from "@/integrations/supabase/client";

export const Route = createFileRoute("/api/public/settings")({
  server: {
    handlers: {
      GET: async () => {
        try {
          // 1. Check if Redis credentials are stored in Supabase site_settings
          const { data: redisRow } = await supabase
            .from("site_settings")
            .select("value")
            .eq("key", "redis_cache_settings")
            .maybeSingle();

          const redisConfig = redisRow?.value as
            | { url?: string; token?: string; enabled?: boolean; prefix?: string }
            | undefined;

          const redisKey = `${redisConfig?.prefix || "quran_cache:"}public_settings`;

          // 2. Try Redis Cache (if URL and token are configured)
          const hasRedis = Boolean(redisConfig?.url && redisConfig?.token);
          if (hasRedis) {
            try {
              const cached = await getRedisCache<Record<string, any>>(
                redisConfig!.url!,
                redisConfig!.token!,
                redisKey
              );
              if (cached) {
                return Response.json(cached, {
                  headers: {
                    "X-Cache-Source": "REDIS",
                    "Cache-Control": "public, max-age=300, s-maxage=86400, stale-while-revalidate=604800",
                    "Cloudflare-CDN-Cache-Control": "max-age=86400",
                    "CDN-Cache-Control": "max-age=86400",
                  },
                });
              }
            } catch {
              // fall through on redis failure
            }
          }

          // 3. Fallback to Supabase Database
          const { data: rows } = await supabase
            .from("site_settings")
            .select("key, value")
            .in("key", [
              "public_display_permissions",
              "surah_audio_permissions",
              "translation_audio_permissions",
            ]);

          const result: Record<string, any> = {};
          if (rows) {
            for (const r of rows) {
              try {
                result[r.key] = typeof r.value === "string" ? JSON.parse(r.value) : r.value;
              } catch {
                result[r.key] = r.value;
              }
            }
          }

          // 4. Save to Redis for subsequent fast responses
          if (hasRedis) {
            try {
              await setRedisCache(redisConfig!.url!, redisConfig!.token!, redisKey, result, 86400);
            } catch {
              // ignore redis write error
            }
          }

          return Response.json(result, {
            headers: {
              "X-Cache-Source": "DATABASE",
              "Cache-Control": "public, max-age=300, s-maxage=86400, stale-while-revalidate=604800",
            },
          });
        } catch (err: any) {
          return Response.json({ error: err?.message || "Failed" }, { status: 500 });
        }
      },
    },
  },
});
