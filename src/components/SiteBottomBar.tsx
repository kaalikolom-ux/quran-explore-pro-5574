import { Link, useRouterState, useNavigate } from "@tanstack/react-router";
import React, { useEffect, useState } from "react";
import {
  Home,
  FileText,
  BookA,
  PenTool,
  Bookmark,
  Settings,
  Mail,
  Menu,
  X,
  LogIn,
  LogOut,
  Bell,
  CircleUserRound,
  LayoutGrid,
  Compass,
  Download,
  ChevronRight,
  Layers,
  Flame,
  Eye,
  ChevronDown,
  Zap,
  Sliders,
} from "lucide-react";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { usePrefs } from "@/lib/prefs";
import { useIsAdmin, signOutFast, useSession } from "@/lib/auth";
import { toast } from "sonner";
import { useCategories, useMenuItems } from "@/lib/menu";
import { useFeaturedArticles } from "@/lib/featuredArticles";
import { formatNumberBn } from "@/lib/visitorTracker";
import { ARTICLE_TOPICS } from "@/lib/articleTopics";
import { scrollToHero, scheduleOnFirstInteractionOrIdle } from "@/lib/utils";
import {
  countUnreadNotifications,
  fetchSiteNotifications,
  getStoredNotificationsLastSeenMs,
  NOTIFICATIONS_SEEN_EVENT,
  NOTIFICATIONS_UPDATED_EVENT,
  setStoredNotificationsLastSeenMs,
  toBnDigits,
} from "@/lib/notifications";

const LazyNotificationsSheet = React.lazy(() =>
  import("@/components/NotificationsSheet").then((m) => ({
    default: m.NotificationsSheet,
  }))
);

