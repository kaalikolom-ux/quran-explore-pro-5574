import { createFileRoute } from "@tanstack/react-router";
import {
  testRedisConnection,
  getRedisDbSize,
  flushRedisCache,
  purgeCloudflareCache,
} from "@/lib/redis";

export const Route = createFileRoute("/api/admin/cache")({
  server: {
    handlers: {
      POST: async ({ request }) => {
        try {
          const body = (await request.json().catch(() => ({}))) as {
            action?: string;
            url?: string;
            token?: string;
            prefix?: string;
            zoneId?: string;
            apiToken?: string;
            urls?: string[];
          };

          const { action, url, token, prefix, zoneId, apiToken, urls } = body;

          if (!action) {
            return Response.json({ ok: false, error: "Missing action parameter" }, { status: 400 });
          }

          if (action === "ping") {
            if (!url || !token) {
              return Response.json({ ok: false, error: "Missing url or token" }, { status: 400 });
            }
            const result = await testRedisConnection(url, token);
            return Response.json(result);
          }

          if (action === "dbsize") {
            if (!url || !token) {
              return Response.json({ ok: false, error: "Missing url or token" }, { status: 400 });
            }
            const result = await getRedisDbSize(url, token);
            return Response.json(result);
          }

          if (action === "flush") {
            if (!url || !token) {
              return Response.json({ ok: false, error: "Missing url or token" }, { status: 400 });
            }
            const result = await flushRedisCache(url, token, prefix || "quran_cache:");
            return Response.json(result);
          }

          if (action === "cloudflare_purge") {
            if (!zoneId || !apiToken) {
              return Response.json(
                { ok: false, error: "Cloudflare Zone ID এবং API Token প্রদান করা আবশ্যক" },
                { status: 400 }
              );
            }
            const result = await purgeCloudflareCache(zoneId, apiToken, urls);
            return Response.json(result);
          }

          return Response.json({ ok: false, error: `Unknown action: ${action}` }, { status: 400 });
        } catch (err: any) {
          return Response.json({ ok: false, error: err?.message || String(err) }, { status: 500 });
        }
      },
    },
  },
});
