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
  Languages, 
  Info,
  Search,
  Moon,
  Sun,
  LogIn,
  LogOut,
  LayoutGrid,
  Compass,
  Download,
  ChevronRight,
  Flame,
  Eye,
  Layers,
  Sparkles,
  BookOpen,
  Atom,
  Users,
  ShieldCheck,
  Clock,
  HelpCircle
} from "lucide-react";
import { useQueryClient } from "@tanstack/react-query";
import { usePrefs, type ThemeMode } from "@/lib/prefs";
import { useIsAdmin, signOutFast, useSession } from "@/lib/auth";
import { useHeaderSettings } from "@/lib/site";
import { toast } from "sonner";
import { useCategories, useMenuItems } from "@/lib/menu";
import { useFeaturedArticles } from "@/lib/featuredArticles";
import { formatNumberBn } from "@/lib/visitorTracker";
import { QuranExplorerLogo } from "@/components/QuranExplorerLogo";
import { ARTICLE_TOPICS } from "@/lib/articleTopics";
import { scrollToHero } from "@/lib/utils";

const TOPIC_ICONS: Record<string, any> = {
  Sparkles,
  BookOpen,
  Atom,
  Flame,
  Users,
  ShieldCheck,
  Compass,
  Clock,
  HelpCircle,
};
const GlobalSearchDialog = React.lazy(() =>
  import("@/components/GlobalSearchDialog").then((m) => ({
    default: m.GlobalSearchDialog,
  }))
);
import { QuranLogoBadge } from "@/components/QuranLogoBadge";
import { DualSupportSyncBadge } from "@/components/DualSupportSyncBadge";

