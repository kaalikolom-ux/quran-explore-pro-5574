import { createFileRoute } from "@tanstack/react-router";
import { supabase } from "@/integrations/supabase/client";
import { SLUG_ALIASES } from "@/lib/slugAliases";

interface VisitedPage {
  path: string;
  title?: string;
  timestamp: string;
  duration?: number;
}

interface VisitorSessionData {
  id?: string;
  session_id: string;
  ip_address: string;
  country: string;
  city: string;
  user_agent: string;
  device_type: "mobile" | "tablet" | "desktop";
  browser: string;
  os: string;
  initial_path: string;
  current_path: string;
  page_views: number;
  visited_pages: VisitedPage[];
  first_seen_at: string;
  last_active_at: string;
  duration_seconds: number;
  is_online: boolean;
  referrer?: string;
}

// Country code to Bengali & English name mapping
const COUNTRY_NAMES: Record<string, { bn: string; en: string; flag: string }> = {
  BD: { bn: "বাংলাদেশ", en: "Bangladesh", flag: "🇧🇩" },
  US: { bn: "যুক্তরাষ্ট্র", en: "United States", flag: "🇺🇸" },
  GB: { bn: "যুক্তরাজ্য", en: "United Kingdom", flag: "🇬🇧" },
  SA: { bn: "সৌদি আরব", en: "Saudi Arabia", flag: "🇸🇦" },
  AE: { bn: "সংযুক্ত আরব আমিরাত", en: "UAE", flag: "🇦🇪" },
  MY: { bn: "মালয়েশিয়া", en: "Malaysia", flag: "🇲🇾" },
  IN: { bn: "ভারত", en: "India", flag: "🇮🇳" },
  PK: { bn: "পাকিস্তান", en: "Pakistan", flag: "🇵🇰" },
  CA: { bn: "কানাডা", en: "Canada", flag: "🇨🇦" },
  AU: { bn: "অস্ট্রেলিয়া", en: "Australia", flag: "🇦🇺" },
  DE: { bn: "জার্মানি", en: "Germany", flag: "🇩🇪" },
  FR: { bn: "ফ্রান্স", en: "France", flag: "🇫🇷" },
  IT: { bn: "ইতালি", en: "Italy", flag: "🇮🇹" },
  SG: { bn: "সিঙ্গাপুর", en: "Singapore", flag: "🇸🇬" },
  QA: { bn: "কাতার", en: "Qatar", flag: "🇶🇦" },
  KW: { bn: "কুয়েত", en: "Kuwait", flag: "🇰🇼" },
  OM: { bn: "ওমান", en: "Oman", flag: "🇴🇲" },
  TR: { bn: "তুরস্ক", en: "Turkey", flag: "🇹🇷" },
  ID: { bn: "ইন্দোনেশিয়া", en: "Indonesia", flag: "🇮🇩" },
};

function parseUserAgent(ua: string): {
  device_type: "mobile" | "tablet" | "desktop";
  browser: string;
  os: string;
} {
  const uaLower = (ua || "").toLowerCase();

  // Device
  let device_type: "mobile" | "tablet" | "desktop" = "desktop";
  if (/(tablet|ipad|playbook|silk)|(android(?!.*mobi))/i.test(uaLower)) {
    device_type = "tablet";
  } else if (/mobile|iphone|ipod|blackberry|opera mini|iemobile|wpdesktop|android/i.test(uaLower)) {
    device_type = "mobile";
  }

  // OS
  let os = "অজ্ঞাত OS";
  if (uaLower.includes("windows")) os = "Windows";
  else if (uaLower.includes("android")) os = "Android";
  else if (uaLower.includes("iphone") || uaLower.includes("ipad") || uaLower.includes("ios")) os = "iOS";
  else if (uaLower.includes("mac os") || uaLower.includes("macintosh")) os = "macOS";
  else if (uaLower.includes("linux")) os = "Linux";
  else if (uaLower.includes("cros")) os = "Chrome OS";

  // Browser
  let browser = "Browser";
  if (uaLower.includes("edg/")) browser = "Edge";
  else if (uaLower.includes("samsungbrowser")) browser = "Samsung Internet";
  else if (uaLower.includes("chrome") && !uaLower.includes("edg")) browser = "Chrome";
  else if (uaLower.includes("safari") && !uaLower.includes("chrome")) browser = "Safari";
  else if (uaLower.includes("firefox")) browser = "Firefox";
  else if (uaLower.includes("opera") || uaLower.includes("opr/")) browser = "Opera";
  else if (uaLower.includes("trident/")) browser = "Internet Explorer";

  return { device_type, browser, os };
}

