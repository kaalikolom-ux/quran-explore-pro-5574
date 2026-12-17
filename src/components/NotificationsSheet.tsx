import React, { useMemo, useState } from "react";
import { Link } from "@tanstack/react-router";
import { getSurahSlugParam } from "@/lib/quranSlugs";
import {
  Bell,
  BookOpen,
  CheckCheck,
  Clock,
  FileText,
  ArrowUpRight,
  RefreshCw,
  Sparkles,
  X,
} from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogTitle,
} from "@/components/ui/dialog";
import { usePrefs } from "@/lib/prefs";
import { useDualSyncStatus } from "@/lib/dualSupportSync";
import {
  formatNotificationTimeLabel,
  isNotificationUnread,
  toBnDigits,
  type NotificationsFeedResponse,
  type SiteNotificationItem,
} from "@/lib/notifications";

interface NotificationsSheetProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  data?: NotificationsFeedResponse | undefined;
  isLoading: boolean;
  isFetching: boolean;
  error?: Error | null | undefined;
  unseenBaselineMs: number;
  readKeys: Set<string>;
  onSelectItem: (item: SiteNotificationItem) => void;
  onRefresh: () => void;
  onMarkAllRead: () => void;
}

type NotificationFilter = "all" | "post" | "translation";

export function NotificationsSheet({
  open,
  onOpenChange,
  data,
  isLoading,
  isFetching,
  error,
  unseenBaselineMs,
  readKeys,
  onSelectItem,
  onRefresh,
  onMarkAllRead,
}: NotificationsSheetProps) {
  const { lang } = usePrefs();
  const syncStatus = useDualSyncStatus();
  const [filter, setFilter] = useState<NotificationFilter>("all");
  const isSyncActive = isFetching || syncStatus.isSyncing;
  const formattedSyncTime = syncStatus.lastSyncedAt
    ? new Date(syncStatus.lastSyncedAt).toLocaleTimeString(
        lang === "bn" ? "bn-BD" : "en-US",
        { hour: "2-digit", minute: "2-digit" }
      )
    : null;
  const syncTooltip = syncStatus.isOnline
    ? formattedSyncTime
      ? lang === "bn"
        ? `অনলাইন সংযুক্ত (সর্বশেষ সিঙ্ক: ${formattedSyncTime}) — সিঙ্ক করতে ক্লিক করুন`
        : `Online Synced (Last: ${formattedSyncTime}) — Click to sync`
      : lang === "bn"
      ? "অনলাইন সিঙ্ক সক্রিয় — সর্বশেষ আপডেট সিঙ্ক করতে ক্লিক করুন"
      : "Online sync active — Click to sync updates"
    : lang === "bn"
    ? "অফলাইন মোড সক্রিয় — সংযোগ পেলে সিঙ্ক হবে"
    : "Offline mode active — Will sync when online";

  const items = data?.items ?? [];

  const filteredItems = useMemo(() => {
    if (filter === "all") return items;
    return items.filter((item) => item.kind === filter);
  }, [items, filter]);

  const counts = useMemo(
    () => ({
      all: items.length,
      post: items.filter((i) => i.kind === "post").length,
      translation: items.filter((i) => i.kind === "translation").length,
    }),
    [items]
  );

  const unseenInView = useMemo(
    () => items.filter((i) => isNotificationUnread(i, unseenBaselineMs, readKeys)).length,
    [items, unseenBaselineMs, readKeys]
  );

  const tabs: Array<{ id: NotificationFilter; labelBn: string; labelEn: string; count: number }> = [
    { id: "all", labelBn: "সবগুলো", labelEn: "All", count: counts.all },
    { id: "post", labelBn: "পোস্ট", labelEn: "Posts", count: counts.post },
    { id: "translation", labelBn: "আয়াত অনুবাদ", labelEn: "Translations", count: counts.translation },
  ];

  const renderItemCard = (item: SiteNotificationItem) => {
    const isAdded = item.action === "added";
    const isUnread = isNotificationUnread(item, unseenBaselineMs, readKeys);
    const title = lang === "bn" ? item.title_bn : item.title_en;
    const subtitle = lang === "bn" ? item.subtitle_bn : item.subtitle_en;
    const badge = lang === "bn" ? item.badge_bn : item.badge_en;
    const preview =
      lang === "bn"
        ? item.preview_bn || item.preview_en
        : item.preview_en || item.preview_bn;
    const timeLabel = formatNotificationTimeLabel(item.timestamp_ms, lang);

    const cardContent = (
      <div
        className={`group rounded-xl border p-3 transition-all cursor-pointer ${
          isUnread
            ? "border-[#b88e58]/50 bg-[#b88e58]/[0.07] dark:bg-[#b88e58]/[0.09] shadow-2xs"
            : "border-border/70 dark:border-white/10 bg-card/70 dark:bg-white/[0.03] hover:border-[#b88e58]/40 hover:bg-secondary/40 dark:hover:bg-white/[0.06]"
        }`}
      >
        <div className="flex items-start gap-2.5">
          {/* ধরন ও অ্যাকশন আইকন */}
          <div
            className={`mt-0.5 flex size-8 shrink-0 items-center justify-center rounded-lg border ${
              isAdded
                ? "border-emerald-500/30 bg-emerald-500/12 text-emerald-700 dark:text-emerald-300"
                : "border-amber-500/35 bg-amber-500/12 text-amber-700 dark:text-[#ecd599]"
            }`}
          >
            {item.kind === "post" ? (
              <FileText className="size-4" />
            ) : (
              <BookOpen className="size-4" />
            )}
          </div>

          <div className="min-w-0 flex-1 space-y-1">
            {/* ব্যাজ ও সময় */}
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-1.5 min-w-0">
                <span
                  className={`inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-[10px] font-bold border ${
                    isAdded
                      ? "border-emerald-500/30 bg-emerald-500/10 text-emerald-700 dark:text-emerald-300"
                      : "border-amber-500/35 bg-amber-500/10 text-amber-700 dark:text-[#ecd599]"
                  }`}
                >
                  {isAdded && <Sparkles className="size-2.5" />}
                  <span>{badge}</span>
                </span>
                {isUnread && (
                  <span className="inline-flex items-center gap-1 rounded-full bg-primary/15 px-1.5 py-0.5 text-[9px] font-bold text-primary">
                    <span className="size-1.5 rounded-full bg-primary" />
                    <span>{lang === "bn" ? "নতুন" : "New"}</span>
                  </span>
                )}
              </div>

              <span className="inline-flex items-center gap-1 text-[10px] text-muted-foreground shrink-0">
                <Clock className="size-2.5 opacity-70" />
                <span>{timeLabel}</span>
              </span>
            </div>

            {/* শিরোনাম */}
            <div className="flex items-start justify-between gap-2">
              <h3 className="text-[13px] sm:text-sm font-bold text-foreground leading-snug line-clamp-2 group-hover:text-primary dark:group-hover:text-[#e0ceba] transition-colors">
                {title}
              </h3>
              <ArrowUpRight className="size-3.5 text-muted-foreground/70 group-hover:text-primary dark:group-hover:text-[#e0ceba] shrink-0 mt-0.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </div>

            {/* সাবটাইটেল / ভার্সন */}
            {subtitle && (
              <p className="text-[11px] font-medium text-muted-foreground line-clamp-1">
                {subtitle}
              </p>
            )}

            {/* প্রিভিউ */}
            {preview && (
              <div className="bg-muted/50 dark:bg-black/40 border border-border/40 dark:border-white/10 rounded-lg px-2.5 py-1.5">
                <p className="text-[11px] leading-relaxed text-foreground/80 line-clamp-2">
                  {preview}
                </p>
              </div>
            )}
          </div>
        </div>
      </div>
    );

    const handleItemClick = () => {
      onSelectItem(item);
      onOpenChange(false);
    };

    if (item.kind === "translation" && item.surah && item.ayah) {
      return (
        <Link
          key={item.id}
          to="/surah/$id/$ayah"
          params={{ id: getSurahSlugParam(Number(item.surah)), ayah: String(item.ayah) }}
          onClick={handleItemClick}
          className="block"
        >
          {cardContent}
        </Link>
      );
    }

    if (item.kind === "post" && item.slug) {
      return (
        <Link
          key={item.id}
          to="/articles/$slug"
          params={{ slug: item.slug }}
          onClick={handleItemClick}
          className="block"
        >
          {cardContent}
        </Link>
      );
    }

    return (
      <a
        key={item.id}
        href={item.href}
        onClick={handleItemClick}
        className="block"
      >
        {cardContent}
      </a>
    );
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent
        hideCloseButton
        data-testid="notifications-sheet-dialog"
        className="w-[calc(100vw-1rem)] max-w-lg max-h-[84dvh] flex flex-col gap-0 p-0 overflow-hidden rounded-2xl border border-border dark:border-white/15 bg-popover dark:bg-[#0a0a0a] text-foreground shadow-2xl"
      >
        {/* হেডার */}
        <div className="flex items-center justify-between gap-2 px-4 py-3 border-b border-border dark:border-white/15 bg-muted/40 dark:bg-white/[0.04] shrink-0">
          <div className="flex items-center gap-2.5 min-w-0">
            <span className="flex size-8.5 items-center justify-center rounded-xl bg-primary/12 text-primary dark:bg-[#b88e58]/15 dark:text-[#e0ceba] border border-primary/20 dark:border-[#b88e58]/30 shrink-0">
              <Bell className="size-4" />
            </span>
            <div className="min-w-0">
              <DialogTitle className="text-sm sm:text-base font-bold text-foreground leading-tight">
                {lang === "bn" ? "নোটিফিকেশন ও আপডেট" : "Notifications & Updates"}
              </DialogTitle>
              <DialogDescription className="text-[11px] text-muted-foreground truncate">
                {lang === "bn"
                  ? formattedSyncTime
                    ? `পোস্ট ও আয়াত অনুবাদ • সিঙ্ক: ${formattedSyncTime}`
                    : "নতুন পোস্ট ও আয়াত অনুবাদ আপডেট"
                  : formattedSyncTime
                  ? `Posts & translations • Synced: ${formattedSyncTime}`
                  : "Latest posts & ayah translations"}
              </DialogDescription>
            </div>
          </div>

          <div className="flex items-center gap-1.5 shrink-0">
            {unseenInView > 0 && (
              <button
                type="button"
                onClick={onMarkAllRead}
                title={lang === "bn" ? "সব পঠিত চিহ্নিত করুন" : "Mark all as read"}
                className="inline-flex items-center gap-1 rounded-lg border border-border dark:border-white/15 bg-background/70 dark:bg-white/5 hover:bg-secondary px-2 py-1 text-[10px] font-semibold text-foreground cursor-pointer transition-colors"
              >
                <CheckCheck className="size-3 text-emerald-600 dark:text-emerald-400" />
                <span className="hidden xs:inline">{lang === "bn" ? "পঠিত" : "Read"}</span>
              </button>
            )}
            <button
              type="button"
              onClick={onRefresh}
              disabled={isSyncActive}
              data-testid="notifications-sync-button"
              title={syncTooltip}
              aria-label={lang === "bn" ? "আপডেট সিঙ্ক করুন" : "Sync updates"}
              className={`relative flex size-8.5 items-center justify-center rounded-xl border transition-all cursor-pointer active:scale-95 shrink-0 ${
                isSyncActive
                  ? "border-[#b88e58]/60 bg-[#b88e58]/15 text-[#0f5c4d] dark:text-[#e0ceba]"
                  : "border-primary/30 dark:border-[#b88e58]/40 bg-primary/10 dark:bg-[#b88e58]/15 hover:bg-primary/20 dark:hover:bg-[#b88e58]/25 text-primary dark:text-[#e0ceba] shadow-2xs"
              }`}
            >
              <RefreshCw
                className={`size-4 transition-transform ${
                  isSyncActive ? "animate-spin text-primary dark:text-[#b88e58]" : "hover:rotate-45"
                }`}
              />
              <span
                data-testid="notifications-sync-status-dot"
                className="absolute top-1 right-1 flex size-2 pointer-events-none"
              >
                {isSyncActive && (
                  <span className="absolute inline-flex size-full rounded-full opacity-75 animate-ping bg-[#b88e58]" />
                )}
                <span
                  className={`relative inline-flex size-2 rounded-full ring-1 ring-background dark:ring-[#0a0a0a] ${
                    syncStatus.isOnline ? "bg-emerald-500 dark:bg-[#b88e58]" : "bg-amber-500"
                  }`}
                />
              </span>
            </button>
            <button
              type="button"
              onClick={() => onOpenChange(false)}
              title={lang === "bn" ? "বন্ধ করুন" : "Close"}
              aria-label={lang === "bn" ? "বন্ধ করুন" : "Close"}
              className="flex size-8 items-center justify-center rounded-lg text-muted-foreground hover:text-foreground hover:bg-secondary/70 transition-colors cursor-pointer"
            >
              <X className="size-4" />
            </button>
          </div>
        </div>

        {/* ফিল্টার ট্যাব */}
        <div className="flex items-center gap-1.5 px-4 py-2.5 border-b border-border/70 dark:border-white/10 bg-background/60 dark:bg-black/40 shrink-0 overflow-x-auto">
          {tabs.map((tab) => {
            const active = filter === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setFilter(tab.id)}
                className={`inline-flex items-center gap-1.5 rounded-xl px-3 py-1.5 text-xs font-semibold transition-all cursor-pointer whitespace-nowrap ${
                  active
                    ? "golden-active font-bold shadow-xs"
                    : "border border-border/70 dark:border-white/10 bg-muted/40 dark:bg-white/[0.04] text-muted-foreground hover:text-foreground hover:bg-secondary/70"
                }`}
              >
                <span>{lang === "bn" ? tab.labelBn : tab.labelEn}</span>
                <span
                  className={`rounded-full px-1.5 py-0.2 text-[10px] font-mono font-bold ${
                    active
                      ? "bg-white/20 text-current"
                      : "bg-background/80 dark:bg-white/10 text-foreground/80"
                  }`}
                >
                  {lang === "bn" ? toBnDigits(tab.count) : tab.count}
                </span>
              </button>
            );
          })}
        </div>

        {/* তালিকা */}
        <div className="flex-1 overflow-y-auto p-3 sm:p-4 space-y-2.5 overscroll-contain">
          {isLoading && items.length === 0 ? (
            <div className="space-y-2.5 py-2">
              {[0, 1, 2, 3].map((idx) => (
                <div
                  key={idx}
                  className="h-20 rounded-xl border border-border/50 dark:border-white/10 bg-muted/40 dark:bg-white/[0.04] animate-pulse"
                />
              ))}
            </div>
          ) : error && items.length === 0 ? (
            <div className="py-10 text-center space-y-2.5">
              <p className="text-xs sm:text-sm text-muted-foreground">
                {lang === "bn"
                  ? "নোটিফিকেশন তালিকা লোড করা যায়নি।"
                  : "Failed to load notifications."}
              </p>
              <button
                type="button"
                onClick={onRefresh}
                className="inline-flex items-center gap-1.5 rounded-xl bg-primary px-3.5 py-1.5 text-xs font-semibold text-primary-foreground cursor-pointer hover:bg-primary/90"
              >
                <RefreshCw className="size-3.5" />
                <span>{lang === "bn" ? "আবার চেষ্টা করুন" : "Try Again"}</span>
              </button>
            </div>
          ) : filteredItems.length === 0 ? (
            <div className="py-12 text-center space-y-2">
              <Bell className="size-8 mx-auto text-muted-foreground/50" />
              <p className="text-xs sm:text-sm font-medium text-muted-foreground">
                {lang === "bn"
                  ? "এই বিভাগে এখনও কোনো আপডেট নেই।"
                  : "No updates found in this category yet."}
              </p>
            </div>
          ) : (
            filteredItems.map(renderItemCard)
          )}
        </div>
      </DialogContent>
    </Dialog>
  );
}
