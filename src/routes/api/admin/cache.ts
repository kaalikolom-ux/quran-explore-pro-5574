import { createFileRoute } from "@tanstack/react-router";
import {
  testRedisConnection,
  getRedisDbSize,
  flushRedisCache,
  purgeCloudflareCache,
} from "@/lib/redis";

function isSafePublicHttpsUrl(rawUrl: string): boolean {
  try {
    const parsed = new URL(rawUrl.startsWith("http") ? rawUrl : `https://${rawUrl}`);
    if (parsed.protocol !== "https:") return false;
    const host = parsed.hostname.toLowerCase();
    if (
      host === "localhost" ||
      host.endsWith(".local") ||
      host.endsWith(".internal") ||
      host.startsWith("127.") ||
      host.startsWith("10.") ||
      host.startsWith("192.168.") ||
      host.startsWith("169.254.") ||
      host === "0.0.0.0" ||
      host === "::1" ||
      /^172\.(1[6-9]|2[0-9]|3[0-1])\./.test(host)
    ) {
      return false;
    }
    return true;
  } catch {
    return false;
  }
}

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

          if (["ping", "dbsize", "flush"].includes(action)) {
            if (!url || !token) {
              return Response.json({ ok: false, error: "Missing url or token" }, { status: 400 });
            }
            if (!isSafePublicHttpsUrl(url)) {
              return Response.json(
                { ok: false, error: "Security Exception: Invalid, private or non-HTTPS Redis URL." },
                { status: 403 }
              );
            }
          }

          if (action === "ping") {
            const result = await testRedisConnection(url!, token!);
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
            if (!/^[a-zA-Z0-9_-]{10,64}$/.test(zoneId.trim()) || !/^[a-zA-Z0-9_-]{10,128}$/.test(apiToken.trim())) {
              return Response.json(
                { ok: false, error: "Security Exception: Invalid Cloudflare Zone ID or Token format." },
                { status: 400 }
              );
            }
            const result = await purgeCloudflareCache(zoneId.trim(), apiToken.trim(), urls);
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