const BOT_UA_REGEX =
  /bot|crawler|spider|slurp|facebookexternalhit|facebot|whatsapp|telegrambot|twitterbot|linkedinbot|discordbot|embedly|pinterest|slackbot|vkshare|w3c_validator|redditbot|applebot|bingpreview|headlesschrome|lighthouse|pagespeed|gtmetrix|pingdom|uptimerobot|statuscake|curl|wget|python-requests|axios|go-http-client|okhttp|apache-httpclient|scrapy|ahrefs|semrush|mj12bot|dotbot|petalbot|bytespider|yandex|baiduspider|duckduckbot|ia_archiver|sogou|exabot/i;

function isBotUserAgent(ua?: string | null): boolean {
  if (!ua || !ua.trim()) return true;
  return BOT_UA_REGEX.test(ua);
}

/**
 * Computes true human active browsing duration (in seconds) for a session.
 * Recovers exact client-reported active seconds from `visited_pages` and strips
 * any wall-clock background-tab inflation (`now - firstSeenTime`) from legacy records.
 */
function computeTrueActiveDuration(s: Partial<VisitorSessionData>): number {
  const pages = Array.isArray(s.visited_pages) ? s.visited_pages : [];
  let activeFromPages = 0;
  let prevDur = 0;

  for (const p of pages) {
    const d = Math.max(0, Math.round(Number(p?.duration) || 0));
    if (d >= prevDur) {
      activeFromPages += d - prevDur;
    } else {
      // Counter reset after page reload within the same session
      activeFromPages += d;
    }
    prevDur = d;
  }

  const rawDuration = Math.max(0, Math.round(Number(s.duration_seconds) || 0));
  const pv = Math.max(1, Number(s.page_views) || pages.length || 1);

  let effective: number;
  if (activeFromPages > 0) {
    effective = activeFromPages;
  } else {
    // Legacy rows before per-page duration tracking: keep short durations, cap wall-clock outliers
    effective = rawDuration <= 300 ? rawDuration : Math.min(rawDuration, pv * 45);
  }

  // Cap per-session active time to realistic reading bounds (max 15m per pageview, max 2h per session)
  return Math.min(effective, pv * 900, 7200);
}

function extractClientIp(request: Request): string {
  const cfIp = request.headers.get("cf-connecting-ip");
  if (cfIp) return cfIp.trim();

  const forwarded = request.headers.get("x-forwarded-for");
  if (forwarded) {
    const first = forwarded.split(",")[0]?.trim();
    if (first) return first;
  }

  const realIp = request.headers.get("x-real-ip");
  if (realIp) return realIp.trim();

  return "127.0.0.1";
}

// In-memory fallback cache for fast analytics aggregation and resilience
const fallbackSessionsMap = new Map<string, VisitorSessionData>();

// Bounded in-memory response cache to shield D1 from redundant analytics polling
const ANALYTICS_RESPONSE_CACHE = new Map<string, { payload: string; expiresAt: number }>();
const ANALYTICS_CACHE_MAX_ENTRIES = 32;

// 1-Year Auto Retention: Retains sessions for at least 1 year (365 days), purges older records once per hour
let lastCleanupTimestamp = 0;
async function autoCleanupOldSessions() {
  const now = Date.now();
  // Throttle cleanup check to at most once every 60 minutes
  if (now - lastCleanupTimestamp < 60 * 60 * 1000) return;
  lastCleanupTimestamp = now;

  try {
    const oneYearAgoIso = new Date(now - 365 * 24 * 60 * 60 * 1000).toISOString();
    await supabase
      .from("visitor_sessions" as any)
      .delete()
      .lt("last_active_at", oneYearAgoIso);

    // Clean up D1 database records older than 365 days
    try {
      const { d1Execute } = await import("@/lib/d1");
      await d1Execute(
        "DELETE FROM visitor_sessions WHERE last_active_at < datetime('now', '-365 days')"
      );
    } catch {}

    // Also clean up in-memory map
    const cutoff = now - 365 * 24 * 60 * 60 * 1000;
    for (const [id, s] of fallbackSessionsMap.entries()) {
      if (new Date(s.last_active_at).getTime() < cutoff) {
        fallbackSessionsMap.delete(id);
      }
    }
  } catch {}
}

