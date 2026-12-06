import React, { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import {
  Users,
  Clock,
  Activity,
  Eye,
  Smartphone,
  Monitor,
  Tablet,
  Globe,
  RefreshCw,
  ChevronDown,
  ChevronUp,
  BarChart3
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { PageHeroBackground } from "@/components/PageHeroBackground";
import {
  formatDurationBn,
  formatDurationEn,
  formatNumberBn,
  getAnalyticsEndpoint
} from "@/lib/visitorTracker";

interface ArticleVisitorStatsWidgetProps {
  slug: string;
  lang?: "bn" | "en";
  className?: string;
}

interface AnalyticsApiResponse {
  summary: {
    totalSessions: number;
    liveNow: number;
    uniqueIps: number;
    avgDurationSeconds: number;
    totalDurationSeconds?: number;
    totalPageViews: number;
  };
  durationDistribution?: Array<{
    id: string;
    labelBn: string;
    labelEn: string;
    count: number;
    percentage: number;
  }>;
  deviceBreakdown?: Array<{
    type: string;
    key: string;
    count: number;
    percentage: number;
  }>;
  countryBreakdown?: Array<{
    code: string;
    nameBn: string;
    nameEn: string;
    flag: string;
    count: number;
    percentage: number;
  }>;
  sessions?: Array<{
    session_id: string;
    ip_address: string;
    country: string;
    city: string;
    device_type: "mobile" | "tablet" | "desktop";
    browser: string;
    os: string;
    duration_seconds: number;
    last_active_at: string;
    is_online: boolean;
  }>;
}

export function ArticleVisitorStatsWidget({
  slug,
  lang = "bn",
  className = "",
}: ArticleVisitorStatsWidgetProps) {
  const [timeframe, setTimeframe] = useState<"today" | "7d" | "30d" | "all">("all");
  const [showRecentVisitors, setShowRecentVisitors] = useState(false);

  const { data, isLoading, isFetching, refetch } = useQuery<AnalyticsApiResponse>({
    queryKey: ["article-visitor-stats", slug, timeframe],
    queryFn: async () => {
      const endpoint = getAnalyticsEndpoint();
      const params = new URLSearchParams();
      params.set("path", `/articles/${slug}`);
      if (timeframe) params.set("timeframe", timeframe);

      const res = await fetch(`${endpoint}?${params.toString()}`);
      if (!res.ok) {
        throw new Error("অ্যানালিটিক্স লোড করা সম্ভব হয়নি");
      }
      return res.json();
    },
    staleTime: 60 * 1000,
    refetchInterval: 3 * 60 * 1000, // ৩ মিনিট পর পর হালনাগাদ (D1 রিড সাশ্রয়ী)
    refetchOnWindowFocus: false,
  });

  const summary = data?.summary || {
    totalSessions: 0,
    liveNow: 0,
    uniqueIps: 0,
    avgDurationSeconds: 0,
    totalDurationSeconds: 0,
    totalPageViews: 0,
  };

  const formatNum = (n: number) => (lang === "bn" ? formatNumberBn(n) : String(n));
  const formatDur = (s: number) => (lang === "bn" ? formatDurationBn(s) : formatDurationEn(s));

  // Time ago helper for recent reader items
  const formatTimeAgo = (dateStr: string) => {
    const diff = Math.max(0, Math.floor((Date.now() - new Date(dateStr).getTime()) / 1000));
    if (diff < 60) return lang === "bn" ? "এইমাত্র" : "just now";
    const mins = Math.floor(diff / 60);
    if (mins < 60) return lang === "bn" ? `${formatNumberBn(mins)} মি. আগে` : `${mins}m ago`;
    const hours = Math.floor(mins / 60);
    if (hours < 24) return lang === "bn" ? `${formatNumberBn(hours)} ঘণ্টা আগে` : `${hours}h ago`;
    const days = Math.floor(hours / 24);
    return lang === "bn" ? `${formatNumberBn(days)} দিন আগে` : `${days}d ago`;
  };

  return (
    <div
      className={`relative overflow-hidden rounded-2xl border border-[#c4aa82]/60 dark:border-[#b88e58]/35 bg-[var(--gradient-hero)] p-4 sm:p-5 shadow-xl contain-paint transition-colors duration-300 space-y-4 ${className}`}
    >
      <PageHeroBackground intensity="subtle" fadeBottom={false} />
      <div className="relative z-10 space-y-4">
        {/* Header */}
        <div className="flex items-center justify-between gap-2 border-b border-[#c4aa82]/30 dark:border-[#b88e58]/25 pb-3">
          <div className="flex items-center gap-2.5 min-w-0">
            <div className="flex size-8 items-center justify-center rounded-xl bg-gradient-to-br from-[#b07818] to-[#b88e58] text-white shadow-xs shrink-0">
              <BarChart3 className="size-4" />
            </div>
            <div className="min-w-0">
              <span className="text-xs sm:text-sm font-bold text-stone-900 dark:text-stone-100 block truncate">
                {lang === "bn" ? "পোস্ট ভিজিটর পরিসংখ্যান" : "Article Visitor Stats"}
              </span>
              <span className="text-[10px] sm:text-[11px] text-[#8e5a07] dark:text-[#ecd599] font-medium block">
                {lang === "bn" ? "পাঠক এনগেজমেন্ট ও পরিসংখ্যান" : "Reader Engagement & Stats"}
              </span>
            </div>
          </div>

          <div className="flex items-center gap-1.5 shrink-0">
            {summary.liveNow > 0 && (
              <Badge
                variant="outline"
                className="bg-emerald-500/15 text-emerald-700 dark:text-emerald-300 border-emerald-500/30 text-[10px] px-2.5 py-0.5 rounded-full font-semibold flex items-center gap-1.5 backdrop-blur-xs"
              >
                <span className="size-1.5 rounded-full bg-emerald-500 animate-pulse" />
                <span>{formatNum(summary.liveNow)} {lang === "bn" ? "লাইভ" : "live"}</span>
              </Badge>
            )}

            <Button
              type="button"
              variant="ghost"
              size="sm"
              onClick={() => refetch()}
              disabled={isFetching}
              className="size-7 p-0 text-stone-600 dark:text-stone-400 hover:text-[#8e5a07] dark:hover:text-[#ecd599] hover:bg-white/40 dark:hover:bg-white/10 cursor-pointer rounded-lg transition-colors"
              title={lang === "bn" ? "তথ্য রিফ্রেশ করুন" : "Refresh stats"}
            >
              <RefreshCw className={`size-3.5 ${isFetching ? "animate-spin text-[#b07818] dark:text-[#ecd599]" : ""}`} />
            </Button>
          </div>
        </div>

        {/* Timeframe Filter Tabs */}
        <div className="flex items-center gap-1 p-1 rounded-xl bg-white/40 dark:bg-black/30 backdrop-blur-md border border-[#c4aa82]/40 dark:border-[#b88e58]/25 text-[11px] font-semibold">
          {(
            [
              { id: "today", bn: "আজকে", en: "Today" },
              { id: "7d", bn: "৭ দিন", en: "7d" },
              { id: "30d", bn: "৩০ দিন", en: "30d" },
              { id: "all", bn: "সর্বমোট", en: "All" },
            ] as const
          ).map((t) => (
            <button
              key={t.id}
              type="button"
              onClick={() => setTimeframe(t.id)}
              className={`flex-1 py-1 rounded-lg text-center transition-all cursor-pointer ${
                timeframe === t.id
                  ? "bg-gradient-to-r from-[#b07818] to-[#b88e58] text-white font-bold shadow-xs"
                  : "text-stone-700 dark:text-stone-300 hover:text-[#8e5a07] dark:hover:text-[#ecd599] hover:bg-white/30 dark:hover:bg-white/5"
              }`}
            >
              {lang === "bn" ? t.bn : t.en}
            </button>
          ))}
        </div>

        {/* Primary Metrics Grid (2x2) */}
        <div className="grid grid-cols-2 gap-2.5">
          {/* Metric 1: পাঠক সংখ্যা / Readers */}
          <div className="p-3 sm:p-3.5 rounded-xl border border-[#c4aa82]/60 dark:border-[#b88e58]/35 border-t-[1.5px] border-t-[#dfc7a5] dark:border-t-[#ecd599]/70 border-b-2 border-b-[#b3946a]/35 dark:border-b-black/60 bg-white/45 dark:bg-[#12171f]/60 backdrop-blur-md shadow-xs flex flex-col justify-between space-y-1">
            <div className="flex items-center justify-between text-stone-600 dark:text-stone-400">
              <span className="text-[11px] font-semibold text-stone-700 dark:text-stone-300">{lang === "bn" ? "মোট পাঠক" : "Readers"}</span>
              <Users className="size-3.5 text-[#b07818] dark:text-[#ecd599]" />
            </div>
            <div className="text-base sm:text-lg font-bold text-stone-900 dark:text-stone-100 font-sans tracking-tight">
              {formatNum(summary.uniqueIps)} <span className="text-[11px] font-normal text-stone-500 dark:text-stone-400">{lang === "bn" ? "জন" : "users"}</span>
            </div>
            <span className="text-[10px] text-stone-500 dark:text-stone-400 font-medium">
              {formatNum(summary.totalSessions)} {lang === "bn" ? "টি ভিজিট সেশন" : "sessions"}
            </span>
          </div>

          {/* Metric 2: মোট সময় / Total Browsing Time */}
          <div className="p-3 sm:p-3.5 rounded-xl border border-emerald-500/35 border-t-[1.5px] border-t-emerald-300 dark:border-t-emerald-400/80 border-b-2 border-b-emerald-900/30 bg-white/45 dark:bg-[#12171f]/60 backdrop-blur-md shadow-xs flex flex-col justify-between space-y-1">
            <div className="flex items-center justify-between">
              <span className="text-[11px] font-semibold text-emerald-700 dark:text-emerald-400">
                {lang === "bn" ? "মোট পঠন সময়" : "Total Time"}
              </span>
              <Clock className="size-3.5 text-emerald-600 dark:text-emerald-400" />
            </div>
            <div className="text-xs sm:text-sm font-bold text-stone-900 dark:text-stone-100 leading-snug break-words">
              {formatDur(summary.totalDurationSeconds || 0)}
            </div>
            <span className="text-[10px] text-stone-500 dark:text-stone-400 font-medium">
              {lang === "bn" ? "পাঠকদের ব্যয়কৃত মোট সময়" : "Total combined read time"}
            </span>
          </div>

          {/* Metric 3: গড় সময় / Average Duration */}
          <div className="p-3 sm:p-3.5 rounded-xl border border-[#c4aa82]/60 dark:border-[#b88e58]/35 border-t-[1.5px] border-t-[#dfc7a5] dark:border-t-[#ecd599]/70 border-b-2 border-b-[#b3946a]/35 dark:border-b-black/60 bg-white/45 dark:bg-[#12171f]/60 backdrop-blur-md shadow-xs flex flex-col justify-between space-y-1">
            <div className="flex items-center justify-between">
              <span className="text-[11px] font-semibold text-[#8e5a07] dark:text-[#ecd599]">
                {lang === "bn" ? "গড় পঠন সময়" : "Avg Read Time"}
              </span>
              <Activity className="size-3.5 text-[#b07818] dark:text-[#ecd599]" />
            </div>
            <div className="text-xs sm:text-sm font-bold text-stone-900 dark:text-stone-100 leading-snug">
              {formatDur(summary.avgDurationSeconds || 0)}
            </div>
            <span className="text-[10px] text-stone-500 dark:text-stone-400 font-medium">
              {lang === "bn" ? "প্রতি পাঠক গড়ে অবস্থান" : "Average per visitor"}
            </span>
          </div>

          {/* Metric 4: পেজ ভিউ / Total Pageviews */}
          <div className="p-3 sm:p-3.5 rounded-xl border border-sky-500/35 border-t-[1.5px] border-t-sky-300 dark:border-t-sky-400/80 border-b-2 border-b-sky-900/30 bg-white/45 dark:bg-[#12171f]/60 backdrop-blur-md shadow-xs flex flex-col justify-between space-y-1">
            <div className="flex items-center justify-between">
              <span className="text-[11px] font-semibold text-sky-700 dark:text-sky-400">
                {lang === "bn" ? "পেজ ভিউ" : "Page Views"}
              </span>
              <Eye className="size-3.5 text-sky-600 dark:text-sky-400" />
            </div>
            <div className="text-base sm:text-lg font-bold text-stone-900 dark:text-stone-100 font-sans tracking-tight">
              {formatNum(summary.totalPageViews)} <span className="text-[11px] font-normal text-stone-500 dark:text-stone-400">{lang === "bn" ? "বার" : "views"}</span>
            </div>
            <span className="text-[10px] text-stone-500 dark:text-stone-400 font-medium">
              {lang === "bn" ? "আর্টিকেল পড়ার সংখ্যা" : "Times read"}
            </span>
          </div>
        </div>

        {/* Device & Country Breakdown (If available) */}
        {(data?.deviceBreakdown?.length || data?.countryBreakdown?.length) ? (
          <div className="pt-2 border-t border-[#c4aa82]/30 dark:border-[#b88e58]/25 space-y-2.5 text-xs">
            {/* Device Type Summary */}
            {data.deviceBreakdown && data.deviceBreakdown.length > 0 && (
              <div>
                <div className="flex items-center justify-between text-[11px] text-stone-600 dark:text-stone-400 mb-1.5 font-medium">
                  <span>{lang === "bn" ? "ডিভাইস ব্যবহারকারী:" : "Devices:"}</span>
                  <span className="font-mono text-[10px]">
                    {data.deviceBreakdown
                      .filter((d) => d.count > 0)
                      .map((d) => `${d.key === "mobile" ? "📱" : d.key === "desktop" ? "💻" : "📱"} ${d.percentage}%`)
                      .join(" • ")}
                  </span>
                </div>
                <div className="h-2 w-full rounded-full bg-black/10 dark:bg-white/10 overflow-hidden flex">
                  {data.deviceBreakdown.map((d) => {
                    if (d.count <= 0) return null;
                    const color =
                      d.key === "mobile"
                        ? "bg-gradient-to-r from-[#b07818] to-[#b88e58]"
                        : d.key === "desktop"
                        ? "bg-emerald-500"
                        : "bg-amber-500";
                    return (
                      <div
                        key={d.key}
                        style={{ width: `${d.percentage}%` }}
                        className={`h-full ${color} transition-all`}
                        title={`${d.type}: ${d.percentage}% (${formatNum(d.count)})`}
                      />
                    );
                  })}
                </div>
              </div>
            )}

            {/* Top Country Badges */}
            {data.countryBreakdown && data.countryBreakdown.length > 0 && (
              <div className="flex items-center gap-1.5 flex-wrap pt-1">
                <span className="text-[10px] text-stone-500 dark:text-stone-400 flex items-center gap-1 font-medium">
                  <Globe className="size-3 text-[#b07818] dark:text-[#ecd599]" />
                  <span>{lang === "bn" ? "দেশ:" : "Country:"}</span>
                </span>
                {data.countryBreakdown.slice(0, 3).map((c) => (
                  <span
                    key={c.code}
                    className="inline-flex items-center gap-1 px-2 py-0.5 rounded-lg text-[10px] font-medium bg-white/50 dark:bg-[#12171f]/70 border border-[#c4aa82]/40 dark:border-[#b88e58]/30 text-stone-800 dark:text-stone-200 backdrop-blur-xs"
                  >
                    <span>{c.flag}</span>
                    <span className="font-semibold">{lang === "bn" ? c.nameBn : c.nameEn}</span>
                    <span className="text-stone-500 dark:text-stone-400 font-mono font-normal">({c.percentage}%)</span>
                  </span>
                ))}
              </div>
            )}
          </div>
        ) : null}

        {/* Recent Readers List Toggle */}
        {data?.sessions && data.sessions.length > 0 && (
          <div className="pt-2 border-t border-[#c4aa82]/30 dark:border-[#b88e58]/25">
            <button
              type="button"
              onClick={() => setShowRecentVisitors(!showRecentVisitors)}
              className="w-full flex items-center justify-between text-[11px] font-semibold text-[#8e5a07] dark:text-[#ecd599] hover:text-[#b07818] transition-colors py-1 cursor-pointer"
            >
              <span>
                {lang === "bn"
                  ? `সাম্প্রতিক পাঠক (${formatNum(data.sessions.length)} জন)`
                  : `Recent Readers (${data.sessions.length})`}
              </span>
              {showRecentVisitors ? (
                <ChevronUp className="size-3.5" />
              ) : (
                <ChevronDown className="size-3.5" />
              )}
            </button>

            {showRecentVisitors && (
              <div className="mt-2 space-y-1.5 max-h-56 overflow-y-auto pr-1 admin-scroll">
                {data.sessions.slice(0, 8).map((session, idx) => (
                  <div
                    key={session.session_id || idx}
                    className="flex items-center justify-between p-2 rounded-xl bg-white/45 dark:bg-[#12171f]/60 border border-[#c4aa82]/40 dark:border-[#b88e58]/25 backdrop-blur-md text-[11px]"
                  >
                    <div className="flex items-center gap-2 min-w-0">
                      <span className="text-xs">
                        {session.device_type === "mobile" ? (
                          <Smartphone className="size-3.5 text-stone-500" />
                        ) : (
                          <Monitor className="size-3.5 text-stone-500" />
                        )}
                      </span>
                      <div className="min-w-0">
                        <div className="flex items-center gap-1.5 truncate">
                          <span className="font-semibold text-stone-900 dark:text-stone-100 truncate">
                            {session.city || session.country || "ভিজিটর"}
                          </span>
                          {session.is_online && (
                            <span className="size-1.5 rounded-full bg-emerald-500 shrink-0" title="অনলাইনে আছেন" />
                          )}
                        </div>
                        <span className="text-[10px] text-stone-500 dark:text-stone-400 block font-mono">
                          {formatTimeAgo(session.last_active_at)}
                        </span>
                      </div>
                    </div>

                    <div className="text-right shrink-0">
                      <span className="font-semibold text-emerald-700 dark:text-emerald-400 block text-[11px]">
                        {formatDur(session.duration_seconds || 0)}
                      </span>
                      <span className="text-[9px] text-stone-500 dark:text-stone-400 block">
                        {lang === "bn" ? "পড়ার সময়" : "Duration"}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
