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
  Download,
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
  BarChart3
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
  const [photocardOpen, setPhotocardOpen] = useState(false);
  const [articlesDropdownOpen, setArticlesDropdownOpen] = useState(false);
  const [photocardDropdownOpen, setPhotocardDropdownOpen] = useState(false);
  const [lexiconDropdownOpen, setLexiconDropdownOpen] = useState(false);
  const [speedTestDropdownOpen, setSpeedTestDropdownOpen] = useState(false);
  const [topicSubmenuOpen, setTopicSubmenuOpen] = useState(false);
  const [featuredSubmenuOpen, setFeaturedSubmenuOpen] = useState(false);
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
          icon: <Moon className="size-4 text-[#b88e58]" />,
          name: lang === "bn" ? "লাক্সারি গোল্ড" : "Luxury Gold",
          title: lang === "bn" ? "থিম ১: লাক্সারি ও গোল্ডেন (ক্লিক করলে মুসহাফ সেপিয়া হবে)" : "Theme 1: Luxury Obsidian & Gold (Click for Mushaf Sepia)",
        };
      case "sepia":
        return {
          num: 2,
          icon: <Sun className="size-4 text-[#b07818]" />,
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
      <header className={`${headerSettings?.stickyHeader !== false ? "sticky top-0" : "relative"} z-40 w-full border-b border-border/40 bg-background/95 backdrop-blur-md transition-colors`}>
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
        <div className="w-full flex h-14 sm:h-16 items-center justify-between px-2 sm:px-4 lg:px-6 xl:px-8">
          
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
            className="group flex items-center gap-2 sm:gap-2.5 shrink-0 select-none mr-3 sm:mr-4 lg:mr-8 xl:mr-10 cursor-pointer"
          >
            <QuranLogoBadge className="h-8.5 w-8.5 sm:h-9.5 sm:w-9.5 rounded-[5px] shrink-0" iconClassName="size-4.5 sm:size-5" />
            <QuranExplorerLogo size="md" />
          </Link>

          {/* প্রধান ন্যাভিগেশন মেনু (ডেস্কটপ - lg স্ক্রিন থেকে দৃশ্যমান — সেন্টার্ড ও সুষম মার্জিন) */}
          <nav className="hidden lg:flex items-center justify-center flex-1 gap-0.5 xl:gap-1.5 2xl:gap-2 min-w-0">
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
                      className={`group flex items-center gap-1 xl:gap-1.5 rounded-lg px-1.5 xl:px-2 2xl:px-2.5 py-1.5 text-xs transition-all whitespace-nowrap ${
                        isActive
                          ? "golden-active bg-[#b88e58] hover:bg-[#c99f66] text-black font-bold shadow-[0_2px_10px_rgba(184,142,88,0.35)]"
                          : "golden-hover text-foreground/90 dark:text-zinc-200 hover:bg-[#b88e58] hover:text-black hover:font-bold hover:shadow-xs"
                      }`}
                    >
                      <Sparkles className={`size-3.5 shrink-0 transition-colors ${isActive ? "text-black" : "text-muted-foreground dark:text-zinc-400 group-hover:text-black"}`} />
                      <span className={`transition-colors ${isActive ? "text-black font-bold" : "text-foreground/90 dark:text-zinc-200 group-hover:text-black group-hover:font-bold"}`}>{item.label}</span>
                      <ChevronRight className={`size-3 transition-transform ml-0.5 ${isActive ? "text-black opacity-90" : "opacity-70 text-muted-foreground dark:text-zinc-400 group-hover:text-black"} ${photocardDropdownOpen ? "rotate-90" : ""}`} />
                    </Link>

                    {/* ফটোকার্ড সাব-মেনু: সহজ ফটোকার্ড ও প্রো ফটোকার্ড */}
                    {photocardDropdownOpen && (
                      <div className="absolute top-full left-0 pt-1 z-50 min-w-[220px] animate-in fade-in-50 zoom-in-95 duration-100">
                        <div className="rounded-xl border border-border/80 bg-popover/98 backdrop-blur-md p-1.5 shadow-xl text-xs space-y-1">
                          <Link
                            to="/photocard"
                            search={{ mode: "lite" }}
                            onClick={() => setPhotocardDropdownOpen(false)}
                            className="group golden-hover flex items-center gap-2.5 px-2.5 py-2 rounded-lg font-medium text-foreground/90 dark:text-zinc-200 hover:bg-[#b88e58] hover:text-black transition-colors"
                          >
                            <span className="p-1 rounded-md bg-amber-500/15 text-amber-600 dark:text-amber-400 group-hover:bg-black/20 group-hover:text-black shrink-0">
                              <Zap className="size-3.5" />
                            </span>
                            <div className="flex flex-col">
                              <span className="font-bold text-foreground/90 dark:text-zinc-200 group-hover:text-black">{lang === "bn" ? "সহজ ফটোকার্ড (Lite)" : "Quick Photocard (Lite)"}</span>
                              <span className="text-[10px] text-muted-foreground group-hover:text-black/80">{lang === "bn" ? "৫ সেকেন্ডে সোশ্যাল শেয়ার" : "Fast & simple"}</span>
                            </div>
                          </Link>

                          <Link
                            to="/photocard"
                            search={{ mode: "pro" }}
                            onClick={() => setPhotocardDropdownOpen(false)}
                            className="group golden-hover flex items-center gap-2.5 px-2.5 py-2 rounded-lg font-medium text-foreground/90 dark:text-zinc-200 hover:bg-[#b88e58] hover:text-black transition-colors"
                          >
                            <span className="p-1 rounded-md bg-primary/15 text-primary group-hover:bg-black/20 group-hover:text-black shrink-0">
                              <Sliders className="size-3.5" />
                            </span>
                            <div className="flex flex-col">
                              <span className="font-bold text-foreground/90 dark:text-zinc-200 group-hover:text-black">{lang === "bn" ? "প্রো ফটোকার্ড (Studio)" : "Pro Studio"}</span>
                              <span className="text-[10px] text-muted-foreground group-hover:text-black/80">{lang === "bn" ? "শব্দে-শব্দে ও বহু অনুবাদ" : "Word-by-word & deep"}</span>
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
                      className={`group flex items-center gap-1 xl:gap-1.5 rounded-lg px-1.5 xl:px-2 2xl:px-2.5 py-1.5 text-xs transition-all whitespace-nowrap ${
                        isLexiconActive
                          ? "golden-active bg-[#b88e58] hover:bg-[#c99f66] text-black font-bold shadow-[0_2px_10px_rgba(184,142,88,0.35)]"
                          : "golden-hover text-foreground/90 dark:text-zinc-200 hover:bg-[#b88e58] hover:text-black hover:font-bold hover:shadow-xs"
                      }`}
                    >
                      <BookA className={`size-3.5 shrink-0 transition-colors ${isLexiconActive ? "text-black" : "text-muted-foreground dark:text-zinc-400 group-hover:text-black"}`} />
                      <span className={`transition-colors ${isLexiconActive ? "text-black font-bold" : "text-foreground/90 dark:text-zinc-200 group-hover:text-black group-hover:font-bold"}`}>{item.label}</span>
                      <ChevronRight className={`size-3 transition-transform ml-0.5 ${isLexiconActive ? "text-black opacity-90" : "opacity-70 text-muted-foreground dark:text-zinc-400 group-hover:text-black"} ${lexiconDropdownOpen ? "rotate-90" : ""}`} />
                    </Link>

                    {/* অভিধান সাব-মেনু: মূল অভিধান ও শব্দকোষ বিশ্লেষণ */}
                    {lexiconDropdownOpen && (
                      <div className="absolute top-full left-0 pt-1 z-50 min-w-[250px] animate-in fade-in-50 zoom-in-95 duration-100">
                        <div className="rounded-xl border border-border/80 bg-popover/98 backdrop-blur-md p-1.5 shadow-xl text-xs space-y-1">
                          <Link
                            to="/lexicon"
                            onClick={() => setLexiconDropdownOpen(false)}
                            className="group golden-hover flex items-center gap-2.5 px-2.5 py-2 rounded-lg font-medium text-foreground/90 dark:text-zinc-200 hover:bg-[#b88e58] hover:text-black transition-colors"
                          >
                            <span className="p-1 rounded-md bg-primary/15 text-primary group-hover:bg-black/20 group-hover:text-black shrink-0">
                              <BookA className="size-3.5" />
                            </span>
                            <div className="flex flex-col">
                              <span className="font-bold text-foreground/90 dark:text-zinc-200 group-hover:text-black">
                                {lang === "bn" ? "কুরআনিক অভিধান (Lexicon)" : "Quranic Lexicon"}
                              </span>
                              <span className="text-[10px] text-muted-foreground group-hover:text-black/80">
                                {lang === "bn" ? "১,৬০০+ মূল ধাতু ও পরিভাষা" : "1,600+ Arabic roots & index"}
                              </span>
                            </div>
                          </Link>

                          <Link
                            to="/lexicon/most-common-words"
                            onClick={() => setLexiconDropdownOpen(false)}
                            className="group golden-hover flex items-center gap-2.5 px-2.5 py-2 rounded-lg font-medium text-foreground/90 dark:text-zinc-200 hover:bg-[#b88e58] hover:text-black transition-colors"
                          >
                            <span className="p-1 rounded-md bg-amber-500/15 text-amber-600 dark:text-amber-400 group-hover:bg-black/20 group-hover:text-black shrink-0">
                              <BarChart3 className="size-3.5" />
                            </span>
                            <div className="flex flex-col">
                              <span className="font-bold text-foreground/90 dark:text-zinc-200 group-hover:text-black">
                                {lang === "bn" ? "শব্দকোষ ও বিশ্লেষণ" : "Most Common Words"}
                              </span>
                              <span className="text-[10px] text-muted-foreground group-hover:text-black/80">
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
                      className={`group flex items-center gap-1 xl:gap-1.5 rounded-lg px-1.5 xl:px-2 2xl:px-2.5 py-1.5 text-xs transition-all whitespace-nowrap ${
                        isActive
                          ? "golden-active bg-[#b88e58] hover:bg-[#c99f66] text-black font-bold shadow-[0_2px_10px_rgba(184,142,88,0.35)]"
                          : "golden-hover text-foreground/90 dark:text-zinc-200 hover:bg-[#b88e58] hover:text-black hover:font-bold hover:shadow-xs"
                      }`}
                    >
                      <Icon className={`size-3.5 shrink-0 transition-colors ${isActive ? "text-black" : "text-muted-foreground dark:text-zinc-400 group-hover:text-black"}`} />
                      <span className={`transition-colors ${isActive ? "text-black font-bold" : "text-foreground/90 dark:text-zinc-200 group-hover:text-black group-hover:font-bold"}`}>{item.label}</span>
                      <ChevronRight className={`size-3 transition-transform ml-0.5 ${isActive ? "text-black opacity-90" : "opacity-70 text-muted-foreground dark:text-zinc-400 group-hover:text-black"} ${articlesDropdownOpen ? "rotate-90" : ""}`} />
                    </Link>

                    {/* ড্রপডাউন মেনু: ফিচার্ড পোস্ট ও ক্যাটাগরিসমূহ */}
                    {articlesDropdownOpen && (
                      <div className="absolute top-full left-0 pt-1 z-50 min-w-[210px] animate-in fade-in-50 zoom-in-95 duration-100">
                        <div className="rounded-xl border border-border/80 bg-popover/95 backdrop-blur-md p-1.5 shadow-xl text-xs space-y-0.5">
                          <Link
                            to="/articles"
                            onClick={closeArticlesMenu}
                            className="group golden-hover flex items-center gap-2 px-2.5 py-1.5 rounded-lg font-medium text-foreground/90 dark:text-zinc-200 hover:bg-[#b88e58] hover:text-black transition-colors"
                          >
                            <FileText className="size-3.5 text-primary group-hover:text-black" />
                            <span className="text-foreground/90 dark:text-zinc-200 group-hover:text-black font-semibold">{lang === "bn" ? "সকল আর্টিকেল" : "All Articles"}</span>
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
                                topicSubmenuOpen ? "golden-active bg-[#b88e58] text-black font-bold" : "golden-hover text-foreground/90 dark:text-zinc-200 hover:bg-[#b88e58] hover:text-black"
                              }`}
                            >
                              <div className="flex items-center gap-2">
                                <Layers className={`size-3.5 ${topicSubmenuOpen ? "text-black" : "text-primary group-hover:text-black"}`} />
                                <span className={topicSubmenuOpen ? "text-black font-bold" : "group-hover:text-black font-semibold"}>{lang === "bn" ? "বিষয়ভিত্তিক" : "By Topics"}</span>
                                <span className={`text-[10px] font-mono px-1 py-0.5 rounded leading-none ${topicSubmenuOpen ? "bg-black/20 text-black font-bold" : "bg-primary/15 text-primary font-bold"}`}>
                                  ৯
                                </span>
                              </div>
                              <ChevronRight className={`size-3 translate-x-0.5 ${topicSubmenuOpen ? "text-black" : "text-muted-foreground group-hover:text-black"}`} />
                            </Link>

                            {/* বিষয়ভিত্তিক ফ্লাইআউট প্যানেল (ডানে প্রসারিত) */}
                            {topicSubmenuOpen && (
                              <div className="absolute top-0 left-full pl-1 z-50 w-72 sm:w-80 animate-in fade-in-50 zoom-in-95 duration-100">
                                <div className="rounded-xl border border-border/80 bg-popover/98 backdrop-blur-md p-2 shadow-2xl text-xs space-y-1">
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
                                featuredSubmenuOpen ? "golden-active bg-[#b88e58] text-black font-bold" : "golden-hover text-foreground/90 dark:text-zinc-200 hover:bg-[#b88e58] hover:text-black"
                              }`}
                            >
                              <div className="flex items-center gap-2">
                                <Flame className={`size-3.5 ${featuredSubmenuOpen ? "text-black" : "text-amber-500 fill-amber-500/20 group-hover:text-black"}`} />
                                <span className={featuredSubmenuOpen ? "text-black font-bold" : "group-hover:text-black font-semibold"}>{lang === "bn" ? "ফিচার্ড পোস্ট" : "Featured Posts"}</span>
                                <span className={`text-[10px] font-mono px-1 py-0.5 rounded leading-none ${featuredSubmenuOpen ? "bg-black/20 text-black font-bold" : "bg-amber-500/15 text-amber-600 dark:text-amber-400 font-bold"}`}>
                                  ১৫
                                </span>
                              </div>
                              <ChevronRight className={`size-3 translate-x-0.5 ${featuredSubmenuOpen ? "text-black" : "text-muted-foreground group-hover:text-black"}`} />
                            </button>

                            {/* ফ্লাইআউট সাব-মেন্যু প্যানেল (ডানে প্রসারিত) */}
                            {featuredSubmenuOpen && (
                              <div className="absolute top-0 left-full pl-1 z-50 w-72 sm:w-80 animate-in fade-in-50 zoom-in-95 duration-100">
                                <div className="rounded-xl border border-border/80 bg-popover/98 backdrop-blur-md p-2 shadow-2xl text-xs space-y-1">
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
                      className={`group flex items-center gap-1 xl:gap-1.5 rounded-lg px-1.5 xl:px-2 2xl:px-2.5 py-1.5 text-xs transition-all whitespace-nowrap cursor-pointer ${
                        speedTestDropdownOpen
                          ? "golden-active bg-[#b88e58] hover:bg-[#c99f66] text-black font-bold shadow-[0_2px_10px_rgba(184,142,88,0.35)]"
                          : "golden-hover text-foreground/90 dark:text-zinc-200 hover:bg-[#b88e58] hover:text-black hover:font-bold hover:shadow-xs"
                      }`}
                    >
                      <Gauge className={`size-3.5 shrink-0 transition-colors ${speedTestDropdownOpen ? "text-black" : "text-muted-foreground dark:text-zinc-400 group-hover:text-black"}`} />
                      <span className={`transition-colors ${speedTestDropdownOpen ? "text-black font-bold" : "text-foreground/90 dark:text-zinc-200 group-hover:text-black group-hover:font-bold"}`}>{item.label}</span>
                      <ChevronRight className={`size-3 transition-transform ml-0.5 ${speedTestDropdownOpen ? "rotate-90 text-black opacity-90" : "opacity-70 text-muted-foreground dark:text-zinc-400 group-hover:text-black"}`} />
                    </button>

                    {/* সাব-মেনু: ১. গুগুল পেইজস্পিড ইন্সাইড, ২. ইন্টারনেট স্পিড টেস্ট, ৩. সাইট চেক */}
                    {speedTestDropdownOpen && (
                      <div className="absolute top-full right-0 pt-1.5 z-50 min-w-[310px] sm:min-w-[340px] animate-in fade-in-50 zoom-in-95 duration-100">
                        <div className="rounded-2xl border border-border/80 bg-popover/98 backdrop-blur-md p-2 shadow-2xl text-xs space-y-2">
                          {/* ১। গুগুল পেইজস্পিড ইন্সাইড */}
                          <div className="p-2.5 rounded-xl border border-border/50 bg-secondary/30 hover:bg-secondary/50 transition-colors">
                            <div className="flex items-center justify-between mb-2">
                              <div className="flex items-center gap-2">
                                <span className="p-1 rounded-md bg-emerald-500/15 text-emerald-600 dark:text-emerald-400 shrink-0">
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
                                className="group/link flex items-center justify-between px-2.5 py-1.5 rounded-lg bg-background/80 hover:bg-[#b88e58] hover:text-black border border-border/40 font-medium text-[11px] text-foreground transition-all shadow-2xs"
                                title={lang === "bn" ? "এই সাইটের (quraan.bd) পেইজস্পিড রিপোর্ট" : "PageSpeed for this site (quraan.bd)"}
                              >
                                <span className="group-hover/link:font-bold">{lang === "bn" ? "এই সাইট" : "This Site"}</span>
                                <ExternalLink className="size-2.5 opacity-60 group-hover/link:opacity-100 group-hover/link:text-black shrink-0" />
                              </a>
                              <a
                                href="https://pagespeed.quraan.bd/"
                                target="_blank"
                                rel="noopener noreferrer"
                                onClick={() => setSpeedTestDropdownOpen(false)}
                                className="group/link flex items-center justify-between px-2.5 py-1.5 rounded-lg bg-background/80 hover:bg-[#b88e58] hover:text-black border border-border/40 font-medium text-[11px] text-foreground transition-all shadow-2xs"
                                title={lang === "bn" ? "অন্য যেকোনো সাইটের পেইজস্পিড পরীক্ষা করুন" : "Analyze any other website"}
                              >
                                <span className="group-hover/link:font-bold">{lang === "bn" ? "অন্য সাইট" : "Other Site"}</span>
                                <ExternalLink className="size-2.5 opacity-60 group-hover/link:opacity-100 group-hover/link:text-black shrink-0" />
                              </a>
                            </div>
                          </div>

                          {/* ২। ইন্টারনেট স্পিড টেস্ট */}
                          <div className="p-2.5 rounded-xl border border-border/50 bg-secondary/30 hover:bg-secondary/50 transition-colors">
                            <div className="flex items-center justify-between mb-2">
                              <div className="flex items-center gap-2">
                                <span className="p-1 rounded-md bg-amber-500/15 text-amber-600 dark:text-amber-400 shrink-0">
                                  <Gauge className="size-3.5" />
                                </span>
                                <span className="font-bold text-foreground text-xs">
                                  {lang === "bn" ? "ইন্টারনেট স্পিড টেস্ট" : "Internet Speed Test"}
                                </span>
                              </div>
                            </div>
                            <div className="grid grid-cols-2 gap-1.5 pl-5.5">
                              <a
                                href="https://testmynet.quraan.bd/"
                                target="_blank"
                                rel="noopener noreferrer"
                                onClick={() => setSpeedTestDropdownOpen(false)}
                                className="group/link flex items-center justify-between px-2.5 py-1.5 rounded-lg bg-background/80 hover:bg-[#b88e58] hover:text-black border border-border/40 font-medium text-[11px] text-foreground transition-all shadow-2xs"
                                title={lang === "bn" ? "এই সার্ভারে ইন্টারনেট স্পিড টেস্ট করুন" : "Run speedtest on this server"}
                              >
                                <span className="group-hover/link:font-bold">{lang === "bn" ? "এই সাইট" : "This Site"}</span>
                                <ExternalLink className="size-2.5 opacity-60 group-hover/link:opacity-100 group-hover/link:text-black shrink-0" />
                              </a>
                              <a
                                href="https://fast.com/"
                                target="_blank"
                                rel="noopener noreferrer"
                                onClick={() => setSpeedTestDropdownOpen(false)}
                                className="group/link flex items-center justify-between px-2.5 py-1.5 rounded-lg bg-background/80 hover:bg-[#b88e58] hover:text-black border border-border/40 font-medium text-[11px] text-foreground transition-all shadow-2xs"
                                title={lang === "bn" ? "অন্য সাইটে (Fast.com) স্পিড টেস্ট করুন" : "Run speedtest on another site (Fast.com)"}
                              >
                                <span className="group-hover/link:font-bold">{lang === "bn" ? "অন্য সাইট" : "Other Site"}</span>
                                <ExternalLink className="size-2.5 opacity-60 group-hover/link:opacity-100 group-hover/link:text-black shrink-0" />
                              </a>
                            </div>
                          </div>

                          {/* ৩। সাইট চেক */}
                          <div className="p-2.5 rounded-xl border border-border/50 bg-secondary/30 hover:bg-secondary/50 transition-colors">
                            <div className="flex items-center justify-between mb-2">
                              <div className="flex items-center gap-2">
                                <span className="p-1 rounded-md bg-sky-500/15 text-sky-600 dark:text-sky-400 shrink-0">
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
                                className="group/link flex items-center justify-between px-2.5 py-1.5 rounded-lg bg-background/80 hover:bg-[#b88e58] hover:text-black border border-border/40 font-medium text-[11px] text-foreground transition-all shadow-2xs"
                                title={lang === "bn" ? "এই সাইটের (quraan.bd) সিকিউরিটি রিপোর্ট" : "Security scan for this site (quraan.bd)"}
                              >
                                <span className="group-hover/link:font-bold">{lang === "bn" ? "এই সাইট" : "This Site"}</span>
                                <ExternalLink className="size-2.5 opacity-60 group-hover/link:opacity-100 group-hover/link:text-black shrink-0" />
                              </a>
                              <a
                                href="https://sitecheck.quraan.bd/"
                                target="_blank"
                                rel="noopener noreferrer"
                                onClick={() => setSpeedTestDropdownOpen(false)}
                                className="group/link flex items-center justify-between px-2.5 py-1.5 rounded-lg bg-background/80 hover:bg-[#b88e58] hover:text-black border border-border/40 font-medium text-[11px] text-foreground transition-all shadow-2xs"
                                title={lang === "bn" ? "অন্য যেকোনো ওয়েবসাইটের সিকিউরিটি স্ক্যান করুন" : "Scan any other website"}
                              >
                                <span className="group-hover/link:font-bold">{lang === "bn" ? "অন্য সাইট" : "Other Site"}</span>
                                <ExternalLink className="size-2.5 opacity-60 group-hover/link:opacity-100 group-hover/link:text-black shrink-0" />
                              </a>
                            </div>
                          </div>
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
                  className={`group flex items-center gap-1 xl:gap-1.5 rounded-lg px-1.5 xl:px-2 2xl:px-2.5 py-1.5 text-xs transition-all whitespace-nowrap cursor-pointer ${
                    isActive
                      ? "golden-active bg-[#b88e58] hover:bg-[#c99f66] text-black font-bold shadow-[0_2px_10px_rgba(184,142,88,0.35)]"
                      : "golden-hover text-foreground/90 dark:text-zinc-200 hover:bg-[#b88e58] hover:text-black hover:font-bold hover:shadow-xs"
                  }`}
                >
                  <Icon className={`size-3.5 shrink-0 transition-colors ${isActive ? "text-black" : "text-muted-foreground dark:text-zinc-400 group-hover:text-black"}`} />
                  <span className={`transition-colors ${isActive ? "text-black font-bold" : "text-foreground/90 dark:text-zinc-200 group-hover:text-black group-hover:font-bold"}`}>{item.label}</span>
                </Link>
              );
            })}

            {/* কাস্টম হেডার মেনু আইটেমসমূহ (যদি MenuAdmin এ হেডার মেনু যোগ করা থাকে) */}
            {customMenuItems.map((m: any) => (
              <a
                key={m.id}
                href={m.href}
                className="group golden-hover flex items-center gap-1 xl:gap-1.5 rounded-lg px-1.5 xl:px-2 2xl:px-2.5 py-1.5 text-xs font-medium text-foreground/90 dark:text-zinc-200 hover:bg-[#b88e58] hover:text-black hover:font-bold hover:shadow-xs transition-all whitespace-nowrap"
              >
                <span className="text-foreground/90 dark:text-zinc-200 group-hover:text-black group-hover:font-bold">{lang === "en" && m.label_en ? m.label_en : m.label_bn}</span>
              </a>
            ))}
          </nav>

          {/* ডান পাশের ডেস্কটপ অ্যাকশন আইকনসমূহ (শুধুমাত্র lg স্ক্রিন থেকে দৃশ্যমান — সর্বদা দৃশ্যমান ও অন-স্ক্রিন সুরক্ষিত) */}
          <div className="hidden lg:flex items-center gap-1 sm:gap-1.5 md:gap-2 shrink-0 ml-3 sm:ml-4 lg:ml-8 xl:ml-10 z-10">
            
            {/* ১. Theme (ডেস্কটপ) */}
            <button
              type="button"
              onClick={cycleTheme}
              title={getThemeDetails().title}
              aria-label={lang === "bn" ? `থিম ${getThemeDetails().num} পরিবর্তন করুন` : `Toggle Theme ${getThemeDetails().num}`}
              className="relative flex size-8.5 items-center justify-center rounded-xl border border-border/80 bg-card/90 text-foreground hover:bg-[#b88e58] hover:text-black hover:border-[#b88e58] [&:hover_svg]:text-black transition-all cursor-pointer group shrink-0 shadow-2xs active:scale-95"
            >
              <span className="transition-transform duration-200 group-hover:scale-115 [&>svg]:text-current">
                {getThemeDetails().icon}
              </span>
              <span className="absolute -top-1 -right-1 flex items-center justify-center min-w-3.5 h-3.5 px-0.5 rounded-full bg-[#b88e58] text-black text-[8.5px] font-bold font-mono leading-none shadow-2xs pointer-events-none select-none border border-background">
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
                className="group flex h-8.5 items-center gap-1 rounded-xl border border-border/80 bg-card/90 px-2 text-xs font-semibold text-foreground hover:bg-[#b88e58] hover:text-black hover:border-[#b88e58] transition-colors cursor-pointer shrink-0 shadow-2xs active:scale-95"
              >
                <Languages className="size-3.5 text-primary group-hover:text-black" />
                <span className="uppercase font-mono text-[11px] group-hover:text-black group-hover:font-bold">{lang}</span>
              </button>
            )}

            {/* ৩. Search (ডেস্কটপ সার্চ বাটন Ctrl + K) */}
            {headerSettings?.showSearch !== false && (
              <button
                type="button"
                onClick={() => setSearchOpen(true)}
                title={lang === "bn" ? "কুরআন, বিষয় ও আর্টিকেল খুঁজুন (Ctrl + K)" : "Search Quran, Topics & Articles (Ctrl + K)"}
                aria-label="Search"
                className="group flex size-8.5 2xl:w-auto 2xl:px-2.5 items-center justify-center rounded-xl border border-border/80 bg-card/90 text-muted-foreground hover:text-black hover:bg-[#b88e58] hover:border-[#b88e58] transition-all cursor-pointer text-xs shrink-0 shadow-2xs active:scale-95"
              >
                <Search className="size-3.5 sm:size-4 text-primary group-hover:text-black group-hover:scale-110 transition-transform" />
                <span className="hidden 2xl:inline font-medium text-[11px] ml-1.5 group-hover:text-black group-hover:font-bold">
                  {lang === "bn" ? "অনুসন্ধান..." : "Search..."}
                </span>
                <kbd className="hidden 2xl:inline-flex items-center rounded border border-border/80 bg-muted/80 px-1 text-[9px] font-mono font-semibold text-muted-foreground ml-1.5 group-hover:text-black group-hover:border-black/30">
                  ⌘K
                </kbd>
              </button>
            )}

            {/* ৪. Sync (ডেস্কটপ ডুয়াল সাপোর্ট অফলাইন/অনলাইন সিঙ্ক আইকন বাটন) */}
            <DualSupportSyncBadge className="flex shrink-0 size-8.5" />

            {/* ৫. ডেস্কটপ এডমিন ড্যাশবোর্ড / সেটিংস বাটন */}
            {user && isAdmin ? (
              <Link
                to="/admin"
                title={lang === "bn" ? "ড্যাশবোর্ড (Dashboard)" : "Admin Dashboard"}
                aria-label="Dashboard"
                className={`group flex size-8.5 items-center justify-center rounded-xl border transition-all cursor-pointer shrink-0 shadow-2xs active:scale-95 ${
                  currentPath.startsWith("/admin")
                    ? "golden-active border-[#b88e58] bg-[#b88e58] text-black font-bold shadow-[0_2px_10px_rgba(184,142,88,0.35)] [&>svg]:text-black"
                    : "golden-hover border-border/80 bg-card/90 text-[#b88e58] hover:bg-[#b88e58] hover:text-black hover:border-[#b88e58] [&:hover_svg]:text-black"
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
                className={`group flex size-8.5 items-center justify-center rounded-xl border transition-colors cursor-pointer shrink-0 shadow-2xs active:scale-95 ${
                  currentPath === "/settings"
                    ? "golden-active border-[#b88e58] bg-[#b88e58] text-black font-bold shadow-[0_2px_10px_rgba(184,142,88,0.35)] [&>svg]:text-black"
                    : "golden-hover border-border/80 bg-card/90 text-[#b88e58] hover:bg-[#b88e58] hover:text-black hover:border-[#b88e58] [&:hover_svg]:text-black"
                }`}
              >
                <Settings className="size-4 hover:rotate-45 transition-transform" />
                <span className="sr-only">{lang === "bn" ? "সেটিংস ও পছন্দসমূহ" : "Settings"}</span>
              </Link>
            )}

            {/* ৬. ডেস্কটপ লগইন / লগআউট আইকন বাটন (সর্বদা দৃশ্যমান ও অন-স্ক্রিন সুরক্ষিত) */}
            {user ? (
              <button
                type="button"
                onClick={handleLogout}
                title={lang === "bn" ? `লগআউট (${user.email || ""})` : `Log out (${user.email || ""})`}
                aria-label={lang === "bn" ? "লগআউট" : "Log out"}
                className="group flex size-8.5 items-center justify-center rounded-xl border border-border/80 bg-card/90 text-red-500 hover:bg-destructive hover:text-white hover:border-destructive transition-all cursor-pointer shrink-0 shadow-2xs active:scale-95"
              >
                <LogOut className="size-3.5 sm:size-4 transition-transform group-hover:scale-110" />
                <span className="sr-only">{lang === "bn" ? "লগআউট" : "Log out"}</span>
              </button>
            ) : (
              <Link
                to="/auth"
                title={lang === "bn" ? "লগইন করুন" : "Sign In"}
                aria-label={lang === "bn" ? "লগইন করুন" : "Sign In"}
                className={`group flex size-8.5 items-center justify-center rounded-xl border transition-all cursor-pointer shrink-0 shadow-2xs active:scale-95 ${
                  currentPath === "/auth"
                    ? "golden-active border-[#b88e58] bg-[#b88e58] text-black font-bold shadow-[0_2px_10px_rgba(184,142,88,0.35)] [&>svg]:text-black"
                    : "golden-hover border-border/80 bg-card/90 text-[#b88e58] hover:bg-[#b88e58] hover:text-black hover:border-[#b88e58] [&:hover_svg]:text-black"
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
                className="flex size-8.5 items-center justify-center rounded-xl border border-border/80 bg-card/90 text-[#b88e58] hover:bg-[#b88e58] hover:text-black transition-colors"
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
                className="flex size-8.5 items-center justify-center rounded-xl border border-border/80 bg-card/90 text-red-500 hover:bg-destructive hover:text-white transition-colors cursor-pointer"
              >
                <LogOut className="size-4" />
              </button>
            ) : (
              <Link
                to="/auth"
                title={lang === "bn" ? "লগইন করুন" : "Sign In"}
                aria-label={lang === "bn" ? "লগইন করুন" : "Sign In"}
                className="flex size-8.5 items-center justify-center rounded-xl border border-[#b88e58]/80 bg-[#b88e58]/15 text-[#b88e58] hover:bg-[#b88e58] hover:text-black transition-colors"
              >
                <LogIn className="size-4" />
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
          className="lg:hidden w-full h-11 bg-background/95 backdrop-blur-md border-t border-border/60 flex items-center justify-around px-2 shadow-2xs"
        >
          {/* ১. Theme */}
          <button
            type="button"
            onClick={cycleTheme}
            title={getThemeDetails().title}
            aria-label={lang === "bn" ? `থিম ${getThemeDetails().num} পরিবর্তন করুন` : `Toggle Theme ${getThemeDetails().num}`}
            className="relative flex size-10 items-center justify-center rounded-xl text-muted-foreground hover:text-black hover:bg-[#b88e58] [&:hover_svg]:text-black transition-all cursor-pointer group active:scale-95"
          >
            <span className="transition-transform duration-200 group-hover:scale-115 [&>svg]:size-5 [&>svg]:text-current">
              {getThemeDetails().icon}
            </span>
            <span className="absolute top-0.5 right-0.5 flex items-center justify-center min-w-3.5 h-3.5 px-0.5 rounded-full bg-[#b88e58] text-black text-[8.5px] font-bold font-mono leading-none shadow-2xs pointer-events-none select-none border border-background">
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
              className="flex h-10 px-2.5 items-center justify-center gap-1.5 rounded-xl text-muted-foreground hover:text-black hover:bg-[#b88e58] transition-colors cursor-pointer active:scale-95 group"
            >
              <Languages className="size-4.5 text-primary group-hover:text-black" />
              <span className="uppercase font-mono text-xs font-bold text-foreground group-hover:text-black">{lang}</span>
            </button>
          )}

          {/* ৩. Search */}
          {headerSettings?.showSearch !== false && (
            <button
              type="button"
              onClick={() => setSearchOpen(true)}
              title={lang === "bn" ? "অনুসন্ধান (কুরআন, বিষয় ও আর্টিকেল)" : "Search (Quran, Topics & Articles)"}
              aria-label={lang === "bn" ? "অনুসন্ধান" : "Search"}
              className="flex size-10 items-center justify-center rounded-xl text-primary hover:text-black hover:bg-[#b88e58] transition-colors cursor-pointer active:scale-95 group"
            >
              <Search className="size-5 hover:scale-110 transition-transform group-hover:text-black" />
            </button>
          )}

          {/* ৪. Downloads */}
          <Link
            to="/download"
            title={lang === "bn" ? "অ্যাপ ডাউনলোড" : "Download App"}
            aria-label={lang === "bn" ? "অ্যাপ ডাউনলোড" : "Download App"}
            className={`flex size-10 items-center justify-center rounded-xl transition-all cursor-pointer active:scale-95 group ${
              currentPath === "/download"
                ? "bg-[#b88e58] text-black font-bold shadow-xs [&>svg]:text-black"
                : "text-muted-foreground hover:text-black hover:bg-[#b88e58] [&:hover_svg]:text-black"
            }`}
          >
            <Download className="size-5 text-[#b88e58] dark:text-[#ecd599] group-hover:text-black" />
            <span className="sr-only">{lang === "bn" ? "অ্যাপ ডাউনলোড" : "Download App"}</span>
          </Link>

          {/* ৫. Sync */}
          <DualSupportSyncBadge variant="ghost" className="size-10" />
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
