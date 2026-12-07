import { createFileRoute } from "@tanstack/react-router";
import {
  d1Execute,
  d1GetSiteSettings,
  d1QueryOne,
  d1SaveSiteSetting,
  setD1Database,
} from "@/lib/d1";
import { SUPER_ADMIN_EMAILS } from "@/lib/auth";
import {
  clearGscCache,
  fetchGscPerformance,
  getGoogleAccessToken,
  listGscProperties,
  parseServiceAccountJson,
  type GscServiceAccountCredentials,
  type GscSiteEntry,
  type GscTimeRange,
} from "@/lib/googleSearchConsole";

const GSC_SETTING_KEY = "gsc_service_account_config";
const DEFAULT_SITE_URL = "sc-domain:quraan.bd";
const VALID_RANGES = new Set<GscTimeRange>(["24h", "7d", "28d", "3m", "12m"]);

const CORS_HEADERS: Record<string, string> = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Methods": "GET, POST, OPTIONS",
  "Access-Control-Allow-Headers": "Content-Type, Authorization",
};

function getCfEnv(request: Request): any {
  const reqAny = request as any;
  const cfEnv =
    reqAny.runtime?.cloudflare?.env ||
    reqAny.env ||
    reqAny.context?.env ||
    (globalThis as any).__env__ ||
    (globalThis as any).env;
  if (cfEnv?.DB) {
    setD1Database(cfEnv.DB);
  }
  return cfEnv;
}

function isSuperAdmin(email?: string | null): boolean {
  if (!email) return false;
  return SUPER_ADMIN_EMAILS.includes(email.toLowerCase().trim());
}

function extractAuthToken(request: Request): string {
  const authHeader = request.headers.get("Authorization") || "";
  if (authHeader.startsWith("Bearer ")) {
    return authHeader.slice(7).trim();
  }
  const cookie = request.headers.get("Cookie") || "";
  const match = cookie.match(/quran_anwesha_token=([^;]+)/);
  if (match && match[1]) {
    return match[1].trim();
  }
  return "";
}

async function requireAdminAuth(request: Request): Promise<{ email: string } | Response> {
  getCfEnv(request);
  const token = extractAuthToken(request);
  if (!token) {
    return Response.json(
      { ok: false, error: "Unauthorized: অ্যাডমিন সেশন পাওয়া যায়নি" },
      { status: 401, headers: CORS_HEADERS }
    );
  }

  // 1. Verify Edge D1 session token
  try {
    const row = await d1QueryOne<{ email: string; role: string }>(
      `SELECT u.email, u.role
       FROM sessions s
       JOIN users u ON s.user_id = u.id
       WHERE s.token = ? AND datetime(s.expires_at) > datetime('now')
       LIMIT 1`,
      [token]
    );
    if (row) {
      if (isSuperAdmin(row.email) || row.role === "admin") {
        return { email: row.email };
      }
      return Response.json(
        { ok: false, error: "Forbidden: শুধুমাত্র অ্যাডমিন প্রবেশাধিকার অনুমোদিত" },
        { status: 403, headers: CORS_HEADERS }
      );
    }
  } catch {}

  // 2. Cryptographic Supabase JWT verification fallback
  if (token.split(".").length === 3) {
    try {
      const { supabase } = await import("@/integrations/supabase/client");
      const { data, error } = await supabase.auth.getUser(token);
      const email = data?.user?.email || "";
      if (!error && email) {
        if (isSuperAdmin(email)) {
          return { email };
        }
        const d1User = await d1QueryOne<{ role: string }>(
          "SELECT role FROM users WHERE LOWER(email) = LOWER(?) LIMIT 1",
          [email]
        );
        if (d1User?.role === "admin") {
          return { email };
        }
        return Response.json(
          { ok: false, error: "Forbidden: অ্যাডমিন রোল প্রয়োজন" },
          { status: 403, headers: CORS_HEADERS }
        );
      }
    } catch {}
  }

  return Response.json(
    { ok: false, error: "Unauthorized: অবৈধ বা মেয়াদোত্তীর্ণ টোকেন" },
    { status: 401, headers: CORS_HEADERS }
  );
}

interface StoredGscConfig {
  credentials: GscServiceAccountCredentials;
  siteUrl: string;
  availableSites?: GscSiteEntry[] | undefined;
  updatedAt?: string | undefined;
}