export function SiteHeader() {
  const { prefs, updatePref, toggleLang, lang, themeMode, setThemeMode } = usePrefs();
  const { data: headerSettings } = useHeaderSettings();
  const { isAdmin } = useIsAdmin();
  const categoriesQuery = useCategories();
  const headerMenuQuery = useMenuItems("header");
  const menuCategories = (categoriesQuery.data || []).filter((c: any) => Boolean(c.show_in_menu));
  const customMenuItems = headerMenuQuery.data || [];
  const { data: featuredArticles = [] } = useFeaturedArticles();
  const [searchOpen, setSearchOpen] = useState(false);
  const [articlesDropdownOpen, setArticlesDropdownOpen] = useState(false);
  const [topicSubmenuOpen, setTopicSubmenuOpen] = useState(false);
  const [featuredSubmenuOpen, setFeaturedSubmenuOpen] = useState(false);
  const { user } = useSession();
  const routerState = useRouterState();
  const navigate = useNavigate();
  const queryClient = useQueryClient();
  const currentPath = routerState.location.pathname;

  const closeArticlesMenu = () => {
    setArticlesDropdownOpen(false);
    setTopicSubmenuOpen(false);
    setFeaturedSubmenuOpen(false);
    if (typeof document !== "undefined" && document.activeElement instanceof HTMLElement) {
      document.activeElement.blur();
    }
  };

  useEffect(() => {
    closeArticlesMenu();
  }, [routerState.location.pathname, routerState.location.search]);

  const currentTheme: ThemeMode = themeMode === "dark" ? "dark" : "sepia";

  const cycleTheme = () => {
    const next: ThemeMode = currentTheme === "sepia" ? "dark" : "sepia";
    setThemeMode(next);

    const themeNames: Record<ThemeMode, { num: number; bn: string; en: string }> = {
      dark: { num: 1, bn: "লাক্সারি ও গোল্ডেন", en: "Luxury Obsidian & Gold" },
      sepia: { num: 2, bn: "মুসহাফ সেপিয়া", en: "Mushaf Sepia" },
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
      case "dark":
      default:
        return {
          num: 1,
          icon: <Moon className="size-4 text-[#ecd599]" />,
          name: lang === "bn" ? "লাক্সারি গোল্ড" : "Luxury Gold",
          title: lang === "bn" ? "থিম ১: লাক্সারি ও গোল্ডেন (ক্লিক করলে মুসহাফ সেপিয়া হবে)" : "Theme 1: Luxury Obsidian & Gold (Click for Mushaf Sepia)",
        };
      case "sepia":
        return {
          num: 2,
          icon: <Sun className="size-4 text-[#e0a838]" />,
          name: lang === "bn" ? "মুসহাফ সেপিয়া" : "Mushaf Sepia",
          title: lang === "bn" ? "থিম ২: মুসহাফ সেপিয়া (ক্লিক করলে লাক্সারি গোল্ড হবে)" : "Theme 2: Mushaf Sepia (Click for Luxury Gold)",
        };
    }
  };

  const handleLogout = async () => {
    await signOutFast(queryClient);
    toast.success(lang === "bn" ? "লগআউট সফল হয়েছে" : "Logged out successfully");
    navigate({ to: "/" });
  };

  const navItems = [
    { to: "/", label: lang === "bn" ? "হোম" : "Home", icon: Home },
    { to: "/lexicon", label: lang === "bn" ? "অভিধান" : "Lexicon", icon: BookA },
    { to: "/articles", label: lang === "bn" ? "আর্টিকেল" : "Articles", icon: FileText },
    { to: "/authors", label: lang === "bn" ? "লেখকবৃন্দ" : "Authors", icon: PenTool },
    { to: "/bookmarks", label: lang === "bn" ? "বুকমার্ক" : "Bookmarks", icon: Bookmark },
    ...(user && isAdmin ? [{ to: "/admin", label: lang === "bn" ? "ড্যাশবোর্ড" : "Dashboard", icon: LayoutGrid }] : []),
    { to: "/download", label: lang === "bn" ? "অ্যাপ ডাউনলোড" : "Download App", icon: Download },
    { to: "/about", label: lang === "bn" ? "পরিচিতি" : "About", icon: Info },
    { to: "/readme", label: lang === "bn" ? "অন্বেষা" : "Readme", icon: Compass },
    { to: "/contact", label: lang === "bn" ? "যোগাযোগ" : "Contact", icon: Mail },
  ];

  return (
    <>
      <header className={`${headerSettings?.stickyHeader !== false ? "sticky top-0" : "relative"} z-40 w-full border-b border-[#b88e58]/25 bg-[#0b0f13]/95 backdrop-blur-md transition-colors text-stone-100`}>
        {/* জরুরি নোটিশ / ঘোষণা বার (যদি সক্রিয় থাকে) */}
        {headerSettings?.announcement?.enabled && headerSettings?.announcement?.text && (
          <div className="bg-[#12171f] text-[#ecd599] py-1.5 px-4 text-center text-xs font-medium flex items-center justify-center gap-2 border-b border-[#b88e58]/30">
            {headerSettings.announcement.link ? (
              <a
                href={headerSettings.announcement.link}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:underline inline-flex items-center gap-1.5 text-[#ecd599]"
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
        <div className="w-full flex h-14 sm:h-16 items-center justify-between px-2 sm:px-5 lg:px-6 xl:px-8">
          
          {/* লোগো ও ব্র্যান্ডিং (Left side - সবসময় সম্পূর্ণ দৃশ্যমান, shrink-0) */}
          <Link 
            to="/" 
            resetScroll={true}
            title={lang === "bn" ? "কুরআন অন্বেষা — হোম" : "Quran Explorer — Home"}
            aria-label={lang === "bn" ? "কুরআন অন্বেষা — হোম" : "Quran Explorer — Home"}
            onClick={(e) => {
              if (currentPath === "/") {
                e.preventDefault();
                scrollToHero();
              }
            }}
            className="group flex items-center gap-2 sm:gap-2.5 shrink-0 select-none mr-1 sm:mr-4 cursor-pointer"
          >
            <QuranLogoBadge className="h-8.5 w-8.5 sm:h-9.5 sm:w-9.5 rounded-[5px] shrink-0" iconClassName="size-4.5 sm:size-5" />
            <QuranExplorerLogo size="md" variant="dark" />
          </Link>

          {/* প্রধান ন্যাভিগেশন মেনু (ডেস্কটপ - lg স্ক্রিন থেকে দৃশ্যমান) */}
          <nav className="hidden lg:flex items-center gap-0.5 xl:gap-1.5 2xl:gap-2 shrink-0">
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = currentPath === item.to || (item.to !== "/" && currentPath.startsWith(item.to));
              if (item.to === "/settings" || item.to === "/admin") return null;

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
                      className={`flex items-center gap-1 xl:gap-1.5 rounded-lg px-1.5 xl:px-2.5 py-1.5 text-xs font-medium transition-all whitespace-nowrap ${
                        isActive
                          ? "bg-[#b88e58]/20 text-[#ecd599] font-semibold border border-[#b88e58]/35"
                          : "text-stone-300 hover:bg-white/10 hover:text-white"
                      }`}
                    >
                      <Icon className="size-3.5 shrink-0 hidden xl:block" />
                      <span>{item.label}</span>
                      <ChevronRight className={`size-3 transition-transform opacity-70 ml-0.5 ${articlesDropdownOpen ? "rotate-90" : ""}`} />
                    </Link>

                    {/* ড্রপডাউন মেনু: ফিচার্ড পোস্ট ও ক্যাটাগরিসমূহ */}
                    {articlesDropdownOpen && (
                      <div className="absolute top-full left-0 pt-1 z-50 min-w-[210px] animate-in fade-in-50 zoom-in-95 duration-100">
                        <div className="rounded-xl border border-[#b88e58]/30 bg-[#12171f]/98 backdrop-blur-md p-1.5 shadow-2xl text-xs space-y-0.5 text-stone-200">
                          <Link
                            to="/articles"
                            onClick={closeArticlesMenu}
                            className="flex items-center gap-2 px-2.5 py-1.5 rounded-lg font-medium text-stone-200 hover:bg-white/10 hover:text-[#ecd599] transition-colors"
                          >
                            <FileText className="size-3.5 text-[#ecd599]" />
                            <span>{lang === "bn" ? "সকল আর্টিকেল" : "All Articles"}</span>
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
                              className={`w-full flex items-center justify-between px-2.5 py-1.5 rounded-lg font-medium transition-colors cursor-pointer ${
                                topicSubmenuOpen ? "bg-[#b88e58]/20 text-[#ecd599]" : "text-stone-200 hover:bg-white/10 hover:text-[#ecd599]"
                              }`}
                            >
                              <div className="flex items-center gap-2">
                                <Layers className="size-3.5 text-[#ecd599]" />
                                <span>{lang === "bn" ? "বিষয়ভিত্তিক" : "By Topics"}</span>
                                <span className="text-[10px] font-mono px-1 py-0.5 rounded bg-[#b88e58]/25 text-[#ecd599] font-bold leading-none">
                                  ৯
                                </span>
                              </div>
                              <ChevronRight className="size-3 text-stone-400 translate-x-0.5" />
                            </Link>

                            {/* বিষয়ভিত্তিক ফ্লাইআউট প্যানেল (ডানে প্রসারিত) */}
                            {topicSubmenuOpen && (
                              <div className="absolute top-0 left-full pl-1 z-50 w-72 sm:w-80 animate-in fade-in-50 zoom-in-95 duration-100">
                                <div className="rounded-xl border border-[#b88e58]/30 bg-[#12171f]/98 backdrop-blur-md p-2 shadow-2xl text-xs space-y-1 text-stone-200">
                                  <div className="px-2 py-1.5 border-b border-[#b88e58]/20 flex items-center justify-between">
                                    <div className="flex items-center gap-1.5 font-bold text-stone-100">
                                      <Layers className="size-3.5 text-[#ecd599]" />
                                      <span>{lang === "bn" ? "বিষয়ভিত্তিক গবেষণা" : "Thematic Clusters"}</span>
                                    </div>
                                    <Link
                                      to="/articles/topics"
                                      onClick={closeArticlesMenu}
                                      className="text-[10px] text-[#ecd599] hover:underline font-semibold"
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
                                          className="flex items-center justify-between p-1.5 rounded-lg hover:bg-white/10 transition-colors group/item"
                                        >
                                          <div className="flex items-center gap-2 min-w-0">
                                            <div className="p-1 rounded-md border border-[#b88e58]/25 bg-black/30 shrink-0">
                                              <IconComponent className="size-3 text-[#ecd599]" />
                                            </div>
                                            <span className="font-medium text-[11px] truncate text-stone-200 group-hover/item:text-[#ecd599] transition-colors">
                                              {lang === "en" && topic.name_en ? topic.name_en : topic.name_bn}
                                            </span>
                                          </div>
                                          <ChevronRight className="size-3 text-stone-400 shrink-0 group-hover/item:translate-x-0.5 transition-transform" />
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
                              className={`w-full flex items-center justify-between px-2.5 py-1.5 rounded-lg font-medium transition-colors cursor-pointer ${
                                featuredSubmenuOpen ? "bg-[#b88e58]/20 text-[#ecd599]" : "text-stone-200 hover:bg-white/10 hover:text-[#ecd599]"
                              }`}
                            >
                              <div className="flex items-center gap-2">
                                <Flame className="size-3.5 text-amber-400 fill-amber-400/20" />
                                <span>{lang === "bn" ? "ফিচার্ড পোস্ট" : "Featured Posts"}</span>
                                <span className="text-[10px] font-mono px-1 py-0.5 rounded bg-amber-500/25 text-amber-300 font-bold leading-none">
                                  ১৫
                                </span>
                              </div>
                              <ChevronRight className="size-3 text-stone-400 translate-x-0.5" />
                            </button>

                            {/* ফ্লাইআউট সাব-মেন্যু প্যানেল (ডানে প্রসারিত) */}
                            {featuredSubmenuOpen && (
                              <div className="absolute top-0 left-full pl-1 z-50 w-72 sm:w-80 animate-in fade-in-50 zoom-in-95 duration-100">
                                <div className="rounded-xl border border-[#b88e58]/30 bg-[#12171f]/98 backdrop-blur-md p-2 shadow-2xl text-xs space-y-1 text-stone-200">
                                  <div className="px-2 py-1.5 border-b border-[#b88e58]/20 flex items-center justify-between">
                                    <div className="flex items-center gap-1.5 font-bold text-stone-100">
                                      <Flame className="size-3.5 text-amber-400" />
                                      <span>{lang === "bn" ? "সর্বাধিক পঠিত ১৫টি আর্টিকেল" : "Top 15 Most-Read Articles"}</span>
                                    </div>
                                    <span className="text-[9px] text-stone-400 font-mono bg-white/10 px-1.5 py-0.5 rounded">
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
                                          className="flex items-center gap-2 p-1.5 rounded-lg hover:bg-white/10 transition-colors group/item"
                                        >
                                          <span
                                            className={`size-5 rounded-md flex items-center justify-center text-[10px] font-bold shrink-0 ${
                                              rank === 1
                                                ? "bg-amber-500/25 text-amber-300 border border-amber-500/40"
                                                : rank === 2
                                                ? "bg-slate-400/25 text-slate-200 border border-slate-400/40"
                                                : rank === 3
                                                ? "bg-amber-700/30 text-amber-300 border border-amber-700/40"
                                                : "bg-white/10 text-stone-400"
                                            }`}
                                          >
                                            {lang === "bn" ? formatNumberBn(rank) : rank}
                                          </span>
                                          <span className="font-medium text-[11px] truncate flex-1 text-stone-200 group-hover/item:text-[#ecd599] transition-colors">
                                            {lang === "en" && art.title_en ? art.title_en : art.title_bn}
                                          </span>
                                          {art.views > 0 && (
                                            <span className="text-[9px] text-stone-400 font-mono shrink-0 flex items-center gap-0.5">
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
                              <div className="my-1 border-t border-[#b88e58]/20" />
                              <div className="px-2.5 py-1 text-[10px] font-semibold text-stone-400 uppercase tracking-wider">
                                {lang === "bn" ? "ক্যাটাগরি" : "Categories"}
                              </div>
                              {menuCategories.map((c: any) => (
                                <Link
                                  key={c.id || c.slug}
                                  to="/articles"
                                  search={{ category: c.slug }}
                                  rel="nofollow"
                                  onClick={closeArticlesMenu}
                                  className="flex items-center justify-between px-2.5 py-1.5 rounded-lg text-stone-300 hover:text-[#ecd599] hover:bg-white/10 transition-colors"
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
                  className={`flex items-center gap-1 xl:gap-1.5 rounded-lg px-1.5 xl:px-2.5 py-1.5 text-xs font-medium transition-all whitespace-nowrap cursor-pointer ${
                    isActive
                      ? "bg-[#b88e58]/20 text-[#ecd599] font-semibold border border-[#b88e58]/35"
                      : "text-stone-300 hover:bg-white/10 hover:text-white"
                  }`}
                >
                  <Icon className="size-3.5 shrink-0 hidden xl:block" />
                  <span>{item.label}</span>
                </Link>
              );
            })}

            {/* কাস্টম হেডার মেনু আইটেমসমূহ (যদি MenuAdmin এ হেডার মেনু যোগ করা থাকে) */}
            {customMenuItems.map((m: any) => (
              <a
                key={m.id}
                href={m.href}
                className="flex items-center gap-1 xl:gap-1.5 rounded-lg px-1.5 xl:px-2.5 py-1.5 text-xs font-medium text-stone-300 hover:bg-white/10 hover:text-white transition-all whitespace-nowrap"
              >
                <span>{lang === "en" && m.label_en ? m.label_en : m.label_bn}</span>
              </a>
            ))}
          </nav>

          {/* ডান পাশের ডেস্কটপ অ্যাকশন আইকনসমূহ (শুধুমাত্র lg স্ক্রিন থেকে দৃশ্যমান) */}
          <div className="hidden lg:flex items-center gap-1 sm:gap-1.5 md:gap-2 shrink-0 ml-1 sm:ml-4">
            
            {/* ১. Theme (ডেস্কটপ) */}
            <button
              type="button"
              onClick={cycleTheme}
              title={getThemeDetails().title}
              aria-label={lang === "bn" ? `থিম ${getThemeDetails().num} পরিবর্তন করুন` : `Toggle Theme ${getThemeDetails().num}`}
              className="relative flex size-8.5 items-center justify-center rounded-xl border border-[#b88e58]/35 bg-[#12171f] text-stone-200 hover:bg-white/10 hover:text-[#ecd599] hover:border-[#b88e58]/60 transition-all cursor-pointer group shrink-0 shadow-2xs active:scale-95"
            >
              <span className="transition-transform duration-200 group-hover:scale-115">
                {getThemeDetails().icon}
              </span>
              <span className="absolute -top-1 -right-1 flex items-center justify-center min-w-3.5 h-3.5 px-0.5 rounded-full bg-[#b88e58] text-white text-[8.5px] font-bold font-mono leading-none shadow-2xs pointer-events-none select-none border border-[#0b0f13]">
                {getThemeDetails().num}
              </span>
            </button>

            {/* ২. Language (ডেস্কটপ) */}
            {headerSettings?.showLangSwitch !== false && (
              <button
                type="button"
                onClick={toggleLang}
                title={lang === "bn" ? "Switch to English" : "বাংলায় পরিবর্তন করুন"}
                aria-label={lang === "bn" ? "Switch to English" : "বাংলায় পরিবর্তন করুন"}
                className="flex h-8.5 items-center gap-1 rounded-xl border border-[#b88e58]/35 bg-[#12171f] px-2 text-xs font-semibold text-stone-200 hover:bg-white/10 hover:text-[#ecd599] hover:border-[#b88e58]/60 transition-colors cursor-pointer shrink-0 shadow-2xs active:scale-95"
              >
                <Languages className="size-3.5 text-[#ecd599]" />
                <span className="uppercase font-mono text-[11px] text-stone-200">{lang}</span>
              </button>
            )}

            {/* ৩. Search (ডেস্কটপ সার্চ বাটন Ctrl + K) */}
            {headerSettings?.showSearch !== false && (
              <button
                type="button"
                onClick={() => setSearchOpen(true)}
                title={lang === "bn" ? "কুরআন, বিষয় ও আর্টিকেল খুঁজুন (Ctrl + K)" : "Search Quran, Topics & Articles (Ctrl + K)"}
                aria-label="Search"
                className="flex size-8.5 2xl:w-auto 2xl:px-2.5 items-center justify-center rounded-xl border border-[#b88e58]/35 bg-[#12171f] text-stone-300 hover:text-white hover:bg-white/10 hover:border-[#b88e58]/60 transition-all cursor-pointer text-xs group shrink-0 shadow-2xs active:scale-95"
              >
                <Search className="size-3.5 sm:size-4 text-[#ecd599] group-hover:scale-110 transition-transform" />
                <span className="hidden 2xl:inline font-medium text-[11px] ml-1.5 text-stone-300">
                  {lang === "bn" ? "অনুসন্ধান..." : "Search..."}
                </span>
                <kbd className="hidden 2xl:inline-flex items-center rounded border border-[#b88e58]/30 bg-black/40 px-1 text-[9px] font-mono font-semibold text-stone-400 ml-1.5">
                  ⌘K
                </kbd>
              </button>
            )}

            {/* ৪. Sync (ডেস্কটপ ডুয়াল সাপোর্ট অফলাইন/অনলাইন সিঙ্ক আইকন বাটন) */}
            <DualSupportSyncBadge variant="headerDark" className="flex shrink-0 size-8.5" />

            {/* ৫. ডেস্কটপ এডমিন ড্যাশবোর্ড / সেটিংস বাটন */}
            {user && isAdmin ? (
              <Link
                to="/admin"
                title={lang === "bn" ? "ড্যাশবোর্ড (Dashboard)" : "Admin Dashboard"}
                aria-label="Dashboard"
                className={`flex size-8.5 items-center justify-center rounded-xl border transition-all cursor-pointer shrink-0 shadow-2xs active:scale-95 ${
                  currentPath.startsWith("/admin")
                    ? "border-[#b88e58] text-[#ecd599] font-bold bg-[#b88e58]/20"
                    : "border-[#b88e58]/35 bg-[#12171f] text-stone-300 hover:text-[#ecd599] hover:bg-white/10 hover:border-[#b88e58]/60"
                }`}
              >
                <LayoutGrid className="size-4 hover:scale-110 transition-transform text-[#ecd599]" />
                <span className="sr-only">{lang === "bn" ? "ড্যাশবোর্ড" : "Dashboard"}</span>
              </Link>
            ) : (
              <Link
                to="/settings"
                title={lang === "bn" ? "সেটিংস ও পছন্দসমূহ" : "Settings & Preferences"}
                aria-label="Settings"
                className={`flex size-8.5 items-center justify-center rounded-xl border transition-colors cursor-pointer shrink-0 shadow-2xs active:scale-95 ${
                  currentPath === "/settings"
                    ? "border-[#b88e58] text-[#ecd599] font-bold bg-[#b88e58]/20"
                    : "border-[#b88e58]/35 bg-[#12171f] text-stone-300 hover:text-[#ecd599] hover:bg-white/10 hover:border-[#b88e58]/60"
                }`}
              >
                <Settings className="size-4 hover:rotate-45 transition-transform text-[#ecd599]" />
                <span className="sr-only">{lang === "bn" ? "সেটিংস ও পছন্দসমূহ" : "Settings"}</span>
              </Link>
            )}

            {/* ৬. ডেস্কটপ লগইন / লগআউট বাটন */}
            {user ? (
              <button
                type="button"
                onClick={handleLogout}
                title={lang === "bn" ? "লগআউট" : "Log out"}
                aria-label={lang === "bn" ? "লগআউট" : "Log out"}
                className="flex size-8.5 items-center justify-center rounded-xl border border-rose-500/30 bg-[#12171f] text-rose-400 hover:bg-rose-500/15 hover:text-rose-300 hover:border-rose-500/50 transition-colors cursor-pointer shrink-0 shadow-2xs active:scale-95"
              >
                <LogOut className="size-3.5 sm:size-4 text-rose-400" />
              </button>
            ) : (
              <Link
                to="/auth"
                title={lang === "bn" ? "লগইন করুন" : "Sign In"}
                aria-label={lang === "bn" ? "লগইন করুন" : "Sign In"}
                className="flex size-8.5 items-center justify-center rounded-xl border border-[#b88e58]/35 bg-[#12171f] text-[#ecd599] hover:bg-white/10 hover:text-white hover:border-[#b88e58]/60 transition-colors cursor-pointer shrink-0 shadow-2xs active:scale-95"
              >
                <LogIn className="size-3.5 sm:size-4 text-[#ecd599]" />
                <span className="sr-only">{lang === "bn" ? "লগইন করুন" : "Sign In"}</span>
              </Link>
            )}
          </div>
        </div>

        {/* ========================================================================= */}
        {/* মোবাইল ভিউ ও মোবাইল অ্যাপ: লোগোর নিচে ৫-কলাম বিশিষ্ট ফিক্সড/স্টিকি টপ সাব-হেডার বার */}
        {/* ৫টি কলাম: ১. Theme, ২. Language, ৩. Search, ৪. Downloads, ৫. Sync */}
        {/* ৫-কলাম বিশিষ্ট বটম বারের অনুরূপ সিমেট্রিক্যাল ও ইউজার-ফ্রেন্ডলি টাচ ফ্রেন্ডলি ডিজাইন */}
        {/* ========================================================================= */}
        <div
          aria-label="Mobile Top Sub-Navigation"
          className="lg:hidden w-full h-11 bg-[#0b0f13]/95 backdrop-blur-md border-t border-[#b88e58]/20 flex items-center justify-around px-2 shadow-2xs"
        >
          {/* ১. Theme */}
          <button
            type="button"
            onClick={cycleTheme}
            title={getThemeDetails().title}
            aria-label={lang === "bn" ? `থিম ${getThemeDetails().num} পরিবর্তন করুন` : `Toggle Theme ${getThemeDetails().num}`}
            className="relative flex size-10 items-center justify-center rounded-xl text-stone-300 hover:text-[#ecd599] hover:bg-white/10 transition-all cursor-pointer group active:scale-95"
          >
            <span className="transition-transform duration-200 group-hover:scale-115 [&>svg]:size-5 text-stone-200">
              {getThemeDetails().icon}
            </span>
            <span className="absolute top-0.5 right-0.5 flex items-center justify-center min-w-3.5 h-3.5 px-0.5 rounded-full bg-[#b88e58] text-white text-[8.5px] font-bold font-mono leading-none shadow-2xs pointer-events-none select-none border border-[#0b0f13]">
              {getThemeDetails().num}
            </span>
          </button>

          {/* ২. Language */}
          {headerSettings?.showLangSwitch !== false && (
            <button
              type="button"
              onClick={toggleLang}
              title={lang === "bn" ? "Switch to English" : "বাংলায় পরিবর্তন করুন"}
              aria-label={lang === "bn" ? "Switch to English" : "বাংলায় পরিবর্তন করুন"}
              className="flex h-10 px-2.5 items-center justify-center gap-1.5 rounded-xl text-stone-300 hover:text-[#ecd599] hover:bg-white/10 transition-colors cursor-pointer active:scale-95"
            >
              <Languages className="size-4.5 text-[#ecd599]" />
              <span className="uppercase font-mono text-xs font-bold text-stone-200">{lang}</span>
            </button>
          )}

          {/* ৩. Search */}
          {headerSettings?.showSearch !== false && (
            <button
              type="button"
              onClick={() => setSearchOpen(true)}
              title={lang === "bn" ? "অনুসন্ধান (কুরআন, বিষয় ও আর্টিকেল)" : "Search (Quran, Topics & Articles)"}
              aria-label={lang === "bn" ? "অনুসন্ধান" : "Search"}
              className="flex size-10 items-center justify-center rounded-xl text-[#ecd599] hover:bg-white/10 transition-colors cursor-pointer active:scale-95"
            >
              <Search className="size-5 hover:scale-110 transition-transform" />
            </button>
          )}

          {/* ৪. Downloads */}
          <Link
            to="/download"
            title={lang === "bn" ? "অ্যাপ ডাউনলোড" : "Download App"}
            aria-label={lang === "bn" ? "অ্যাপ ডাউনলোড" : "Download App"}
            className={`flex size-10 items-center justify-center rounded-xl transition-all cursor-pointer active:scale-95 ${
              currentPath === "/download"
                ? "text-[#ecd599] bg-[#b88e58]/20 font-bold border border-[#b88e58]/35"
                : "text-stone-300 hover:text-[#ecd599] hover:bg-white/10"
            }`}
          >
            <Download className="size-5 text-[#ecd599]" />
            <span className="sr-only">{lang === "bn" ? "অ্যাপ ডাউনলোড" : "Download App"}</span>
          </Link>

          {/* ৫. Sync */}
          <DualSupportSyncBadge variant="ghost" className="size-10" />
        </div>
      </header>

      {/* গ্লোবাল সার্চ ডায়ালগ (অন-ডিমান্ড লেজি লোড) */}
      {searchOpen && (
        <React.Suspense fallback={null}>
          <GlobalSearchDialog open={searchOpen} onOpenChange={setSearchOpen} />
        </React.Suspense>
      )}
    </>
  );
}