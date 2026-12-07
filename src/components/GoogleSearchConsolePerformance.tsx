import React, { useState, useMemo, useEffect } from "react";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import {
  Search,
  ExternalLink,
  RefreshCw,
  Info,
  Check,
  ChevronDown,
  Filter,
  CheckSquare,
  Square,
  Smartphone,
  Laptop,
  ArrowUpRight,
  HelpCircle,
  Edit3,
  KeyRound,
  Upload,
  CheckCircle2,
  AlertTriangle,
  Copy,
  Unlink,
  Loader2,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
} from "@/components/ui/dialog";
import { toast } from "sonner";
import { getStoredAuthToken } from "@/lib/auth";
import type {
  GscPerformancePayload,
  GscTimeRange,
  GscTimePoint,
  GscMetricSummary,
} from "@/lib/googleSearchConsole";

type BreakdownTab = "queries" | "pages" | "countries" | "devices";

const DEFAULT_METRICS: Record<GscTimeRange, GscMetricSummary> = {
  "24h": {
    totalClicks: 1,
    totalImpressions: 215,
    avgCtr: 0.5,
    avgPosition: 8.4,
    lastUpdated: "ডেমো/অফলাইন ডাটা (API সংযুক্ত নয়)",
  },
  "7d": {
    totalClicks: 52,
    totalImpressions: 1420,
    avgCtr: 3.7,
    avgPosition: 8.1,
    lastUpdated: "ডেমো/অফলাইন ডাটা (API সংযুক্ত নয়)",
  },
  "28d": {
    totalClicks: 218,
    totalImpressions: 6850,
    avgCtr: 3.2,
    avgPosition: 8.9,
    lastUpdated: "ডেমো/অফলাইন ডাটা (API সংযুক্ত নয়)",
  },
  "3m": {
    totalClicks: 890,
    totalImpressions: 28500,
    avgCtr: 3.1,
    avgPosition: 8.6,
    lastUpdated: "ডেমো/অফলাইন ডাটা (API সংযুক্ত নয়)",
  },
  "12m": {
    totalClicks: 3240,
    totalImpressions: 112000,
    avgCtr: 2.9,
    avgPosition: 9.4,
    lastUpdated: "ডেমো/অফলাইন ডাটা (API সংযুক্ত নয়)",
  },
};

const DEMO_QUERIES = [
  { query: "কুরআন অন্বেষা", clicks: 2, impressions: 42, ctr: 4.8, position: 1.2 },
  { query: "quraan bd", clicks: 2, impressions: 38, ctr: 5.3, position: 1.1 },
  { query: "quran explore pro", clicks: 1, impressions: 25, ctr: 4.0, position: 1.8 },
  { query: "সুরা কিয়ামাহ নতুন অনুবাদ", clicks: 1, impressions: 18, ctr: 5.6, position: 3.4 },
];

const DEMO_PAGES = [
  { page: "https://www.quraan.bd/", clicks: 3, impressions: 68, ctr: 4.4, position: 2.1 },
  { page: "https://www.quraan.bd/surah/75", clicks: 2, impressions: 41, ctr: 4.9, position: 3.8 },
];

const DEMO_COUNTRIES = [
  { code: "bgd", country: "Bangladesh (বাংলাদেশ)", clicks: 5, impressions: 128, ctr: 3.9, position: 6.4 },
  { code: "usa", country: "United States (যুক্তরাষ্ট্র)", clicks: 1, impressions: 14, ctr: 7.1, position: 8.2 },
];

const DEMO_DEVICES = [
  { device: "Mobile (মোবাইল)", clicks: 4, impressions: 108, ctr: 3.7, position: 7.5 },
  { device: "Desktop (কম্পিউটার)", clicks: 2, impressions: 46, ctr: 4.3, position: 7.9 },
];

function getDemoChartData(timeRange: GscTimeRange): GscTimePoint[] {
  if (timeRange === "24h") {
    return [
      { timeLabel: "8 PM", clicks: 1, impressions: 25, ctr: 4.0, position: 11.2 },
      { timeLabel: "10 PM", clicks: 0, impressions: 18, ctr: 0, position: 12.1 },
      { timeLabel: "12 AM", clicks: 0, impressions: 10, ctr: 0, position: 12.5 },
      { timeLabel: "2 AM", clicks: 0, impressions: 8, ctr: 0, position: 12.8 },
      { timeLabel: "4 AM", clicks: 0, impressions: 19, ctr: 0, position: 11.9 },
      { timeLabel: "6 AM", clicks: 1, impressions: 15, ctr: 6.7, position: 11.4 },
      { timeLabel: "8 AM", clicks: 0, impressions: 20, ctr: 0, position: 12.0 },
      { timeLabel: "10 AM", clicks: 0, impressions: 30, ctr: 0, position: 11.6 },
      { timeLabel: "12 PM", clicks: 0, impressions: 12, ctr: 0, position: 12.4 },
      { timeLabel: "2 PM", clicks: 0, impressions: 15, ctr: 0, position: 12.2 },
      { timeLabel: "4 PM", clicks: 0, impressions: 22, ctr: 0, position: 11.7 },
    ];
  }
  if (timeRange === "7d") {
    return [
      { timeLabel: "সোম", clicks: 7, impressions: 195, ctr: 3.6, position: 8.2 },
      { timeLabel: "মঙ্গল", clicks: 9, impressions: 210, ctr: 4.3, position: 7.9 },
      { timeLabel: "বুধ", clicks: 6, impressions: 180, ctr: 3.3, position: 8.5 },
      { timeLabel: "বৃহ", clicks: 8, impressions: 220, ctr: 3.6, position: 7.7 },
      { timeLabel: "শুক্র", clicks: 11, impressions: 260, ctr: 4.2, position: 7.4 },
      { timeLabel: "শনি", clicks: 5, impressions: 175, ctr: 2.9, position: 8.8 },
      { timeLabel: "রবি", clicks: 6, impressions: 180, ctr: 3.3, position: 8.1 },
    ];
  }
  return [
    { timeLabel: "সপ্তাহ ১", clicks: 45, impressions: 1450, ctr: 3.1, position: 8.9 },
    { timeLabel: "সপ্তাহ ২", clicks: 58, impressions: 1780, ctr: 3.3, position: 8.4 },
    { timeLabel: "সপ্তাহ ৩", clicks: 52, impressions: 1690, ctr: 3.1, position: 8.7 },
    { timeLabel: "সপ্তাহ ৪", clicks: 63, impressions: 1930, ctr: 3.3, position: 8.2 },
  ];
}

async function fetchGscApi(range: GscTimeRange, refresh = false): Promise<GscPerformancePayload & { ok?: boolean; error?: string }> {
  const token = getStoredAuthToken();
  const res = await fetch(`/api/admin/gsc?range=${encodeURIComponent(range)}&refresh=${refresh ? "1" : "0"}`, {
    headers: token ? { Authorization: `Bearer ${token}` } : {},
  });
  return res.json();
}