async function loadGscConfig(cfEnv: any): Promise<StoredGscConfig | null> {
  // 1. Check Cloudflare Worker Secret / Env var first
  if (cfEnv?.GSC_SERVICE_ACCOUNT_JSON) {
    try {
      const credentials = parseServiceAccountJson(cfEnv.GSC_SERVICE_ACCOUNT_JSON);
      return {
        credentials,
        siteUrl: String(cfEnv.GSC_SITE_URL || DEFAULT_SITE_URL).trim() || DEFAULT_SITE_URL,
      };
    } catch {}
  }

  // 2. Check Cloudflare D1 site_settings
  try {
    const d1Settings = await d1GetSiteSettings([GSC_SETTING_KEY]);
    const saved = d1Settings?.[GSC_SETTING_KEY];
    if (saved?.credentials?.client_email && saved?.credentials?.private_key) {
      return {
        credentials: parseServiceAccountJson(saved.credentials),
        siteUrl: String(saved.siteUrl || DEFAULT_SITE_URL).trim() || DEFAULT_SITE_URL,
        availableSites: Array.isArray(saved.availableSites) ? saved.availableSites : undefined,
        updatedAt: saved.updatedAt,
      };
    }
  } catch {}

  // 3. Fallback: Supabase site_settings
  try {
    const { supabase } = await import("@/integrations/supabase/client");
    const { data } = await supabase
      .from("site_settings")
      .select("value")
      .eq("key", GSC_SETTING_KEY)
      .maybeSingle();
    if (data?.value) {
      const parsed = typeof data.value === "string" ? JSON.parse(data.value) : data.value;
      if (parsed?.credentials?.client_email && parsed?.credentials?.private_key) {
        return {
          credentials: parseServiceAccountJson(parsed.credentials),
          siteUrl: String(parsed.siteUrl || DEFAULT_SITE_URL).trim() || DEFAULT_SITE_URL,
          availableSites: Array.isArray(parsed.availableSites) ? parsed.availableSites : undefined,
          updatedAt: parsed.updatedAt,
        };
      }
    }
  } catch {}

  return null;
}

async function persistGscConfig(config: StoredGscConfig | null): Promise<void> {
  if (!config) {
    await d1Execute("DELETE FROM site_settings WHERE key = ?", [GSC_SETTING_KEY]);
    try {
      const { supabase } = await import("@/integrations/supabase/client");
      await supabase.from("site_settings").delete().eq("key", GSC_SETTING_KEY);
    } catch {}
    return;
  }

  await d1SaveSiteSetting(GSC_SETTING_KEY, config);
  try {
    const { supabase } = await import("@/integrations/supabase/client");
    await supabase
      .from("site_settings")
      .upsert(
        { key: GSC_SETTING_KEY, value: config as any, updated_at: new Date().toISOString() },
        { onConflict: "key" }
      );
  } catch {}
}

