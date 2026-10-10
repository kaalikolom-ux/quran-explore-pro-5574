import { createFileRoute } from "@tanstack/react-router";
import { getRedisCache, setRedisCache, deleteRedisCache, purgeCloudflareCache } from "@/lib/redis";
import { supabase } from "@/integrations/supabase/client";
import { d1GetSiteSettings, d1SaveSiteSetting } from "@/lib/d1";


export const Route = createFileRoute("/api/public/settings")({
  server: {
    handlers: {
      GET: async () => {
        try {
          // 1. Check if Redis credentials are stored in D1 site_settings first
          let redisConfig: { url?: string; token?: string; enabled?: boolean; prefix?: string } | undefined;
          try {
            const d1Redis = await d1GetSiteSettings(["redis_cache_settings"]);
            if (d1Redis["redis_cache_settings"]) {
              redisConfig = d1Redis["redis_cache_settings"];
            }
          } catch {}

          if (!redisConfig) {
            try {
              const { data: redisRow } = await supabase
                .from("site_settings")
                .select("value")
                .eq("key", "redis_cache_settings")
                .maybeSingle();

              redisConfig = redisRow?.value as any;
            } catch {}
          }

          const redisKey = `${redisConfig?.prefix || "quran_cache:"}public_settings`;

          // 2. Try Redis Cache (if URL and token are configured and enabled)
          const hasRedis = Boolean(redisConfig?.url && redisConfig?.token && redisConfig?.enabled !== false);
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
                    "Cache-Control": "public, max-age=120, s-maxage=3600, stale-while-revalidate=86400",
                    "Cloudflare-CDN-Cache-Control": "max-age=3600, stale-while-revalidate=86400",
                    "CDN-Cache-Control": "max-age=3600, stale-while-revalidate=86400",
                  },
                });
              }
            } catch {
              // fall through on redis failure
            }
          }

          // 3. Try Cloudflare D1 First (0-2ms latency)
          const targetKeys = [
            "public_display_permissions",
            "surah_audio_permissions",
            "translation_audio_permissions",
            "header_settings",
            "footer_settings",
            "social_media_settings",
            "turnstile",
            "app_design_settings",
            "google_one_tap_settings",
          ];
          const d1Settings = await d1GetSiteSettings(targetKeys);
          if (Object.keys(d1Settings).length > 0) {
            if (hasRedis) {
              try {
                await setRedisCache(redisConfig!.url!, redisConfig!.token!, redisKey, d1Settings, 60);
              } catch {}
            }
            return Response.json(d1Settings, {
              headers: {
                "X-Cache-Source": "CLOUDFLARE_D1",
                "Cache-Control": "public, max-age=120, s-maxage=3600, stale-while-revalidate=86400",
                "Cloudflare-CDN-Cache-Control": "max-age=3600, stale-while-revalidate=86400",
                "CDN-Cache-Control": "max-age=3600, stale-while-revalidate=86400",
              },
            });
          }

          // 4. Fallback to Supabase Database
          const { data: rows } = await supabase
            .from("site_settings")
            .select("key, value")
            .in("key", targetKeys);

          const result: Record<string, any> = {};
          if (rows) {
            for (const r of rows) {
              try {
                result[r.key] = typeof r.value === "string" ? JSON.parse(r.value) : r.value;
              } catch {
                result[r.key] = r.value;
              }
              // Seed into D1 for next time
              void d1SaveSiteSetting(r.key, result[r.key]);
            }
          }

          // 5. Save to Redis for short-term fast responses (60s TTL)
          if (hasRedis) {
            try {
              await setRedisCache(redisConfig!.url!, redisConfig!.token!, redisKey, result, 60);
            } catch {
              // ignore redis write error
            }
          }

          return Response.json(result, {
            headers: {
              "X-Cache-Source": "DATABASE",
              "Cache-Control": "public, max-age=120, s-maxage=3600, stale-while-revalidate=86400",
              "Cloudflare-CDN-Cache-Control": "max-age=3600, stale-while-revalidate=86400",
              "CDN-Cache-Control": "max-age=3600, stale-while-revalidate=86400",
            },
          });
        } catch (err: any) {
          return Response.json({ error: err?.message || "Failed" }, { status: 500 });
        }
      },

      POST: async ({ request }) => {
        try {
          const body = (await request.json().catch(() => ({}))) as {
            action?: string;
            key?: string;
            value?: any;
          };

          const { key, value } = body;

          // 1. If key and value provided, save to D1 first (instant edge update)
          if (key && value !== undefined) {
            await d1SaveSiteSetting(key, value);

            // Also upsert to Supabase
            try {
              await supabase.from("site_settings").upsert({
                key,
                value: typeof value === "string" ? value : JSON.stringify(value),
                is_public: true,
                updated_at: new Date().toISOString(),
              }, { onConflict: "key" });
            } catch (sbErr) {
              console.warn("[Settings] Supabase sync fallback error:", sbErr);
            }
          }

          // 2. Fetch Redis settings and invalidate Redis cache
          let redisConfig: { url?: string; token?: string; enabled?: boolean; prefix?: string } | undefined;
          try {
            const d1Redis = await d1GetSiteSettings(["redis_cache_settings"]);
            if (d1Redis["redis_cache_settings"]) redisConfig = d1Redis["redis_cache_settings"];
          } catch {}

          if (!redisConfig) {
            try {
              const { data: redisRow } = await supabase
                .from("site_settings")
                .select("value")
                .eq("key", "redis_cache_settings")
                .maybeSingle();
              redisConfig = redisRow?.value as any;
            } catch {}
          }

          if (redisConfig?.url && redisConfig?.token) {
            const redisKey = `${redisConfig.prefix || "quran_cache:"}public_settings`;
            try {
              await deleteRedisCache(redisConfig.url, redisConfig.token, redisKey);
            } catch {}
          }

          // 3. Purge Cloudflare Edge cache for settings endpoint if configured
          try {
            let cfConfig: { zoneId?: string; apiToken?: string } | undefined;
            const d1Cf = await d1GetSiteSettings(["cloudflare_cache_settings"]);
            if (d1Cf["cloudflare_cache_settings"]) cfConfig = d1Cf["cloudflare_cache_settings"];

            if (!cfConfig) {
              const { data: cfRow } = await supabase
                .from("site_settings")
                .select("value")
                .eq("key", "cloudflare_cache_settings")
                .maybeSingle();
              cfConfig = cfRow?.value as any;
            }

            if (cfConfig?.zoneId && cfConfig?.apiToken) {
              await purgeCloudflareCache(cfConfig.zoneId, cfConfig.apiToken);
            }
          } catch {}

          return Response.json({ ok: true, message: "Settings updated and cache invalidated" }, {
            headers: {
              "Cache-Control": "no-cache, no-store, must-revalidate, max-age=0",
              "Pragma": "no-cache",
              "Expires": "0",
            },
          });
        } catch (err: any) {
          return Response.json({ ok: false, error: err?.message || "Failed" }, { status: 500 });
        }
      },
    },
  },
});
