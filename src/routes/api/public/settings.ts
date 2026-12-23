import { createFileRoute } from "@tanstack/react-router";
import { getRedisCache, setRedisCache, deleteRedisCache, purgeCloudflareCache } from "@/lib/redis";
import { d1GetSiteSettings, d1SaveSiteSetting } from "@/lib/d1";

export const Route = createFileRoute("/api/public/settings")({
  server: {
    handlers: {
      GET: async ({ request }: { request: Request }) => {
        try {
          // 1. Check if Redis credentials are stored in D1 site_settings
          let redisConfig: { url?: string; token?: string; enabled?: boolean; prefix?: string } | undefined;
          try {
            const d1Redis = await d1GetSiteSettings(["redis_cache_settings"]);
            if (d1Redis["redis_cache_settings"]) {
              redisConfig = d1Redis["redis_cache_settings"];
            }
          } catch {}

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
                if (cached["newsletter_settings"] && typeof cached["newsletter_settings"] === "object") {
                  const { resend_api_key, ...safeNewsletter } = cached["newsletter_settings"] as Record<string, any>;
                  cached["newsletter_settings"] = {
                    ...safeNewsletter,
                    has_resend_api_key: Boolean(String(resend_api_key || "").trim()),
                  };
                }
                return Response.json(cached, {
                  headers: {
                    "X-Cache-Source": "REDIS",
                    "Cache-Control": "public, max-age=0, s-maxage=300, must-revalidate",
                    "Cloudflare-CDN-Cache-Control": "max-age=300",
                    "CDN-Cache-Control": "max-age=300",
                  },
                });
              }
            } catch {
              // fall through on redis failure
            }
          }

          // 3. Try Cloudflare D1 First (0-2ms latency)
          const url = new URL(request.url);
          if (url.searchParams.get("all") === "1" || url.searchParams.get("admin") === "1") {
            const { d1Query } = await import("@/lib/d1");
            const allRows = await d1Query<{ key: string; value: string }>("SELECT key, value FROM site_settings");
            const parsedRows = allRows.map((r) => {
              let val = r.value;
              try { val = JSON.parse(r.value); } catch {}
              return { key: r.key, value: val };
            });
            return Response.json(parsedRows, {
              headers: {
                "Cache-Control": "no-cache, no-store, must-revalidate",
              },
            });
          }

          const targetKeys = [
            "public_display_permissions",
            "surah_audio_permissions",
            "header_settings",
            "footer_settings",
            "social_media_settings",
            "turnstile",
            "app_design_settings",
            "google_one_tap_settings",
            "newsletter_settings",
            "contact",
          ];
          const d1Settings = await d1GetSiteSettings(targetKeys);
          if (Object.keys(d1Settings).length > 0) {
            if (d1Settings["newsletter_settings"] && typeof d1Settings["newsletter_settings"] === "object") {
              const { resend_api_key, ...safeNewsletter } = d1Settings["newsletter_settings"] as Record<string, any>;
              d1Settings["newsletter_settings"] = {
                ...safeNewsletter,
                has_resend_api_key: Boolean(String(resend_api_key || "").trim()),
              };
            }
            if (hasRedis) {
              try {
                await setRedisCache(redisConfig!.url!, redisConfig!.token!, redisKey, d1Settings, 60);
              } catch {}
            }
            return Response.json(d1Settings, {
              headers: {
                "X-Cache-Source": "CLOUDFLARE_D1",
                "Cache-Control": "public, max-age=0, s-maxage=300, must-revalidate",
                "Cloudflare-CDN-Cache-Control": "max-age=300",
                "CDN-Cache-Control": "max-age=300",
              },
            });
          }

          return Response.json({}, {
            headers: {
              "X-Cache-Source": "EMPTY",
              "Cache-Control": "public, max-age=60, s-maxage=60",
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
            rows?: { key: string; value: any }[];
            settings?: Record<string, any>;
          };

          const { key, value, rows, settings } = body;

          // 1. If rows array provided, save each to D1
          if (Array.isArray(rows)) {
            for (const r of rows) {
              if (r.key && r.value !== undefined) {
                await d1SaveSiteSetting(r.key, r.value);
              }
            }
          }

          // 2. If settings object provided, save each key
          if (settings && typeof settings === "object") {
            for (const [k, v] of Object.entries(settings)) {
              if (k && v !== undefined) {
                await d1SaveSiteSetting(k, v);
              }
            }
          }

          // 3. If key and value provided, save to D1 (instant edge update)
          if (key && value !== undefined) {
            await d1SaveSiteSetting(key, value);
          }

          // 2. Fetch Redis settings and invalidate Redis cache
          let redisConfig: { url?: string; token?: string; enabled?: boolean; prefix?: string } | undefined;
          try {
            const d1Redis = await d1GetSiteSettings(["redis_cache_settings"]);
            if (d1Redis["redis_cache_settings"]) redisConfig = d1Redis["redis_cache_settings"];
          } catch {}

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
