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
  BarChart3,
  Calendar,
  Sparkles,
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  formatDurationBn,
  formatDurationEn,
  formatNumberBn,
  getAnalyticsEndpoint,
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
    refetchInterval: 30000, // ৩০ সেকেন্ড পর পর লাইভ রিফ্রেশ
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
      className={`rounded-2xl border border-primary/30 bg-card/95 p-4 sm:p-5 backdrop-blur-md shadow-md space-y-4 transition-all ${className}`}
    >
      {/* Header */}
      <div className="flex items-center justify-between gap-2 border-b border-border/70 pb-3">
        <div className="flex items-center gap-2 min-w-0">
          <div className="flex size-7 items-center justify-center rounded-lg bg-primary/10 text-primary border border-primary/20 shrink-0">
            <BarChart3 className="size-4" />
          </div>
          <div className="min-w-0">
            <span className="text-xs font-bold text-foreground block truncate">
              {lang === "bn" ? "পোস্ট ভিজিটর পরিসংখ্যান" : "Article Visitor Stats"}
            </span>
            <span className="text-[10px] text-muted-foreground block">
              {lang === "bn" ? "পাঠক এনগেজমেন্ট ও পরিসংখ্যান" : "Reader Engagement & Stats"}
            </span>
          </div>
        </div>

        <div className="flex items-center gap-1.5 shrink-0">
          {summary.liveNow > 0 && (
            <Badge
              variant="outline"
              className="bg-emerald-500/15 text-emerald-700 dark:text-emerald-400 border-emerald-500/30 text-[10px] px-2 py-0.5 animate-pulse flex items-center gap-1"
            >
              <span className="size-1.5 rounded-full bg-emerald-500" />
              <span>{formatNum(summary.liveNow)} {lang === "bn" ? "লাইভ" : "live"}</span>
            </Badge>
          )}

          <Button
            type="button"
            variant="ghost"
            size="sm"
            onClick={() => refetch()}
            disabled={isFetching}
            className="size-7 p-0 text-muted-foreground hover:text-foreground cursor-pointer rounded-lg"
            title={lang === "bn" ? "তথ্য রিফ্রেশ করুন" : "Refresh stats"}
          >
            <RefreshCw className={`size-3.5 ${isFetching ? "animate-spin text-primary" : ""}`} />
          </Button>
        </div>
      </div>

      {/* Timeframe Filter Tabs */}
      <div className="flex items-center gap-1 p-0.5 rounded-lg bg-muted/70 text-[11px] font-medium border border-border/60">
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
            className={`flex-1 py-1 rounded-md text-center transition-all cursor-pointer ${
              timeframe === t.id
                ? "bg-background text-foreground font-semibold shadow-xs"
                : "text-muted-foreground hover:text-foreground"
            }`}
          >
            {lang === "bn" ? t.bn : t.en}
          </button>
        ))}
      </div>

      {/* Primary Metrics Grid (2x2) */}
      <div className="grid grid-cols-2 gap-2.5">
        {/* Metric 1: পাঠক সংখ্যা / Readers */}
        <div className="p-3 rounded-xl border border-primary/20 bg-primary/5 flex flex-col justify-between space-y-1">
          <div className="flex items-center justify-between text-muted-foreground">
            <span className="text-[11px] font-medium">{lang === "bn" ? "মোট পাঠক" : "Readers"}</span>
            <Users className="size-3.5 text-primary" />
          </div>
          <div className="text-base sm:text-lg font-bold text-foreground font-sans tracking-tight">
            {formatNum(summary.uniqueIps)} <span className="text-[11px] font-normal text-muted-foreground">{lang === "bn" ? "জন" : "users"}</span>
          </div>
          <span className="text-[10px] text-muted-foreground">
            {formatNum(summary.totalSessions)} {lang === "bn" ? "টি ভিজিট সেশন" : "sessions"}
          </span>
        </div>

        {/* Metric 2: মোট সময় / Total Browsing Time */}
        <div className="p-3 rounded-xl border border-emerald-500/25 bg-emerald-500/5 flex flex-col justify-between space-y-1">
          <div className="flex items-center justify-between text-muted-foreground">
            <span className="text-[11px] font-medium text-emerald-700 dark:text-emerald-400">
              {lang === "bn" ? "মোট পঠন সময়" : "Total Time"}
            </span>
            <Clock className="size-3.5 text-emerald-600 dark:text-emerald-400" />
          </div>
          <div className="text-xs sm:text-sm font-bold text-foreground leading-snug break-words">
            {formatDur(summary.totalDurationSeconds || 0)}
          </div>
          <span className="text-[10px] text-muted-foreground">
            {lang === "bn" ? "পাঠকদের ব্যয়কৃত মোট সময়" : "Total combined read time"}
          </span>
        </div>

        {/* Metric 3: গড় সময় / Average Duration */}
        <div className="p-3 rounded-xl border border-amber-500/25 bg-amber-500/5 flex flex-col justify-between space-y-1">
          <div className="flex items-center justify-between text-muted-foreground">
            <span className="text-[11px] font-medium text-amber-700 dark:text-amber-400">
              {lang === "bn" ? "গড় পঠন সময়" : "Avg Read Time"}
            </span>
            <Activity className="size-3.5 text-amber-600 dark:text-amber-400" />
          </div>
          <div className="text-xs sm:text-sm font-bold text-foreground leading-snug">
            {formatDur(summary.avgDurationSeconds || 0)}
          </div>
          <span className="text-[10px] text-muted-foreground">
            {lang === "bn" ? "প্রতি পাঠক গড়ে অবস্থান" : "Average per visitor"}
          </span>
        </div>

        {/* Metric 4: পেজ ভিউ / Total Pageviews */}
        <div className="p-3 rounded-xl border border-sky-500/25 bg-sky-500/5 flex flex-col justify-between space-y-1">
          <div className="flex items-center justify-between text-muted-foreground">
            <span className="text-[11px] font-medium text-sky-700 dark:text-sky-400">
              {lang === "bn" ? "পেজ ভিউ" : "Page Views"}
            </span>
            <Eye className="size-3.5 text-sky-600 dark:text-sky-400" />
          </div>
          <div className="text-base sm:text-lg font-bold text-foreground font-sans tracking-tight">
            {formatNum(summary.totalPageViews)} <span className="text-[11px] font-normal text-muted-foreground">{lang === "bn" ? "বার" : "views"}</span>
          </div>
          <span className="text-[10px] text-muted-foreground">
            {lang === "bn" ? "আর্টিকেল পড়ার সংখ্যা" : "Times read"}
          </span>
        </div>
      </div>

      {/* Device & Country Breakdown (If available) */}
      {(data?.deviceBreakdown?.length || data?.countryBreakdown?.length) ? (
        <div className="pt-2 border-t border-border/60 space-y-2.5 text-xs">
          {/* Device Type Summary */}
          {data.deviceBreakdown && data.deviceBreakdown.length > 0 && (
            <div>
              <div className="flex items-center justify-between text-[11px] text-muted-foreground mb-1.5 font-medium">
                <span>{lang === "bn" ? "ডিভাইস ব্যবহারকারী:" : "Devices:"}</span>
                <span className="font-mono text-[10px]">
                  {data.deviceBreakdown
                    .filter((d) => d.count > 0)
                    .map((d) => `${d.key === "mobile" ? "📱" : d.key === "desktop" ? "💻" : "📱"} ${d.percentage}%`)
                    .join(" • ")}
                </span>
              </div>
              <div className="h-1.5 w-full rounded-full bg-muted overflow-hidden flex">
                {data.deviceBreakdown.map((d) => {
                  if (d.count <= 0) return null;
                  const color =
                    d.key === "mobile"
                      ? "bg-primary"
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
              <span className="text-[10px] text-muted-foreground flex items-center gap-1">
                <Globe className="size-3" />
                <span>{lang === "bn" ? "দেশ:" : "Country:"}</span>
              </span>
              {data.countryBreakdown.slice(0, 3).map((c) => (
                <span
                  key={c.code}
                  className="inline-flex items-center gap-1 px-1.5 py-0.5 rounded text-[10px] font-medium bg-muted text-foreground border border-border/70"
                >
                  <span>{c.flag}</span>
                  <span>{lang === "bn" ? c.nameBn : c.nameEn}</span>
                  <span className="text-muted-foreground font-mono font-normal">({c.percentage}%)</span>
                </span>
              ))}
            </div>
          )}
        </div>
      ) : null}

      {/* Recent Readers List Toggle */}
      {data?.sessions && data.sessions.length > 0 && (
        <div className="pt-2 border-t border-border/60">
          <button
            type="button"
            onClick={() => setShowRecentVisitors(!showRecentVisitors)}
            className="w-full flex items-center justify-between text-[11px] font-semibold text-primary hover:text-primary/80 transition-colors py-1 cursor-pointer"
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
            <div className="mt-2 space-y-1.5 max-h-56 overflow-y-auto pr-1">
              {data.sessions.slice(0, 8).map((session, idx) => (
                <div
                  key={session.session_id || idx}
                  className="flex items-center justify-between p-2 rounded-lg bg-muted/40 border border-border/50 text-[11px]"
                >
                  <div className="flex items-center gap-2 min-w-0">
                    <span className="text-xs">
                      {session.device_type === "mobile" ? (
                        <Smartphone className="size-3.5 text-muted-foreground" />
                      ) : (
                        <Monitor className="size-3.5 text-muted-foreground" />
                      )}
                    </span>
                    <div className="min-w-0">
                      <div className="flex items-center gap-1.5 truncate">
                        <span className="font-medium text-foreground truncate">
                          {session.city || session.country || "ভিজিটর"}
                        </span>
                        {session.is_online && (
                          <span className="size-1.5 rounded-full bg-emerald-500 shrink-0" title="অনলাইনে আছেন" />
                        )}
                      </div>
                      <span className="text-[10px] text-muted-foreground block font-mono">
                        {formatTimeAgo(session.last_active_at)}
                      </span>
                    </div>
                  </div>

                  <div className="text-right shrink-0">
                    <span className="font-semibold text-emerald-700 dark:text-emerald-400 block text-[11px]">
                      {formatDur(session.duration_seconds || 0)}
                    </span>
                    <span className="text-[9px] text-muted-foreground block">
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
  );
}
