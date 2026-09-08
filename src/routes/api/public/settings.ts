import { createFileRoute } from "@tanstack/react-router";
import { getRedisCache, setRedisCache } from "@/lib/redis";
import { supabaseAdmin } from "@/integrations/supabase/client.server";

export const Route = createFileRoute("/api/public/settings")({
  server: {
    handlers: {
      GET: async () => {
        try {
          // 1. Check if Redis credentials are stored in Supabase site_settings
          const { data: redisRow } = await supabaseAdmin
            .from("site_settings")
            .select("value")
            .eq("key", "redis_cache_settings")
            .maybeSingle();

          const redisConfig = redisRow?.value as
            | { url?: string; token?: string; enabled?: boolean; prefix?: string }
            | undefined;

          const redisKey = `${redisConfig?.prefix || "quran_cache:"}public_settings`;

          // 2. Try Redis Cache
          if (redisConfig?.enabled && redisConfig?.url && redisConfig?.token) {
            try {
              const cached = await getRedisCache<Record<string, any>>(
                redisConfig.url,
                redisConfig.token,
                redisKey
              );
              if (cached) {
                return Response.json(cached, {
                  headers: {
                    "X-Cache-Source": "REDIS",
                    "Cache-Control": "public, max-age=300, s-maxage=86400, stale-while-revalidate=604800",
                  },
                });
              }
            } catch {
              // fall through on redis failure
            }
          }

          // 3. Fallback to Supabase Database
          const { data: rows } = await supabaseAdmin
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

          // 4. Save to Redis in background
          if (redisConfig?.enabled && redisConfig?.url && redisConfig?.token) {
            setRedisCache(redisConfig.url, redisConfig.token, redisKey, result, 86400).catch(
              () => {}
            );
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