export function SiteBottomBar() {
  const { lang } = usePrefs();
  const { isAdmin } = useIsAdmin();
  const categoriesQuery = useCategories();
  const headerMenuQuery = useMenuItems("header");
  const menuCategories = (categoriesQuery.data || []).filter((c: any) => Boolean(c.show_in_menu));
  const customMenuItems = headerMenuQuery.data || [];
  const { data: featuredArticles = [] } = useFeaturedArticles();
  const [featuredAccordionOpen, setFeaturedAccordionOpen] = useState(false);
  const [topicsAccordionOpen, setTopicsAccordionOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [notifOpen, setNotifOpen] = useState(false);
  const [notifReady, setNotifReady] = useState(false);
  const [isManualSyncing, setIsManualSyncing] = useState(false);
  const isSyncingFromDrawerRef = React.useRef(false);
  const [lastSeenMs, setLastSeenMs] = useState<number>(0);
  const [openSessionBaselineMs, setOpenSessionBaselineMs] = useState<number>(0);
  const { user } = useSession();
  const routerState = useRouterState();
  const navigate = useNavigate();
  const queryClient = useQueryClient();
  const currentPath = routerState.location.pathname;

  useEffect(() => {
    setLastSeenMs(getStoredNotificationsLastSeenMs());
    const cleanupIdle = scheduleOnFirstInteractionOrIdle(() => setNotifReady(true), 30000);
    const syncSeen = () => setLastSeenMs(getStoredNotificationsLastSeenMs());
    window.addEventListener(NOTIFICATIONS_SEEN_EVENT, syncSeen);
    return () => {
      cleanupIdle();
      window.removeEventListener(NOTIFICATIONS_SEEN_EVENT, syncSeen);
    };
  }, []);

  const notificationsQuery = useQuery({
    queryKey: ["site-notifications", 35],
    queryFn: () => fetchSiteNotifications(35, false),
    enabled: notifReady || notifOpen,
    staleTime: 60 * 1000,
    refetchOnWindowFocus: false,
  });

  useEffect(() => {
    const handleContentUpdated = () => {
      if (isSyncingFromDrawerRef.current) return;
      setNotifReady(true);
      void queryClient.fetchQuery({
        queryKey: ["site-notifications", 35],
        queryFn: () => fetchSiteNotifications(35, true),
      });
    };
    window.addEventListener("quran:verses-synced", handleContentUpdated);
    window.addEventListener("quran:articles-synced", handleContentUpdated);
    window.addEventListener(NOTIFICATIONS_UPDATED_EVENT, handleContentUpdated);
    return () => {
      window.removeEventListener("quran:verses-synced", handleContentUpdated);
      window.removeEventListener("quran:articles-synced", handleContentUpdated);
      window.removeEventListener(NOTIFICATIONS_UPDATED_EVENT, handleContentUpdated);
    };
  }, [queryClient]);

  useEffect(() => {
    if (!notifOpen) return;
    const latestMs = notificationsQuery.data?.latest_ms || 0;
    if (latestMs > 0) {
      const current = getStoredNotificationsLastSeenMs();
      if (latestMs > current) {
        setStoredNotificationsLastSeenMs(latestMs);
        setLastSeenMs(latestMs);
      }
    }
  }, [notifOpen, notificationsQuery.data?.latest_ms]);

  const unreadNotificationsCount = countUnreadNotifications(
    notificationsQuery.data?.items ?? [],
    lastSeenMs
  );

  const handleOpenNotifications = () => {
    const currentSeen = getStoredNotificationsLastSeenMs();
    const items = notificationsQuery.data?.items ?? [];
    const latestMs = notificationsQuery.data?.latest_ms || 0;
    const fallbackBaseline =
      items.length > 0 ? Math.max(0, Date.now() - 30 * 24 * 60 * 60 * 1000) : 0;
    setOpenSessionBaselineMs(currentSeen > 0 ? currentSeen : fallbackBaseline);
    setNotifReady(true);
    setNotifOpen(true);
    if (latestMs > 0) {
      setStoredNotificationsLastSeenMs(latestMs);
      setLastSeenMs(Math.max(currentSeen, latestMs));
    }
  };

  const handleRefreshNotifications = async () => {
    if (isManualSyncing) return;
    if (typeof navigator !== "undefined" && !navigator.onLine) {
      toast.warning(
        lang === "bn"
          ? "অফলাইন মোড সক্রিয় — ইন্টারনেট সংযোগ পেলে সিঙ্ক হবে"
          : "Offline mode active — will sync when online"
      );
      return;
    }

    setIsManualSyncing(true);
    isSyncingFromDrawerRef.current = true;
    const syncTask = (async () => {
      const freshPromise = queryClient
        .fetchQuery({
          queryKey: ["site-notifications", 35],
          queryFn: () => fetchSiteNotifications(35, true),
          staleTime: 0,
        })
        .then((freshData) => {
          const currentSeen = getStoredNotificationsLastSeenMs();
          if (freshData?.latest_ms > currentSeen && notifOpen) {
            setStoredNotificationsLastSeenMs(freshData.latest_ms);
            setLastSeenMs(freshData.latest_ms);
          }
          return freshData;
        });

      const dualSyncPromise = import("@/lib/dualSupportSync")
        .then(({ performDualSync }) => performDualSync(queryClient))
        .catch(() => false);

      const [freshData] = await Promise.all([freshPromise, dualSyncPromise]);
      return freshData;
    })();

    try {
      await toast.promise(syncTask, {
        loading:
          lang === "bn"
            ? "নোটিফিকেশন, আর্টিকেল ও অনুবাদ সিঙ্ক হচ্ছে..."
            : "Syncing notifications, articles & translations...",
        success:
          lang === "bn"
            ? "সর্বশেষ নোটিফিকেশন, আর্টিকেল ও অনুবাদ সিঙ্ক সম্পন্ন হয়েছে!"
            : "Notifications, articles & translations synced!",
        error:
          lang === "bn"
            ? "সিঙ্ক করতে সমস্যা হয়েছে — আবার চেষ্টা করুন"
            : "Sync failed — please try again",
      });
    } catch {
      // toast.promise handles error state cleanly
    } finally {
      isSyncingFromDrawerRef.current = false;
      setIsManualSyncing(false);
    }
  };

  const handleMarkAllNotificationsRead = () => {
    const latestMs = notificationsQuery.data?.latest_ms || Date.now();
    setStoredNotificationsLastSeenMs(latestMs);
    setLastSeenMs(latestMs);
    setOpenSessionBaselineMs(latestMs);
  };

  // Global custom event listeners to toggle/open/close menu from anywhere
  useEffect(() => {
    const handleToggle = () => setMobileOpen((prev) => !prev);
    const handleOpen = () => setMobileOpen(true);
    const handleClose = () => setMobileOpen(false);

    window.addEventListener("toggle-mobile-menu", handleToggle);
    window.addEventListener("open-mobile-menu", handleOpen);
    window.addEventListener("close-mobile-menu", handleClose);

    return () => {
      window.removeEventListener("toggle-mobile-menu", handleToggle);
      window.removeEventListener("open-mobile-menu", handleOpen);
      window.removeEventListener("close-mobile-menu", handleClose);
    };
  }, []);

  // Prevent background scroll when mobile drawer is open
  useEffect(() => {
    if (mobileOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  const handleLogout = async () => {
    await signOutFast(queryClient);
    toast.success(lang === "bn" ? "লগআউট সফল হয়েছে" : "Logged out successfully");
    navigate({ to: "/" });
  };

  const navItems = [
    { to: "/", label: lang === "bn" ? "হোম" : "Home", icon: Home },
    { to: "/photocard", search: { mode: "lite" }, label: lang === "bn" ? "সহজ ফটোকার্ড (Lite)" : "Lite Photo Card", icon: Zap },
    { to: "/photocard", search: { mode: "pro" }, label: lang === "bn" ? "প্রো ফটোকার্ড (Studio)" : "Pro Photo Card", icon: Sliders },
    { to: "/lexicon", label: lang === "bn" ? "অভিধান" : "Lexicon", icon: BookA },
    { to: "/articles", label: lang === "bn" ? "আর্টিকেল" : "Articles", icon: FileText },
    { to: "/authors", label: lang === "bn" ? "লেখকবৃন্দ" : "Authors", icon: PenTool },
    { to: "/bookmarks", label: lang === "bn" ? "বুকমার্ক" : "Bookmarks", icon: Bookmark },
    ...(user
      ? [
          {
            to: "/profile",
            label: lang === "bn" ? "আমার প্রোফাইল" : "My Profile",
            icon: CircleUserRound,
          },
        ]
      : []),
    ...(user && isAdmin
      ? [
          {
            to: "/admin",
            search: { tab: "settings-reading" },
            label:
              lang === "bn"
                ? "পঠন ও প্রদর্শন লেয়ার কন্ট্রোল"
                : "Reading & Display Layers",
            icon: Layers,
          },
          {
            to: "/admin",
            search: { tab: "dashboard" },
            label: lang === "bn" ? "অ্যাডমিন ড্যাশবোর্ড" : "Admin Dashboard",
            icon: LayoutGrid,
          },
        ]
      : []),
    { to: "/download", label: lang === "bn" ? "অ্যাপ ডাউনলোড" : "Download App", icon: Download },
    { to: "/readme", label: lang === "bn" ? "অন্বেষা" : "Onnesha", icon: Compass },
    { to: "/contact", label: lang === "bn" ? "যোগাযোগ" : "Contact", icon: Mail },
  ];

  return (
    <>
      {/* ========================================================================= */}
      {/* মোবাইল ও সকল পেজের সার্বজনীন বটম নেভিগেশন বার (Bottom Bar) */}
      {/* ৫টি কলাম: ১. নোটিফিকেশন (খুব বামে), ২. পঠন ও প্রদর্শন লেয়ার কন্ট্রোল/সেটিংস, ৩. হোম (মাঝে), ৪. লেখকবৃন্দ, ৫. হ্যামবার্গার মেনু */}
      {/* কোনো টেক্সট ছাড়া শুধু আইকন এবং সকল ক্ষেত্রে অ্যাক্টিভ স্টেট ও টুলটিপ */}
      {/* ========================================================================= */}
      <nav
        aria-label="Universal Mobile Bottom Navigation"
        className="lg:hidden fixed bottom-0 left-0 right-0 z-40 h-14 bg-black backdrop-blur-md border-t border-white/15 text-[#e0ceba] flex items-center justify-around px-2 safe-area-bottom shadow-lg select-none"
      >
        <div className="w-full max-w-md sm:max-w-lg mx-auto flex items-center justify-around">
          {/* ১. নোটিফিকেশন ও আপডেট তালিকা */}
          <button
            type="button"
            onClick={handleOpenNotifications}
            title={lang === "bn" ? "নোটিফিকেশন ও আপডেট" : "Notifications & Updates"}
            aria-label={lang === "bn" ? "নোটিফিকেশন ও আপডেট" : "Notifications & Updates"}
            aria-expanded={notifOpen}
            data-testid="bottom-bar-notifications-button"
            className={`relative flex size-11 items-center justify-center rounded-xl transition-all cursor-pointer active:scale-95 group ${
              notifOpen
                ? "golden-active font-bold shadow-xs"
                : "golden-hover text-[#e0ceba]"
            }`}
          >
            <Bell className="size-5" />
            {unreadNotificationsCount > 0 && (
              <span
                data-testid="bottom-bar-notifications-badge"
                className="absolute top-1.5 right-1.5 min-w-4 h-4 px-1 inline-flex items-center justify-center rounded-full bg-[#b88e58] text-black text-[9px] font-bold leading-none ring-2 ring-black pointer-events-none"
              >
                {unreadNotificationsCount > 9
                  ? lang === "bn"
                    ? "৯+"
                    : "9+"
                  : lang === "bn"
                  ? toBnDigits(unreadNotificationsCount)
                  : unreadNotificationsCount}
              </span>
            )}
            <span className="sr-only">
              {lang === "bn" ? "নোটিফিকেশন ও আপডেট" : "Notifications & Updates"}
            </span>
          </button>

          {/* ২. পঠন ও প্রদর্শন লেয়ার কন্ট্রোল (এডমিন) / সেটিংস */}
          {user && isAdmin ? (
            <Link
              to="/admin"
              search={{ tab: "settings-reading" } as any}
              title={
                lang === "bn"
                  ? "পঠন ও প্রদর্শন লেয়ার কন্ট্রোল (Reading & Display Layers)"
                  : "Reading & Display Layers Control"
              }
              aria-label={
                lang === "bn"
                  ? "পঠন ও প্রদর্শন লেয়ার কন্ট্রোল (Reading & Display Layers)"
                  : "Reading & Display Layers Control"
              }
              className={`flex size-11 items-center justify-center rounded-xl transition-all cursor-pointer active:scale-95 group ${
                currentPath.startsWith("/admin")
                  ? "golden-active font-bold shadow-xs"
                  : "golden-hover text-[#e0ceba]"
              }`}
            >
              <Layers className="size-5" />
              <span className="sr-only">{lang === "bn" ? "লেয়ার কন্ট্রোল" : "Display Layers"}</span>
            </Link>
          ) : (
            <Link
              to="/settings"
              title={lang === "bn" ? "সেটিংস" : "Settings"}
              aria-label={lang === "bn" ? "সেটিংস" : "Settings"}
              className={`flex size-11 items-center justify-center rounded-xl transition-all cursor-pointer active:scale-95 group ${
                currentPath === "/settings"
                  ? "golden-active font-bold shadow-xs"
                  : "golden-hover text-[#e0ceba]"
              }`}
            >
              <Settings className="size-5" />
              <span className="sr-only">{lang === "bn" ? "সেটিংস" : "Settings"}</span>
            </Link>
          )}

          {/* ৩. হোম (Home) */}
          <Link
            to="/"
            resetScroll={true}
            title={lang === "bn" ? "হোম" : "Home"}
            aria-label={lang === "bn" ? "হোম" : "Home"}
            onClick={(e) => {
              if (currentPath === "/") {
                e.preventDefault();
                scrollToHero();
              }
            }}
            className={`flex size-11 items-center justify-center rounded-xl transition-all cursor-pointer active:scale-95 group ${
              currentPath === "/"
                ? "golden-active font-bold shadow-xs"
                : "golden-hover text-[#e0ceba]"
            }`}
          >
            <Home className="size-5" />
            <span className="sr-only">{lang === "bn" ? "হোম" : "Home"}</span>
          </Link>

          {/* ৪. লেখকবৃন্দ (Authors) */}
          <Link
            to="/authors"
            title={lang === "bn" ? "লেখকবৃন্দ" : "Authors"}
            aria-label={lang === "bn" ? "লেখকবৃন্দ" : "Authors"}
            className={`flex size-11 items-center justify-center rounded-xl transition-all cursor-pointer active:scale-95 group ${
              currentPath.startsWith("/authors")
                ? "golden-active font-bold shadow-xs"
                : "golden-hover text-[#e0ceba]"
            }`}
          >
            <PenTool className="size-5" />
            <span className="sr-only">{lang === "bn" ? "লেখকবৃন্দ" : "Authors"}</span>
          </Link>

          {/* ৫. Hamburger Menu */}
          <button
            type="button"
            onClick={() => setMobileOpen(!mobileOpen)}
            title={lang === "bn" ? "মেনু (☰)" : "Menu (☰)"}
            aria-label={lang === "bn" ? "মেনু (☰)" : "Menu (☰)"}
            className={`flex size-11 items-center justify-center rounded-xl transition-all cursor-pointer active:scale-95 group ${
              mobileOpen
                ? "golden-active font-bold shadow-xs"
                : "golden-hover text-[#e0ceba]"
            }`}
          >
            {mobileOpen ? <X className="size-5" /> : <Menu className="size-5" />}
          </button>
        </div>
      </nav>

      {mobileOpen && (
        <div className="fixed inset-0 z-50 flex justify-end">
          <div
            className="fixed inset-0 bg-black/60 backdrop-blur-xs transition-opacity animate-in fade-in duration-200"
            onClick={() => setMobileOpen(false)}
            aria-hidden="true"
          />

          <div className="relative w-full max-w-[280px] sm:max-w-xs h-full bg-popover dark:bg-black text-popover-foreground border-l border-border dark:border-white/15 shadow-2xl flex flex-col z-10 animate-in slide-in-from-right duration-200">
            {/* ড্রয়ার হেডার */}
            <div className="flex items-center justify-between px-4 py-3.5 border-b border-border dark:border-white/15 bg-muted/40 dark:bg-white/5">
              <span className="text-sm font-bold text-foreground">
                {lang === "bn" ? "মেনু" : "Menu"}
              </span>
              <button
                type="button"
                onClick={() => setMobileOpen(false)}
                className="p-1 text-muted-foreground hover:text-foreground transition-colors cursor-pointer"
                aria-label={lang === "bn" ? "বন্ধ করুন" : "Close"}
              >
                <X className="size-5" />
              </button>
            </div>

            {/* মেন্যু লিঙ্কসমূহ */}
            <div className="flex-1 overflow-y-auto p-2.5 space-y-0.5">
              {navItems.map((item: any) => {
                const Icon = item.icon;
                const searchTab = (routerState.location.search as any)?.tab;
                const isActive = item.search?.tab
                  ? currentPath === item.to && searchTab === item.search.tab
                  : currentPath === item.to || (item.to !== "/" && currentPath.startsWith(item.to));
                const isHome = item.to === "/";

                if (item.external) {
                  return (
                    <a
                      key={item.to}
                      href={item.to}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={() => setMobileOpen(false)}
                      className="group flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-all cursor-pointer text-foreground/90 hover:bg-[#b88e58] hover:text-black hover:font-bold [&:hover>svg]:text-black"
                    >
                      <Icon className="size-4 shrink-0 transition-colors text-muted-foreground group-hover:text-black" />
                      <span className="group-hover:text-black group-hover:font-bold">{item.label}</span>
                    </a>
                  );
                }

                return (
                  <React.Fragment key={item.to + (item.search?.tab || "") + item.label}>
                    <Link
                      to={item.to}
                      resetScroll={isHome ? true : undefined}
                      search={item.search}
                      onClick={(e) => {
                        setMobileOpen(false);
                        if (isHome && currentPath === "/") {
                          e.preventDefault();
                          setTimeout(() => {
                            scrollToHero();
                          }, 50);
                        }
                      }}
                      className={`group flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-all cursor-pointer ${
                        isActive
                          ? "golden-active font-bold shadow-xs"
                          : "golden-hover text-foreground/90"
                      }`}
                    >
                      <Icon className={`size-4 shrink-0 transition-colors ${isActive ? "" : "text-muted-foreground"}`} />
                      <span className={isActive ? "font-bold" : "group-hover:font-bold"}>{item.label}</span>
                    </Link>

                    {/* অভিধান সাব-মেনু: মূল অভিধান ও শব্দকোষ বিশ্লেষণ */}
                    {item.to === "/lexicon" && (
                      <div className="pl-4 space-y-1 my-1.5 border-l-2 border-[#b88e58]/30 ml-5">
                        <Link
                          to="/lexicon"
                          onClick={() => setMobileOpen(false)}
                          className="group flex items-center justify-between px-3 py-1.5 rounded-lg text-xs text-muted-foreground hover:bg-[#b88e58] hover:text-black hover:font-bold transition-colors"
                        >
                          <span className="group-hover:text-black font-medium">
                            {lang === "bn" ? "কুরআনিক অভিধান (Lexicon)" : "Quranic Lexicon"}
                          </span>
                          <ChevronRight className="size-3 opacity-40 group-hover:text-black group-hover:opacity-100" />
                        </Link>
                        <Link
                          to="/lexicon/most-common-words"
                          onClick={() => setMobileOpen(false)}
                          className="group flex items-center justify-between px-3 py-1.5 rounded-lg text-xs text-muted-foreground hover:bg-[#b88e58] hover:text-black hover:font-bold transition-colors"
                        >
                          <span className="group-hover:text-black font-medium">
                            {lang === "bn" ? "শব্দকোষ ও বিশ্লেষণ (সর্বাধিক ব্যবহৃত শব্দ)" : "Most Common Words"}
                          </span>
                          <ChevronRight className="size-3 opacity-40 group-hover:text-black group-hover:opacity-100" />
                        </Link>
                      </div>
                    )}

                    {/* ফিচার্ড পোস্ট (সর্বাধিক পঠিত ১৫টি) ও ক্যাটাগরিসমূহ */}
                    {item.to === "/articles" && (
                      <div className="pl-4 space-y-1.5 my-1.5 border-l-2 border-[#b88e58]/30 ml-5">
                        {/* বিষয়ভিত্তিক গবেষণা (৯টি বিষয়) অ্যাকর্ডিয়ন */}
                        <div className="rounded-xl border border-primary/25 bg-primary/5 p-1">
                          <button
                            type="button"
                            onClick={() => setTopicsAccordionOpen(!topicsAccordionOpen)}
                            className="group w-full flex items-center justify-between px-2 py-1.5 text-xs font-semibold text-foreground hover:bg-[#b88e58] hover:text-black rounded-lg transition-colors cursor-pointer"
                          >
                            <div className="flex items-center gap-1.5">
                              <Layers className="size-3.5 text-primary group-hover:text-black" />
                              <span className="group-hover:text-black font-semibold">{lang === "bn" ? "বিষয়ভিত্তিক গবেষণা" : "By Topics"}</span>
                              <span className="text-[10px] font-mono px-1 py-0.5 rounded bg-primary/20 text-primary group-hover:bg-black/20 group-hover:text-black font-bold leading-none">
                                ৯
                              </span>
                            </div>
                            <ChevronDown
                              className={`size-3.5 text-muted-foreground group-hover:text-black transition-transform duration-200 ${
                                topicsAccordionOpen ? "rotate-180" : ""
                              }`}
                            />
                          </button>

                          {topicsAccordionOpen && (
                            <div className="mt-1 space-y-0.5 max-h-60 overflow-y-auto pr-1 border-t border-primary/15 pt-1">
                              <Link
                                to="/articles/topics"
                                onClick={() => setMobileOpen(false)}
                                className="group flex items-center justify-between p-1.5 rounded-lg bg-[#b88e58]/20 text-[11px] font-bold text-foreground hover:bg-[#b88e58] hover:text-black transition-colors mb-1"
                              >
                                <span className="group-hover:text-black font-bold">{lang === "bn" ? "সকল বিষয় বিস্তারিত দেখুন →" : "View All Topics →"}</span>
                                <ChevronRight className="size-3 group-hover:text-black" />
                              </Link>
                              {ARTICLE_TOPICS.map((topic) => (
                                <Link
                                  key={topic.slug}
                                  to="/articles"
                                  search={{ topic: topic.slug }}
                                  onClick={() => setMobileOpen(false)}
                                  className="group flex items-center justify-between p-1.5 rounded-lg hover:bg-[#b88e58] hover:text-black text-[11px] transition-colors"
                                >
                                  <span className="truncate flex-1 font-medium text-foreground group-hover:text-black group-hover:font-semibold">
                                    {lang === "en" && topic.name_en ? topic.name_en : topic.name_bn}
                                  </span>
                                  <ChevronRight className="size-3 text-muted-foreground/60 shrink-0 group-hover:text-black" />
                                </Link>
                              ))}
                            </div>
                          )}
                        </div>

                        {/* ফিচার্ড পোস্ট অ্যাকর্ডিয়ন */}
                        <div className="rounded-xl border border-amber-500/25 bg-amber-500/5 p-1">
                          <button
                            type="button"
                            onClick={() => setFeaturedAccordionOpen(!featuredAccordionOpen)}
                            className="group w-full flex items-center justify-between px-2 py-1.5 text-xs font-semibold text-foreground hover:bg-[#b88e58] hover:text-black rounded-lg transition-colors cursor-pointer"
                          >
                            <div className="flex items-center gap-1.5">
                              <Flame className="size-3.5 text-amber-500 fill-amber-500/20 group-hover:text-black" />
                              <span className="group-hover:text-black font-semibold">{lang === "bn" ? "ফিচার্ড পোস্ট (সর্বাধিক পঠিত)" : "Featured Posts (Top 15)"}</span>
                              <span className="text-[10px] font-mono px-1 py-0.5 rounded bg-amber-500/20 text-amber-600 dark:text-amber-400 group-hover:bg-black/20 group-hover:text-black font-bold leading-none">
                                ১৫
                              </span>
                            </div>
                            <ChevronDown
                              className={`size-3.5 text-muted-foreground group-hover:text-black transition-transform duration-200 ${
                                featuredAccordionOpen ? "rotate-180" : ""
                              }`}
                            />
                          </button>

                          {featuredAccordionOpen && (
                            <div className="mt-1 space-y-0.5 max-h-60 overflow-y-auto pr-1 border-t border-amber-500/15 pt-1">
                              {featuredArticles.map((art, idx) => {
                                const rank = idx + 1;
                                return (
                                  <Link
                                    key={art.slug}
                                    to="/articles/$slug"
                                    params={{ slug: art.slug }}
                                    onClick={() => setMobileOpen(false)}
                                    className="group flex items-center gap-2 p-1.5 rounded-lg hover:bg-[#b88e58] hover:text-black text-[11px] transition-colors"
                                  >
                                    <span
                                      className={`size-4.5 rounded text-[10px] font-bold flex items-center justify-center shrink-0 ${
                                        rank === 1
                                          ? "bg-amber-500/20 text-amber-600 dark:text-amber-400 font-bold group-hover:bg-black/20 group-hover:text-black"
                                          : rank === 2
                                          ? "bg-slate-400/20 text-slate-700 dark:text-slate-300 font-bold group-hover:bg-black/20 group-hover:text-black"
                                          : rank === 3
                                          ? "bg-amber-700/20 text-amber-800 dark:text-amber-500 font-bold group-hover:bg-black/20 group-hover:text-black"
                                          : "bg-muted text-muted-foreground group-hover:bg-black/20 group-hover:text-black"
                                      }`}
                                    >
                                      {lang === "bn" ? formatNumberBn(rank) : rank}
                                    </span>
                                    <span className="truncate flex-1 font-medium text-foreground group-hover:text-black group-hover:font-semibold">
                                      {lang === "en" && art.title_en ? art.title_en : art.title_bn}
                                    </span>
                                    {art.views > 0 && (
                                      <span className="text-[9px] text-muted-foreground font-mono shrink-0 flex items-center gap-0.5 group-hover:text-black">
                                        <Eye className="size-2.5 opacity-70 group-hover:text-black" />
                                        <span>{lang === "bn" ? formatNumberBn(art.views) : art.views}</span>
                                      </span>
                                    )}
                                  </Link>
                                );
                              })}
                            </div>
                          )}
                        </div>

                        {/* ক্যাটাগরিসমূহ */}
                        {menuCategories.map((c: any) => (
                          <Link
                            key={c.id || c.slug}
                            to="/articles"
                            search={{ category: c.slug }}
                            rel="nofollow"
                            onClick={() => setMobileOpen(false)}
                            className="group flex items-center justify-between px-3 py-1.5 rounded-lg text-xs text-muted-foreground hover:bg-[#b88e58] hover:text-black hover:font-bold transition-colors"
                          >
                            <span className="group-hover:text-black">{lang === "en" && c.name_en ? c.name_en : c.name_bn}</span>
                            <ChevronRight className="size-3 opacity-40 group-hover:text-black group-hover:opacity-100" />
                          </Link>
                        ))}
                      </div>
                    )}
                  </React.Fragment>
                );
              })}

              {/* কাস্টম হেডার মেনু আইটেমসমূহ */}
              {customMenuItems.map((m: any) => (
                <a
                  key={m.id}
                  href={m.href}
                  onClick={() => setMobileOpen(false)}
                  className="group flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium text-foreground/90 hover:bg-[#b88e58] hover:text-black hover:font-bold transition-all [&:hover>svg]:text-black"
                >
                  <Layers className="size-4 shrink-0 text-muted-foreground group-hover:text-black" />
                  <span className="group-hover:text-black">{lang === "en" && m.label_en ? m.label_en : m.label_bn}</span>
                </a>
              ))}
            </div>

            {/* ড্রয়ার ফুটার: Login / Logout */}
            <div className="p-3 border-t border-border bg-muted/20">
              {user ? (
                <div className="space-y-2">
                  <div className="px-1 text-[11px] text-muted-foreground truncate">
                    {user.email}
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      setMobileOpen(false);
                      handleLogout();
                    }}
                    className="w-full flex items-center justify-center gap-2 py-2 px-3 rounded-xl text-xs font-semibold text-destructive hover:bg-destructive/10 border border-destructive/20 transition-colors cursor-pointer"
                  >
                    <LogOut className="size-4" />
                    <span>{lang === "bn" ? "লগআউট" : "Logout"}</span>
                  </button>
                </div>
              ) : (
                <Link
                  to="/auth"
                  onClick={() => setMobileOpen(false)}
                  className="w-full flex items-center justify-center gap-2 py-2.5 px-4 rounded-xl text-xs font-semibold bg-primary text-primary-foreground hover:bg-primary/90 transition-colors shadow-xs"
                >
                  <LogIn className="size-4" />
                  <span>{lang === "bn" ? "লগইন করুন" : "Login"}</span>
                </Link>
              )}
            </div>
          </div>
        </div>
      )}
      {notifOpen && (
        <React.Suspense fallback={null}>
          <LazyNotificationsSheet
            open={notifOpen}
            onOpenChange={setNotifOpen}
            data={notificationsQuery.data}
            isLoading={notificationsQuery.isLoading}
            isFetching={notificationsQuery.isFetching || isManualSyncing}
            error={notificationsQuery.error instanceof Error ? notificationsQuery.error : null}
            unseenBaselineMs={openSessionBaselineMs}
            onRefresh={handleRefreshNotifications}
            onMarkAllRead={handleMarkAllNotificationsRead}
          />
        </React.Suspense>
      )}
    </>
  );
}