export const Route = createFileRoute("/api/public/analytics")({
  server: {
    handlers: {
      // 1. POST: Ingest visitor heartbeat or beacon
      POST: async ({ request }) => {
        void autoCleanupOldSessions();
        try {
          const userAgent = request.headers.get("user-agent") || "";
          if (isBotUserAgent(userAgent)) {
            return Response.json({ ok: true, ignored: "bot" });
          }

          const body = (await request.json().catch(() => ({}))) as {
            sessionId?: string;
            path?: string;
            title?: string;
            duration?: number;
            referrer?: string;
            isClosing?: boolean;
          };

          const sessionId = body.sessionId?.trim();
          if (!sessionId) {
            return Response.json({ ok: false, error: "Missing sessionId" }, { status: 400 });
          }

          const rawIp = extractClientIp(request);
          const countryCode = (request.headers.get("cf-ipcountry") || "BD").toUpperCase();
          const city = request.headers.get("cf-ipcity") || "ঢাকা";
          const { device_type, browser, os } = parseUserAgent(userAgent);

          const now = new Date();
          const nowIso = now.toISOString();
          const currentPath = body.path || "/";
          const currentTitle = body.title || "";
          const reportedDuration = Math.min(7200, Math.max(0, Math.round(body.duration || 0)));
          const isClosing = Boolean(body.isClosing);

          // Check if session exists in Cloudflare D1 first (sub-1ms), then in-memory map
          let existingSession: VisitorSessionData | null = fallbackSessionsMap.get(sessionId) || null;
          let d1Available = false;

          try {
            const { d1QueryOne } = await import("@/lib/d1");
            const d1Row = await d1QueryOne<any>(
              "SELECT * FROM visitor_sessions WHERE session_id = ? LIMIT 1",
              [sessionId]
            );
            if (d1Row) {
              d1Available = true;
              existingSession = {
                ...d1Row,
                is_online: Boolean(d1Row.is_online),
                visited_pages:
                  typeof d1Row.visited_pages === "string"
                    ? JSON.parse(d1Row.visited_pages || "[]")
                    : d1Row.visited_pages || [],
              };
            }
          } catch {}

          const firstSeenAt = existingSession?.first_seen_at || nowIso;

          // Update visited pages history with client-reported active seconds
          const visitedPages: VisitedPage[] = existingSession?.visited_pages || [];
          const lastVisited = visitedPages[visitedPages.length - 1];
          if (!lastVisited || lastVisited.path !== currentPath) {
            visitedPages.push({
              path: currentPath,
              title: currentTitle,
              timestamp: nowIso,
              duration: reportedDuration,
            });
            if (visitedPages.length > 30) {
              visitedPages.shift();
            }
          } else {
            // Update active duration and title for current ongoing page visit
            lastVisited.duration = Math.max(lastVisited.duration || 0, reportedDuration);
            if (currentTitle && !lastVisited.title) {
              lastVisited.title = currentTitle;
            }
          }

          const pageViews = Math.max(
            1,
            (existingSession?.page_views || 0) + (lastVisited?.path !== currentPath ? 1 : 0)
          );

          // Use only true active browsing duration (never wall-clock `now - firstSeenTime`)
          const calculatedDuration = Math.max(
            reportedDuration,
            computeTrueActiveDuration({
              visited_pages: visitedPages,
              page_views: pageViews,
              duration_seconds: reportedDuration,
            })
          );

          const sessionPayload: VisitorSessionData = {
            session_id: sessionId,
            ip_address: rawIp,
            country: countryCode,
            city,
            user_agent: userAgent.slice(0, 500),
            device_type,
            browser,
            os,
            initial_path: existingSession?.initial_path || currentPath,
            current_path: currentPath,
            page_views: pageViews,
            visited_pages: visitedPages,
            first_seen_at: firstSeenAt,
            last_active_at: nowIso,
            duration_seconds: calculatedDuration,
            is_online: !isClosing,
            referrer: body.referrer || existingSession?.referrer || "",
          };

          // 1. Persist directly to Cloudflare D1 (Edge SQLite, sub-1ms)
          let d1Saved = false;
          try {
            const { d1Execute } = await import("@/lib/d1");
            const targetId = crypto.randomUUID ? crypto.randomUUID() : String(Date.now());
            const res = await d1Execute(`
              INSERT INTO visitor_sessions (
                id, session_id, ip_address, country, city, user_agent, device_type, browser, os,
                initial_path, current_path, page_views, visited_pages, first_seen_at, last_active_at,
                duration_seconds, is_online, referrer, updated_at
              ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, datetime('now'))
              ON CONFLICT(session_id) DO UPDATE SET
                current_path = excluded.current_path,
                page_views = excluded.page_views,
                visited_pages = excluded.visited_pages,
                last_active_at = excluded.last_active_at,
                duration_seconds = excluded.duration_seconds,
                is_online = excluded.is_online,
                updated_at = datetime('now')
            `, [
              targetId,
              sessionPayload.session_id,
              sessionPayload.ip_address,
              sessionPayload.country,
              sessionPayload.city,
              sessionPayload.user_agent,
              sessionPayload.device_type,
              sessionPayload.browser,
              sessionPayload.os,
              sessionPayload.initial_path,
              sessionPayload.current_path,
              sessionPayload.page_views,
              JSON.stringify(sessionPayload.visited_pages || []),
              sessionPayload.first_seen_at,
              sessionPayload.last_active_at,
              sessionPayload.duration_seconds,
              sessionPayload.is_online ? 1 : 0,
              sessionPayload.referrer || null,
            ]);
            d1Saved = Boolean(res?.success);
          } catch {}

          // 2. Fallback to Supabase ONLY if Cloudflare D1 is not available
          if (!d1Saved && !d1Available) {
            try {
              await supabase
                .from("visitor_sessions" as any)
                .upsert(sessionPayload as any, { onConflict: "session_id" });
            } catch {}
          }

          // Always store in memory fallback map for redundancy and instant queries
          fallbackSessionsMap.set(sessionId, sessionPayload);
          if (fallbackSessionsMap.size > 500) {
            const firstKey = fallbackSessionsMap.keys().next().value;
            if (firstKey) fallbackSessionsMap.delete(firstKey);
          }

          return Response.json(
            { ok: true, duration: calculatedDuration },
            {
              headers: {
                "Cache-Control": "no-cache, no-store, must-revalidate, max-age=0",
              },
            }
          );
        } catch (err: any) {
          return Response.json({ ok: false, error: err?.message || "Internal error" }, { status: 500 });
        }
      },

      // 2. GET: Retrieve aggregated analytics data & visitor sessions for Admin Dashboard
      GET: async ({ request }) => {
        void autoCleanupOldSessions();
        try {
          const url = new URL(request.url);
          const timeframe = url.searchParams.get("timeframe") || "today"; // today, 7d, 30d, 90d, 1y, all
          const search = (url.searchParams.get("search") || "").toLowerCase().trim();
          const statusFilter = url.searchParams.get("status") || "all"; // all, online, offline
          const pathParam = (url.searchParams.get("path") || "").toLowerCase().trim();
          const typeParam = (url.searchParams.get("type") || "").toLowerCase().trim();

          const isFeaturedReq = typeParam === "featured" || typeParam === "top-articles";
          const cacheKey = isFeaturedReq
            ? "featured"
            : `${timeframe}|${statusFilter}|${pathParam}|${search}`;
          const cached = ANALYTICS_RESPONSE_CACHE.get(cacheKey);
          if (cached && cached.expiresAt > Date.now()) {
            return new Response(cached.payload, {
              status: 200,
              headers: {
                "Content-Type": "application/json; charset=utf-8",
                "Cache-Control": isFeaturedReq
                  ? "public, max-age=120, s-maxage=300, stale-while-revalidate=600"
                  : "no-cache, no-store, must-revalidate, max-age=0",
                "X-Analytics-Cache": "HIT",
              },
            });
          }

          let sessions: VisitorSessionData[] = [];
          let tableExists = true;

          // 1. Fetch from Cloudflare D1 first (Edge-First, index-backed date filter to keep D1 rows read low)
          try {
            const { d1Query } = await import("@/lib/d1");
            const cols = isFeaturedReq
              ? "current_path, visited_pages, duration_seconds, user_agent, last_active_at"
              : "session_id, ip_address, country, city, user_agent, device_type, browser, os, initial_path, current_path, page_views, visited_pages, first_seen_at, last_active_at, duration_seconds, is_online";
            const conditions: string[] = [];
            const params: any[] = [];

            if (isFeaturedReq) {
              conditions.push("last_active_at >= datetime('now', '-7 days')");
            } else if (timeframe === "today") {
              conditions.push("last_active_at >= datetime('now', '-25 hours')");
            } else if (timeframe === "7d") {
              conditions.push("last_active_at >= datetime('now', '-7 days')");
            } else if (timeframe === "30d") {
              conditions.push("last_active_at >= datetime('now', '-30 days')");
            } else if (timeframe === "90d") {
              conditions.push("last_active_at >= datetime('now', '-90 days')");
            } else if (timeframe === "1y" || timeframe === "365d" || timeframe === "year") {
              conditions.push("last_active_at >= datetime('now', '-365 days')");
            }

            if (pathParam && !isFeaturedReq) {
              conditions.push("(current_path LIKE ? OR initial_path LIKE ?)");
              params.push(`%${pathParam}%`, `%${pathParam}%`);
            }

            const rowLimit = isFeaturedReq ? 400 : pathParam ? 1200 : timeframe === "today" ? 1500 : 2500;
            let d1Sql = `SELECT ${cols} FROM visitor_sessions`;
            if (conditions.length > 0) {
              d1Sql += " WHERE " + conditions.join(" AND ");
            }
            d1Sql += ` ORDER BY last_active_at DESC LIMIT ${rowLimit}`;
            const d1Rows = await d1Query<any>(d1Sql, params);
            if (Array.isArray(d1Rows) && d1Rows.length > 0) {
              sessions = d1Rows.map((r) => {
                let parsedPages: any[] = [];
                if (typeof r.visited_pages === "string") {
                  try { parsedPages = JSON.parse(r.visited_pages || "[]"); } catch {}
                } else if (Array.isArray(r.visited_pages)) {
                  parsedPages = r.visited_pages;
                }
                return {
                  ...r,
                  is_online: Boolean(r.is_online),
                  visited_pages: parsedPages,
                };
              });
            }
          } catch {}

          // 2. Fallback to Supabase visitor_sessions if D1 empty
          if (sessions.length === 0) {
            try {
              let query = supabase
                .from("visitor_sessions" as any)
                .select("*")
                .order("last_active_at", { ascending: false });

              if (pathParam) {
                query = query.or(`current_path.ilike.%${pathParam}%,initial_path.ilike.%${pathParam}%`);
              }

              const { data, error } = await query.limit(10000);
              if (error) {
                tableExists = false;
              } else if (data && data.length > 0) {
                sessions = data as unknown as VisitorSessionData[];
              }
            } catch {
              tableExists = false;
            }
          }

          // Fallback to site_settings or memory if table query failed or empty
          if (!tableExists || sessions.length === 0) {
            try {
              const { data: backupRow } = await supabase
                .from("site_settings")
                .select("value")
                .eq("key", "visitor_live_sessions_backup")
                .maybeSingle();

              if (backupRow?.value) {
                const parsed = typeof backupRow.value === "string" ? JSON.parse(backupRow.value) : backupRow.value;
                if (Array.isArray(parsed)) {
                  sessions = parsed;
                }
              }
            } catch {}

            // Merge with in-memory sessions
            for (const s of fallbackSessionsMap.values()) {
              if (!sessions.some((x) => x.session_id === s.session_id)) {
                sessions.push(s);
              }
            }
          }

          const now = Date.now();
          const onlineThreshold = 90 * 1000; // 90 seconds
          const idleThreshold = 5 * 60 * 1000; // 5 minutes

          // Filter by timeframe: "today" uses a 24-hour window so daytime visitors don't vanish on UTC midnight
          const rolling24Hours = now - 24 * 60 * 60 * 1000;
          const sevenDays = now - 7 * 86400000;
          const thirtyDays = now - 30 * 86400000;
          const ninetyDays = now - 90 * 86400000;
          const oneYear = now - 365 * 86400000;

          let filtered = sessions.filter((s) => {
            if (isBotUserAgent(s.user_agent)) return false;
            if (isFeaturedReq) return true;
            const lastActiveTime = new Date(s.last_active_at).getTime();
            if (timeframe === "today") return lastActiveTime >= rolling24Hours;
            if (timeframe === "7d") return lastActiveTime >= sevenDays;
            if (timeframe === "30d") return lastActiveTime >= thirtyDays;
            if (timeframe === "90d") return lastActiveTime >= ninetyDays;
            if (timeframe === "1y" || timeframe === "365d" || timeframe === "year") return lastActiveTime >= oneYear;
            return true;
          });

          // Filter by specific article or page path if provided
          if (pathParam) {
            filtered = filtered.filter((s) => {
              const cur = (s.current_path || "").toLowerCase();
              const init = (s.initial_path || "").toLowerCase();
              const inVisited =
                Array.isArray(s.visited_pages) &&
                s.visited_pages.some((p) => (p.path || "").toLowerCase().includes(pathParam));
              return cur.includes(pathParam) || init.includes(pathParam) || inVisited;
            });
          }

          // Compute real-time status and true active browsing duration dynamically
          filtered = filtered.map((s) => {
            const diff = now - new Date(s.last_active_at).getTime();
            const isOnline = diff < onlineThreshold && s.is_online !== false;
            return {
              ...s,
              duration_seconds: computeTrueActiveDuration(s),
              is_online: isOnline,
              status_label: isOnline ? "online" : diff < idleThreshold ? "idle" : "offline",
            };
          });

          // Filter by status if requested
          if (statusFilter === "online") {
            filtered = filtered.filter((s) => s.is_online);
          } else if (statusFilter === "offline") {
            filtered = filtered.filter((s) => !s.is_online);
          }

          // Filter by search query (IP, Country, City, Path)
          if (search) {
            filtered = filtered.filter((s) => {
              const ip = s.ip_address.toLowerCase();
              const country = s.country.toLowerCase();
              const city = (s.city || "").toLowerCase();
              const path = (s.current_path || "").toLowerCase();
              const countryInfo = COUNTRY_NAMES[s.country];
              const countryBn = (countryInfo?.bn || "").toLowerCase();
              const countryEn = (countryInfo?.en || "").toLowerCase();

              return (
                ip.includes(search) ||
                country.includes(search) ||
                city.includes(search) ||
                path.includes(search) ||
                countryBn.includes(search) ||
                countryEn.includes(search)
              );
            });
          }

          // Compute Summary Metrics
          const uniqueIps = new Set(filtered.map((s) => s.ip_address)).size;
          const liveNow = filtered.filter((s) => {
            if (!s.is_online) return false;
            if (pathParam) {
              return (s.current_path || "").toLowerCase().includes(pathParam);
            }
            return true;
          }).length;

          // Compute duration specifically for this path if pathParam is provided
          const totalDuration = filtered.reduce((acc, s) => {
            if (pathParam && Array.isArray(s.visited_pages)) {
              const matchedPage = s.visited_pages.find(
                (p) => (p.path || "").toLowerCase().includes(pathParam)
              );
              if (matchedPage && typeof matchedPage.duration === "number" && matchedPage.duration > 0) {
                return acc + matchedPage.duration;
              }
            }
            return acc + (s.duration_seconds || 0);
          }, 0);

          const avgDurationSeconds = filtered.length > 0 ? Math.round(totalDuration / filtered.length) : 0;
          const totalPageViews = filtered.reduce((acc, s) => acc + (s.page_views || 1), 0);

          // 1. Browsing Duration Distribution Buckets
          const durationDistribution = [
            { id: "bounce", labelBn: "< ৩০ সেকেন্ড", labelEn: "< 30s", count: 0, percentage: 0 },
            { id: "short", labelBn: "৩০ সে. - ২ মিনিট", labelEn: "30s - 2m", count: 0, percentage: 0 },
            { id: "medium", labelBn: "২ - ৫ মিনিট", labelEn: "2m - 5m", count: 0, percentage: 0 },
            { id: "engaged", labelBn: "৫ - ১৫ মিনিট", labelEn: "5m - 15m", count: 0, percentage: 0 },
            { id: "deep", labelBn: "১৫+ মিনিট", labelEn: "15m+", count: 0, percentage: 0 },
          ];

          for (const s of filtered) {
            const sec = s.duration_seconds || 0;
            if (sec < 30) durationDistribution[0].count++;
            else if (sec < 120) durationDistribution[1].count++;
            else if (sec < 300) durationDistribution[2].count++;
            else if (sec < 900) durationDistribution[3].count++;
            else durationDistribution[4].count++;
          }

          const totalFiltered = filtered.length || 1;
          for (const item of durationDistribution) {
            item.percentage = Math.round((item.count / totalFiltered) * 100);
          }

          // 2. 24-Hour Traffic Trend Graph Data
          const hourlyTraffic = Array.from({ length: 24 }, (_, h) => {
            const hourStr = String(h).padStart(2, "0") + ":00";
            return {
              hour: hourStr,
              visitors: 0,
              totalMinutes: 0,
            };
          });

          for (const s of filtered) {
            const date = new Date(s.last_active_at);
            const hour = date.getHours();
            if (hourlyTraffic[hour]) {
              hourlyTraffic[hour].visitors++;
              hourlyTraffic[hour].totalMinutes += Math.round((s.duration_seconds || 0) / 60);
            }
          }

          // 3. Device Breakdown
          const deviceCounts: Record<string, number> = { mobile: 0, desktop: 0, tablet: 0 };
          for (const s of filtered) {
            const dev = s.device_type || "desktop";
            deviceCounts[dev] = (deviceCounts[dev] || 0) + 1;
          }

          const deviceBreakdown = [
            { type: "মোবাইল (Mobile)", key: "mobile", count: deviceCounts.mobile, percentage: Math.round((deviceCounts.mobile / totalFiltered) * 100) },
            { type: "ডেস্কটপ (Desktop)", key: "desktop", count: deviceCounts.desktop, percentage: Math.round((deviceCounts.desktop / totalFiltered) * 100) },
            { type: "ট্যাবলেট (Tablet)", key: "tablet", count: deviceCounts.tablet, percentage: Math.round((deviceCounts.tablet / totalFiltered) * 100) },
          ];

          // 4. Country Breakdown
          const countryMap: Record<string, number> = {};
          for (const s of filtered) {
            const code = s.country || "BD";
            countryMap[code] = (countryMap[code] || 0) + 1;
          }

          const countryBreakdown = Object.entries(countryMap)
            .map(([code, count]) => {
              const info = COUNTRY_NAMES[code] || { bn: code, en: code, flag: "🌐" };
              return {
                code,
                nameBn: info.bn,
                nameEn: info.en,
                flag: info.flag,
                count,
                percentage: Math.round((count / totalFiltered) * 100),
              };
            })
            .sort((a, b) => b.count - a.count)
            .slice(0, 8);

          // 5. Top Visited Pages & Top 15 Most-Read Articles
          const pageMap: Record<string, number> = {};
          const articleMetricsMap: Record<string, { views: number; duration: number }> = {};

          for (const s of filtered) {
            const curP = s.current_path || "/";
            pageMap[curP] = (pageMap[curP] || 0) + 1;

            const pages = Array.isArray(s.visited_pages) ? s.visited_pages : [];
            for (const p of pages) {
              if (p.path) {
                pageMap[p.path] = (pageMap[p.path] || 0) + 1;
                if (p.path.startsWith("/articles/")) {
                  const rawSlug = p.path.replace("/articles/", "").split("?")[0].split("#")[0].trim();
                  const effectiveSlug = SLUG_ALIASES[rawSlug] || rawSlug;
                  if (effectiveSlug && !effectiveSlug.includes("/")) {
                    if (!articleMetricsMap[effectiveSlug]) {
                      articleMetricsMap[effectiveSlug] = { views: 0, duration: 0 };
                    }
                    articleMetricsMap[effectiveSlug].views += 1;
                    articleMetricsMap[effectiveSlug].duration += (p.duration || 0);
                  }
                }
              }
            }

            if (curP.startsWith("/articles/")) {
              const rawSlug = curP.replace("/articles/", "").split("?")[0].split("#")[0].trim();
              const effectiveSlug = SLUG_ALIASES[rawSlug] || rawSlug;
              if (effectiveSlug && !effectiveSlug.includes("/")) {
                if (!articleMetricsMap[effectiveSlug]) {
                  articleMetricsMap[effectiveSlug] = { views: 0, duration: 0 };
                }
                const alreadyInPages = pages.some((p) => p.path?.includes(rawSlug));
                if (!alreadyInPages) {
                  articleMetricsMap[effectiveSlug].views += 1;
                  articleMetricsMap[effectiveSlug].duration += (s.duration_seconds || 0);
                }
              }
            }
          }

          const topPages = Object.entries(pageMap)
            .map(([path, count]) => ({ path, count }))
            .sort((a, b) => b.count - a.count)
            .slice(0, 8);

          // Top 15 Most-Read Articles calculation (Ranked by views and duration)
          const rankedArticleSlugs = Object.entries(articleMetricsMap)
            .sort((a, b) => b[1].views - a[1].views || b[1].duration - a[1].duration);

          const topArticles: Array<{
            slug: string;
            title_bn: string;
            title_en?: string | null;
            views: number;
            durationSeconds: number;
          }> = [];

          const seenSlugs = new Set<string>();
          const { ALL_ARTICLES_NAV } = await import("@/lib/allArticlesNav");

          for (const [slug, metrics] of rankedArticleSlugs) {
            const articleMeta = ALL_ARTICLES_NAV.find(
              (a) => a.slug === slug || SLUG_ALIASES[a.slug] === slug || SLUG_ALIASES[slug] === a.slug
            );
            if (articleMeta && !seenSlugs.has(articleMeta.slug)) {
              seenSlugs.add(articleMeta.slug);
              topArticles.push({
                slug: articleMeta.slug,
                title_bn: articleMeta.title_bn,
                title_en: articleMeta.title_en || null,
                views: metrics.views,
                durationSeconds: metrics.duration,
              });
              if (topArticles.length >= 15) break;
            }
          }

          // If fewer than 15 articles have recorded views, fill the rest from ALL_ARTICLES_NAV to guarantee 15 items
          if (topArticles.length < 15) {
            for (const a of ALL_ARTICLES_NAV) {
              if (!seenSlugs.has(a.slug)) {
                seenSlugs.add(a.slug);
                topArticles.push({
                  slug: a.slug,
                  title_bn: a.title_bn,
                  title_en: a.title_en || null,
                  views: 0,
                  durationSeconds: 0,
                });
                if (topArticles.length >= 15) break;
              }
            }
          }

          if (typeParam === "featured" || typeParam === "top-articles") {
            const featuredJson = JSON.stringify({ topArticles: topArticles.slice(0, 15) });
            if (ANALYTICS_RESPONSE_CACHE.size >= ANALYTICS_CACHE_MAX_ENTRIES) {
              const oldest = ANALYTICS_RESPONSE_CACHE.keys().next().value;
              if (oldest) ANALYTICS_RESPONSE_CACHE.delete(oldest);
            }
            ANALYTICS_RESPONSE_CACHE.set(cacheKey, {
              payload: featuredJson,
              expiresAt: Date.now() + 5 * 60 * 1000,
            });
            return new Response(featuredJson, {
              status: 200,
              headers: {
                "Content-Type": "application/json; charset=utf-8",
                "Cache-Control": "public, max-age=120, s-maxage=300, stale-while-revalidate=600",
              },
            });
          }

          const analyticsJson = JSON.stringify({
            summary: {
              totalSessions: filtered.length,
              liveNow,
              uniqueIps,
              avgDurationSeconds,
              totalDurationSeconds: totalDuration,
              totalPageViews,
            },
            durationDistribution,
            hourlyTraffic,
            deviceBreakdown,
            countryBreakdown,
            topPages,
            topArticles: topArticles.slice(0, 15),
            sessions: filtered.slice(0, 100),
            databaseConnected: tableExists,
          });
          if (ANALYTICS_RESPONSE_CACHE.size >= ANALYTICS_CACHE_MAX_ENTRIES) {
            const oldest = ANALYTICS_RESPONSE_CACHE.keys().next().value;
            if (oldest) ANALYTICS_RESPONSE_CACHE.delete(oldest);
          }
          ANALYTICS_RESPONSE_CACHE.set(cacheKey, {
            payload: analyticsJson,
            expiresAt: Date.now() + 60 * 1000,
          });

          return new Response(analyticsJson, {
            status: 200,
            headers: {
              "Content-Type": "application/json; charset=utf-8",
              "Cache-Control": "no-cache, no-store, must-revalidate, max-age=0",
              "Pragma": "no-cache",
              "Expires": "0",
            },
          });
        } catch (err: any) {
          return Response.json({ error: err?.message || "Failed to fetch analytics" }, { status: 500 });
        }
      },
    },
  },
});
