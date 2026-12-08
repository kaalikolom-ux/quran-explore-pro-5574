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
  Gauge,
  Languages, 
  Search,
  Moon,
  Sun,
  LogIn,
  LogOut,
  LayoutGrid,
  Compass,
  ChevronRight,
  ExternalLink,
  Flame,
  Eye,
  Layers,
  Sparkles,
  Zap,
  Sliders,
  BookOpen,
  Atom,
  Users,
  ShieldCheck,
  Clock,
  HelpCircle,
  BarChart3,
  ArrowRight,
  CircleUserRound,
  Check,
  Loader2,
  ChevronDown,
  RefreshCw,
} from "lucide-react";
import { useQueryClient } from "@tanstack/react-query";
import { usePrefs, type ThemeMode } from "@/lib/prefs";
import { useBookmarks } from "@/lib/bookmarks";
import { useIsAdmin, signOutFast, useSession } from "@/lib/auth";
import { useHeaderSettings } from "@/lib/site";
import { toast } from "sonner";
import { useCategories, useMenuItems } from "@/lib/menu";
import { useFeaturedArticles } from "@/lib/featuredArticles";
import { formatNumberBn } from "@/lib/visitorTracker";
import { QuranExplorerLogo } from "@/components/QuranExplorerLogo";
import { ARTICLE_TOPICS } from "@/lib/articleTopics";
import { scrollToHero, scheduleOnFirstInteractionOrIdle } from "@/lib/utils";

const TOPIC_ICONS: Record<string, any> = {
  Sparkles,
  Zap,
  Sliders,
  BookOpen,
  Atom,
  Flame,
  Users,
  ShieldCheck,
  Compass,
  Clock,
  HelpCircle,
};
const AyahPhotoCardDialog = React.lazy(() =>
  import("@/components/AyahPhotoCardDialog").then((m) => ({
    default: m.AyahPhotoCardDialog,
  }))
);
const GlobalSearchDialog = React.lazy(() =>
  import("@/components/GlobalSearchDialog").then((m) => ({
    default: m.GlobalSearchDialog,
  }))
);
import { QuranLogoBadge } from "@/components/QuranLogoBadge";
const LazyDualSupportSyncBadge = React.lazy(() =>
  import("@/components/DualSupportSyncBadge").then((m) => ({
    default: m.DualSupportSyncBadge,
  }))
);

function DeferredDualSupportSyncBadge({
  className = "",
  variant = "default",
  lang,
}: {
  className?: string;
  variant?: "default" | "ghost";
  lang: string;
}) {
  const [ready, setReady] = useState(false);

  useEffect(() => {
    return scheduleOnFirstInteractionOrIdle(() => setReady(true), 30000);
  }, []);

  const isGhost = variant === "ghost";
  const placeholder = (
    <button
      type="button"
      onClick={() => setReady(true)}
      onPointerEnter={() => setReady(true)}
      className={
        isGhost
          ? `relative flex size-10 items-center justify-center rounded-xl text-[#b88e58] hover:text-[#ecd599] hover:bg-secondary/70 transition-all cursor-pointer active:scale-95 shrink-0 ${className}`
          : `relative flex size-7.5 sm:size-8.5 items-center justify-center rounded-xl border border-border/80 dark:border-white/15 bg-card/90 dark:bg-[#141414] hover:bg-secondary dark:hover:bg-white/10 text-[#b88e58] hover:text-[#ecd599] transition-all cursor-pointer shadow-2xs active:scale-95 shrink-0 ${className}`
      }
      title={lang === "bn" ? "অনলাইন সিঙ্ক সক্রিয় করতে ক্লিক করুন" : "Click to activate sync status"}
      aria-label="Sync Status"
    >
      <RefreshCw
        className={`${isGhost ? "size-4.5" : "size-3.5 sm:size-4"} text-[#b88e58] dark:text-[#ecd599]`}
      />
      <span className={`absolute ${isGhost ? "top-1.5 right-1.5" : "top-1 right-1"} flex size-2 pointer-events-none`}>
        <span className="relative inline-flex size-2 rounded-full ring-1 ring-card bg-[#b88e58]" />
      </span>
    </button>
  );

  if (!ready) {
    return placeholder;
  }

  return (
    <React.Suspense fallback={placeholder}>
      <LazyDualSupportSyncBadge className={className} variant={variant} />
    </React.Suspense>
  );
}

