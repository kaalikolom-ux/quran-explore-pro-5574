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

      // Canonical Domain Redirect: enforce apex domain wooniche.com
      if (url.hostname === "www.wooniche.com") {
        url.hostname = "wooniche.com";
        return Response.redirect(url.toString(), 301);
      }

      // 0. Supabase Edge Reverse Proxy
      // Bypasses ISP IPv4 routing issues by proxying Supabase requests through Cloudflare Edge
      if (url.pathname.startsWith("/api/supabase")) {
        const origin = request.headers.get("origin") || url.origin;
        const corsHeaders: Record<string, string> = {
          "Access-Control-Allow-Origin": origin,
          "Access-Control-Allow-Credentials": "true",
          "Access-Control-Allow-Methods": "GET, POST, PUT, PATCH, DELETE, OPTIONS, HEAD",
          "Access-Control-Allow-Headers":
            request.headers.get("access-control-request-headers") ||
            "authorization, apikey, content-type, x-client-info, prefer, range",
          "Access-Control-Expose-Headers":
            "content-range, x-total-count, content-length, range, location",
          "Access-Control-Max-Age": "86400",
        };

        if (request.method === "OPTIONS") {
          return new Response(null, {
            status: 204,
            headers: corsHeaders,
          });
        }

        const targetPath = url.pathname.replace(/^\/api\/supabase/, "") || "/";
        const upstreamHost = "djoshusyzfsndnmwpoxd.supabase.co";
        const isLocal = url.hostname === "localhost" || url.hostname === "127.0.0.1";
        const targetUrl = `https://${upstreamHost}${targetPath}${url.search}`;

        const forwardHeaders = new Headers(request.headers);
        forwardHeaders.delete("host");
        forwardHeaders.delete("connection");
        forwardHeaders.delete("cf-connecting-ip");
        forwardHeaders.delete("cf-ray");
        forwardHeaders.delete("cf-ipcountry");
        forwardHeaders.delete("cf-visitor");
        forwardHeaders.set("Host", upstreamHost);

        let body: BodyInit | null | undefined = undefined;
        if (request.method !== "GET" && request.method !== "HEAD") {
          body = await request.arrayBuffer();
        }

        let upstreamResponse: Response;
        try {
          upstreamResponse = await fetch(targetUrl, {
            method: request.method,
            headers: forwardHeaders,
            body,
            redirect: "manual",
          });
        } catch (fetchErr) {
          if (isLocal) {
            const fallbackEdgeUrl = `https://wooniche.com/api/supabase${targetPath}${url.search}`;
            forwardHeaders.set("Host", "wooniche.com");
            upstreamResponse = await fetch(fallbackEdgeUrl, {
              method: request.method,
              headers: forwardHeaders,
              body,
              redirect: "manual",
            });
          } else {
            throw fetchErr;
          }
        }

        const resHeaders = new Headers(upstreamResponse.headers);
        for (const [key, val] of Object.entries(corsHeaders)) {
          resHeaders.set(key, val);
        }

        return new Response(upstreamResponse.body, {
          status: upstreamResponse.status,
          statusText: upstreamResponse.statusText,
          headers: resHeaders,
        });
      }

      const isGet = request.method === "GET" || request.method === "HEAD";
      const isDynamic =
        url.pathname.startsWith("/admin") ||
        url.pathname.startsWith("/auth") ||
        url.pathname.startsWith("/api/admin") ||
        url.pathname.startsWith("/api/public/settings") ||
        url.pathname.startsWith("/api/public/contact") ||
        url.pathname.startsWith("/api/public/analytics") ||
        url.pathname.startsWith("/api/public/articles");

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
            const cachedType = cached.headers.get("content-type") || "";
            if (cachedType.includes("text/html")) {
              // Invalidate legacy cached HTML documents so fresh SSR is always served
              try {
                if (typeof (cfCache as any).delete === "function") {
                  (cfCache as any).delete(cacheKey);
                }
              } catch {}
            } else {
              const h = new Headers(cached.headers);
              h.set("CF-Cache-Status", "HIT");
              h.set("X-Edge-Cache", "HIT");
              return new Response(cached.body, {
                status: cached.status,
                statusText: cached.statusText,
                headers: h,
              });
            }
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

        // Dynamic HTML documents: Revalidate rapidly so admin visibility changes take effect immediately worldwide
        if (contentType.includes("text/html")) {
          h.set(
            "Cache-Control",
            "public, max-age=0, must-revalidate, s-maxage=30"
          );
          h.set("Cloudflare-CDN-Cache-Control", "max-age=30");
          h.set("CDN-Cache-Control", "max-age=30");
          h.set("X-Edge-Cache", "MISS");
          h.set("Strict-Transport-Security", "max-age=31536000; includeSubDomains; preload");
          h.set("X-Content-Type-Options", "nosniff");
          h.set("X-Frame-Options", "SAMEORIGIN");
          h.set("Referrer-Policy", "strict-origin-when-cross-origin");

          return new Response(normalized.body, {
            status: normalized.status,
            statusText: normalized.statusText,
            headers: h,
          });
        }

        // Cache public JSON data at Cloudflare Edge
        if (contentType.includes("application/json")) {
          h.set(
            "Cache-Control",
            "public, max-age=60, s-maxage=300, stale-while-revalidate=600"
          );
          h.set("Cloudflare-CDN-Cache-Control", "max-age=300");
          h.set("CDN-Cache-Control", "max-age=300");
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
