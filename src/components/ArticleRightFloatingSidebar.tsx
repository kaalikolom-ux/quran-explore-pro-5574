import React, { useEffect, useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { Link } from "@tanstack/react-router";
import {
  Users,
  Clock,
  Activity,
  Eye,
  EyeOff,
  BarChart3,
  Shield,
  Edit3,
  Settings,
  Trash2,
  Smartphone,
  Loader2,
  Globe,
} from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog";
import {
  formatDurationBn,
  formatDurationEn,
  formatNumberBn,
  getAnalyticsEndpoint,
} from "@/lib/visitorTracker";

const LazyArticleVisitorStatsWidget = React.lazy(() =>
  import("@/components/ArticleVisitorStatsWidget").then((m) => ({
    default: m.ArticleVisitorStatsWidget,
  })),
);

interface ArticleRightFloatingSidebarProps {
  article: any;
  slug: string;
  lang: "bn" | "en";
  isAdmin: boolean;
  categoryName?: string | null;
  authorName?: string | null;
  isPublishing?: boolean;
  isTrashing?: boolean;
  isMobileFloatingEnabled?: boolean;
  onTogglePublish: () => void;
  onOpenEditModal: () => void;
  onOpenDeleteDialog: () => void;
  onToggleMobileFloating: (enabled: boolean) => void;
}

interface RightRailItemConfig {
  id: string;
  icon: React.ReactNode;
  badgeText?: string;
  tooltipTitle: string;
  tooltipDesc: string;
  pillClass: string;
  badgeClass: string;
  onClick?: () => void;
  hrefTo?: { to: string; search?: Record<string, any> };
  disabled?: boolean;
}

function formatCompactDuration(sec: number, lang: "bn" | "en"): string {
  const safe = Math.max(0, Math.round(sec || 0));
  if (safe < 60) {
    return lang === "bn" ? `${formatNumberBn(safe)}সে` : `${safe}s`;
  }
  const mins = Math.round(safe / 60);
  if (mins < 60) {
    return lang === "bn" ? `${formatNumberBn(mins)}মি` : `${mins}m`;
  }
  const hrs = Math.round(mins / 60);
  return lang === "bn" ? `${formatNumberBn(hrs)}ঘ` : `${hrs}h`;
}

export function ArticleRightFloatingSidebar({
  article,
  slug,
  lang,
  isAdmin,
  isPublishing = false,
  isTrashing = false,
  isMobileFloatingEnabled = false,
  onTogglePublish,
  onOpenEditModal,
  onOpenDeleteDialog,
  onToggleMobileFloating,
}: ArticleRightFloatingSidebarProps) {
  const [isClient, setIsClient] = useState(false);
  const [statsModalOpen, setStatsModalOpen] = useState(false);

  useEffect(() => {
    setIsClient(true);
  }, []);

  const { data } = useQuery<any>({
    queryKey: ["article-visitor-stats", slug, "all"],
    enabled: isClient && Boolean(slug),
    queryFn: async () => {
      const endpoint = getAnalyticsEndpoint();
      const params = new URLSearchParams();
      params.set("path", `/articles/${slug}`);
      params.set("timeframe", "all");
      const res = await fetch(`${endpoint}?${params.toString()}`);
      if (!res.ok) throw new Error("Failed to load stats");
      return res.json();
    },
    staleTime: 60 * 1000,
    refetchInterval: 3 * 60 * 1000,
    refetchOnWindowFocus: false,
  });

  const summary = data?.summary || {
    totalSessions: 0,
    liveNow: 0,
    avgDurationSeconds: 0,
    totalDurationSeconds: 0,
    totalPageViews: 0,
  };

  const fmtNum = (n: number) => {
    const val = isClient ? Math.max(0, Number(n) || 0) : 0;
    return lang === "bn" ? formatNumberBn(val) : String(val);
  };

  const fmtDurFull = (sec: number) => {
    const safe = isClient ? Math.max(0, Number(sec) || 0) : 0;
    return lang === "bn" ? formatDurationBn(safe) : formatDurationEn(safe);
  };

  const fmtDurShort = (sec: number) => {
    const safe = isClient ? Math.max(0, Number(sec) || 0) : 0;
    return formatCompactDuration(safe, lang);
  };

  const statItems: RightRailItemConfig[] = [
    {
      id: "live-readers",
      icon: (
        <span className="relative inline-flex items-center justify-center">
          <Activity className="size-3.5 shrink-0" />
          <span
            className={`absolute -top-0.5 -right-0.5 size-1.5 rounded-full ${
              isClient && Number(summary.liveNow) > 0
                ? "bg-emerald-500 animate-ping"
                : "bg-emerald-600/60"
            }`}
          />
        </span>
      ),
      badgeText: fmtNum(summary.liveNow),
      tooltipTitle: lang === "bn" ? "লাইভ পাঠক" : "Live Readers",
      tooltipDesc:
        lang === "bn"
          ? `এই মুহূর্তে ${fmtNum(summary.liveNow)} জন পাঠক আর্টিকেলটি পড়ছেন। বিস্তারিত দেখতে ক্লিক করুন।`
          : `${fmtNum(summary.liveNow)} active readers now. Click for full analytics.`,
      pillClass:
        "bg-emerald-600/12 hover:bg-emerald-600/22 text-emerald-800 dark:text-emerald-300 border-emerald-600/28",
      badgeClass:
        "bg-emerald-600/16 text-emerald-900 dark:text-emerald-200 border-emerald-600/32",
      onClick: () => setStatsModalOpen(true),
    },
    {
      id: "total-readers",
      icon: <Users className="size-3.5 shrink-0" />,
      badgeText: fmtNum(summary.totalSessions),
      tooltipTitle: lang === "bn" ? "মোট পাঠক ও সেশন" : "Total Readers",
      tooltipDesc:
        lang === "bn"
          ? `মোট ${fmtNum(summary.totalSessions)} বার এই পোস্টটি পড়া হয়েছে।`
          : `${fmtNum(summary.totalSessions)} reader sessions recorded.`,
      pillClass:
        "bg-amber-600/12 hover:bg-amber-600/22 text-amber-900 dark:text-amber-300 border-amber-600/28",
      badgeClass:
        "bg-amber-600/16 text-amber-950 dark:text-amber-200 border-amber-600/32",
      onClick: () => setStatsModalOpen(true),
    },
    {
      id: "avg-read-time",
      icon: <Clock className="size-3.5 shrink-0" />,
      badgeText: fmtDurShort(summary.avgDurationSeconds),
      tooltipTitle: lang === "bn" ? "গড় ও মোট পঠন সময়" : "Reading Duration",
      tooltipDesc:
        lang === "bn"
          ? `গড় পঠন সময়: ${fmtDurFull(summary.avgDurationSeconds)} (মোট: ${fmtDurFull(summary.totalDurationSeconds || 0)})`
          : `Avg read time: ${fmtDurFull(summary.avgDurationSeconds)}`,
      pillClass:
        "bg-[#0f5c4d]/12 hover:bg-[#0f5c4d]/22 text-[#083c32] dark:text-[#6ee7b7] border-[#0f5c4d]/28",
      badgeClass:
        "bg-[#0f5c4d]/16 text-[#083c32] dark:text-[#a7f3d0] border-[#0f5c4d]/32",
      onClick: () => setStatsModalOpen(true),
    },
    {
      id: "page-views",
      icon: <Eye className="size-3.5 shrink-0" />,
      badgeText: fmtNum(summary.totalPageViews),
      tooltipTitle: lang === "bn" ? "মোট পেজ ভিউ" : "Total Page Views",
      tooltipDesc:
        lang === "bn"
          ? `মোট ${fmtNum(summary.totalPageViews)} পেজ ভিউ। বিস্তারিত পরিসংখ্যান খুলতে ক্লিক করুন।`
          : `${fmtNum(summary.totalPageViews)} total views. Click for device & country report.`,
      pillClass:
        "bg-blue-600/12 hover:bg-blue-600/22 text-blue-900 dark:text-blue-300 border-blue-600/28",
      badgeClass:
        "bg-blue-600/16 text-blue-950 dark:text-blue-200 border-blue-600/32",
      onClick: () => setStatsModalOpen(true),
    },
    {
      id: "detailed-analytics",
      icon: <Globe className="size-3.5 shrink-0" />,
      badgeText: "↗",
      tooltipTitle: lang === "bn" ? "পূর্ণ অ্যানালিটিক্স ও পাঠক" : "Full Analytics",
      tooltipDesc:
        lang === "bn"
          ? "ডিভাইস, দেশ এবং সাম্প্রতিক পাঠকদের তালিকা দেখতে ক্লিক করুন।"
          : "Inspect devices, countries, and recent reader sessions.",
      pillClass:
        "bg-background/70 hover:bg-background text-foreground border-border/80",
      badgeClass:
        "bg-primary/12 text-primary border-primary/25",
      onClick: () => setStatsModalOpen(true),
    },
  ];

  const isPublished = Boolean(article?.published);

  const adminItems: RightRailItemConfig[] = isAdmin
    ? [
        {
          id: "admin-edit",
          icon: <Edit3 className="size-3.5 shrink-0" />,
          badgeText: "Edit",
          tooltipTitle: "এই পেজেই এডিট (Ctrl+E)",
          tooltipDesc: "সরাসরি এই প্রবন্ধের শিরোনাম, অনুবাদ ও বিষয়বস্তু সম্পাদনা করুন।",
          pillClass:
            "bg-[#b07818]/15 hover:bg-[#b07818]/25 text-[#543609] dark:text-[#ecd599] border-[#b07818]/40",
          badgeClass:
            "bg-[#b07818]/20 text-[#543609] dark:text-[#fef3c7] border-[#b07818]/35",
          onClick: onOpenEditModal,
        },
        {
          id: "admin-publish",
          icon: isPublishing ? (
            <Loader2 className="size-3.5 animate-spin shrink-0" />
          ) : isPublished ? (
            <Eye className="size-3.5 shrink-0" />
          ) : (
            <EyeOff className="size-3.5 shrink-0" />
          ),
          badgeText: isPublished ? "লাইভ" : "খসড়া",
          tooltipTitle: isPublished ? "ভিজিটর থেকে লুকান (খসড়া)" : "লাইভ প্রকাশ করুন",
          tooltipDesc: isPublished
            ? "বর্তমানে লাইভ আছে — ক্লিক করলে খসড়া অবস্থায় চলে যাবে।"
            : "বর্তমানে খসড়া অবস্থায় আছে — ক্লিক করলে পাঠকদের জন্য প্রকাশিত হবে।",
          pillClass: isPublished
            ? "bg-emerald-600/14 hover:bg-emerald-600/24 text-emerald-800 dark:text-emerald-300 border-emerald-600/35"
            : "bg-amber-600/14 hover:bg-amber-600/24 text-amber-800 dark:text-amber-300 border-amber-600/35",
          badgeClass: isPublished
            ? "bg-emerald-600/18 text-emerald-900 dark:text-emerald-200 border-emerald-600/35"
            : "bg-amber-600/18 text-amber-900 dark:text-amber-200 border-amber-600/35",
          disabled: isPublishing,
          onClick: onTogglePublish,
        },
        {
          id: "admin-mobile-popup",
          icon: <Smartphone className="size-3.5 shrink-0" />,
          badgeText: isMobileFloatingEnabled ? "ON" : "OFF",
          tooltipTitle: "মোবাইল ভাসমান পপআপ",
          tooltipDesc: isMobileFloatingEnabled
            ? "বর্তমানে চালু (ON) — ক্লিক করে মোবাইল পপআপ বন্ধ করুন।"
            : "বর্তমানে বন্ধ (OFF) — ক্লিক করে মোবাইল পপআপ চালু করুন।",
          pillClass: isMobileFloatingEnabled
            ? "bg-amber-600/14 hover:bg-amber-600/24 text-amber-800 dark:text-amber-300 border-amber-600/35"
            : "bg-emerald-600/14 hover:bg-emerald-600/24 text-emerald-800 dark:text-emerald-300 border-emerald-600/35",
          badgeClass: isMobileFloatingEnabled
            ? "bg-amber-600/18 text-amber-900 dark:text-amber-200 border-amber-600/35"
            : "bg-emerald-600/18 text-emerald-900 dark:text-emerald-200 border-emerald-600/35",
          onClick: () => onToggleMobileFloating(!isMobileFloatingEnabled),
        },
        {
          id: "admin-dashboard",
          icon: <Settings className="size-3.5 shrink-0" />,
          badgeText: "WP",
          tooltipTitle: "অ্যাডমিন ড্যাশবোর্ড",
          tooltipDesc: "নতুন ট্যাবে আর্টিকেল ম্যানেজমেন্ট ড্যাশবোর্ড খুলুন।",
          pillClass:
            "bg-foreground/8 hover:bg-foreground/15 text-foreground border-foreground/20",
          badgeClass:
            "bg-foreground/10 text-foreground border-foreground/25",
          hrefTo: { to: "/admin", search: { tab: "articles" } },
        },
        {
          id: "admin-trash",
          icon: isTrashing ? (
            <Loader2 className="size-3.5 animate-spin shrink-0" />
          ) : (
            <Trash2 className="size-3.5 shrink-0" />
          ),
          badgeText: "Del",
          tooltipTitle: "মুছে ট্র্যাশে পাঠান",
          tooltipDesc: "এই আর্টিকেলটি ট্র্যাশ বক্সে স্থানান্তর করুন।",
          pillClass:
            "bg-red-600/12 hover:bg-red-600/22 text-red-700 dark:text-red-400 border-red-600/30",
          badgeClass:
            "bg-red-600/15 text-red-800 dark:text-red-300 border-red-600/32",
          disabled: isTrashing,
          onClick: onOpenDeleteDialog,
        },
      ]
    : [];

  const renderRailItem = (item: RightRailItemConfig) => {
    const content = (
      <>
        {item.icon}
        {item.badgeText !== undefined && (
          <span
            data-right-rail-badge={item.id}
            className={`inline-flex items-center justify-center min-w-[20px] h-[18px] px-1 rounded-full border text-[9.5px] font-bold leading-none tabular-nums ${item.badgeClass}`}
          >
            {item.badgeText}
          </span>
        )}
      </>
    );

    const buttonClass = `flex w-full items-center justify-between gap-1 px-2 py-1.5 rounded-xl border text-[11px] font-semibold transition-all duration-150 hover:scale-[1.03] active:scale-95 cursor-pointer disabled:opacity-60 ${item.pillClass}`;

    return (
      <div key={item.id} className="relative group" data-right-rail-item={item.id}>
        {item.hrefTo ? (
          <Link
            to={item.hrefTo.to as any}
            search={item.hrefTo.search as any}
            target="_blank"
            aria-label={item.tooltipTitle}
            className={buttonClass}
          >
            {content}
          </Link>
        ) : (
          <button
            type="button"
            disabled={item.disabled}
            onClick={item.onClick}
            aria-label={item.tooltipTitle}
            className={buttonClass}
          >
            {content}
          </button>
        )}

        {/* বাম পাশে ফ্লোটিং ইনফরমেশন টুলটিপ (Hover / Focus-Visible) */}
        <div
          role="tooltip"
          data-right-rail-tooltip={item.id}
          className="pointer-events-none opacity-0 translate-x-1 group-hover:opacity-100 group-hover:translate-x-0 group-focus-within:opacity-100 group-focus-within:translate-x-0 transition-all duration-150 absolute right-full mr-2.5 top-1/2 -translate-y-1/2 z-50 w-56 rounded-xl border border-[#c4aa82]/70 dark:border-[#b88e58]/45 bg-[#1b1f1d] text-[#f4ede2] dark:bg-[#fbf7f0] dark:text-[#17201c] px-3 py-2 shadow-2xl text-left"
        >
          <p className="text-[11px] font-bold leading-snug text-[#ecd599] dark:text-[#083c32]">
            {item.tooltipTitle}
          </p>
          <p className="text-[10px] leading-relaxed opacity-90 mt-0.5 font-normal">
            {item.tooltipDesc}
          </p>
        </div>
      </div>
    );
  };

  return (
    <>
      <div className="space-y-3 overflow-visible">
        {/* ১. পাঠক পরিসংখ্যান (Stats Floating Capsule) */}
        <div
          data-right-rail="stats"
          className="relative z-20 flex flex-col items-stretch gap-2 rounded-2xl border border-border bg-card/95 p-2 shadow-sm backdrop-blur-md transition-colors overflow-visible"
        >
          <div className="flex flex-col items-center gap-0.5 pb-1.5 border-b border-border/60 text-center">
            <div className="inline-flex items-center gap-1 text-[10px] font-bold uppercase tracking-wide text-primary">
              <BarChart3 className="size-3 shrink-0" />
              <span>{lang === "bn" ? "তথ্য" : "Stats"}</span>
            </div>
            <span className="text-[9.5px] text-muted-foreground font-medium">
              {lang === "bn" ? "হোভার করুন" : "Hover info"}
            </span>
          </div>

          <div className="flex flex-col gap-1.5 overflow-visible">
            {statItems.map(renderRailItem)}
          </div>
        </div>

        {/* ২. অ্যাডমিন কুইক কন্ট্রোল (শুধুমাত্র অ্যাডমিনদের জন্য) */}
        {isAdmin && adminItems.length > 0 && (
          <div
            data-right-rail="admin"
            className="relative z-20 flex flex-col items-stretch gap-2 rounded-2xl border border-[#c4aa82]/70 dark:border-[#b88e58]/40 bg-card/95 p-2 shadow-sm backdrop-blur-md transition-colors overflow-visible"
          >
            <div className="flex flex-col items-center gap-0.5 pb-1.5 border-b border-border/60 text-center">
              <div className="inline-flex items-center gap-1 text-[10px] font-bold uppercase tracking-wide text-[#8e5a07] dark:text-[#ecd599]">
                <Shield className="size-3 shrink-0" />
                <span>অ্যাডমিন</span>
              </div>
              <span className="text-[9.5px] text-muted-foreground font-medium">কন্ট্রোল</span>
            </div>

            <div className="flex flex-col gap-1.5 overflow-visible">
              {adminItems.map(renderRailItem)}
            </div>
          </div>
        )}
      </div>

      {/* বিস্তারিত পরিসংখ্যান মডাল (যেকোনো স্ট্যাটস আইকনে ক্লিক করলে খুলবে) */}
      <Dialog open={statsModalOpen} onOpenChange={setStatsModalOpen}>
        <DialogContent className="sm:max-w-lg max-h-[85vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2 text-base">
              <BarChart3 className="size-4 text-primary" />
              <span>
                {lang === "bn"
                  ? "পোস্ট ভিজিটর ও পঠন পরিসংখ্যান"
                  : "Article Visitor & Reading Statistics"}
              </span>
            </DialogTitle>
            <DialogDescription className="text-xs">
              {lang === "bn"
                ? "এই আর্টিকেলের পাঠক সংখ্যা, পঠন সময়, ডিভাইস ও ভৌগোলিক অবস্থানের বিস্তারিত চিত্র।"
                : "Detailed reader sessions, reading duration, devices, and locations."}
            </DialogDescription>
          </DialogHeader>
          {statsModalOpen && (
            <React.Suspense
              fallback={
                <div className="flex items-center justify-center py-8">
                  <Loader2 className="size-5 animate-spin text-primary" />
                </div>
              }
            >
              <LazyArticleVisitorStatsWidget slug={slug} lang={lang} />
            </React.Suspense>
          )}
        </DialogContent>
      </Dialog>
    </>
  );
}
