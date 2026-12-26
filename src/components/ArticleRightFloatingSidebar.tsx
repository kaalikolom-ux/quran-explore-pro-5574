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
  variant?: "floating-rail" | "horizontal-rows";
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
  shortLabel?: string;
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
  variant = "floating-rail",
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
      shortLabel: lang === "bn" ? "লাইভ" : "Live",
      icon: (
        <span className="relative inline-flex items-center justify-center">
          <Activity className="size-4 shrink-0" />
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
      shortLabel: lang === "bn" ? "পাঠক" : "Readers",
      icon: <Users className="size-4 shrink-0" />,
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
      shortLabel: lang === "bn" ? "সময়" : "Time",
      icon: <Clock className="size-4 shrink-0" />,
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
      shortLabel: lang === "bn" ? "ভিউ" : "Views",
      icon: <Eye className="size-4 shrink-0" />,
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
      shortLabel: lang === "bn" ? "অ্যানালিটিক্স" : "Analytics",
      icon: <Globe className="size-4 shrink-0" />,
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
          shortLabel: lang === "bn" ? "এডিট" : "Edit",
          icon: <Edit3 className="size-4 shrink-0" />,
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
          shortLabel: lang === "bn" ? "অবস্থা" : "Status",
          icon: isPublishing ? (
            <Loader2 className="size-4 animate-spin shrink-0" />
          ) : isPublished ? (
            <Eye className="size-4 shrink-0" />
          ) : (
            <EyeOff className="size-4 shrink-0" />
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
          shortLabel: lang === "bn" ? "পপআপ" : "Popup",
          icon: <Smartphone className="size-4 shrink-0" />,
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
          shortLabel: lang === "bn" ? "ড্যাশবোর্ড" : "Dashboard",
          icon: <Settings className="size-4 shrink-0" />,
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
          shortLabel: lang === "bn" ? "ট্র্যাশ" : "Trash",
          icon: isTrashing ? (
            <Loader2 className="size-4 animate-spin shrink-0" />
          ) : (
            <Trash2 className="size-4 shrink-0" />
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

  const isHorizontal = variant === "horizontal-rows";

  const renderRailItem = (item: RightRailItemConfig) => {
    const content = (
      <>
        {item.icon}
        {isHorizontal && item.shortLabel && (
          <span>{item.shortLabel}</span>
        )}
        {item.badgeText !== undefined && (
          <span
            data-right-rail-badge={item.id}
            className={`inline-flex items-center justify-center ${
              isHorizontal ? "min-w-[24px] h-[18px] px-1.5 text-[10px]" : "min-w-[38px] h-[22px] px-2 text-[11px]"
            } rounded-full border font-bold leading-none tabular-nums whitespace-nowrap ${item.badgeClass}`}
          >
            {item.badgeText}
          </span>
        )}
      </>
    );

    const buttonClass = isHorizontal
      ? `inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-xl border text-xs font-semibold transition-all duration-150 hover:scale-[1.02] active:scale-95 cursor-pointer disabled:opacity-60 ${item.pillClass}`
      : `flex w-full items-center justify-between gap-2.5 px-3.5 py-2.5 rounded-xl border text-xs font-semibold transition-all duration-150 hover:scale-[1.03] active:scale-95 cursor-pointer disabled:opacity-60 ${item.pillClass}`;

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

        {/* হোভার / ফোকাস ইনফরমেশন টুলটিপ */}
        <div
          role="tooltip"
          data-right-rail-tooltip={item.id}
          className={`pointer-events-none opacity-0 transition-all duration-150 absolute z-50 w-56 rounded-xl border border-[#c4aa82]/70 dark:border-[#b88e58]/45 bg-[#1b1f1d] text-[#f4ede2] dark:bg-[#fbf7f0] dark:text-[#17201c] px-3 py-2 shadow-2xl text-left ${
            isHorizontal
              ? "left-1/2 -translate-x-1/2 bottom-full mb-2 translate-y-1 group-hover:opacity-100 group-hover:translate-y-0 group-focus-within:opacity-100 group-focus-within:translate-y-0"
              : "right-full mr-2.5 top-1/2 -translate-y-1/2 translate-x-1 group-hover:opacity-100 group-hover:translate-x-0 group-focus-within:opacity-100 group-focus-within:translate-x-0"
          }`}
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

  const renderPanel = ({
    railId,
    rowId,
    borderClass,
    titleIcon,
    titleText,
    subtitleText,
    titleColorClass,
    items,
  }: {
    railId: string;
    rowId: string;
    borderClass: string;
    titleIcon: React.ReactNode;
    titleText: string;
    subtitleText: string;
    titleColorClass: string;
    items: RightRailItemConfig[];
  }) => (
    <div
      data-right-rail={railId}
      data-admin-row={isHorizontal ? rowId : undefined}
      className={
        isHorizontal
          ? `relative z-20 flex flex-col md:flex-row md:items-center gap-3 rounded-2xl border ${borderClass} bg-card/95 p-3.5 sm:p-4 shadow-xs transition-colors overflow-visible`
          : `relative z-20 flex flex-col items-stretch gap-2.5 rounded-2xl border ${borderClass} bg-card/95 p-3 shadow-sm backdrop-blur-md transition-colors overflow-visible`
      }
    >
      <div
        className={
          isHorizontal
            ? "flex items-center justify-between md:justify-start gap-2 md:w-[104px] shrink-0 md:pr-3 md:border-r md:border-border/60 pb-2 md:pb-0 border-b md:border-b-0 border-border/60"
            : "flex flex-col items-center gap-0.5 pb-2 border-b border-border/60 text-center"
        }
      >
        <div className={`inline-flex items-center gap-1.5 ${isHorizontal ? "text-xs" : "text-[11px]"} font-bold tracking-wide ${titleColorClass}`}>
          {titleIcon}
          <span>{titleText}</span>
        </div>
        <span
          className={`text-[10px] text-muted-foreground font-medium ${isHorizontal ? "md:hidden" : ""}`}
          title={article?.slug}
        >
          {subtitleText}
        </span>
      </div>

      <div className={isHorizontal ? "flex flex-wrap items-center gap-1.5 sm:gap-2 flex-1 min-w-0 overflow-visible" : "flex flex-col gap-2 overflow-visible"}>
        {items.map(renderRailItem)}
      </div>
    </div>
  );

  return (
    <>
      <div className="space-y-3 overflow-visible">
        {renderPanel({
          railId: "stats",
          rowId: "stats",
          borderClass: "border-border",
          titleIcon: <BarChart3 className={isHorizontal ? "size-4 shrink-0" : "size-3.5 shrink-0"} />,
          titleText: lang === "bn" ? "তথ্য" : "Stats",
          subtitleText: isHorizontal
            ? lang === "bn"
              ? "বিস্তারিত দেখতে ক্লিক করুন"
              : "Click to inspect"
            : lang === "bn"
              ? "হোভার করুন"
              : "Hover info",
          titleColorClass: "text-primary",
          items: statItems,
        })}

        {isAdmin &&
          adminItems.length > 0 &&
          renderPanel({
            railId: "admin",
            rowId: "controls",
            borderClass: "border-[#c4aa82]/70 dark:border-[#b88e58]/40",
            titleIcon: <Shield className={isHorizontal ? "size-4 shrink-0" : "size-3.5 shrink-0"} />,
            titleText: lang === "bn" ? "অ্যাডমিন" : "Admin",
            subtitleText: isHorizontal ? (lang === "bn" ? "দ্রুত নিয়ন্ত্রণ" : "Quick manage") : "কন্ট্রোল",
            titleColorClass: "text-[#8e5a07] dark:text-[#ecd599]",
            items: adminItems,
          })}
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
