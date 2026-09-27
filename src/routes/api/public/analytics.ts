import { createFileRoute } from "@tanstack/react-router";
import { supabase } from "@/integrations/supabase/client";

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

// 30-Day Auto Retention: Purges sessions older than 30 days once per hour
let lastCleanupTimestamp = 0;
async function autoCleanupOldSessions() {
  const now = Date.now();
  // Throttle cleanup check to at most once every 60 minutes
  if (now - lastCleanupTimestamp < 60 * 60 * 1000) return;
  lastCleanupTimestamp = now;

  try {
    const thirtyDaysAgoIso = new Date(now - 30 * 24 * 60 * 60 * 1000).toISOString();
    await supabase
      .from("visitor_sessions" as any)
      .delete()
      .lt("last_active_at", thirtyDaysAgoIso);

    // Also clean up in-memory map
    const cutoff = now - 30 * 24 * 60 * 60 * 1000;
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
          const userAgent = request.headers.get("user-agent") || "";
          const { device_type, browser, os } = parseUserAgent(userAgent);

          const now = new Date();
          const nowIso = now.toISOString();
          const currentPath = body.path || "/";
          const currentTitle = body.title || "";
          const reportedDuration = Math.max(0, Math.round(body.duration || 0));
          const isClosing = Boolean(body.isClosing);

          // Check if session exists in Supabase
          let existingSession: VisitorSessionData | null = null;
          let tableExists = true;

          try {
            const { data, error } = await supabase
              .from("visitor_sessions" as any)
              .select("*")
              .eq("session_id", sessionId)
              .maybeSingle();

            if (error) {
              if (error.code === "PGRST205") {
                tableExists = false;
              }
            } else if (data) {
              existingSession = data as unknown as VisitorSessionData;
            }
          } catch {
            tableExists = false;
          }

          // Fallback to in-memory map if table doesn't exist yet
          if (!tableExists && !existingSession) {
            existingSession = fallbackSessionsMap.get(sessionId) || null;
          }

          const firstSeenAt = existingSession?.first_seen_at || nowIso;
          const firstSeenTime = new Date(firstSeenAt).getTime();
          const calculatedDuration = Math.max(
            reportedDuration,
            Math.round((now.getTime() - firstSeenTime) / 1000)
          );

          // Update visited pages history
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
            // Update duration and title for current ongoing page visit
            lastVisited.duration = Math.max(lastVisited.duration || 0, reportedDuration);
            if (currentTitle && !lastVisited.title) {
              lastVisited.title = currentTitle;
            }
          }

          const pageViews = (existingSession?.page_views || 0) + (lastVisited?.path !== currentPath ? 1 : 0);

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
            page_views: Math.max(1, pageViews),
            visited_pages: visitedPages,
            first_seen_at: firstSeenAt,
            last_active_at: nowIso,
            duration_seconds: calculatedDuration,
            is_online: !isClosing,
            referrer: body.referrer || existingSession?.referrer || "",
          };

          // Try upserting to Supabase visitor_sessions
          if (tableExists) {
            try {
              const { error: upsertErr } = await supabase
                .from("visitor_sessions" as any)
                .upsert(sessionPayload as any, { onConflict: "session_id" });

              if (upsertErr && upsertErr.code === "PGRST205") {
                tableExists = false;
              }
            } catch {
              tableExists = false;
            }
          }

          // Always store in memory fallback map for redundancy and instant queries
          fallbackSessionsMap.set(sessionId, sessionPayload);
          if (fallbackSessionsMap.size > 500) {
            const firstKey = fallbackSessionsMap.keys().next().value;
            if (firstKey) fallbackSessionsMap.delete(firstKey);
          }

          // Also backup in site_settings if table does not exist
          if (!tableExists) {
            try {
              const recentList = Array.from(fallbackSessionsMap.values()).slice(-100);
              await supabase.from("site_settings").upsert(
                {
                  key: "visitor_live_sessions_backup",
                  value: JSON.stringify(recentList),
                  is_public: true,
                  updated_at: nowIso,
                },
                { onConflict: "key" }
              );
            } catch {}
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
          const timeframe = url.searchParams.get("timeframe") || "today"; // today, 7d, 30d, all
          const search = (url.searchParams.get("search") || "").toLowerCase().trim();
          const statusFilter = url.searchParams.get("status") || "all"; // all, online, offline
          const pathParam = (url.searchParams.get("path") || "").toLowerCase().trim();

          let sessions: VisitorSessionData[] = [];
          let tableExists = true;

          // 1. Fetch from Supabase visitor_sessions
          try {
            let query = supabase
              .from("visitor_sessions" as any)
              .select("*")
              .order("last_active_at", { ascending: false });

            if (pathParam) {
              query = query.or(`current_path.ilike.%${pathParam}%,initial_path.ilike.%${pathParam}%`);
            }

            const { data, error } = await query.limit(1000);
            if (error) {
              tableExists = false;
            } else if (data && data.length > 0) {
              sessions = data as unknown as VisitorSessionData[];
            }
          } catch {
            tableExists = false;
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
          const onlineThreshold = 45 * 1000; // 45 seconds
          const idleThreshold = 5 * 60 * 1000; // 5 minutes

          // Filter by timeframe: "today" uses a 24-hour window so daytime visitors don't vanish on UTC midnight
          const rolling24Hours = now - 24 * 60 * 60 * 1000;
          const sevenDays = now - 7 * 86400000;
          const thirtyDays = now - 30 * 86400000;

          let filtered = sessions.filter((s) => {
            const lastActiveTime = new Date(s.last_active_at).getTime();
            if (timeframe === "today") return lastActiveTime >= rolling24Hours;
            if (timeframe === "7d") return lastActiveTime >= sevenDays;
            if (timeframe === "30d") return lastActiveTime >= thirtyDays;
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

          // Compute real-time status dynamically
          filtered = filtered.map((s) => {
            const diff = now - new Date(s.last_active_at).getTime();
            const isOnline = diff < onlineThreshold && s.is_online !== false;
            return {
              ...s,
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

          // 5. Top Visited Pages
          const pageMap: Record<string, number> = {};
          for (const s of filtered) {
            const p = s.current_path || "/";
            pageMap[p] = (pageMap[p] || 0) + 1;
          }

          const topPages = Object.entries(pageMap)
            .map(([path, count]) => ({ path, count }))
            .sort((a, b) => b.count - a.count)
            .slice(0, 8);

          return Response.json(
            {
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
              sessions: filtered.slice(0, 100),
              databaseConnected: tableExists,
            },
            {
              headers: {
                "Cache-Control": "no-cache, no-store, must-revalidate, max-age=0",
                "Pragma": "no-cache",
                "Expires": "0",
              },
            }
          );
        } catch (err: any) {
          return Response.json({ error: err?.message || "Failed to fetch analytics" }, { status: 500 });
        }
      },
    },
  },
});