export function GoogleSearchConsolePerformance() {
  const queryClient = useQueryClient();
  const [timeRange, setTimeRange] = useState<GscTimeRange>("24h");
  const [showClicks, setShowClicks] = useState(true);
  const [showImpressions, setShowImpressions] = useState(true);
  const [showCtr, setShowCtr] = useState(false);
  const [showPosition, setShowPosition] = useState(false);
  const [dismissNotice, setDismissNotice] = useState(false);
  const [breakdownTab, setBreakdownTab] = useState<BreakdownTab>("queries");
  const [tableFilter, setTableFilter] = useState("");
  const [hoveredPoint, setHoveredPoint] = useState<GscTimePoint | null>(null);
  const [inspectUrl, setInspectUrl] = useState("");
  const [isRefreshing, setIsRefreshing] = useState(false);

  // Manual fallback state when API is not connected
  const [allMetrics, setAllMetrics] = useState<Record<GscTimeRange, GscMetricSummary>>(() => {
    if (typeof window !== "undefined") {
      try {
        const stored = localStorage.getItem("gsc_custom_metrics_v2");
        if (stored) return { ...DEFAULT_METRICS, ...JSON.parse(stored) };
      } catch {}
    }
    return DEFAULT_METRICS;
  });

  // Live Google Search Console Auto-Sync Query
  const gscQuery = useQuery({
    queryKey: ["admin-gsc-performance", timeRange],
    queryFn: () => fetchGscApi(timeRange, false),
    staleTime: 5 * 60 * 1000,
    retry: 1,
  });

  const apiData = gscQuery.data;
  const isLiveConnected = Boolean(apiData?.connected && apiData?.source === "gsc-api");
  const activeSiteUrl = apiData?.siteUrl || "sc-domain:quraan.bd";

  const metrics: GscMetricSummary = useMemo(() => {
    if (isLiveConnected && apiData?.metrics) {
      return apiData.metrics;
    }
    return allMetrics[timeRange] || DEFAULT_METRICS[timeRange];
  }, [isLiveConnected, apiData, allMetrics, timeRange]);

  const chartData: GscTimePoint[] = useMemo(() => {
    if (isLiveConnected && Array.isArray(apiData?.chartData)) {
      return apiData.chartData;
    }
    return getDemoChartData(timeRange);
  }, [isLiveConnected, apiData, timeRange]);

  const queriesData = isLiveConnected ? apiData?.queries || [] : DEMO_QUERIES;
  const pagesData = isLiveConnected ? apiData?.pages || [] : DEMO_PAGES;
  const countriesData = isLiveConnected ? apiData?.countries || [] : DEMO_COUNTRIES;
  const devicesData = isLiveConnected ? apiData?.devices || [] : DEMO_DEVICES;

  // API Setup Modal State
  const [isSetupModalOpen, setIsSetupModalOpen] = useState(false);
  const [setupJsonInput, setSetupJsonInput] = useState("");
  const [setupSiteUrl, setSetupSiteUrl] = useState("sc-domain:quraan.bd");
  const [isSavingConfig, setIsSavingConfig] = useState(false);
  const [setupFeedback, setSetupFeedback] = useState<{
    type: "error" | "success";
    message: string;
    copyEmail?: string | undefined;
  } | null>(null);

  useEffect(() => {
    if (apiData?.siteUrl) {
      setSetupSiteUrl(apiData.siteUrl);
    }
  }, [apiData?.siteUrl]);

  // Manual edit modal state
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [editForm, setEditForm] = useState<GscMetricSummary>({
    totalClicks: metrics.totalClicks,
    totalImpressions: metrics.totalImpressions,
    avgCtr: metrics.avgCtr,
    avgPosition: metrics.avgPosition,
    lastUpdated: metrics.lastUpdated,
  });

  useEffect(() => {
    setEditForm({
      totalClicks: metrics.totalClicks,
      totalImpressions: metrics.totalImpressions,
      avgCtr: metrics.avgCtr,
      avgPosition: metrics.avgPosition,
      lastUpdated: metrics.lastUpdated,
    });
  }, [timeRange, metrics]);

  const handleSaveMetrics = (e: React.FormEvent) => {
    e.preventDefault();
    const updated = {
      ...allMetrics,
      [timeRange]: {
        ...editForm,
        totalClicks: Number(editForm.totalClicks) || 0,
        totalImpressions: Number(editForm.totalImpressions) || 0,
        avgCtr: Number(editForm.avgCtr) || 0,
        avgPosition: Number(editForm.avgPosition) || 0,
      },
    };
    setAllMetrics(updated);
    if (typeof window !== "undefined") {
      try {
        localStorage.setItem("gsc_custom_metrics_v2", JSON.stringify(updated));
      } catch {}
    }
    setIsEditModalOpen(false);
    toast.success("ম্যানুয়াল Search Console ডাটা সংরক্ষণ করা হয়েছে!");
  };

  const handleResetMetrics = () => {
    setAllMetrics(DEFAULT_METRICS);
    if (typeof window !== "undefined") {
      try {
        localStorage.removeItem("gsc_custom_metrics_v2");
      } catch {}
    }
    setIsEditModalOpen(false);
    toast.success("ডিফল্ট ডাটা পুনঃস্থাপন করা হয়েছে!");
  };

  const handleRefresh = async () => {
    if (isRefreshing) return;
    setIsRefreshing(true);
    try {
      const fresh = await fetchGscApi(timeRange, true);
      queryClient.setQueryData(["admin-gsc-performance", timeRange], fresh);
      if (fresh.connected && fresh.source === "gsc-api") {
        toast.success("Google Search Console থেকে লাইভ ডাটা আপডেট হয়েছে!");
      } else if (fresh.error) {
        toast.error(fresh.error);
      } else {
        toast.info("GSC API এখনো কানেক্ট করা নেই — অনুগ্রহ করে API সেটআপ করুন।");
      }
    } catch (err: any) {
      toast.error(err?.message || "রিফ্রেশ করতে সমস্যা হয়েছে");
    } finally {
      setIsRefreshing(false);
    }
  };

  const handleJsonFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      const text = typeof reader.result === "string" ? reader.result : "";
      setSetupJsonInput(text);
      setSetupFeedback(null);
      toast.success("Service Account JSON ফাইল লোড হয়েছে!");
    };
    reader.readAsText(file);
  };

  const handleSaveGscApiConfig = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!setupJsonInput.trim()) {
      setSetupFeedback({ type: "error", message: "অনুগ্রহ করে Service Account JSON দিন বা ফাইল আপলোড করুন।" });
      return;
    }
    setIsSavingConfig(true);
    setSetupFeedback(null);
    try {
      const token = getStoredAuthToken();
      const res = await fetch("/api/admin/gsc", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          ...(token ? { Authorization: `Bearer ${token}` } : {}),
        },
        body: JSON.stringify({
          action: "save_config",
          serviceAccountJson: setupJsonInput,
          siteUrl: setupSiteUrl.trim() || "sc-domain:quraan.bd",
          range: timeRange,
        }),
      });
      const result = await res.json();
      if (!res.ok || !result?.ok) {
        setSetupFeedback({
          type: "error",
          message: result?.error || "সংযোগ ব্যর্থ হয়েছে",
          copyEmail: result?.clientEmail,
        });
        return;
      }
      queryClient.setQueryData(["admin-gsc-performance", timeRange], result);
      queryClient.invalidateQueries({ queryKey: ["admin-gsc-performance"] });
      toast.success(result.message || "Google Search Console API সফলভাবে সংযুক্ত হয়েছে!");
      setSetupJsonInput("");
      setIsSetupModalOpen(false);
    } catch (err: any) {
      setSetupFeedback({ type: "error", message: err?.message || "নেটওয়ার্ক ত্রুটি ঘটেছে" });
    } finally {
      setIsSavingConfig(false);
    }
  };

  const handleSwitchProperty = async (nextSiteUrl: string) => {
    try {
      setIsRefreshing(true);
      const token = getStoredAuthToken();
      const res = await fetch("/api/admin/gsc", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          ...(token ? { Authorization: `Bearer ${token}` } : {}),
        },
        body: JSON.stringify({
          action: "select_site",
          siteUrl: nextSiteUrl,
          range: timeRange,
        }),
      });
      const result = await res.json();
      if (result?.ok) {
        queryClient.setQueryData(["admin-gsc-performance", timeRange], result);
        queryClient.invalidateQueries({ queryKey: ["admin-gsc-performance"] });
        toast.success(`প্রোপার্টি "${nextSiteUrl}" সিঙ্ক হয়েছে!`);
      } else {
        toast.error(result?.error || "প্রোপার্টি পরিবর্তন ব্যর্থ হয়েছে");
      }
    } finally {
      setIsRefreshing(false);
    }
  };

  const handleDisconnectGsc = async () => {
    setIsSavingConfig(true);
    try {
      const token = getStoredAuthToken();
      const res = await fetch("/api/admin/gsc", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          ...(token ? { Authorization: `Bearer ${token}` } : {}),
        },
        body: JSON.stringify({ action: "disconnect" }),
      });
      const result = await res.json();
      if (result?.ok) {
        queryClient.invalidateQueries({ queryKey: ["admin-gsc-performance"] });
        toast.success("Google Search Console API সংযোগ বিচ্ছিন্ন করা হয়েছে");
        setIsSetupModalOpen(false);
      }
    } finally {
      setIsSavingConfig(false);
    }
  };

  const filteredQueries = queriesData.filter((q) =>
    q.query.toLowerCase().includes(tableFilter.toLowerCase())
  );
  const filteredPages = pagesData.filter((p) =>
    p.page.toLowerCase().includes(tableFilter.toLowerCase())
  );
  const filteredCountries = countriesData.filter((c) =>
    c.country.toLowerCase().includes(tableFilter.toLowerCase())
  );
  const filteredDevices = devicesData.filter((d) =>
    d.device.toLowerCase().includes(tableFilter.toLowerCase())
  );

  // SVG chart sizing calculations (handles 0, 1, or N points safely without NaN)
  const maxClicks = Math.max(...chartData.map((d) => d.clicks), 3);
  const maxImpressions = Math.max(...chartData.map((d) => d.impressions), 15);
  const svgWidth = 800;
  const svgHeight = 220;
  const paddingX = 44;
  const paddingY = 25;

  const getX = (index: number) => {
    if (chartData.length <= 1) return svgWidth / 2;
    return paddingX + (index / (chartData.length - 1)) * (svgWidth - paddingX * 2);
  };

  const getClicksY = (val: number) =>
    svgHeight - paddingY - (val / maxClicks) * (svgHeight - paddingY * 2);

  const getImpY = (val: number) =>
    svgHeight - paddingY - (val / maxImpressions) * (svgHeight - paddingY * 2);

  const clicksPath = chartData
    .map((d, i) => `${i === 0 ? "M" : "L"} ${getX(i)} ${getClicksY(d.clicks)}`)
    .join(" ");

  const impPath = chartData
    .map((d, i) => `${i === 0 ? "M" : "L"} ${getX(i)} ${getImpY(d.impressions)}`)
    .join(" ");

  const xLabelStride = Math.max(1, Math.ceil(chartData.length / 8));

  const handleInspectSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const url = inspectUrl.trim() || "https://www.quraan.bd/";
    const encoded = encodeURIComponent(url);
    window.open(
      `https://search.google.com/search-console/inspect?resource_id=${encodeURIComponent(activeSiteUrl)}&id=${encoded}`,
      "_blank"
    );
  };

  return (
    <div className="bg-[#f8fafd] dark:bg-[#181d20] border border-[#d2d9e0] dark:border-[#2d3439] rounded-xl overflow-hidden shadow-xs font-sans text-slate-900 dark:text-slate-100">
      {/* 1. GOOGLE SEARCH CONSOLE TOP BAR */}
      <div className="bg-white dark:bg-[#1f2428] border-b border-[#dadce0] dark:border-[#30363d] px-4 py-2.5 flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-3 flex-wrap">
          <div className="flex items-center gap-2">
            <svg className="w-5 h-5 shrink-0" viewBox="0 0 24 24" fill="none">
              <path
                d="M19.35 10.04C18.67 6.59 15.64 4 12 4 9.11 4 6.6 5.64 5.35 8.04 2.34 8.36 0 10.91 0 14c0 3.31 2.69 6 6 6h13c2.76 0 5-2.24 5-5 0-2.64-2.05-4.78-4.65-4.96zM19 18H6c-2.21 0-4-1.79-4-4 0-2.05 1.53-3.76 3.56-3.97l1.07-.11.5-.95C8.08 7.14 9.94 6 12 6c2.62 0 4.88 1.86 5.39 4.43l.3 1.5 1.53.11c1.56.1 2.78 1.41 2.78 2.96 0 1.65-1.35 3-3 3z"
                fill="#4285F4"
              />
            </svg>
            <span className="font-semibold text-base tracking-tight text-slate-800 dark:text-slate-200">
              Google Search Console
            </span>
          </div>

          {/* Property Selector / Display */}
          {Array.isArray(apiData?.availableSites) && apiData.availableSites.length > 1 ? (
            <select
              value={activeSiteUrl}
              onChange={(e) => handleSwitchProperty(e.target.value)}
              className="h-7 px-2 rounded border border-[#dadce0] dark:border-[#3c434a] bg-slate-50 dark:bg-slate-900/60 text-xs font-mono text-slate-700 dark:text-slate-200"
            >
              {apiData.availableSites.map((s) => (
                <option key={s.siteUrl} value={s.siteUrl}>
                  {s.siteUrl}
                </option>
              ))}
            </select>
          ) : (
            <div className="hidden sm:flex items-center gap-1.5 px-2.5 py-1 rounded border border-[#dadce0] dark:border-[#3c434a] bg-slate-50 dark:bg-slate-900/60 text-xs font-medium text-slate-700 dark:text-slate-300">
              <span className="size-4 rounded bg-[#e8710a] text-white flex items-center justify-center font-bold text-[10px]">
                ق
              </span>
              <span className="font-mono">{activeSiteUrl.replace("sc-domain:", "")}</span>
            </div>
          )}

          {/* Live Sync Status Pill */}
          {gscQuery.isLoading ? (
            <Badge variant="outline" className="text-[10px] gap-1">
              <Loader2 className="size-3 animate-spin" />
              সিঙ্ক চেক হচ্ছে...
            </Badge>
          ) : isLiveConnected ? (
            <Badge className="bg-emerald-600/15 text-emerald-700 dark:text-emerald-300 border border-emerald-500/30 text-[10px] gap-1">
              <CheckCircle2 className="size-3" />
              লাইভ GSC API সিঙ্কড
            </Badge>
          ) : (
            <Badge className="bg-amber-500/15 text-amber-800 dark:text-amber-300 border border-amber-500/30 text-[10px] gap-1">
              <AlertTriangle className="size-3" />
              অফলাইন/ডেমো ডাটা (API সংযুক্ত নয়)
            </Badge>
          )}
        </div>

        {/* URL Inspection Search Bar */}
        <form onSubmit={handleInspectSubmit} className="flex-1 min-w-[200px] max-w-md mx-2">
          <div className="relative flex items-center">
            <Search className="size-3.5 absolute left-3 text-slate-400 pointer-events-none" />
            <input
              type="text"
              value={inspectUrl}
              onChange={(e) => setInspectUrl(e.target.value)}
              placeholder='Inspect any URL in "quraan.bd"'
              className="w-full h-8 pl-8 pr-16 text-xs rounded-full border border-[#dadce0] dark:border-[#3c434a] bg-[#f1f3f4] dark:bg-[#121619] focus:bg-white dark:focus:bg-[#1f2428] focus:border-[#1a73e8] focus:outline-none transition-colors text-slate-800 dark:text-slate-200"
            />
            <button
              type="submit"
              className="absolute right-1 text-[11px] font-medium text-[#1a73e8] dark:text-blue-400 px-2 py-0.5 rounded hover:bg-blue-50 dark:hover:bg-blue-950/40 cursor-pointer"
            >
              Inspect
            </button>
          </div>
        </form>

        {/* Top Right Controls */}
        <div className="flex items-center gap-1.5">
          <Button
            size="sm"
            variant={isLiveConnected ? "outline" : "default"}
            onClick={() => {
              setSetupFeedback(null);
              setIsSetupModalOpen(true);
            }}
            className={`h-7 px-2.5 text-xs gap-1 cursor-pointer ${
              isLiveConnected
                ? "text-emerald-700 dark:text-emerald-300 border-emerald-500/40 hover:bg-emerald-500/10"
                : "bg-[#1a73e8] hover:bg-[#1557b0] text-white"
            }`}
            title="Google Search Console API Service Account সেটআপ"
          >
            <KeyRound className="size-3" />
            <span>{isLiveConnected ? "API সেটআপ" : "API কানেক্ট করুন"}</span>
          </Button>

          {!isLiveConnected && (
            <Button
              size="sm"
              variant="outline"
              onClick={() => setIsEditModalOpen(true)}
              className="h-7 px-2 text-xs gap-1 text-slate-700 dark:text-slate-200 border-slate-300 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer"
              title="ম্যানুয়াল ডাটা আপডেট"
            >
              <Edit3 className="size-3" />
              <span className="hidden sm:inline">ম্যানুয়াল</span>
            </Button>
          )}

          <Button
            size="sm"
            variant="ghost"
            onClick={handleRefresh}
            disabled={isRefreshing || gscQuery.isFetching}
            className="h-7 px-2 text-xs text-slate-600 dark:text-slate-300 cursor-pointer"
            title="লাইভ GSC ডাটা রিফ্রেশ করুন"
          >
            <RefreshCw
              className={`size-3.5 ${isRefreshing || gscQuery.isFetching ? "animate-spin" : ""}`}
            />
          </Button>

          <a
            href={`https://search.google.com/search-console/performance/search-result?resource_id=${encodeURIComponent(activeSiteUrl)}`}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 h-7 px-2.5 rounded text-xs font-medium border border-[#dadce0] dark:border-[#3c434a] bg-white dark:bg-[#1f2428] hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-700 dark:text-slate-200 shadow-2xs transition-colors"
          >
            <span className="hidden sm:inline">GSC</span>
            <ExternalLink className="size-3" />
          </a>
        </div>
      </div>

      <div className="p-4 sm:p-6 space-y-4">
        {/* SETUP PROMPT BANNER WHEN UNCONFIGURED OR ERROR */}
        {!isLiveConnected && !gscQuery.isLoading && (
          <div className="bg-amber-500/10 border border-amber-500/35 rounded-lg p-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs">
            <div className="space-y-1">
              <div className="font-bold text-amber-900 dark:text-amber-200 flex items-center gap-1.5">
                <AlertTriangle className="size-4 text-amber-600 shrink-0" />
                <span>
                  {apiData?.error
                    ? `GSC API ত্রুটি: ${apiData.error}`
                    : "এটি এখনো লাইভ Google Search Console-এর সাথে সিঙ্ক করা নয়"}
                </span>
              </div>
              <p className="text-amber-800/90 dark:text-amber-200/80 leading-relaxed">
                আপনার আসল সার্চ ক্লিক, ইম্প্রেশন ও কুয়েরি স্বয়ংক্রিয়ভাবে আনতে Google Cloud Console-এর Service Account JSON কী একবার কানেক্ট করে দিন।
              </p>
            </div>
            <Button
              size="sm"
              onClick={() => {
                setSetupFeedback(null);
                setIsSetupModalOpen(true);
              }}
              className="bg-[#1a73e8] hover:bg-[#1557b0] text-white text-xs shrink-0 cursor-pointer"
            >
              <KeyRound className="size-3.5 mr-1.5" />
              GSC API অটো-সিঙ্ক চালু করুন
            </Button>
          </div>
        )}

        {/* 2. PERFORMANCE HEADER & FILTER BAR */}
        <div className="space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h2 className="text-xl font-bold text-slate-900 dark:text-white tracking-tight">
              Performance (সার্চ পারফরম্যান্স)
            </h2>
            <div className="text-xs text-slate-500 dark:text-slate-400 flex items-center gap-2">
              {apiData?.clientEmail && (
                <span className="hidden md:inline font-mono text-[10px] bg-slate-200/70 dark:bg-slate-800 px-2 py-0.5 rounded">
                  {apiData.clientEmail}
                </span>
              )}
              <span>{metrics.lastUpdated}</span>
            </div>
          </div>

          {/* Time Filter Pills */}
          <div className="flex flex-wrap items-center gap-2 pt-1">
            <div className="inline-flex flex-wrap items-center p-0.5 rounded-lg border border-[#dadce0] dark:border-[#3c434a] bg-white dark:bg-[#1f2428] shadow-2xs">
              {(
                [
                  { id: "24h", label: "24 hours (২৪ ঘণ্টা)" },
                  { id: "7d", label: "7 days (৭ দিন)" },
                  { id: "28d", label: "28 days (২৮ দিন)" },
                  { id: "3m", label: "3 months (৩ মাস)" },
                  { id: "12m", label: "12 months (১২ মাস)" },
                ] as const
              ).map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setTimeRange(item.id)}
                  className={`flex items-center gap-1.5 px-2.5 sm:px-3 py-1 rounded-md text-xs font-medium transition-colors cursor-pointer ${
                    timeRange === item.id
                      ? "bg-[#e8f0fe] dark:bg-blue-950/70 text-[#1a73e8] dark:text-blue-300 font-bold"
                      : "text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800"
                  }`}
                >
                  {timeRange === item.id && <Check className="size-3" />}
                  <span>{item.label}</span>
                </button>
              ))}
            </div>

            <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full border border-[#dadce0] dark:border-[#3c434a] bg-white dark:bg-[#1f2428] text-xs font-medium text-slate-700 dark:text-slate-300">
              <span>
                Search type: <strong>Web</strong>
              </span>
              <ChevronDown className="size-3 text-slate-400" />
            </div>

            <button
              type="button"
              onClick={() => {
                setTimeRange("24h");
                setShowClicks(true);
                setShowImpressions(true);
                setShowCtr(false);
                setShowPosition(false);
                setTableFilter("");
              }}
              className="text-xs font-medium text-[#1a73e8] dark:text-blue-400 hover:underline px-2 cursor-pointer"
            >
              Reset filters
            </button>
          </div>
        </div>

        {/* 3. TIMEZONE BANNER */}
        {!dismissNotice && (
          <div className="bg-[#e8f0fe] dark:bg-blue-950/40 border border-[#d2e3fc] dark:border-blue-900/60 rounded-lg p-2.5 px-3.5 flex items-center justify-between text-xs text-[#174ea6] dark:text-blue-300 gap-2">
            <div className="flex items-center gap-2">
              <Info className="size-4 shrink-0 text-[#1a73e8]" />
              <span>
                24 hours data is displayed in Bangladesh Time (Asia/Dhaka). ঘণ্টাভিত্তিক সার্চ ডাটা বাংলাদেশের স্থানীয় সময়ে দেখানো হচ্ছে।
              </span>
            </div>
            <button
              type="button"
              onClick={() => setDismissNotice(true)}
              className="font-bold text-[#1a73e8] dark:text-blue-300 hover:underline shrink-0 cursor-pointer"
            >
              Got it
            </button>
          </div>
        )}

        {/* 4. THE 4 CORE METRIC CARDS */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
          <div
            onClick={() => setShowClicks(!showClicks)}
            className={`p-3.5 rounded-lg border cursor-pointer select-none transition-all shadow-2xs ${
              showClicks
                ? "bg-[#1a73e8] border-[#1a73e8] text-white"
                : "bg-white dark:bg-[#1f2428] border-[#dadce0] dark:border-[#3c434a] text-slate-700 dark:text-slate-300 hover:border-slate-400"
            }`}
          >
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-1.5 text-xs font-medium">
                {showClicks ? <CheckSquare className="size-3.5" /> : <Square className="size-3.5" />}
                <span>Total clicks</span>
              </div>
              <HelpCircle className="size-3 opacity-80" />
            </div>
            <div className="text-2xl sm:text-3xl font-bold mt-2">
              {metrics.totalClicks.toLocaleString("en-US")}
            </div>
            <div className={`text-[10px] mt-0.5 ${showClicks ? "text-blue-100" : "text-slate-500"}`}>
              মোট অর্গানিক ক্লিক
            </div>
          </div>

          <div
            onClick={() => setShowImpressions(!showImpressions)}
            className={`p-3.5 rounded-lg border cursor-pointer select-none transition-all shadow-2xs ${
              showImpressions
                ? "bg-[#8430ce] border-[#8430ce] text-white"
                : "bg-white dark:bg-[#1f2428] border-[#dadce0] dark:border-[#3c434a] text-slate-700 dark:text-slate-300 hover:border-slate-400"
            }`}
          >
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-1.5 text-xs font-medium">
                {showImpressions ? <CheckSquare className="size-3.5" /> : <Square className="size-3.5" />}
                <span>Total impressions</span>
              </div>
              <HelpCircle className="size-3 opacity-80" />
            </div>
            <div className="text-2xl sm:text-3xl font-bold mt-2">
              {metrics.totalImpressions.toLocaleString("en-US")}
            </div>
            <div className={`text-[10px] mt-0.5 ${showImpressions ? "text-purple-100" : "text-slate-500"}`}>
              সার্চ ফলাফলে মোট প্রদর্শন
            </div>
          </div>

          <div
            onClick={() => setShowCtr(!showCtr)}
            className={`p-3.5 rounded-lg border cursor-pointer select-none transition-all shadow-2xs ${
              showCtr
                ? "bg-[#0d652d] border-[#0d652d] text-white"
                : "bg-white dark:bg-[#1f2428] border-[#dadce0] dark:border-[#3c434a] text-slate-700 dark:text-slate-300 hover:border-slate-400"
            }`}
          >
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-1.5 text-xs font-medium">
                {showCtr ? <CheckSquare className="size-3.5" /> : <Square className="size-3.5" />}
                <span>Average CTR</span>
              </div>
              <HelpCircle className="size-3 opacity-80" />
            </div>
            <div className="text-2xl sm:text-3xl font-bold mt-2">{metrics.avgCtr}%</div>
            <div className={`text-[10px] mt-0.5 ${showCtr ? "text-emerald-100" : "text-slate-500"}`}>
              ক্লিক-থ্রু রেট (Click-through)
            </div>
          </div>

          <div
            onClick={() => setShowPosition(!showPosition)}
            className={`p-3.5 rounded-lg border cursor-pointer select-none transition-all shadow-2xs ${
              showPosition
                ? "bg-[#e37400] border-[#e37400] text-white"
                : "bg-white dark:bg-[#1f2428] border-[#dadce0] dark:border-[#3c434a] text-slate-700 dark:text-slate-300 hover:border-slate-400"
            }`}
          >
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-1.5 text-xs font-medium">
                {showPosition ? <CheckSquare className="size-3.5" /> : <Square className="size-3.5" />}
                <span>Average position</span>
              </div>
              <HelpCircle className="size-3 opacity-80" />
            </div>
            <div className="text-2xl sm:text-3xl font-bold mt-2">{metrics.avgPosition}</div>
            <div className={`text-[10px] mt-0.5 ${showPosition ? "text-amber-100" : "text-slate-500"}`}>
              গুগল সার্চে গড় র‍্যাঙ্কিং
            </div>
          </div>
        </div>

        {/* 5. INTERACTIVE PERFORMANCE GRAPH */}
        <div className="bg-white dark:bg-[#1f2428] p-4 sm:p-5 rounded-lg border border-[#dadce0] dark:border-[#3c434a] shadow-xs space-y-3">
          <div className="flex items-center justify-between text-xs font-medium text-slate-500 dark:text-slate-400 border-b border-slate-100 dark:border-slate-800 pb-2">
            <div className="flex items-center gap-4">
              {showClicks && (
                <div className="flex items-center gap-1.5">
                  <span className="size-2.5 rounded-full bg-[#1a73e8]" />
                  <span className="text-[#1a73e8] font-bold">Clicks (ক্লিক)</span>
                </div>
              )}
              {showImpressions && (
                <div className="flex items-center gap-1.5">
                  <span className="size-2.5 rounded-full bg-[#8430ce]" />
                  <span className="text-[#8430ce] font-bold">Impressions (ইম্প্রেশন)</span>
                </div>
              )}
            </div>

            <span className="text-[11px] font-mono">
              {timeRange === "24h" ? "Hourly (ঘণ্টাভিত্তিক)" : "Daily (দৈনিক)"}
            </span>
          </div>

          {chartData.length === 0 ? (
            <div className="py-12 text-center text-xs text-slate-500 dark:text-slate-400">
              নির্বাচিত সময়সীমায় ({timeRange}) এখনো চার্টের জন্য পর্যাপ্ত সার্চ ডাটা আসেনি।
            </div>
          ) : (
            <div className="relative w-full overflow-hidden">
              <svg
                viewBox={`0 0 ${svgWidth} ${svgHeight}`}
                className="w-full h-44 sm:h-56 select-none overflow-visible"
              >
                <line
                  x1={paddingX}
                  y1={paddingY}
                  x2={svgWidth - paddingX}
                  y2={paddingY}
                  stroke="#eaedf2"
                  strokeDasharray="3 3"
                />
                <line
                  x1={paddingX}
                  y1={svgHeight / 2}
                  x2={svgWidth - paddingX}
                  y2={svgHeight / 2}
                  stroke="#eaedf2"
                  strokeDasharray="3 3"
                />
                <line
                  x1={paddingX}
                  y1={svgHeight - paddingY}
                  x2={svgWidth - paddingX}
                  y2={svgHeight - paddingY}
                  stroke="#eaedf2"
                />

                {showClicks && (
                  <>
                    <text
                      x={paddingX - 10}
                      y={paddingY + 4}
                      textAnchor="end"
                      fontSize="10"
                      fill="#1a73e8"
                      fontWeight="bold"
                    >
                      {maxClicks}
                    </text>
                    <text
                      x={paddingX - 10}
                      y={svgHeight / 2 + 4}
                      textAnchor="end"
                      fontSize="10"
                      fill="#1a73e8"
                    >
                      {Math.round(maxClicks / 2)}
                    </text>
                    <text
                      x={paddingX - 10}
                      y={svgHeight - paddingY + 4}
                      textAnchor="end"
                      fontSize="10"
                      fill="#1a73e8"
                    >
                      0
                    </text>
                  </>
                )}

                {showImpressions && (
                  <>
                    <text
                      x={svgWidth - paddingX + 10}
                      y={paddingY + 4}
                      textAnchor="start"
                      fontSize="10"
                      fill="#8430ce"
                      fontWeight="bold"
                    >
                      {maxImpressions}
                    </text>
                    <text
                      x={svgWidth - paddingX + 10}
                      y={svgHeight / 2 + 4}
                      textAnchor="start"
                      fontSize="10"
                      fill="#8430ce"
                    >
                      {Math.round(maxImpressions / 2)}
                    </text>
                    <text
                      x={svgWidth - paddingX + 10}
                      y={svgHeight - paddingY + 4}
                      textAnchor="start"
                      fontSize="10"
                      fill="#8430ce"
                    >
                      0
                    </text>
                  </>
                )}

                {showImpressions && (
                  <>
                    {chartData.length > 1 && (
                      <path
                        d={impPath}
                        fill="none"
                        stroke="#8430ce"
                        strokeWidth="2.5"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    )}
                    {chartData.map((d, i) => (
                      <circle
                        key={`imp-${i}`}
                        cx={getX(i)}
                        cy={getImpY(d.impressions)}
                        r={hoveredPoint?.timeLabel === d.timeLabel ? "4.5" : "2.8"}
                        fill="#8430ce"
                        stroke="#fff"
                        strokeWidth="1.2"
                      />
                    ))}
                  </>
                )}

                {showClicks && (
                  <>
                    {chartData.length > 1 && (
                      <path
                        d={clicksPath}
                        fill="none"
                        stroke="#1a73e8"
                        strokeWidth="2.5"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    )}
                    {chartData.map((d, i) => (
                      <circle
                        key={`click-${i}`}
                        cx={getX(i)}
                        cy={getClicksY(d.clicks)}
                        r={hoveredPoint?.timeLabel === d.timeLabel ? "5" : "3"}
                        fill="#1a73e8"
                        stroke="#fff"
                        strokeWidth="1.2"
                      />
                    ))}
                  </>
                )}

                {chartData.map((d, i) => {
                  const isEdge = i === 0 || i === chartData.length - 1;
                  if (!isEdge && i % xLabelStride !== 0) return null;
                  return (
                    <text
                      key={`time-${i}`}
                      x={getX(i)}
                      y={svgHeight - 6}
                      textAnchor="middle"
                      fontSize="9.5"
                      fill="#70757a"
                      className="font-mono"
                    >
                      {d.timeLabel}
                    </text>
                  );
                })}

                {chartData.map((d, i) => {
                  const hitW = Math.max(12, (svgWidth - paddingX * 2) / chartData.length);
                  return (
                    <rect
                      key={`rect-${i}`}
                      x={getX(i) - hitW / 2}
                      y={0}
                      width={hitW}
                      height={svgHeight}
                      fill="transparent"
                      className="cursor-crosshair"
                      onMouseEnter={() => setHoveredPoint(d)}
                      onMouseLeave={() => setHoveredPoint(null)}
                    />
                  );
                })}

                {hoveredPoint && (
                  <line
                    x1={getX(chartData.findIndex((d) => d.timeLabel === hoveredPoint.timeLabel))}
                    y1={paddingY}
                    x2={getX(chartData.findIndex((d) => d.timeLabel === hoveredPoint.timeLabel))}
                    y2={svgHeight - paddingY}
                    stroke="#9aa0a6"
                    strokeWidth="1"
                    strokeDasharray="2 2"
                  />
                )}
              </svg>

              {hoveredPoint && (
                <div className="absolute top-2 left-1/2 -translate-x-1/2 bg-slate-900/95 text-white p-2.5 rounded-lg shadow-xl border border-slate-700 text-xs pointer-events-none flex items-center gap-4">
                  <span className="font-bold text-slate-300 font-mono">{hoveredPoint.timeLabel}</span>
                  <span className="text-blue-400 font-bold">ক্লিক: {hoveredPoint.clicks}</span>
                  <span className="text-purple-400 font-bold">ইম্প্রেশন: {hoveredPoint.impressions}</span>
                  <span className="text-emerald-400">CTR: {hoveredPoint.ctr}%</span>
                  <span className="text-amber-400">পজিশন: {hoveredPoint.position}</span>
                </div>
              )}
            </div>
          )}
        </div>

        {/* 6. BREAKDOWN DATA TABLES */}
        <div className="bg-white dark:bg-[#1f2428] rounded-lg border border-[#dadce0] dark:border-[#3c434a] shadow-xs overflow-hidden">
          <div className="border-b border-[#dadce0] dark:border-[#3c434a] bg-slate-50/70 dark:bg-slate-900/40 px-3 pt-2 flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-1 flex-wrap">
              {(
                [
                  { id: "queries", label: `QUERIES (${queriesData.length})` },
                  { id: "pages", label: `PAGES (${pagesData.length})` },
                  { id: "countries", label: `COUNTRIES (${countriesData.length})` },
                  { id: "devices", label: `DEVICES (${devicesData.length})` },
                ] as const
              ).map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setBreakdownTab(tab.id)}
                  className={`px-3 py-2 text-xs font-bold border-b-2 transition-colors cursor-pointer ${
                    breakdownTab === tab.id
                      ? "border-[#1a73e8] text-[#1a73e8] dark:text-blue-400 bg-white dark:bg-[#1f2428] rounded-t"
                      : "border-transparent text-slate-600 dark:text-slate-400 hover:text-slate-900"
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>

            <div className="relative pb-2 sm:pb-0">
              <Filter className="size-3 absolute left-2.5 top-2 text-slate-400" />
              <input
                type="text"
                value={tableFilter}
                onChange={(e) => setTableFilter(e.target.value)}
                placeholder="ফিল্টার করুন..."
                className="h-7 w-36 sm:w-44 pl-7 pr-2 text-xs rounded border border-[#dadce0] dark:border-[#3c434a] bg-white dark:bg-[#121619] text-slate-800 dark:text-slate-200 focus:outline-none"
              />
            </div>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="bg-slate-50 dark:bg-slate-900/60 border-b border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-400 font-semibold">
                <tr>
                  <th className="py-2.5 px-4">
                    {breakdownTab === "queries" && "Top queries (শীর্ষ কুয়েরি)"}
                    {breakdownTab === "pages" && "Top pages (শীর্ষ পৃষ্ঠা URL)"}
                    {breakdownTab === "countries" && "Country (দেশ)"}
                    {breakdownTab === "devices" && "Device (ডিভাইস ধরন)"}
                  </th>
                  <th className="py-2.5 px-3 text-right">Clicks (ক্লিক)</th>
                  <th className="py-2.5 px-3 text-right">Impressions (ইম্প্রেশন)</th>
                  <th className="py-2.5 px-3 text-right">CTR (সিটিআর)</th>
                  <th className="py-2.5 px-4 text-right">Position (পজিশন)</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 dark:divide-slate-800 text-slate-800 dark:text-slate-200">
                {breakdownTab === "queries" &&
                  (filteredQueries.length === 0 ? (
                    <tr>
                      <td colSpan={5} className="py-8 text-center text-slate-500">
                        এই সময়সীমায় কোনো কুয়েরি ডাটা পাওয়া যায়নি।
                      </td>
                    </tr>
                  ) : (
                    filteredQueries.map((row, idx) => (
                      <tr key={idx} className="hover:bg-slate-50/80 dark:hover:bg-slate-800/40">
                        <td className="py-2.5 px-4 font-medium text-slate-900 dark:text-white">
                          {row.query}
                        </td>
                        <td className="py-2.5 px-3 text-right font-bold text-[#1a73e8]">{row.clicks}</td>
                        <td className="py-2.5 px-3 text-right text-slate-600 dark:text-slate-400">
                          {row.impressions}
                        </td>
                        <td className="py-2.5 px-3 text-right text-slate-600 dark:text-slate-400">
                          {row.ctr}%
                        </td>
                        <td className="py-2.5 px-4 text-right font-mono font-medium text-slate-700 dark:text-slate-300">
                          {row.position}
                        </td>
                      </tr>
                    ))
                  ))}

                {breakdownTab === "pages" &&
                  (filteredPages.length === 0 ? (
                    <tr>
                      <td colSpan={5} className="py-8 text-center text-slate-500">
                        এই সময়সীমায় কোনো পৃষ্ঠার ডাটা পাওয়া যায়নি।
                      </td>
                    </tr>
                  ) : (
                    filteredPages.map((row, idx) => (
                      <tr key={idx} className="hover:bg-slate-50/80 dark:hover:bg-slate-800/40">
                        <td className="py-2.5 px-4 font-mono text-[11px] text-[#1a73e8] dark:text-blue-400 truncate max-w-xs sm:max-w-md">
                          <a
                            href={row.page}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="hover:underline flex items-center gap-1.5"
                          >
                            <span className="truncate">{row.page}</span>
                            <ExternalLink className="size-3 shrink-0" />
                          </a>
                        </td>
                        <td className="py-2.5 px-3 text-right font-bold text-[#1a73e8]">{row.clicks}</td>
                        <td className="py-2.5 px-3 text-right text-slate-600 dark:text-slate-400">
                          {row.impressions}
                        </td>
                        <td className="py-2.5 px-3 text-right text-slate-600 dark:text-slate-400">
                          {row.ctr}%
                        </td>
                        <td className="py-2.5 px-4 text-right font-mono font-medium text-slate-700 dark:text-slate-300">
                          {row.position}
                        </td>
                      </tr>
                    ))
                  ))}

                {breakdownTab === "countries" &&
                  (filteredCountries.length === 0 ? (
                    <tr>
                      <td colSpan={5} className="py-8 text-center text-slate-500">
                        এই সময়সীমায় কোনো দেশের ডাটা পাওয়া যায়নি।
                      </td>
                    </tr>
                  ) : (
                    filteredCountries.map((row, idx) => (
                      <tr key={idx} className="hover:bg-slate-50/80 dark:hover:bg-slate-800/40">
                        <td className="py-2.5 px-4 font-medium text-slate-900 dark:text-white">
                          {row.country}
                        </td>
                        <td className="py-2.5 px-3 text-right font-bold text-[#1a73e8]">{row.clicks}</td>
                        <td className="py-2.5 px-3 text-right text-slate-600 dark:text-slate-400">
                          {row.impressions}
                        </td>
                        <td className="py-2.5 px-3 text-right text-slate-600 dark:text-slate-400">
                          {row.ctr}%
                        </td>
                        <td className="py-2.5 px-4 text-right font-mono font-medium text-slate-700 dark:text-slate-300">
                          {row.position}
                        </td>
                      </tr>
                    ))
                  ))}

                {breakdownTab === "devices" &&
                  (filteredDevices.length === 0 ? (
                    <tr>
                      <td colSpan={5} className="py-8 text-center text-slate-500">
                        এই সময়সীমায় কোনো ডিভাইস ডাটা পাওয়া যায়নি।
                      </td>
                    </tr>
                  ) : (
                    filteredDevices.map((row, idx) => (
                      <tr key={idx} className="hover:bg-slate-50/80 dark:hover:bg-slate-800/40">
                        <td className="py-2.5 px-4 font-medium text-slate-900 dark:text-white flex items-center gap-2">
                          {row.device.includes("Mobile") && <Smartphone className="size-3.5 text-slate-400" />}
                          {row.device.includes("Desktop") && <Laptop className="size-3.5 text-slate-400" />}
                          <span>{row.device}</span>
                        </td>
                        <td className="py-2.5 px-3 text-right font-bold text-[#1a73e8]">{row.clicks}</td>
                        <td className="py-2.5 px-3 text-right text-slate-600 dark:text-slate-400">
                          {row.impressions}
                        </td>
                        <td className="py-2.5 px-3 text-right text-slate-600 dark:text-slate-400">
                          {row.ctr}%
                        </td>
                        <td className="py-2.5 px-4 text-right font-mono font-medium text-slate-700 dark:text-slate-300">
                          {row.position}
                        </td>
                      </tr>
                    ))
                  ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* 7. QUICK ACTION FOOTER */}
        <div className="bg-slate-50 dark:bg-slate-900/60 p-4 rounded-lg border border-slate-200 dark:border-slate-800 flex flex-wrap items-center justify-between gap-3 text-xs">
          <div className="flex items-center gap-2">
            <span
              className={`size-2 rounded-full ${
                isLiveConnected ? "bg-emerald-500 animate-pulse" : "bg-amber-500"
              }`}
            />
            <span className="text-slate-700 dark:text-slate-300 font-medium">
              Google Search Console প্রোপার্টি:{" "}
              <strong className="font-mono text-slate-900 dark:text-white">{activeSiteUrl}</strong>
            </span>
          </div>

          <div className="flex items-center gap-2 flex-wrap">
            <a
              href={`https://search.google.com/search-console/sitemaps?resource_id=${encodeURIComponent(activeSiteUrl)}`}
              target="_blank"
              rel="noopener noreferrer"
              className="px-2.5 py-1 rounded bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 hover:border-slate-400 text-slate-700 dark:text-slate-200 font-medium flex items-center gap-1 shadow-2xs"
            >
              <span>সাইটম্যাপ রিপোর্ট</span>
              <ArrowUpRight className="size-3 text-slate-400" />
            </a>

            <a
              href={`https://search.google.com/search-console/performance/search-result?resource_id=${encodeURIComponent(activeSiteUrl)}`}
              target="_blank"
              rel="noopener noreferrer"
              className="px-2.5 py-1 rounded bg-[#1a73e8] hover:bg-[#1557b0] text-white font-medium flex items-center gap-1 shadow-2xs"
            >
              <span>অফিসিয়াল Search Console খুলুন</span>
              <ExternalLink className="size-3" />
            </a>
          </div>
        </div>
      </div>

      {/* GSC API AUTO-SYNC SETUP MODAL */}
      <Dialog open={isSetupModalOpen} onOpenChange={setIsSetupModalOpen}>
        <DialogContent className="max-w-lg bg-white dark:bg-[#1f2428] border border-[#dadce0] dark:border-[#3c434a] text-slate-900 dark:text-slate-100">
          <DialogHeader>
            <DialogTitle className="text-base font-bold flex items-center gap-2">
              <KeyRound className="size-4 text-[#1a73e8]" />
              <span>Google Search Console API অটো-সিঙ্ক সেটআপ</span>
            </DialogTitle>
            <DialogDescription className="text-xs text-slate-500 dark:text-slate-400">
              Google Cloud Service Account JSON একবার যুক্ত করলেই সরাসরি Search Console থেকে রিয়েল-টাইম ক্লিক, ইম্প্রেশন, কুয়েরি ও পৃষ্ঠার ডাটা স্বয়ংক্রিয়ভাবে সিঙ্ক হবে।
            </DialogDescription>
          </DialogHeader>

          <form onSubmit={handleSaveGscApiConfig} className="space-y-4 py-1 text-xs">
            <div className="rounded-lg border border-blue-500/25 bg-blue-500/5 p-3 space-y-1.5 text-[11px] leading-relaxed text-slate-700 dark:text-slate-300">
              <div className="font-bold text-[#1a73e8] dark:text-blue-300">৩ ধাপে দ্রুত সেটআপ:</div>
              <ol className="list-decimal pl-4 space-y-1">
                <li>
                  <a
                    href="https://console.cloud.google.com/apis/library/searchconsole.googleapis.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[#1a73e8] underline font-semibold"
                  >
                    Google Cloud Console
                  </a>{" "}
                  থেকে <strong>Google Search Console API</strong> Enable করুন এবং একটি <strong>Service Account</strong> তৈরি করে JSON key ডাউনলোড করুন।
                </li>
                <li>
                  <a
                    href={`https://search.google.com/search-console/users?resource_id=${encodeURIComponent(setupSiteUrl || "sc-domain:quraan.bd")}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[#1a73e8] underline font-semibold"
                  >
                    Search Console Users &amp; Permissions
                  </a>{" "}
                  পেইজে গিয়ে ওই সার্ভিস একাউন্ট ইমেইলটি <strong>Restricted</strong> বা <strong>Full</strong> ইউজার হিসেবে যোগ করুন।
                </li>
                <li>নিচে JSON ফাইলটি আপলোড বা পেস্ট করে <strong>কানেক্ট ও সিঙ্ক করুন</strong> বাটনে চাপুন।</li>
              </ol>
            </div>

            {isLiveConnected && apiData?.clientEmail && (
              <div className="flex items-center justify-between gap-2 rounded-lg border border-emerald-500/30 bg-emerald-500/10 px-3 py-2 text-[11px] text-emerald-800 dark:text-emerald-300">
                <div className="min-w-0">
                  <span className="font-semibold">বর্তমান সংযুক্ত ইমেইল: </span>
                  <span className="font-mono break-all">{apiData.clientEmail}</span>
                </div>
                <Button
                  type="button"
                  size="sm"
                  variant="ghost"
                  onClick={handleDisconnectGsc}
                  disabled={isSavingConfig}
                  className="h-7 px-2 text-[11px] text-rose-600 hover:bg-rose-500/10 shrink-0 cursor-pointer"
                >
                  <Unlink className="size-3 mr-1" />
                  বিচ্ছিন্ন করুন
                </Button>
              </div>
            )}

            <div className="space-y-1.5">
              <Label className="text-xs font-medium">Search Console Property (Site URL)</Label>
              <Input
                type="text"
                value={setupSiteUrl}
                onChange={(e) => setSetupSiteUrl(e.target.value)}
                placeholder="sc-domain:quraan.bd বা https://www.quraan.bd/"
                className="h-8 text-xs font-mono"
              />
            </div>

            <div className="space-y-1.5">
              <div className="flex items-center justify-between gap-2">
                <Label className="text-xs font-medium">Service Account JSON Key</Label>
                <label className="inline-flex items-center gap-1 rounded border border-[#1a73e8]/40 bg-[#1a73e8]/10 hover:bg-[#1a73e8]/20 px-2 py-1 text-[11px] font-semibold text-[#1a73e8] dark:text-blue-300 cursor-pointer">
                  <Upload className="size-3" />
                  <span>JSON ফাইল আপলোড</span>
                  <input
                    type="file"
                    accept=".json,application/json"
                    onChange={handleJsonFileUpload}
                    className="hidden"
                  />
                </label>
              </div>
              <Textarea
                rows={5}
                value={setupJsonInput}
                onChange={(e) => {
                  setSetupJsonInput(e.target.value);
                  setSetupFeedback(null);
                }}
                placeholder='{"type": "service_account", "project_id": "...", "private_key": "-----BEGIN PRIVATE KEY-----...", "client_email": "...@...gserviceaccount.com"}'
                className="text-[11px] font-mono"
              />
            </div>

            {setupFeedback && (
              <div
                className={`rounded-lg border p-3 space-y-2 text-[11px] ${
                  setupFeedback.type === "error"
                    ? "border-destructive/40 bg-destructive/10 text-destructive"
                    : "border-emerald-500/40 bg-emerald-500/10 text-emerald-700 dark:text-emerald-300"
                }`}
              >
                <p>{setupFeedback.message}</p>
                {setupFeedback.copyEmail && (
                  <button
                    type="button"
                    onClick={() => {
                      navigator.clipboard?.writeText(setupFeedback.copyEmail || "");
                      toast.success("Service Account ইমেইল কপি করা হয়েছে!");
                    }}
                    className="inline-flex items-center gap-1 rounded bg-background px-2 py-1 text-[11px] font-mono text-foreground border border-border cursor-pointer"
                  >
                    <Copy className="size-3" />
                    <span>{setupFeedback.copyEmail} কপি করুন</span>
                  </button>
                )}
              </div>
            )}

            <DialogFooter className="gap-2 pt-2 border-t border-slate-100 dark:border-slate-800">
              <Button
                type="button"
                variant="outline"
                onClick={() => setIsSetupModalOpen(false)}
                className="h-8 text-xs cursor-pointer"
              >
                বন্ধ করুন
              </Button>
              <Button
                type="submit"
                disabled={isSavingConfig}
                className="h-8 text-xs bg-[#1a73e8] hover:bg-[#1557b0] text-white cursor-pointer"
              >
                {isSavingConfig ? (
                  <>
                    <Loader2 className="size-3.5 mr-1.5 animate-spin" />
                    যাচাই ও সিঙ্ক হচ্ছে...
                  </>
                ) : (
                  "কানেক্ট ও সিঙ্ক করুন"
                )}
              </Button>
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>

      {/* MANUAL FALLBACK DATA EDIT MODAL */}
      <Dialog open={isEditModalOpen} onOpenChange={setIsEditModalOpen}>
        <DialogContent className="max-w-md bg-white dark:bg-[#1f2428] border border-[#dadce0] dark:border-[#3c434a] text-slate-900 dark:text-slate-100">
          <DialogHeader>
            <DialogTitle className="text-base font-bold flex items-center gap-2">
              <Edit3 className="size-4 text-[#1a73e8]" />
              <span>ম্যানুয়াল Search Console ডাটা ({timeRange})</span>
            </DialogTitle>
          </DialogHeader>

          <form onSubmit={handleSaveMetrics} className="space-y-3.5 py-2 text-xs">
            <div className="space-y-1">
              <Label className="text-xs font-medium text-slate-700 dark:text-slate-300">
                মোট ক্লিক (Total Clicks)
              </Label>
              <Input
                type="number"
                value={editForm.totalClicks}
                onChange={(e) => setEditForm({ ...editForm, totalClicks: Number(e.target.value) })}
                className="h-8 text-xs"
                required
              />
            </div>

            <div className="space-y-1">
              <Label className="text-xs font-medium text-slate-700 dark:text-slate-300">
                মোট ইম্প্রেশন (Total Impressions)
              </Label>
              <Input
                type="number"
                value={editForm.totalImpressions}
                onChange={(e) => setEditForm({ ...editForm, totalImpressions: Number(e.target.value) })}
                className="h-8 text-xs"
                required
              />
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div className="space-y-1">
                <Label className="text-xs font-medium text-slate-700 dark:text-slate-300">
                  গড় CTR %
                </Label>
                <Input
                  type="number"
                  step="0.1"
                  value={editForm.avgCtr}
                  onChange={(e) => setEditForm({ ...editForm, avgCtr: Number(e.target.value) })}
                  className="h-8 text-xs"
                  required
                />
              </div>

              <div className="space-y-1">
                <Label className="text-xs font-medium text-slate-700 dark:text-slate-300">
                  গড় পজিশন (Average Position)
                </Label>
                <Input
                  type="number"
                  step="0.1"
                  value={editForm.avgPosition}
                  onChange={(e) => setEditForm({ ...editForm, avgPosition: Number(e.target.value) })}
                  className="h-8 text-xs"
                  required
                />
              </div>
            </div>

            <div className="space-y-1">
              <Label className="text-xs font-medium text-slate-700 dark:text-slate-300">
                সর্বশেষ আপডেট বার্তা (Last Update Info)
              </Label>
              <Input
                type="text"
                value={editForm.lastUpdated}
                onChange={(e) => setEditForm({ ...editForm, lastUpdated: e.target.value })}
                className="h-8 text-xs"
                required
              />
            </div>

            <DialogFooter className="flex items-center justify-between gap-2 pt-3 border-t border-slate-100 dark:border-slate-800">
              <Button
                type="button"
                variant="ghost"
                onClick={handleResetMetrics}
                className="h-8 text-xs text-rose-500 hover:text-rose-600 hover:bg-rose-50 dark:hover:bg-rose-950/30 cursor-pointer"
              >
                রিসেট
              </Button>
              <div className="flex items-center gap-2">
                <Button
                  type="button"
                  variant="outline"
                  onClick={() => setIsEditModalOpen(false)}
                  className="h-8 text-xs cursor-pointer"
                >
                  বাতিল
                </Button>
                <Button
                  type="submit"
                  className="h-8 text-xs bg-[#1a73e8] hover:bg-[#1557b0] text-white cursor-pointer"
                >
                  সংরক্ষণ করুন
                </Button>
              </div>
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>
    </div>
  );
}
