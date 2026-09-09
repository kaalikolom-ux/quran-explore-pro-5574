import "./lib/error-capture";

import { consumeLastCapturedError } from "./lib/error-capture";
import { renderErrorPage } from "./lib/error-page";

type ServerEntry = {
  fetch: (request: Request, env: unknown, ctx: unknown) => Promise<Response> | Response;
};

let serverEntryPromise: Promise<ServerEntry> | undefined;

async function getServerEntry(): Promise<ServerEntry> {
  if (!serverEntryPromise) {
    serverEntryPromise = import("@tanstack/react-start/server-entry").then(
      (m) => (m.default ?? m) as ServerEntry,
    );
  }
  return serverEntryPromise;
}

// h3 swallows in-handler throws into a normal 500 Response with body
// {"unhandled":true,"message":"HTTPError"} — try/catch alone never fires for those.
async function normalizeCatastrophicSsrResponse(response: Response): Promise<Response> {
  if (response.status < 500) return response;
  const contentType = response.headers.get("content-type") ?? "";
  if (!contentType.includes("application/json")) return response;

  const body = await response.clone().text();
  if (!isH3SwallowedErrorBody(body)) return response;

  console.error(consumeLastCapturedError() ?? new Error(`h3 swallowed SSR error: ${body}`));
  return new Response(renderErrorPage(), {
    status: 500,
    headers: { "content-type": "text/html; charset=utf-8" },
  });
}

function isH3SwallowedErrorBody(body: string): boolean {
  try {
    const payload = JSON.parse(body) as { unhandled?: unknown; message?: unknown };
    return payload.unhandled === true && payload.message === "HTTPError";
  } catch {
    return false;
  }
}

export default {
  async fetch(request: Request, env: unknown, ctx: unknown) {
    try {
      const url = new URL(request.url);
      const isGet = request.method === "GET" || request.method === "HEAD";
      const isDynamic =
        url.pathname.startsWith("/admin") ||
        url.pathname.startsWith("/auth") ||
        url.pathname.startsWith("/api/admin") ||
        url.pathname.startsWith("/api/public/settings") ||
        url.pathname.startsWith("/api/public/contact");

      // Check Cloudflare Edge Worker Cache (caches.default) for sub-millisecond edge response
      const cfCache =
        typeof caches !== "undefined" && (caches as any).default
          ? (caches as any).default
          : null;

      const cacheKey = new Request(url.toString(), { method: "GET" });

      if (cfCache && isGet && !isDynamic) {
        try {
          const cached = await cfCache.match(cacheKey);
          if (cached) {
            const h = new Headers(cached.headers);
            h.set("CF-Cache-Status", "HIT");
            h.set("X-Edge-Cache", "HIT");
            return new Response(cached.body, {
              status: cached.status,
              statusText: cached.statusText,
              headers: h,
            });
          }
        } catch {
          // ignore cache lookup error and fall through
        }
      }

      const handler = await getServerEntry();
      const response = await handler.fetch(request, env, ctx);
      const normalized = await normalizeCatastrophicSsrResponse(response);

      if (isDynamic) {
        const h = new Headers(normalized.headers);
        h.set("Cache-Control", "private, no-cache, no-store, must-revalidate");
        return new Response(normalized.body, {
          status: normalized.status,
          statusText: normalized.statusText,
          headers: h,
        });
      }

      if (isGet && normalized.status === 200) {
        const h = new Headers(normalized.headers);
        const contentType = h.get("content-type") || "";

        // Cache public HTML documents and public JSON data at Cloudflare Edge
        if (contentType.includes("text/html") || contentType.includes("application/json")) {
          h.set(
            "Cache-Control",
            "public, max-age=300, s-maxage=86400, stale-while-revalidate=604800"
          );
          h.set("Cloudflare-CDN-Cache-Control", "max-age=86400");
          h.set("CDN-Cache-Control", "max-age=86400");
          h.set("X-Edge-Cache", "MISS");

          const bodyBuffer = await normalized.arrayBuffer();

          if (cfCache && ctx && typeof (ctx as any).waitUntil === "function") {
            try {
              const cacheResponse = new Response(bodyBuffer, {
                status: normalized.status,
                statusText: normalized.statusText,
                headers: h,
              });
              (ctx as any).waitUntil(cfCache.put(cacheKey, cacheResponse));
            } catch {
              // ignore cache put error
            }
          }

          return new Response(bodyBuffer, {
            status: normalized.status,
            statusText: normalized.statusText,
            headers: h,
          });
        }
      }

      return normalized;
    } catch (error) {
      console.error(error);
      return new Response(renderErrorPage(), {
        status: 500,
        headers: { "content-type": "text/html; charset=utf-8" },
      });
    }
  },
};