export function SiteHeader() {
  const {
    prefs,
    updatePref,
    toggleLang,
    lang,
    themeMode,
    setThemeMode,
    cloudPrefStatus,
    saveUserPrefsToCloud,
  } = usePrefs();
  const { bookmarks } = useBookmarks();
  const { data: headerSettings } = useHeaderSettings();
  const { isAdmin } = useIsAdmin();
  const categoriesQuery = useCategories();
  const headerMenuQuery = useMenuItems("header");
  const menuCategories = (categoriesQuery.data || []).filter((c: any) => Boolean(c.show_in_menu));
  const customMenuItems = headerMenuQuery.data || [];
  const { data: featuredArticles = [] } = useFeaturedArticles();
  const [searchOpen, setSearchOpen] = useState(false);
  const [photocardOpen, setPhotocardOpen] = useState(false);
  const [articlesDropdownOpen, setArticlesDropdownOpen] = useState(false);
  const [photocardDropdownOpen, setPhotocardDropdownOpen] = useState(false);
  const [lexiconDropdownOpen, setLexiconDropdownOpen] = useState(false);
  const [speedTestDropdownOpen, setSpeedTestDropdownOpen] = useState(false);
  const [topicSubmenuOpen, setTopicSubmenuOpen] = useState(false);
  const [featuredSubmenuOpen, setFeaturedSubmenuOpen] = useState(false);
  const [profileDropdownOpen, setProfileDropdownOpen] = useState(false);
  const [avatarLoadError, setAvatarLoadError] = useState(false);
  const profileMenuRef = React.useRef<HTMLDivElement>(null);
  const { user } = useSession();
  const routerState = useRouterState();
  const navigate = useNavigate();
  const queryClient = useQueryClient();
  const currentPath = routerState.location.pathname;
  const currentSurahMatch = currentPath.match(/\/surah\/(\d+)/);
  const activeSurahId = currentSurahMatch ? Number(currentSurahMatch[1]) : 4;

  const closeArticlesMenu = () => {
    setArticlesDropdownOpen(false);
    setPhotocardDropdownOpen(false);
    setLexiconDropdownOpen(false);
    setSpeedTestDropdownOpen(false);
    setTopicSubmenuOpen(false);
    setFeaturedSubmenuOpen(false);
    setProfileDropdownOpen(false);
    if (typeof document !== "undefined" && document.activeElement instanceof HTMLElement) {
      document.activeElement.blur();
    }
  };

  useEffect(() => {
    closeArticlesMenu();
  }, [routerState.location.pathname, routerState.location.search]);

  useEffect(() => {
    setAvatarLoadError(false);
    if (!user) setProfileDropdownOpen(false);
  }, [user?.id, user?.user_metadata?.["avatar_url"]]);

  useEffect(() => {
    if (!profileDropdownOpen) return;
    const handleOutside = (e: MouseEvent) => {
      if (profileMenuRef.current && !profileMenuRef.current.contains(e.target as Node)) {
        setProfileDropdownOpen(false);
      }
    };
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === "Escape") setProfileDropdownOpen(false);
    };
    document.addEventListener("mousedown", handleOutside);
    document.addEventListener("keydown", handleEscape);
    return () => {
      document.removeEventListener("mousedown", handleOutside);
      document.removeEventListener("keydown", handleEscape);
    };
  }, [profileDropdownOpen]);

  const currentTheme: ThemeMode = themeMode === "dark" ? "dark" : "sepia";

  const cycleTheme = () => {
    const next: ThemeMode = currentTheme === "sepia" ? "dark" : "sepia";
    setThemeMode(next);

    const themeNames: Record<ThemeMode, { num: number; bn: string; en: string }> = {
      sepia: { num: 1, bn: "স্যামপেইন স্যান্ড ও এমারেল্ড লাইট", en: "Champagne Sand & Emerald Light" },
      dark: { num: 2, bn: "চারকোল ও স্যান্ড ডার্ক", en: "Charcoal & Sand Dark" },
    };

    const target = themeNames[next];
    toast.success(
      lang === "bn"
        ? `থিম ${target.num}: ${target.bn}`
        : `Theme ${target.num}: ${target.en}`,
      { duration: 1500 }
    );
  };

  const getThemeDetails = () => {
    switch (currentTheme) {
      case "sepia":
      default:
        return {
          num: 1,
          icon: <Sun className="size-4 text-[#0f5c4d]" />,
          name: lang === "bn" ? "লাইট মোড" : "Light Mode",
          title: lang === "bn" ? "থিম ১: স্যামপেইন স্যান্ড ও এমারেল্ড লাইট (ক্লিক করলে ডার্ক মোড হবে)" : "Theme 1: Champagne Sand & Emerald Light (Click for Dark Mode)",
        };
      case "dark":
        return {
          num: 2,
          icon: <Moon className="size-4 text-[#e0ceba]" />,
          name: lang === "bn" ? "ডার্ক মোড" : "Dark Mode",
          title: lang === "bn" ? "থিম ২: চারকোল ও স্যান্ড ডার্ক (ক্লিক করলে লাইট মোড হবে)" : "Theme 2: Charcoal & Sand Dark (Click for Light Mode)",
        };
    }
  };

  const handleLogout = async () => {
    await signOutFast(queryClient);
    toast.success(lang === "bn" ? "লগআউট সফল হয়েছে" : "Logged out successfully");
    navigate({ to: "/" });
  };

  // মূল হেডার মেনু আইটেমসমূহ (ইউজারের নির্দেশনায় স্পেস সাশ্রয়ের জন্য 'ডাউনলোড' বাদ রাখা হয়েছে)
  const navItems = [
    { to: "/", label: lang === "bn" ? "হোম" : "Home", icon: Home },
    { to: "/photocard", label: lang === "bn" ? "ফটোকার্ড" : "Photo Card", icon: Sparkles },
    { to: "/lexicon", label: lang === "bn" ? "অভিধান" : "Lexicon", icon: BookA },
    { to: "/articles", label: lang === "bn" ? "আর্টিকেল" : "Articles", icon: FileText },
    { to: "/authors", label: lang === "bn" ? "লেখকবৃন্দ" : "Authors", icon: PenTool },
    { to: "/bookmarks", label: lang === "bn" ? "বুকমার্ক" : "Bookmarks", icon: Bookmark },
    { to: "/readme", label: lang === "bn" ? "অন্বেষা" : "Onnesha", icon: Compass },
    { to: "/contact", label: lang === "bn" ? "যোগাযোগ" : "Contact", icon: Mail },
    {
      to: "/speedtest",
      label: lang === "bn" ? "স্পিড টেস্ট" : "Speed Test",
      icon: Gauge,
      isSpeedTest: true,
    },
  ];

  return (
    <>
      <header className={`${headerSettings?.stickyHeader !== false ? "sticky top-0" : "relative"} z-40 w-full border-b border-border dark:border-white/15 bg-card/90 dark:bg-black backdrop-blur-md transition-colors`}>
        {/* জরুরি নোটিশ / ঘোষণা বার (যদি সক্রিয় থাকে) */}
        {headerSettings?.announcement?.enabled && headerSettings?.announcement?.text && (
          <div className="bg-primary/95 text-primary-foreground py-1.5 px-4 text-center text-xs font-medium flex items-center justify-center gap-2 border-b border-primary/20">
            {headerSettings.announcement.link ? (
              <a
                href={headerSettings.announcement.link}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:underline inline-flex items-center gap-1.5"
              >
                <span>{headerSettings.announcement.text}</span>
                <span className="text-[10px] opacity-80 underline">বিস্তারিত →</span>
              </a>
            ) : (
              <span>{headerSettings.announcement.text}</span>
            )}
          </div>
        )}

        {/* টপ ন্যাভবার কন্টেইনার */}
        <div className="w-full flex h-14 sm:h-16 items-center justify-between px-2 sm:px-4 lg:px-4 xl:px-5 2xl:px-8">
          
          {/* লোগো ও ব্র্যান্ডিং (Left side - সবসময় সম্পূর্ণ দৃশ্যমান, shrink-0) */}
          <Link 
            to="/" 
            resetScroll={true}
            data-site-logo="true"
            title={lang === "bn" ? "কুরআন অন্বেষা — হোম" : "Quran Explorer — Home"}
            aria-label={lang === "bn" ? "কুরআন অন্বেষা — হোম" : "Quran Explorer — Home"}
            onClick={(e) => {
              if (currentPath === "/") {
                e.preventDefault();
                scrollToHero();
              }
            }}
            className="relative z-10 group flex items-center gap-2 sm:gap-2.5 shrink-0 select-none mr-2 lg:mr-3 xl:mr-4 2xl:mr-8 cursor-pointer"
          >
            <QuranLogoBadge className="h-8.5 w-8.5 sm:h-9.5 sm:w-9.5 rounded-[5px] shrink-0" iconClassName="size-4.5 sm:size-5" />
            <QuranExplorerLogo size="md" />
          </Link>

          {/* প্রধান ন্যাভিগেশন মেনু (ডেস্কটপ - lg স্ক্রিন থেকে দৃশ্যমান — সেন্টার্ড ও সুষম মার্জিন) */}
          <nav className="hidden lg:flex items-center justify-center flex-1 gap-0.5 xl:gap-1 2xl:gap-2 min-w-0">
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = currentPath === item.to || (item.to !== "/" && currentPath.startsWith(item.to));

              if (item.to === "/photocard") {
                return (
                  <div
                    key={item.to}
                    className="relative"
                    onMouseEnter={() => setPhotocardDropdownOpen(true)}
                    onMouseLeave={() => setPhotocardDropdownOpen(false)}
                  >
                    <Link
                      to="/photocard"
                      search={{ mode: "lite" }}
                      title={item.label}
                      onClick={() => setPhotocardDropdownOpen(false)}
                      className={`group flex items-center gap-1 2xl:gap-1.5 rounded-lg px-1.5 2xl:px-2.5 py-1.5 text-[11px] xl:text-[11.5px] 2xl:text-xs transition-all whitespace-nowrap ${
                        isActive
                          ? "golden-active font-bold shadow-xs"
                          : "golden-hover text-foreground/90 dark:text-[#e0ceba] hover:font-bold hover:shadow-xs"
                      }`}
                    >
                      <Sparkles className={`hidden xl:block size-3.5 shrink-0 transition-colors ${isActive ? "" : "text-muted-foreground"}`} />
                      <span className={`transition-colors ${isActive ? "font-bold" : "group-hover:font-bold"}`}>{item.label}</span>
                      <ChevronRight className={`size-3 transition-transform ml-0.5 ${isActive ? "opacity-90" : "opacity-70 text-muted-foreground"} ${photocardDropdownOpen ? "rotate-90" : ""}`} />
                    </Link>

                    {/* ফটোকার্ড সাব-মেনু: সহজ ফটোকার্ড ও প্রো ফটোকার্ড */}
                    {photocardDropdownOpen && (
                      <div className="absolute top-full left-0 pt-1 z-50 min-w-[220px]">
                        <div className="rounded-xl border border-border dark:border-white/15 bg-popover dark:bg-[#0a0a0a] p-1.5 shadow-xl text-xs space-y-1">
                          <Link
                            to="/photocard"
                            search={{ mode: "lite" }}
                            onClick={() => setPhotocardDropdownOpen(false)}
                            className="group golden-hover flex items-center gap-2.5 px-2.5 py-2 rounded-lg font-medium text-foreground transition-colors"
                          >
                            <span className="p-1 rounded-md bg-amber-500/15 text-amber-600 dark:text-[#e0ceba] shrink-0">
                              <Zap className="size-3.5" />
                            </span>
                            <div className="flex flex-col">
                              <span className="font-bold text-foreground">{lang === "bn" ? "সহজ ফটোকার্ড (Lite)" : "Quick Photocard (Lite)"}</span>
                              <span className="text-[10px] text-muted-foreground">{lang === "bn" ? "৫ সেকেন্ডে সোশ্যাল শেয়ার" : "Fast & simple"}</span>
                            </div>
                          </Link>

                          <Link
                            to="/photocard"
                            search={{ mode: "pro" }}
                            onClick={() => setPhotocardDropdownOpen(false)}
                            className="group golden-hover flex items-center gap-2.5 px-2.5 py-2 rounded-lg font-medium text-foreground transition-colors"
                          >
                            <span className="p-1 rounded-md bg-primary/15 text-primary shrink-0">
                              <Sliders className="size-3.5" />
                            </span>
                            <div className="flex flex-col">
                              <span className="font-bold text-foreground">{lang === "bn" ? "প্রো ফটোকার্ড (Studio)" : "Pro Studio"}</span>
                              <span className="text-[10px] text-muted-foreground">{lang === "bn" ? "শব্দে-শব্দে ও বহু অনুবাদ" : "Word-by-word & deep"}</span>
                            </div>
                          </Link>
                        </div>
                      </div>
                    )}
                  </div>
                );
              }

              if (item.to === "/lexicon") {
                const isLexiconActive = currentPath === "/lexicon" || currentPath.startsWith("/lexicon/");
                return (
                  <div
                    key={item.to}
                    className="relative"
                    onMouseEnter={() => setLexiconDropdownOpen(true)}
                    onMouseLeave={() => setLexiconDropdownOpen(false)}
                  >
                    <Link
                      to="/lexicon"
                      title={item.label}
                      onClick={() => setLexiconDropdownOpen(false)}
                      className={`group flex items-center gap-1 2xl:gap-1.5 rounded-lg px-1.5 2xl:px-2.5 py-1.5 text-[11px] xl:text-[11.5px] 2xl:text-xs transition-all whitespace-nowrap ${
                        isLexiconActive
                          ? "golden-active font-bold shadow-xs"
                          : "golden-hover text-foreground/90 dark:text-[#e0ceba] hover:font-bold hover:shadow-xs"
                      }`}
                    >
                      <BookA className={`hidden xl:block size-3.5 shrink-0 transition-colors ${isLexiconActive ? "" : "text-muted-foreground"}`} />
                      <span className={`transition-colors ${isLexiconActive ? "font-bold" : "group-hover:font-bold"}`}>{item.label}</span>
                      <ChevronRight className={`size-3 transition-transform ml-0.5 ${isLexiconActive ? "opacity-90" : "opacity-70 text-muted-foreground"} ${lexiconDropdownOpen ? "rotate-90" : ""}`} />
                    </Link>

                    {/* অভিধান সাব-মেনু: মূল অভিধান ও শব্দকোষ বিশ্লেষণ */}
                    {lexiconDropdownOpen && (
                      <div className="absolute top-full left-0 pt-1 z-50 min-w-[250px]">
                        <div className="rounded-xl border border-border dark:border-white/15 bg-popover dark:bg-[#0a0a0a] p-1.5 shadow-xl text-xs space-y-1">
                          <Link
                            to="/lexicon"
                            onClick={() => setLexiconDropdownOpen(false)}
                            className="group golden-hover flex items-center gap-2.5 px-2.5 py-2 rounded-lg font-medium text-foreground transition-colors"
                          >
                            <span className="p-1 rounded-md bg-primary/15 text-primary shrink-0">
                              <BookA className="size-3.5" />
                            </span>
                            <div className="flex flex-col">
                              <span className="font-bold text-foreground">
                                {lang === "bn" ? "কুরআনিক অভিধান (Lexicon)" : "Quranic Lexicon"}
                              </span>
                              <span className="text-[10px] text-muted-foreground">
                                {lang === "bn" ? "১,৬০০+ মূল ধাতু ও পরিভাষা" : "1,600+ Arabic roots & index"}
                              </span>
                            </div>
                          </Link>

                          <Link
                            to="/lexicon/most-common-words"
                            onClick={() => setLexiconDropdownOpen(false)}
                            className="group golden-hover flex items-center gap-2.5 px-2.5 py-2 rounded-lg font-medium text-foreground transition-colors"
                          >
                            <span className="p-1 rounded-md bg-amber-500/15 text-amber-600 dark:text-[#e0ceba] shrink-0">
                              <BarChart3 className="size-3.5" />
                            </span>
                            <div className="flex flex-col">
                              <span className="font-bold text-foreground">
                                {lang === "bn" ? "শব্দকোষ ও বিশ্লেষণ" : "Most Common Words"}
                              </span>
                              <span className="text-[10px] text-muted-foreground">
                                {lang === "bn" ? "কুরআনের সর্বাধিক ব্যবহৃত শব্দসমূহ" : "Top frequent Quranic vocabulary"}
                              </span>
                            </div>
                          </Link>
                        </div>
                      </div>
                    )}
                  </div>
                );
              }

              if (item.to === "/articles") {
                return (
                  <div 
                    key={item.to} 
                    className="relative"
                    onMouseEnter={() => setArticlesDropdownOpen(true)}
                    onMouseLeave={() => {
                      setArticlesDropdownOpen(false);
                      setTopicSubmenuOpen(false);
                      setFeaturedSubmenuOpen(false);
                    }}
                  >
                    <Link
                      to={item.to}
                      title={item.label}
                      onClick={closeArticlesMenu}
                      className={`group flex items-center gap-1 2xl:gap-1.5 rounded-lg px-1.5 2xl:px-2.5 py-1.5 text-[11px] xl:text-[11.5px] 2xl:text-xs transition-all whitespace-nowrap ${
                        isActive
                          ? "golden-active font-bold shadow-xs"
                          : "golden-hover text-foreground/90 dark:text-[#e0ceba] hover:font-bold hover:shadow-xs"
                      }`}
                    >
                      <Icon className={`hidden xl:block size-3.5 shrink-0 transition-colors ${isActive ? "" : "text-muted-foreground"}`} />
                      <span className={`transition-colors ${isActive ? "font-bold" : "group-hover:font-bold"}`}>{item.label}</span>
                      <ChevronRight className={`size-3 transition-transform ml-0.5 ${isActive ? "opacity-90" : "opacity-70 text-muted-foreground"} ${articlesDropdownOpen ? "rotate-90" : ""}`} />
                    </Link>

                    {/* ড্রপডাউন মেনু: ফিচার্ড পোস্ট ও ক্যাটাগরিসমূহ */}
                    {articlesDropdownOpen && (
                      <div className="absolute top-full left-0 pt-1 z-50 min-w-[210px]">
                        <div className="rounded-xl border border-border dark:border-white/15 bg-popover dark:bg-[#0a0a0a] p-1.5 shadow-xl text-xs space-y-0.5">
                          <Link
                            to="/articles"
                            onClick={closeArticlesMenu}
                            className="group golden-hover flex items-center gap-2 px-2.5 py-1.5 rounded-lg font-medium text-foreground transition-colors"
                          >
                            <FileText className="size-3.5 text-primary" />
                            <span className="font-semibold">{lang === "bn" ? "সকল আর্টিকেল" : "All Articles"}</span>
                          </Link>

                          {/* বিষয়ভিত্তিক (৯টি বিষয়) সাব-মেন্যু ফ্লাইআউট */}
                          <div 
                            className="relative"
                            onMouseEnter={() => {
                              setTopicSubmenuOpen(true);
                              setFeaturedSubmenuOpen(false);
                            }}
                            onMouseLeave={() => setTopicSubmenuOpen(false)}
                          >
                            <Link
                              to="/articles/topics"
                              onClick={closeArticlesMenu}
                              className={`group w-full flex items-center justify-between px-2.5 py-1.5 rounded-lg font-medium transition-colors cursor-pointer ${
                                topicSubmenuOpen ? "golden-active font-bold" : "golden-hover text-foreground"
                              }`}
                            >
                              <div className="flex items-center gap-2">
                                <Layers className={`size-3.5 ${topicSubmenuOpen ? "" : "text-primary"}`} />
                                <span className={topicSubmenuOpen ? "font-bold" : "font-semibold"}>{lang === "bn" ? "বিষয়ভিত্তিক" : "By Topics"}</span>
                                <span className={`text-[10px] font-mono px-1 py-0.5 rounded leading-none ${topicSubmenuOpen ? "bg-white/20 font-bold" : "bg-primary/15 text-primary font-bold"}`}>
                                  ৯
                                </span>
                              </div>
                              <ChevronRight className={`size-3 translate-x-0.5 ${topicSubmenuOpen ? "" : "text-muted-foreground"}`} />
                            </Link>

                            {/* বিষয়ভিত্তিক ফ্লাইআউট প্যানেল (ডানে প্রসারিত) */}
                            {topicSubmenuOpen && (
                              <div className="absolute top-0 left-full pl-1 z-50 w-72 sm:w-80">
                                <div className="rounded-xl border border-border/80 dark:border-white/15 bg-popover dark:bg-[#0a0a0a] p-2 shadow-2xl text-xs space-y-1">
                                  <div className="px-2 py-1.5 border-b border-border/50 flex items-center justify-between">
                                    <div className="flex items-center gap-1.5 font-bold text-foreground">
                                      <Layers className="size-3.5 text-primary" />
                                      <span>{lang === "bn" ? "বিষয়ভিত্তিক গবেষণা" : "Thematic Clusters"}</span>
                                    </div>
                                    <Link
                                      to="/articles/topics"
                                      onClick={closeArticlesMenu}
                                      className="text-[10px] text-primary hover:underline font-semibold"
                                    >
                                      {lang === "bn" ? "সব বিষয় দেখুন →" : "View All →"}
                                    </Link>
                                  </div>

                                  <div className="max-h-[380px] overflow-y-auto pr-1 space-y-0.5">
                                    {ARTICLE_TOPICS.map((topic) => {
                                      const IconComponent = TOPIC_ICONS[topic.iconName] || Layers;
                                      return (
                                        <Link
                                          key={topic.slug}
                                          to="/articles"
                                          search={{ topic: topic.slug }}
                                          onClick={closeArticlesMenu}
                                          className="flex items-center justify-between p-1.5 rounded-lg hover:bg-secondary transition-colors group/item"
                                        >
                                          <div className="flex items-center gap-2 min-w-0">
                                            <div className={`p-1 rounded-md border ${topic.bgLightClass} shrink-0`}>
                                              <IconComponent className={`size-3 ${topic.colorClass}`} />
                                            </div>
                                            <span className="font-medium text-[11px] truncate text-foreground group-hover/item:text-primary transition-colors">
                                              {lang === "en" && topic.name_en ? topic.name_en : topic.name_bn}
                                            </span>
                                          </div>
                                          <ChevronRight className="size-3 text-muted-foreground/60 shrink-0 group-hover/item:translate-x-0.5 transition-transform" />
                                        </Link>
                                      );
                                    })}
                                  </div>
                                </div>
                              </div>
                            )}
                          </div>

                          {/* ফিচার্ড পোস্ট (সর্বাধিক পঠিত ১৫টি) সাব-মেন্যু ফ্লাইআউট */}
                          <div 
                            className="relative"
                            onMouseEnter={() => {
                              setFeaturedSubmenuOpen(true);
                              setTopicSubmenuOpen(false);
                            }}
                            onMouseLeave={() => setFeaturedSubmenuOpen(false)}
                          >
                            <button
                              type="button"
                              onClick={() => setFeaturedSubmenuOpen((prev) => !prev)}
                              className={`group w-full flex items-center justify-between px-2.5 py-1.5 rounded-lg font-medium transition-colors cursor-pointer ${
                                featuredSubmenuOpen ? "golden-active font-bold" : "golden-hover text-foreground"
                              }`}
                            >
                              <div className="flex items-center gap-2">
                                <Flame className={`size-3.5 ${featuredSubmenuOpen ? "" : "text-amber-500 fill-amber-500/20"}`} />
                                <span className={featuredSubmenuOpen ? "font-bold" : "font-semibold"}>{lang === "bn" ? "ফিচার্ড পোস্ট" : "Featured Posts"}</span>
                                <span className={`text-[10px] font-mono px-1 py-0.5 rounded leading-none ${featuredSubmenuOpen ? "bg-black/20 text-black font-bold" : "bg-amber-500/15 text-amber-600 dark:text-amber-400 font-bold"}`}>
                                  ১৫
                                </span>
                              </div>
                              <ChevronRight className={`size-3 translate-x-0.5 ${featuredSubmenuOpen ? "text-black" : "text-muted-foreground group-hover:text-black"}`} />
                            </button>

                            {/* ফ্লাইআউট সাব-মেন্যু প্যানেল (ডানে প্রসারিত) */}
                            {featuredSubmenuOpen && (
                              <div className="absolute top-0 left-full pl-1 z-50 w-72 sm:w-80">
                                <div className="rounded-xl border border-border/80 dark:border-white/15 bg-popover dark:bg-[#0a0a0a] p-2 shadow-2xl text-xs space-y-1">
                                  <div className="px-2 py-1.5 border-b border-border/50 flex items-center justify-between">
                                    <div className="flex items-center gap-1.5 font-bold text-foreground">
                                      <Flame className="size-3.5 text-amber-500" />
                                      <span>{lang === "bn" ? "সর্বাধিক পঠিত ১৫টি আর্টিকেল" : "Top 15 Most-Read Articles"}</span>
                                    </div>
                                    <span className="text-[9px] text-muted-foreground font-mono bg-muted px-1.5 py-0.5 rounded">
                                      {lang === "bn" ? "লাইভ" : "Live"}
                                    </span>
                                  </div>

                                  <div className="max-h-[380px] overflow-y-auto pr-1 space-y-0.5">
                                    {featuredArticles.map((art, idx) => {
                                      const rank = idx + 1;
                                      return (
                                        <Link
                                          key={art.slug}
                                          to="/articles/$slug"
                                          params={{ slug: art.slug }}
                                          onClick={closeArticlesMenu}
                                          className="flex items-center gap-2 p-1.5 rounded-lg hover:bg-secondary transition-colors group/item"
                                        >
                                          <span
                                            className={`size-5 rounded-md flex items-center justify-center text-[10px] font-bold shrink-0 ${
                                              rank === 1
                                                ? "bg-amber-500/20 text-amber-600 dark:text-amber-400 border border-amber-500/30"
                                                : rank === 2
                                                ? "bg-slate-400/20 text-slate-700 dark:text-slate-300 border border-slate-400/30"
                                                : rank === 3
                                                ? "bg-amber-700/20 text-amber-800 dark:text-amber-500 border border-amber-700/30"
                                                : "bg-muted text-muted-foreground"
                                            }`}
                                          >
                                            {lang === "bn" ? formatNumberBn(rank) : rank}
                                          </span>
                                          <span className="font-medium text-[11px] truncate flex-1 text-foreground group-hover/item:text-primary transition-colors">
                                            {lang === "en" && art.title_en ? art.title_en : art.title_bn}
                                          </span>
                                          {art.views > 0 && (
                                            <span className="text-[9px] text-muted-foreground font-mono shrink-0 flex items-center gap-0.5">
                                              <Eye className="size-2.5 opacity-70" />
                                              <span>{lang === "bn" ? formatNumberBn(art.views) : art.views}</span>
                                            </span>
                                          )}
                                        </Link>
                                      );
                                    })}
                                  </div>
                                </div>
                              </div>
                            )}
                          </div>

                          {menuCategories.length > 0 && (
                            <>
                              <div className="my-1 border-t border-border/40" />
                              <div className="px-2.5 py-1 text-[10px] font-semibold text-muted-foreground uppercase tracking-wider">
                                {lang === "bn" ? "ক্যাটাগরি" : "Categories"}
                              </div>
                              {menuCategories.map((c: any) => (
                                <Link
                                  key={c.id || c.slug}
                                  to="/articles"
                                  search={{ category: c.slug }}
                                  rel="nofollow"
                                  onClick={closeArticlesMenu}
                                  className="flex items-center justify-between px-2.5 py-1.5 rounded-lg text-muted-foreground hover:text-foreground hover:bg-secondary transition-colors"
                                >
                                  <span>{lang === "en" && c.name_en ? c.name_en : c.name_bn}</span>
                                </Link>
                              ))}
                            </>
                          )}
                        </div>
                      </div>
                    )}
                  </div>
                );
              }

              if (item.isSpeedTest) {
                return (
                  <div
                    key={item.to}
                    className="relative"
                    onMouseEnter={() => setSpeedTestDropdownOpen(true)}
                    onMouseLeave={() => setSpeedTestDropdownOpen(false)}
                  >
                    <button
                      type="button"
                      title={item.label}
                      onClick={() => setSpeedTestDropdownOpen((prev) => !prev)}
                      className={`group flex items-center gap-1 2xl:gap-1.5 rounded-lg px-1.5 2xl:px-2.5 py-1.5 text-[11px] xl:text-[11.5px] 2xl:text-xs transition-all whitespace-nowrap cursor-pointer ${
                        speedTestDropdownOpen
                          ? "golden-active font-bold shadow-xs"
                          : "golden-hover text-foreground/90 dark:text-[#e0ceba] hover:font-bold hover:shadow-xs"
                      }`}
                    >
                      <Gauge className={`hidden xl:block size-3.5 shrink-0 transition-colors ${speedTestDropdownOpen ? "" : "text-muted-foreground"}`} />
                      <span className="transition-colors">{item.label}</span>
                      <ChevronRight className={`size-3 transition-transform ml-0.5 ${speedTestDropdownOpen ? "rotate-90 opacity-95" : "opacity-70 text-muted-foreground"}`} />
                    </button>

                    {/* সাব-মেনু: ১. ইন্টারনেট স্পিড টেস্ট, ২. গুগুল পেইজস্পিড ইন্সাইড, ৩. সাইট চেক */}
                    {speedTestDropdownOpen && (
                      <div className="absolute top-full right-0 pt-1.5 z-50 min-w-[310px] sm:min-w-[340px]">
                        <div className="rounded-2xl border border-border dark:border-white/15 bg-popover dark:bg-[#0a0a0a] p-2 shadow-2xl text-xs space-y-2">
                          {/* ১। ইন্টারনেট স্পিড টেস্ট (সরাসরি ক্লিকেবল) */}
                          <a
                            href="https://testmynet.quraan.bd/"
                            target="_blank"
                            rel="noopener noreferrer"
                            onClick={() => setSpeedTestDropdownOpen(false)}
                            className="group/item golden-hover flex items-center justify-between p-2.5 rounded-xl border border-border bg-secondary/40 transition-all shadow-2xs"
                            title={lang === "bn" ? "ইন্টারনেট স্পিড টেস্ট করুন (TestMyNet)" : "Test Internet Speed (TestMyNet)"}
                          >
                            <div className="flex items-center gap-2">
                              <span className="p-1 rounded-md bg-amber-500/15 text-amber-600 dark:text-amber-400 shrink-0">
                                <Gauge className="size-3.5" />
                              </span>
                              <span className="font-bold text-foreground text-xs">
                                {lang === "bn" ? "ইন্টারনেট স্পিড টেস্ট" : "Internet Speed Test"}
                              </span>
                            </div>
                            <ExternalLink className="size-3 opacity-60 shrink-0" />
                          </a>

                          {/* ২। গুগুল পেইজস্পিড ইন্সাইড */}
                          <div className="p-2.5 rounded-xl border border-border bg-secondary/40 hover:bg-secondary/60 transition-colors">
                            <div className="flex items-center justify-between mb-2">
                              <div className="flex items-center gap-2">
                                <span className="p-1 rounded-md bg-emerald-500/15 text-emerald-700 dark:text-[#e0ceba] shrink-0">
                                  <Zap className="size-3.5" />
                                </span>
                                <span className="font-bold text-foreground text-xs">
                                  {lang === "bn" ? "গুগুল পেইজস্পিড ইন্সাইড" : "Google Pagespeed Inside"}
                                </span>
                              </div>
                            </div>
                            <div className="grid grid-cols-2 gap-1.5 pl-5.5">
                              <a
                                href="https://pagespeed.quraan.bd/?url=https://www.quraan.bd/"
                                target="_blank"
                                rel="noopener noreferrer"
                                onClick={() => setSpeedTestDropdownOpen(false)}
                                className="group/link golden-hover flex items-center justify-between px-2.5 py-1.5 rounded-lg bg-background/80 border border-border font-medium text-[11px] text-foreground transition-all shadow-2xs"
                                title={lang === "bn" ? "এই সাইটের (quraan.bd) পেইজস্পিড রিপোর্ট" : "PageSpeed for this site (quraan.bd)"}
                              >
                                <span className="group-hover/link:font-bold">{lang === "bn" ? "এই সাইট" : "This Site"}</span>
                                <ExternalLink className="size-2.5 opacity-60 shrink-0" />
                              </a>
                              <a
                                href="https://pagespeed.quraan.bd/"
                                target="_blank"
                                rel="noopener noreferrer"
                                onClick={() => setSpeedTestDropdownOpen(false)}
                                className="group/link golden-hover flex items-center justify-between px-2.5 py-1.5 rounded-lg bg-background/80 border border-border font-medium text-[11px] text-foreground transition-all shadow-2xs"
                                title={lang === "bn" ? "অন্য যেকোনো সাইটের পেইজস্পিড পরীক্ষা করুন" : "Analyze any other website"}
                              >
                                <span className="group-hover/link:font-bold">{lang === "bn" ? "অন্য সাইট" : "Other Site"}</span>
                                <ExternalLink className="size-2.5 opacity-60 shrink-0" />
                              </a>
                            </div>
                          </div>

                          {/* ৩। সাইট চেক */}
                          <div className="p-2.5 rounded-xl border border-border bg-secondary/40 hover:bg-secondary/60 transition-colors">
                            <div className="flex items-center justify-between mb-2">
                              <div className="flex items-center gap-2">
                                <span className="p-1 rounded-md bg-emerald-500/15 text-emerald-700 dark:text-[#e0ceba] shrink-0">
                                  <ShieldCheck className="size-3.5" />
                                </span>
                                <span className="font-bold text-foreground text-xs">
                                  {lang === "bn" ? "সাইট চেক" : "Sitecheck"}
                                </span>
                              </div>
                            </div>
                            <div className="grid grid-cols-2 gap-1.5 pl-5.5">
                              <a
                                href="https://sitecheck.quraan.bd/scan/4b374b0f-ec7a"
                                target="_blank"
                                rel="noopener noreferrer"
                                onClick={() => setSpeedTestDropdownOpen(false)}
                                className="group/link golden-hover flex items-center justify-between px-2.5 py-1.5 rounded-lg bg-background/80 border border-border font-medium text-[11px] text-foreground transition-all shadow-2xs"
                                title={lang === "bn" ? "এই সাইটের (quraan.bd) সিকিউরিটি রিপোর্ট" : "Security scan for this site (quraan.bd)"}
                              >
                                <span className="group-hover/link:font-bold">{lang === "bn" ? "এই সাইট" : "This Site"}</span>
                                <ExternalLink className="size-2.5 opacity-60 shrink-0" />
                              </a>
                              <a
                                href="https://sitecheck.quraan.bd/"
                                target="_blank"
                                rel="noopener noreferrer"
                                onClick={() => setSpeedTestDropdownOpen(false)}
                                className="group/link golden-hover flex items-center justify-between px-2.5 py-1.5 rounded-lg bg-background/80 border border-border font-medium text-[11px] text-foreground transition-all shadow-2xs"
                                title={lang === "bn" ? "অন্য যেকোনো ওয়েবসাইটের সিকিউরিটি স্ক্যান করুন" : "Scan any other website"}
                              >
                                <span className="group-hover/link:font-bold">{lang === "bn" ? "অন্য সাইট" : "Other Site"}</span>
                                <ExternalLink className="size-2.5 opacity-60 shrink-0" />
                              </a>
                            </div>
                          </div>

                          {/* ৪। স্পিড টেস্ট হাব ও ফুল ড্যাশবোর্ড */}
                          <Link
                            to="/speedtest"
                            onClick={() => setSpeedTestDropdownOpen(false)}
                            className="group/hub golden-hover flex items-center justify-between p-2 rounded-xl bg-primary/10 border border-border transition-all font-semibold text-[11px]"
                            title={lang === "bn" ? "স্পিড টেস্ট ও পারফরম্যান্স হাব ড্যাশবোর্ড দেখুন" : "View Full Speed Test Hub"}
                          >
                            <div className="flex items-center gap-1.5">
                              <Sparkles className="size-3 text-primary shrink-0" />
                              <span className="text-foreground">
                                {lang === "bn" ? "সকল টুলস ও বিস্তারিত ড্যাশবোর্ড" : "All Tools & Full Dashboard"}
                              </span>
                            </div>
                            <ArrowRight className="size-3 opacity-60 shrink-0" />
                          </Link>
                        </div>
                      </div>
                    )}
                  </div>
                );
              }

              const isHome = item.to === "/";
              return (
                <Link
                  key={item.to}
                  to={item.to}
                  resetScroll={isHome ? true : undefined}
                  title={item.label}
                  onClick={
                    isHome
                      ? (e) => {
                          if (currentPath === "/") {
                            e.preventDefault();
                            scrollToHero();
                          }
                        }
                      : undefined
                  }
                  className={`group flex items-center gap-1 2xl:gap-1.5 rounded-lg px-1.5 2xl:px-2.5 py-1.5 text-[11px] xl:text-[11.5px] 2xl:text-xs transition-all whitespace-nowrap cursor-pointer ${
                    isActive
                      ? "golden-active font-bold shadow-xs"
                      : "golden-hover text-foreground/90 dark:text-[#e0ceba] hover:font-bold hover:shadow-xs"
                  }`}
                >
                  <Icon className={`hidden xl:block size-3.5 shrink-0 transition-colors ${isActive ? "" : "text-muted-foreground"}`} />
                  <span className={`transition-colors ${isActive ? "font-bold" : "group-hover:font-bold"}`}>{item.label}</span>
                </Link>
              );
            })}

            {/* কাস্টম হেডার মেনু আইটেমসমূহ (যদি MenuAdmin এ হেডার মেনু যোগ করা থাকে) */}
            {customMenuItems.map((m: any) => (
              <a
                key={m.id}
                href={m.href}
                className="group golden-hover flex items-center gap-1 2xl:gap-1.5 rounded-lg px-1.5 2xl:px-2.5 py-1.5 text-[11px] xl:text-[11.5px] 2xl:text-xs font-medium text-foreground/90 dark:text-[#e0ceba] hover:font-bold hover:shadow-xs transition-all whitespace-nowrap"
              >
                <span className="group-hover:font-bold">{lang === "en" && m.label_en ? m.label_en : m.label_bn}</span>
              </a>
            ))}
          </nav>

          {/* ডান পাশের ডেস্কটপ অ্যাকশন আইকনসমূহ */}
          <div className="hidden lg:flex items-center gap-1 sm:gap-1.5 2xl:gap-2 shrink-0 ml-2 lg:ml-3 xl:ml-4 2xl:ml-8 z-10">
            
            {/* ১. Theme (ডেস্কটপ) */}
            <button
              type="button"
              onClick={cycleTheme}
              title={getThemeDetails().title}
              aria-label={lang === "bn" ? `থিম ${getThemeDetails().num} পরিবর্তন করুন` : `Toggle Theme ${getThemeDetails().num}`}
              className="btn-logo-outline relative flex size-8.5 items-center justify-center rounded-xl transition-all cursor-pointer group shrink-0 active:scale-95"
            >
              <span className="transition-transform duration-200 group-hover:scale-115 [&>svg]:text-current">
                <Sun className="size-4 text-[#0f5c4d] dark:hidden" />
                <Moon className="hidden size-4 text-[#e0ceba] dark:block" />
              </span>
              <span className="absolute -top-1 -right-1 flex items-center justify-center min-w-3.5 h-3.5 px-0.5 rounded-full bg-[#0f5c4d] text-white dark:bg-[#e0ceba] dark:text-[#343433] text-[8.5px] font-bold font-mono leading-none shadow-2xs pointer-events-none select-none border border-background">
                <span className="dark:hidden">1</span>
                <span className="hidden dark:inline">2</span>
              </span>
            </button>

            {/* ২. Language (ডেস্কটপ) */}
            {headerSettings?.showLangSwitch !== false && (
              <button
                type="button"
                onClick={toggleLang}
                title={lang === "bn" ? "Switch to English" : "বাংলায় পরিবর্তন করুন"}
                aria-label={lang === "bn" ? "Switch to English" : "বাংলায় পরিবর্তন করুন"}
                className="btn-logo-outline group flex h-8.5 items-center gap-1 rounded-xl px-2 text-xs font-semibold transition-colors cursor-pointer shrink-0 active:scale-95"
              >
                <Languages className="size-3.5 text-primary" />
                <span className="uppercase font-mono text-[11px] font-bold">{lang}</span>
              </button>
            )}

            {/* ৩. Search (ডেস্কটপ সার্চ বাটন Ctrl + K) */}
            {headerSettings?.showSearch !== false && (
              <button
                type="button"
                onClick={() => setSearchOpen(true)}
                title={lang === "bn" ? "কুরআন, বিষয় ও আর্টিকেল খুঁজুন (Ctrl + K)" : "Search Quran, Topics & Articles (Ctrl + K)"}
                aria-label="Search"
                className="btn-logo-outline group flex size-8.5 2xl:w-auto 2xl:px-2.5 items-center justify-center rounded-xl transition-all cursor-pointer text-xs shrink-0 active:scale-95"
              >
                <Search className="size-3.5 sm:size-4 text-primary group-hover:scale-110 transition-transform" />
                <span className="hidden 2xl:inline font-medium text-[11px] ml-1.5 font-semibold">
                  {lang === "bn" ? "অনুসন্ধান..." : "Search..."}
                </span>
                <kbd className="hidden 2xl:inline-flex items-center rounded border border-border bg-secondary/80 px-1 text-[9px] font-mono font-semibold text-muted-foreground ml-1.5">
                  ⌘K
                </kbd>
              </button>
            )}

            {/* ৪. Sync (ডেস্কটপ ডুয়াল সাপোর্ট অফলাইন/অনলাইন সিঙ্ক আইকন বাটন — ডিফার্ড লেজি লোড) */}
            <DeferredDualSupportSyncBadge className="flex shrink-0 size-8.5" lang={lang} />

            {/* ৫. ডেস্কটপ এডমিন ড্যাশবোর্ড / সেটিংস বাটন */}
            {user && isAdmin ? (
              <Link
                to="/admin"
                title={lang === "bn" ? "ড্যাশবোর্ড (Dashboard)" : "Admin Dashboard"}
                aria-label="Dashboard"
                className={`group flex size-8.5 items-center justify-center rounded-xl border transition-all cursor-pointer shrink-0 active:scale-95 ${
                  currentPath.startsWith("/admin")
                    ? "golden-active font-bold"
                    : "btn-logo-outline"
                }`}
              >
                <LayoutGrid className="size-4 hover:scale-110 transition-transform" />
                <span className="sr-only">{lang === "bn" ? "ড্যাশবোর্ড" : "Dashboard"}</span>
              </Link>
            ) : (
              <Link
                to="/settings"
                title={lang === "bn" ? "সেটিংস ও পছন্দসমূহ" : "Settings & Preferences"}
                aria-label="Settings"
                className={`group flex size-8.5 items-center justify-center rounded-xl border transition-colors cursor-pointer shrink-0 active:scale-95 ${
                  currentPath === "/settings"
                    ? "golden-active font-bold"
                    : "btn-logo-outline"
                }`}
              >
                <Settings className="size-4 hover:rotate-45 transition-transform" />
                <span className="sr-only">{lang === "bn" ? "সেটিংস ও পছন্দসমূহ" : "Settings"}</span>
              </Link>
            )}

            {/* ৬. ডেস্কটপ লগইন / প্রোফাইল আইকন ও মেনু */}
            {user ? (() => {
              const profileDisplayName =
                user.user_metadata?.["display_name"] ||
                user.user_metadata?.["name"] ||
                (user.email ? user.email.split("@")[0] : lang === "bn" ? "পাঠক" : "Reader");
              const profileAvatarUrl =
                !avatarLoadError && typeof user.user_metadata?.["avatar_url"] === "string" && user.user_metadata["avatar_url"].length > 5
                  ? user.user_metadata["avatar_url"]
                  : null;
              const profileInitial = (profileDisplayName?.[0] || user.email?.[0] || "U").toUpperCase();
              const isProfileActive = currentPath === "/profile";

              const handleQuickSaveCloudPrefs = async () => {
                const ok = await saveUserPrefsToCloud();
                if (ok) {
                  toast.success(
                    lang === "bn"
                      ? "আপনার পঠন ও ডিসপ্লে সেটিংস অ্যাকাউন্টে সংরক্ষিত হয়েছে"
                      : "Reading & display settings saved to your account"
                  );
                } else {
                  toast.error(
                    lang === "bn"
                      ? "সেটিংস সেভ করতে সমস্যা হয়েছে, আবার চেষ্টা করুন"
                      : "Could not save settings right now"
                  );
                }
              };

              return (
                <div ref={profileMenuRef} className="relative shrink-0">
                  <button
                    type="button"
                    onClick={() => setProfileDropdownOpen((prev) => !prev)}
                    data-testid="desktop-profile-button"
                    aria-haspopup="menu"
                    aria-expanded={profileDropdownOpen}
                    title={
                      lang === "bn"
                        ? `প্রোফাইল — ${profileDisplayName} (${user.email || ""})`
                        : `Profile — ${profileDisplayName}`
                    }
                    aria-label={lang === "bn" ? "প্রোফাইল মেনু" : "Profile menu"}
                    className={`relative group flex h-8.5 items-center gap-1 rounded-xl border px-1.5 transition-all cursor-pointer active:scale-95 ${
                      isProfileActive || profileDropdownOpen
                        ? "golden-active font-bold shadow-xs"
                        : "btn-logo-outline"
                    }`}
                  >
                    {profileAvatarUrl ? (
                      <img
                        src={profileAvatarUrl}
                        alt={profileDisplayName}
                        onError={() => setAvatarLoadError(true)}
                        referrerPolicy="no-referrer"
                        className="size-6 rounded-lg object-cover border border-[#0f5c4d]/25 dark:border-[#e0ceba]/30 shrink-0"
                      />
                    ) : (
                      <span className="inline-flex size-6 items-center justify-center rounded-lg bg-[#0f5c4d]/12 text-[#0f5c4d] dark:bg-[#e0ceba]/15 dark:text-[#e0ceba] shrink-0">
                        <CircleUserRound className="size-4" />
                      </span>
                    )}
                    <ChevronDown
                      className={`size-3 opacity-75 transition-transform duration-150 ${
                        profileDropdownOpen ? "rotate-180" : ""
                      }`}
                    />
                    <span
                      aria-hidden="true"
                      className="absolute -top-0.5 -right-0.5 size-2.5 rounded-full bg-emerald-500 ring-2 ring-background"
                    />
                  </button>

                  {profileDropdownOpen && (
                    <div
                      role="menu"
                      data-testid="desktop-profile-dropdown"
                      className="absolute right-0 top-full mt-2 z-50 w-80 rounded-2xl border border-border dark:border-white/15 bg-popover dark:bg-[#0a0a0a] shadow-2xl p-3 text-xs space-y-2.5"
                    >
                      {/* অ্যাকাউন্ট পরিচয় হেডার */}
                      <div className="flex items-center gap-2.5 p-2 rounded-xl bg-secondary/50 border border-border/60">
                        {profileAvatarUrl ? (
                          <img
                            src={profileAvatarUrl}
                            alt={profileDisplayName}
                            onError={() => setAvatarLoadError(true)}
                            referrerPolicy="no-referrer"
                            className="size-10 rounded-xl object-cover border border-primary/30 shrink-0"
                          />
                        ) : (
                          <div className="size-10 rounded-xl bg-gradient-to-br from-[#0f5c4d] to-[#0a463a] dark:from-[#b88e58] dark:to-[#8e5a07] text-white dark:text-[#0b0f13] flex items-center justify-center text-sm font-bold shrink-0 select-none">
                            {profileInitial}
                          </div>
                        )}
                        <div className="min-w-0 flex-1">
                          <div className="flex items-center gap-1.5">
                            <p className="font-bold text-sm text-foreground truncate">{profileDisplayName}</p>
                            <span className="inline-flex items-center rounded-full bg-primary/12 text-primary border border-primary/25 px-1.5 py-0.2 text-[9px] font-semibold shrink-0">
                              {isAdmin
                                ? lang === "bn"
                                  ? "অ্যাডমিন"
                                  : "Admin"
                                : lang === "bn"
                                ? "সদস্য"
                                : "Member"}
                            </span>
                          </div>
                          {user.email && (
                            <p className="text-[11px] text-muted-foreground truncate">{user.email}</p>
                          )}
                        </div>
                      </div>

                      {/* প্রোফাইল ও সেটিংস লিংকসমূহ */}
                      <div className="space-y-1">
                        <Link
                          to="/profile"
                          onClick={() => setProfileDropdownOpen(false)}
                          className="group golden-hover flex items-center justify-between px-2.5 py-2 rounded-xl text-foreground transition-colors"
                        >
                          <div className="flex items-center gap-2.5 min-w-0">
                            <span className="p-1.5 rounded-lg bg-primary/12 text-primary shrink-0">
                              <CircleUserRound className="size-3.5" />
                            </span>
                            <div className="min-w-0">
                              <p className="font-bold text-foreground">
                                {lang === "bn" ? "আমার প্রোফাইল" : "My Profile"}
                              </p>
                              <p className="text-[10px] text-muted-foreground truncate">
                                {lang === "bn" ? "সেটিংস ও বুকমার্ক পরিচালনা করুন" : "Manage saved settings & bookmarks"}
                              </p>
                            </div>
                          </div>
                          <ArrowRight className="size-3.5 opacity-60 shrink-0" />
                        </Link>

                        <div className="rounded-xl border border-border/70 bg-background/55 p-2 space-y-1.5">
                          <div className="flex items-center justify-between gap-2">
                            <Link
                              to="/settings"
                              onClick={() => setProfileDropdownOpen(false)}
                              className="flex items-center gap-2 font-bold text-foreground hover:text-primary transition-colors"
                            >
                              <Settings className="size-3.5 text-primary" />
                              <span>{lang === "bn" ? "পঠন ও ডিসপ্লে সেটিংস" : "Reading & Display Settings"}</span>
                            </Link>
                            <span
                              className={`inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-[10px] font-semibold border ${
                                cloudPrefStatus === "saved"
                                  ? "bg-emerald-500/12 text-emerald-700 dark:text-emerald-300 border-emerald-500/30"
                                  : cloudPrefStatus === "saving"
                                  ? "bg-amber-500/12 text-amber-700 dark:text-amber-300 border-amber-500/30"
                                  : "bg-secondary text-muted-foreground border-border"
                              }`}
                            >
                              {cloudPrefStatus === "saving" ? (
                                <>
                                  <Loader2 className="size-2.5 animate-spin" />
                                  <span>{lang === "bn" ? "সেভ হচ্ছে" : "Saving"}</span>
                                </>
                              ) : (
                                <>
                                  <Check className="size-2.5" />
                                  <span>{lang === "bn" ? "সিঙ্কড" : "Synced"}</span>
                                </>
                              )}
                            </span>
                          </div>

                          <div className="flex items-center gap-1.5">
                            <button
                              type="button"
                              onClick={handleQuickSaveCloudPrefs}
                              className="flex-1 inline-flex items-center justify-center gap-1.5 rounded-lg bg-primary/12 hover:bg-primary/20 text-primary border border-primary/25 px-2.5 py-1.5 text-[11px] font-semibold cursor-pointer transition-colors"
                            >
                              <Check className="size-3" />
                              <span>
                                {lang === "bn" ? "বর্তমান সেটিংস অ্যাকাউন্টে সেভ করুন" : "Save Current Settings to Account"}
                              </span>
                            </button>
                          </div>
                        </div>
                      </div>

                      {/* সংরক্ষিত বুকমার্কসমূহ প্রিভিউ */}
                      <div className="rounded-xl border border-border/70 bg-background/55 p-2 space-y-1.5">
                        <Link
                          to="/bookmarks"
                          onClick={() => setProfileDropdownOpen(false)}
                          className="flex items-center justify-between text-foreground hover:text-primary transition-colors"
                        >
                          <span className="inline-flex items-center gap-1.5 font-bold">
                            <Bookmark className="size-3.5 text-amber-600 dark:text-amber-400" />
                            <span>{lang === "bn" ? "আমার বুকমার্কসমূহ" : "My Bookmarks"}</span>
                          </span>
                          <span className="inline-flex items-center gap-1 rounded-full bg-amber-500/12 text-amber-700 dark:text-amber-300 border border-amber-500/25 px-2 py-0.5 text-[10px] font-bold">
                            {lang === "bn" ? `${formatNumberBn(bookmarks.length)}টি` : bookmarks.length}
                          </span>
                        </Link>

                        {bookmarks.length > 0 ? (
                          <div className="space-y-1 pt-0.5">
                            {bookmarks.slice(0, 3).map((b, idx) => {
                              const badge =
                                b.kind === "article"
                                  ? lang === "bn"
                                    ? "আর্টিকেল"
                                    : "Article"
                                  : b.kind === "ayah"
                                  ? lang === "bn"
                                    ? `আয়াত ${b.surah}:${b.ayah}`
                                    : `Ayah ${b.surah}:${b.ayah}`
                                  : lang === "bn"
                                  ? `সুরা ${b.surah}`
                                  : `Surah ${b.surah}`;

                              if (b.kind === "article") {
                                return (
                                  <Link
                                    key={`bm-a-${b.slug}-${idx}`}
                                    to="/articles/$slug"
                                    params={{ slug: b.slug }}
                                    onClick={() => setProfileDropdownOpen(false)}
                                    className="flex items-center justify-between gap-2 rounded-lg px-2 py-1 hover:bg-secondary/70 transition-colors text-[11px]"
                                  >
                                    <span className="truncate font-medium text-foreground">{b.label}</span>
                                    <span className="shrink-0 text-[9px] text-muted-foreground font-semibold">{badge}</span>
                                  </Link>
                                );
                              }

                              return (
                                <Link
                                  key={`bm-q-${b.kind}-${b.surah}-${b.ayah || 0}-${idx}`}
                                  to="/surah/$id"
                                  params={{ id: String(b.surah) }}
                                  {...(b.kind === "ayah" && b.ayah
                                    ? { search: { ayah: Number(b.ayah) }, hash: `ayah-${b.ayah}` }
                                    : { search: {} })}
                                  onClick={() => setProfileDropdownOpen(false)}
                                  className="flex items-center justify-between gap-2 rounded-lg px-2 py-1 hover:bg-secondary/70 transition-colors text-[11px]"
                                >
                                  <span className="truncate font-medium text-foreground">{b.label}</span>
                                  <span className="shrink-0 text-[9px] text-muted-foreground font-semibold">{badge}</span>
                                </Link>
                              );
                            })}
                          </div>
                        ) : (
                          <p className="text-[10px] text-muted-foreground px-0.5">
                            {lang === "bn"
                              ? "কোনো সুরা, আয়াত বা আর্টিকেল বুকমার্ক করলে এখানে পাবেন।"
                              : "Bookmark surahs, ayahs, or articles to access them here."}
                          </p>
                        )}
                      </div>

                      {isAdmin && (
                        <Link
                          to="/admin"
                          onClick={() => setProfileDropdownOpen(false)}
                          className="group golden-hover flex items-center justify-between px-2.5 py-2 rounded-xl border border-amber-500/25 bg-amber-500/[0.06] text-foreground transition-colors"
                        >
                          <div className="flex items-center gap-2 font-bold">
                            <LayoutGrid className="size-3.5 text-amber-600 dark:text-amber-400" />
                            <span>{lang === "bn" ? "অ্যাডমিন ড্যাশবোর্ড" : "Admin Dashboard"}</span>
                          </div>
                          <ArrowRight className="size-3.5 opacity-60" />
                        </Link>
                      )}

                      {/* লগআউট */}
                      <div className="pt-1 border-t border-border/60">
                        <button
                          type="button"
                          onClick={async () => {
                            setProfileDropdownOpen(false);
                            await handleLogout();
                          }}
                          className="w-full flex items-center justify-center gap-1.5 rounded-xl border border-destructive/30 bg-destructive/[0.06] hover:bg-destructive hover:text-white text-destructive px-3 py-1.5 text-xs font-semibold cursor-pointer transition-colors"
                        >
                          <LogOut className="size-3.5" />
                          <span>{lang === "bn" ? "লগআউট" : "Log out"}</span>
                        </button>
                      </div>
                    </div>
                  )}
                </div>
              );
            })() : (
              <Link
                to="/auth"
                title={lang === "bn" ? "লগইন করুন" : "Sign In"}
                aria-label={lang === "bn" ? "লগইন করুন" : "Sign In"}
                className={`group flex size-8.5 items-center justify-center rounded-xl border transition-all cursor-pointer shrink-0 active:scale-95 ${
                  currentPath === "/auth"
                    ? "golden-active font-bold"
                    : "btn-logo-outline"
                }`}
              >
                <LogIn className="size-3.5 sm:size-4" />
                <span className="sr-only">{lang === "bn" ? "লগইন করুন" : "Sign In"}</span>
              </Link>
            )}
          </div>

          {/* ডান পাশের মোবাইল ও ট্যাবলেট অ্যাকশন বাটনসমূহ (শুধুমাত্র < lg স্ক্রিনে দৃশ্যমান) */}
          <div className="flex lg:hidden items-center gap-1.5 shrink-0 ml-auto">
            {user && isAdmin && (
              <Link
                to="/admin"
                title={lang === "bn" ? "ড্যাশবোর্ড" : "Dashboard"}
                aria-label="Dashboard"
                className="btn-logo-outline flex size-8.5 items-center justify-center rounded-xl transition-colors"
              >
                <LayoutGrid className="size-4" />
              </Link>
            )}
            {user ? (
              <button
                type="button"
                onClick={handleLogout}
                title={lang === "bn" ? `লগআউট (${user.email || ""})` : `Log out (${user.email || ""})`}
                aria-label={lang === "bn" ? "লগআউট" : "Log out"}
                className="flex size-8.5 items-center justify-center rounded-xl border border-border dark:border-white/15 bg-card/90 dark:bg-[#141414] text-red-500 hover:bg-destructive hover:text-white transition-colors cursor-pointer"
              >
                <LogOut className="size-4" />
              </button>
            ) : (
              <Link
                to="/auth"
                title={lang === "bn" ? "লগইন করুন" : "Sign In"}
                aria-label={lang === "bn" ? "লগইন করুন" : "Sign In"}
                className="btn-logo-outline flex size-8.5 items-center justify-center rounded-xl transition-colors"
              >
                <LogIn className="size-4" />
                <span className="sr-only">{lang === "bn" ? "লগইন করুন" : "Sign In"}</span>
              </Link>
            )}
          </div>
        </div>

        {/* মোবাইল ভিউ: লোগোর নিচে ৫-কলাম বিশিষ্ট ফিক্সড/স্টিকি টপ সাব-হেডার বার */}
        <div
          aria-label="Mobile Top Sub-Navigation"
          className="lg:hidden w-full h-11 bg-card/90 dark:bg-black backdrop-blur-md border-t border-border dark:border-white/15 flex items-center justify-around px-2 shadow-2xs"
        >
          {/* ১. Theme */}
          <button
            type="button"
            onClick={cycleTheme}
            title={getThemeDetails().title}
            aria-label={lang === "bn" ? `থিম ${getThemeDetails().num} পরিবর্তন করুন` : `Toggle Theme ${getThemeDetails().num}`}
            className="relative golden-hover flex size-10 items-center justify-center rounded-xl text-foreground transition-all cursor-pointer group active:scale-95"
          >
            <span className="transition-transform duration-200 group-hover:scale-115 [&>svg]:size-5 [&>svg]:text-current">
              <Sun className="size-4 text-[#0f5c4d] dark:hidden" />
              <Moon className="hidden size-4 text-[#e0ceba] dark:block" />
            </span>
            <span className="absolute top-0.5 right-0.5 flex items-center justify-center min-w-3.5 h-3.5 px-0.5 rounded-full bg-[#0f5c4d] text-white dark:bg-[#e0ceba] dark:text-[#343433] text-[8.5px] font-bold font-mono leading-none shadow-2xs pointer-events-none select-none border border-background">
              <span className="dark:hidden">1</span>
              <span className="hidden dark:inline">2</span>
            </span>
          </button>

          {/* ২. Language */}
          {headerSettings?.showLangSwitch !== false && (
            <button
              type="button"
              onClick={toggleLang}
              title={lang === "bn" ? "Switch to English" : "বাংলায় পরিবর্তন করুন"}
              aria-label={lang === "bn" ? "Switch to English" : "বাংলায় পরিবর্তন করুন"}
              className="golden-hover flex h-10 px-2.5 items-center justify-center gap-1.5 rounded-xl text-foreground transition-colors cursor-pointer active:scale-95 group"
            >
              <Languages className="size-4.5 text-primary" />
              <span className="uppercase font-mono text-xs font-bold text-foreground">{lang}</span>
            </button>
          )}

          {/* ৩. Search */}
          {headerSettings?.showSearch !== false && (
            <button
              type="button"
              onClick={() => setSearchOpen(true)}
              title={lang === "bn" ? "অনুসন্ধান (কুরআন, বিষয় ও আর্টিকেল)" : "Search (Quran, Topics & Articles)"}
              aria-label={lang === "bn" ? "অনুসন্ধান" : "Search"}
              className="golden-hover flex size-10 items-center justify-center rounded-xl text-primary transition-colors cursor-pointer active:scale-95 group"
            >
              <Search className="size-5 hover:scale-110 transition-transform" />
            </button>
          )}

          {/* ৪. Articles */}
          <Link
            to="/articles"
            title={lang === "bn" ? "আর্টিকেল" : "Articles"}
            aria-label={lang === "bn" ? "আর্টিকেল" : "Articles"}
            className={`flex size-10 items-center justify-center rounded-xl transition-all cursor-pointer active:scale-95 group ${
              currentPath === "/articles" || currentPath.startsWith("/articles/")
                ? "golden-active font-bold shadow-xs"
                : "golden-hover text-foreground"
            }`}
          >
            <FileText className="size-5 text-primary" />
            <span className="sr-only">{lang === "bn" ? "আর্টিকেল" : "Articles"}</span>
          </Link>

          {/* ৫. Sync */}
          <DeferredDualSupportSyncBadge variant="ghost" className="size-10" lang={lang} />
        </div>
      </header>

      {/* গ্লোবাল ফটোকার্ড পপ-আপ উইন্ডো (অন-ডিমান্ড লেজি লোড) */}
      {photocardOpen && (
        <React.Suspense fallback={null}>
          <AyahPhotoCardDialog
            open={photocardOpen}
            onOpenChange={setPhotocardOpen}
            surahId={activeSurahId}
            initialAyah={1}
          />
        </React.Suspense>
      )}

      {/* গ্লোবাল সার্চ ডায়ালগ (অন-ডিমান্ড লেজি লোড) */}
      {searchOpen && (
        <React.Suspense fallback={null}>
          <GlobalSearchDialog open={searchOpen} onOpenChange={setSearchOpen} />
        </React.Suspense>
      )}
    </>
  );
}