export const Route = createFileRoute("/api/admin/gsc")({
  server: {
    handlers: {
      OPTIONS: async () => new Response(null, { status: 204, headers: CORS_HEADERS }),

      GET: async ({ request }) => {
        const authResult = await requireAdminAuth(request);
        if (authResult instanceof Response) return authResult;

        const cfEnv = getCfEnv(request);
        const url = new URL(request.url);
        const rawRange = (url.searchParams.get("range") || "24h") as GscTimeRange;
        const range: GscTimeRange = VALID_RANGES.has(rawRange) ? rawRange : "24h";
        const forceRefresh = url.searchParams.get("refresh") === "1";

        const config = await loadGscConfig(cfEnv);
        if (!config) {
          return Response.json(
            {
              ok: true,
              connected: false,
              source: "unconfigured",
              siteUrl: DEFAULT_SITE_URL,
              range,
            },
            { headers: CORS_HEADERS }
          );
        }

        try {
          const payload = await fetchGscPerformance({
            credentials: config.credentials,
            siteUrl: config.siteUrl,
            range,
            forceRefresh,
          });
          return Response.json(
            {
              ok: true,
              ...payload,
              availableSites: config.availableSites,
            },
            { headers: CORS_HEADERS }
          );
        } catch (err: any) {
          return Response.json(
            {
              ok: false,
              connected: true,
              source: "unconfigured",
              siteUrl: config.siteUrl,
              clientEmail: config.credentials.client_email,
              availableSites: config.availableSites,
              error:
                err?.message ||
                "Google Search Console API থেকে ডাটা আনতে সমস্যা হয়েছে",
            },
            { status: 200, headers: CORS_HEADERS }
          );
        }
      },

      POST: async ({ request }) => {
        const authResult = await requireAdminAuth(request);
        if (authResult instanceof Response) return authResult;

        const cfEnv = getCfEnv(request);
        const body = (await request.json().catch(() => ({}))) as {
          action?: string;
          serviceAccountJson?: string;
          siteUrl?: string;
          range?: GscTimeRange;
        };

        if (body.action === "disconnect") {
          clearGscCache();
          await persistGscConfig(null);
          return Response.json(
            { ok: true, connected: false, message: "Google Search Console সংযোগ বিচ্ছিন্ন করা হয়েছে" },
            { headers: CORS_HEADERS }
          );
        }

        if (body.action === "select_site") {
          const config = await loadGscConfig(cfEnv);
          if (!config) {
            return Response.json(
              { ok: false, error: "আগে Service Account JSON সেটআপ করুন" },
              { status: 400, headers: CORS_HEADERS }
            );
          }
          const nextSiteUrl = String(body.siteUrl || "").trim() || DEFAULT_SITE_URL;
          const updated: StoredGscConfig = {
            ...config,
            siteUrl: nextSiteUrl,
            updatedAt: new Date().toISOString(),
          };
          clearGscCache();
          await persistGscConfig(updated);
          const payload = await fetchGscPerformance({
            credentials: updated.credentials,
            siteUrl: updated.siteUrl,
            range: VALID_RANGES.has(body.range as GscTimeRange) ? (body.range as GscTimeRange) : "24h",
            forceRefresh: true,
          });
          return Response.json(
            {
              ok: true,
              ...payload,
              availableSites: updated.availableSites,
            },
            { headers: CORS_HEADERS }
          );
        }

        if (body.action === "save_config") {
          try {
            const credentials = parseServiceAccountJson(body.serviceAccountJson);
            const accessToken = await getGoogleAccessToken(credentials);
            const availableSites = await listGscProperties(accessToken);

            let resolvedSiteUrl = String(body.siteUrl || DEFAULT_SITE_URL).trim() || DEFAULT_SITE_URL;
            const exactMatch = availableSites.find((s) => s.siteUrl === resolvedSiteUrl);
            if (!exactMatch && availableSites.length > 0) {
              const preferred =
                availableSites.find((s) => s.siteUrl.includes("quraan.bd")) || availableSites[0];
              if (preferred?.siteUrl) {
                resolvedSiteUrl = preferred.siteUrl;
              }
            }

            if (availableSites.length === 0) {
              return Response.json(
                {
                  ok: false,
                  needsPropertyAccess: true,
                  clientEmail: credentials.client_email,
                  error: `টোকেন যাচাই সফল! কিন্তু "${credentials.client_email}" ইমেইলটিকে এখনো Google Search Console-এ প্রোপার্টি অ্যাক্সেস দেওয়া হয়নি। অনুগ্রহ করে Search Console -> Settings -> Users and permissions-এ গিয়ে এই ইমেইলটি যুক্ত করুন।`,
                },
                { status: 400, headers: CORS_HEADERS }
              );
            }

            const configToSave: StoredGscConfig = {
              credentials,
              siteUrl: resolvedSiteUrl,
              availableSites,
              updatedAt: new Date().toISOString(),
            };
            clearGscCache();
            await persistGscConfig(configToSave);

            const payload = await fetchGscPerformance({
              credentials,
              siteUrl: resolvedSiteUrl,
              range: VALID_RANGES.has(body.range as GscTimeRange) ? (body.range as GscTimeRange) : "24h",
              forceRefresh: true,
            });

            return Response.json(
              {
                ok: true,
                message: "Google Search Console API সফলভাবে সংযুক্ত ও সিঙ্ক হয়েছে!",
                ...payload,
                availableSites,
              },
              { headers: CORS_HEADERS }
            );
          } catch (err: any) {
            return Response.json(
              {
                ok: false,
                error: err?.message || "Service Account যাচাই ব্যর্থ হয়েছে",
              },
              { status: 400, headers: CORS_HEADERS }
            );
          }
        }

        return Response.json(
          { ok: false, error: "Unsupported action" },
          { status: 400, headers: CORS_HEADERS }
        );
      },
    },
  },
});
