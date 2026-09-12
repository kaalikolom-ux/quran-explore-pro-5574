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
  ShieldCheck,
  Info,
  Menu,
  X,
  Search,
  Moon,
  Sun,
  BookOpen,
  Sparkles,
  LogIn,
  LogOut,
  LayoutGrid,
  Compass,
  Download,
  Check,
  ChevronRight,
  User,
  Layers
} from "lucide-react";
import { usePrefs, type ThemeMode } from "@/lib/prefs";
import { useIsAdmin } from "@/lib/auth";
import { useHeaderSettings } from "@/lib/site";
import { supabase } from "@/integrations/supabase/client";
import { toast } from "sonner";
import { QuranExplorerLogo } from "@/components/QuranExplorerLogo";
import { GlobalSearchDialog } from "@/components/GlobalSearchDialog";
import { QuranLogoBadge } from "@/components/QuranLogoBadge";
import { DualSupportSyncBadge } from "@/components/DualSupportSyncBadge";

export function SiteHeader() {
  const { prefs, updatePref, toggleLang, lang, themeMode, setThemeMode } = usePrefs();
  const { data: headerSettings } = useHeaderSettings();
  const { isAdmin } = useIsAdmin();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [user, setUser] = useState<any>(null);
  const routerState = useRouterState();
  const navigate = useNavigate();
  const currentPath = routerState.location.pathname;

  const currentTheme: ThemeMode = themeMode || (prefs.dark ? "dark" : "sepia");

  const THEMES: { id: ThemeMode; bn: string; en: string; icon: typeof Moon }[] = [
    { id: "dark", bn: "মিডনাইট ডার্ক", en: "Midnight Dark", icon: Moon },
    { id: "sepia", bn: "মুসহাফ সেপিয়া", en: "Mushaf Sepia", icon: BookOpen },
    { id: "slate", bn: "নরম স্লেট", en: "Soft Slate", icon: Sparkles },
    { id: "light", bn: "স্বাভাবিক লাইট", en: "Natural Light", icon: Sun },
  ];

  const cycleTheme = () => {
    let next: ThemeMode = "dark";
    if (currentTheme === "dark") next = "sepia";
    else if (currentTheme === "sepia") next = "slate";
    else if (currentTheme === "slate") next = "light";
    else if (currentTheme === "light") next = "dark";

    setThemeMode(next);

    const themeNames: Record<ThemeMode, { bn: string; en: string }> = {
      dark: { bn: "মিডনাইট ডার্ক", en: "Midnight Dark" },
      sepia: { bn: "মুসহাফ সেপিয়া", en: "Mushaf Sepia" },
      slate: { bn: "নরম স্লেট", en: "Soft Slate" },
      light: { bn: "স্বাভাবিক লাইট", en: "Natural Light" },
    };

    toast.success(
      lang === "bn"
        ? `থিম: ${themeNames[next].bn}`
        : `Theme: ${themeNames[next].en}`,
      { duration: 1500 }
    );
  };

  const getThemeDetails = () => {
    switch (currentTheme) {
      case "dark":
        return {
          icon: <Moon className="size-4 text-[#58b4e8]" />,
          name: lang === "bn" ? "মিডনাইট ডার্ক" : "Midnight Dark",
          title: lang === "bn" ? "থিম: মিডনাইট ডার্ক (ক্লিক করলে মুসহাফ সেপিয়া হবে)" : "Theme: Midnight Dark (Click for Mushaf Sepia)",
        };
      case "sepia":
        return {
          icon: <BookOpen className="size-4 text-[#1f6f43]" />,
          name: lang === "bn" ? "মুসহাফ সেপিয়া" : "Mushaf Sepia",
          title: lang === "bn" ? "থিম: মুসহাফ সেপিয়া (ক্লিক করলে নরম স্লেট হবে)" : "Theme: Mushaf Sepia (Click for Soft Slate)",
        };
      case "slate":
        return {
          icon: <Sparkles className="size-4 text-[#2563eb]" />,
          name: lang === "bn" ? "নরম স্লেট" : "Soft Slate",
          title: lang === "bn" ? "থিম: নরম স্লেট (ক্লিক করলে স্বাভাবিক লাইট হবে)" : "Theme: Soft Slate (Click for Natural Light)",
        };
      case "light":
      default:
        return {
          icon: <Sun className="size-4 text-[#f59e0b]" />,
          name: lang === "bn" ? "স্বাভাবিক লাইট" : "Natural Light",
          title: lang === "bn" ? "থিম: স্বাভাবিক লাইট (ক্লিক করলে মিডনাইট ডার্ক হবে)" : "Theme: Natural Light (Click for Midnight Dark)",
        };
    }
  };

  useEffect(() => {
    supabase.auth.getSession().then(({ data: { session } }) => {
      setUser(session?.user ?? null);
    });

    const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, session) => {
      setUser(session?.user ?? null);
    });

    return () => subscription.unsubscribe();
  }, []);

  // Global custom event listeners to toggle/open menu from anywhere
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
    await supabase.auth.signOut();
    toast.success(lang === "bn" ? "লগআউট সফল হয়েছে" : "Logged out successfully");
    navigate({ to: "/" });
  };

  const navItems = [
    { to: "/", label: lang === "bn" ? "হোম" : "Home", icon: Home },
    { to: "/lexicon", label: lang === "bn" ? "অভিধান" : "Lexicon", icon: BookA },
    { to: "/articles", label: lang === "bn" ? "আর্টিকেল" : "Articles", icon: FileText },
    { to: "/authors", label: lang === "bn" ? "লেখকবৃন্দ" : "Authors", icon: PenTool },
    { to: "/bookmarks", label: lang === "bn" ? "বুকমার্ক" : "Bookmarks", icon: Bookmark },
    user && isAdmin
      ? { to: "/admin", label: lang === "bn" ? "ড্যাশবোর্ড" : "Dashboard", icon: LayoutGrid }
      : { to: "/settings", label: lang === "bn" ? "সেটিংস" : "Settings", icon: Settings },
    { to: "/download", label: lang === "bn" ? "অ্যাপ ডাউনলোড" : "Download App", icon: Download },
    { to: "/about", label: lang === "bn" ? "পরিচিতি" : "About", icon: Info },
    { to: "/readme", label: lang === "bn" ? "অন্বেষা" : "Readme", icon: Compass },
    { to: "/contact", label: lang === "bn" ? "যোগাযোগ" : "Contact", icon: Mail },
  ];

  // Mobile drawer navigation groups
  const quranStudyLinks = [
    { to: "/", label: lang === "bn" ? "হোমপেজ" : "Home", icon: Home, desc: lang === "bn" ? "মূল পৃষ্ঠা ও অনুসন্ধান" : "Main page & search" },
    { to: "/surah/1", label: lang === "bn" ? "সূরা তালিকা" : "Surah List", icon: BookOpen, desc: lang === "bn" ? "১১৪টি সূরার অনুবাদ ও তাফসীর" : "114 Surahs with translation" },
    { to: "/#topics", label: lang === "bn" ? "বিষয়ভিত্তিক আয়াত" : "Thematic Quran", icon: Layers, desc: lang === "bn" ? "গুরুত্বপূর্ণ বিষয়ের নির্বাচিত আয়াত" : "Topic-based curated verses" },
    { to: "/lexicon", label: lang === "bn" ? "শব্দার্থ অভিধান" : "Lexicon", icon: BookA, desc: lang === "bn" ? "শব্দে শব্দে অর্থ ও রুট অ্যানালাইসিস" : "Root words and grammar" },
  ];

  const researchLinks = [
    { to: "/articles", label: lang === "bn" ? "আর্টিকেল ও গবেষণা" : "Articles & Research", icon: FileText, desc: lang === "bn" ? "উন্মুক্ত গবেষণা ও বিশ্লেষণ" : "Open research & insights" },
    { to: "/authors", label: lang === "bn" ? "লেখকবৃন্দ" : "Authors", icon: PenTool, desc: lang === "bn" ? "লেখকদের প্রোফাইল ও লেখা" : "Authors profile & publications" },
    { to: "/bookmarks", label: lang === "bn" ? "বুকমার্ক" : "Bookmarks", icon: Bookmark, desc: lang === "bn" ? "সংরক্ষিত আয়াত ও পাঠ্য" : "Saved verses and notes" },
  ];

  const systemLinks = [
    { to: "/settings", label: lang === "bn" ? "সেটিংস ও ফন্ট" : "Settings & Fonts", icon: Settings, desc: lang === "bn" ? "ফন্ট সাইজ ও ডিসপ্লে কাস্টমাইজ" : "Font size & display options" },
    { to: "/download", label: lang === "bn" ? "অফলাইন অ্যান্ড্রয়েড অ্যাপ" : "Offline Android APK", icon: Download, desc: lang === "bn" ? "১০০% অফলাইন ইনস্টলার" : "100% Offline APK installer" },
    { to: "/about", label: lang === "bn" ? "পরিচিতি" : "About Us", icon: Info, desc: lang === "bn" ? "কুরআন অন্বেষা প্রজেক্ট পরিচিতি" : "About Quran Explorer" },
    { to: "/readme", label: lang === "bn" ? "অন্বেষা গাইড" : "Readme & Guide", icon: Compass, desc: lang === "bn" ? "ব্যবহারবিধি ও বৈশিষ্ট্যসমূহ" : "Usage guide and features" },
    { to: "/contact", label: lang === "bn" ? "যোগাযোগ" : "Contact", icon: Mail, desc: lang === "bn" ? "মতামত বা পরামর্শ পাঠান" : "Feedback & contact" },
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
        <div className="w-full flex h-14 sm:h-16 items-center justify-between px-3 sm:px-5 lg:px-6 xl:px-8">
          
          {/* লোগো ও ব্র্যান্ডিং (Left side) */}
          <Link to="/" className="group flex items-center gap-1.5 sm:gap-2.5 min-w-0 max-w-[155px] xs:max-w-[175px] sm:max-w-none shrink select-none mr-1 sm:mr-2">
            <QuranLogoBadge className="h-8 w-8 sm:h-9 sm:w-9 rounded-xl shrink-0" iconClassName="size-4.5 sm:size-5" />
            <div className="flex flex-col justify-center leading-none min-w-0">
              <QuranExplorerLogo size="md" className="h-5 sm:h-6.5" />
              <span className="hidden xl:block text-[11px] text-muted-foreground font-medium tracking-wide mt-0.5 whitespace-nowrap">
                {headerSettings?.tagline || (lang === "bn" ? "শব্দে শব্দে কুরআন অন্বেষা" : "Word by Word Exploration")}
              </span>
            </div>
          </Link>

          {/* প্রধান ন্যাভিগেশন মেনু (ডেস্কটপ - lg স্ক্রিন থেকে দৃশ্যমান) */}
          <nav className="hidden lg:flex items-center gap-0.5 xl:gap-1.5 2xl:gap-2 shrink-0">
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = currentPath === item.to || (item.to !== "/" && currentPath.startsWith(item.to));
              if (item.to === "/settings" || item.to === "/admin") return null;

              return (
                <Link
                  key={item.to}
                  to={item.to}
                  className={`flex items-center gap-1 xl:gap-1.5 rounded-lg px-1.5 xl:px-2.5 py-1.5 text-xs font-medium transition-all whitespace-nowrap ${
                    isActive
                      ? "bg-secondary text-foreground font-semibold"
                      : "text-muted-foreground hover:bg-muted hover:text-foreground"
                  }`}
                >
                  <Icon className="size-3.5 shrink-0 hidden xl:block" />
                  <span>{item.label}</span>
                </Link>
              );
            })}
          </nav>

          {/* ডান পাশের অ্যাকশন আইকনসমূহ (Right side) */}
          <div className="flex items-center gap-1 sm:gap-1.5 md:gap-2 shrink-0">
            {/* ১. ডুয়াল সাপোর্ট অফলাইন/অনলাইন সিঙ্ক আইকন বাটন (শুধুমাত্র আইকন, কোনো টেক্সট ছাড়া) */}
            <DualSupportSyncBadge className="flex shrink-0" />

            {/* ২. গ্লোবাল স্মার্ট সার্চ বাটন */}
            {headerSettings?.showSearch !== false && (
              <button
                type="button"
                onClick={() => setSearchOpen(true)}
                title={lang === "bn" ? "কুরআন, বিষয় ও আর্টিকেল খুঁজুন (Ctrl + K)" : "Search Quran, Topics & Articles (Ctrl + K)"}
                aria-label="Search"
                className="flex size-8 sm:size-8.5 2xl:w-auto 2xl:px-2.5 items-center justify-center rounded-xl border border-border/80 bg-card/90 text-muted-foreground hover:text-foreground hover:bg-secondary transition-all cursor-pointer text-xs group shrink-0 shadow-2xs active:scale-95"
              >
                <Search className="size-3.5 sm:size-4 text-primary group-hover:scale-110 transition-transform" />
                <span className="hidden 2xl:inline font-medium text-[11px] ml-1.5">
                  {lang === "bn" ? "অনুসন্ধান..." : "Search..."}
                </span>
                <kbd className="hidden 2xl:inline-flex items-center rounded border border-border/80 bg-muted/80 px-1 text-[9px] font-mono font-semibold text-muted-foreground ml-1.5">
                  ⌘K
                </kbd>
              </button>
            )}
            
            {/* ৩. ভাষা পরিবর্তন বাটন (ট্যাবলেট ও ডেস্কটপ) */}
            {headerSettings?.showLangSwitch !== false && (
              <button
                type="button"
                onClick={toggleLang}
                title={lang === "bn" ? "Switch to English" : "বাংলায় পরিবর্তন করুন"}
                className="hidden sm:flex h-8 sm:h-8.5 items-center gap-1 rounded-xl border border-border/80 bg-card/90 px-2 text-xs font-semibold text-foreground hover:bg-secondary transition-colors cursor-pointer shrink-0 shadow-2xs active:scale-95"
              >
                <Languages className="size-3.5 text-muted-foreground" />
                <span className="uppercase font-mono text-[11px]">{lang}</span>
              </button>
            )}

            {/* ৪. থিম পরিবর্তন বাটন (ট্যাবলেট ও ডেস্কটপ) */}
            <button
              type="button"
              onClick={cycleTheme}
              title={getThemeDetails().title}
              aria-label="Toggle Theme"
              className="hidden sm:flex size-8 sm:size-8.5 items-center justify-center rounded-xl border border-border/80 bg-card/90 text-foreground hover:bg-secondary transition-all cursor-pointer group shrink-0 shadow-2xs active:scale-95"
            >
              <span className="transition-transform duration-200 group-hover:scale-115">
                {getThemeDetails().icon}
              </span>
            </button>

            {/* ৫. এডমিনের জন্য ড্যাশবোর্ড বাটন, ভিজিটরদের জন্য সেটিংস বাটন (ট্যাবলেট ও ডেস্কটপ) */}
            {user && isAdmin ? (
              <Link
                to="/admin"
                title={lang === "bn" ? "ড্যাশবোর্ড (Dashboard)" : "Admin Dashboard"}
                aria-label="Dashboard"
                className={`hidden sm:flex size-8 sm:size-8.5 items-center justify-center rounded-xl border border-border/80 bg-card/90 text-foreground hover:bg-secondary transition-all cursor-pointer shrink-0 shadow-2xs active:scale-95 ${
                  currentPath.startsWith("/admin") ? "border-[#2A6F97] dark:border-[#58b4e8] text-[#1c5576] dark:text-[#58b4e8] font-bold bg-secondary" : "text-muted-foreground hover:text-foreground"
                }`}
              >
                <LayoutGrid className="size-4 hover:scale-110 transition-transform text-[#1c5576] dark:text-[#58b4e8]" />
              </Link>
            ) : (
              <Link
                to="/settings"
                title={lang === "bn" ? "সেটিংস ও পছন্দসমূহ" : "Settings & Preferences"}
                aria-label="Settings"
                className={`hidden sm:flex size-8 sm:size-8.5 items-center justify-center rounded-xl border border-border/80 bg-card/90 text-foreground hover:bg-secondary transition-colors cursor-pointer shrink-0 shadow-2xs active:scale-95 ${
                  currentPath === "/settings" ? "border-primary text-primary font-bold bg-secondary" : "text-muted-foreground hover:text-foreground"
                }`}
              >
                <Settings className="size-4 hover:rotate-45 transition-transform" />
              </Link>
            )}

            {/* ৬. লগইন / লগআউট বাটন (মোবাইলে ৪০০px+ ও ডেস্কটপ উভয়েই দৃশ্যমান, অতি ক্ষুদ্র স্ক্রিনে ড্রয়ারের শীর্ষে সংরক্ষিত) */}
            {user ? (
              <button
                type="button"
                onClick={handleLogout}
                title={lang === "bn" ? "লগআউট করুন" : "Log out"}
                aria-label="Logout"
                className="hidden min-[400px]:flex sm:flex size-8 sm:size-8.5 items-center justify-center rounded-xl border border-border/80 bg-card/90 text-muted-foreground hover:bg-destructive/10 hover:text-destructive hover:border-destructive/30 transition-colors cursor-pointer shrink-0 shadow-2xs active:scale-95"
              >
                <LogOut className="size-3.5 sm:size-4" />
              </button>
            ) : (
              <Link
                to="/auth"
                title={lang === "bn" ? "লগইন করুন" : "Sign In"}
                aria-label="Login"
                className="hidden min-[400px]:flex sm:flex size-8 sm:size-8.5 items-center justify-center rounded-xl border border-border/80 bg-card/90 text-foreground hover:bg-secondary hover:text-primary transition-colors cursor-pointer shrink-0 shadow-2xs active:scale-95"
              >
                <LogIn className="size-3.5 sm:size-4" />
              </Link>
            )}

            {/* ৭. প্রধান মোবাইল হ্যামবার্গার মেনু বাটন (☰) - অত্যন্ত স্পষ্ট, আকর্ষণীয় ও সহজে ব্যবহারযোগ্য */}
            <button
              type="button"
              onClick={() => setMobileOpen(!mobileOpen)}
              className="flex size-9 sm:size-9.5 items-center justify-center rounded-xl border-2 border-primary/50 bg-primary/15 text-primary hover:bg-primary hover:text-primary-foreground dark:border-primary/60 dark:bg-primary/25 dark:text-primary dark:hover:bg-primary dark:hover:text-primary-foreground lg:hidden transition-all cursor-pointer shadow-xs active:scale-95 shrink-0"
              aria-label={mobileOpen ? (lang === "bn" ? "মেনু বন্ধ করুন" : "Close menu") : (lang === "bn" ? "প্রধান মেনু খুলুন (☰)" : "Open menu (☰)")}
              title={lang === "bn" ? "প্রধান মেনু (☰)" : "Main Menu (☰)"}
            >
              {mobileOpen ? (
                <X className="size-5 stroke-[2.5]" />
              ) : (
                <Menu className="size-5 stroke-[2.5]" />
              )}
            </button>
          </div>
        </div>
      </header>

      {/* গ্লোবাল সার্চ ডায়ালগ */}
      <GlobalSearchDialog open={searchOpen} onOpenChange={setSearchOpen} />

      {/* ========================================================================= */}
      {/* পূর্ণাঙ্গ মোবাইল হ্যামবার্গার ড্রয়ার (Slide-over Mobile Navigation Drawer) */}
      {/* ========================================================================= */}
      {mobileOpen && (
        <div className="lg:hidden fixed inset-0 z-50 flex justify-end">
          {/* ব্যাকড্রপ ওভারলে (ক্লিক করলে মেনু বন্ধ হবে) */}
          <div 
            className="fixed inset-0 bg-black/60 backdrop-blur-xs transition-opacity animate-in fade-in duration-200"
            onClick={() => setMobileOpen(false)}
            aria-hidden="true"
          />

          {/* ড্রয়ার মূল প্যানেল */}
          <div className="relative w-full max-w-[340px] sm:max-w-sm h-full bg-card/98 dark:bg-card/95 backdrop-blur-2xl border-l border-border shadow-2xl flex flex-col z-10 animate-in slide-in-from-right duration-300">
            
            {/* ড্রয়ার হেডার */}
            <div className="flex items-center justify-between px-4 py-3.5 border-b border-border/80 bg-muted/40">
              <div className="flex items-center gap-2">
                <QuranLogoBadge className="h-7.5 w-7.5 rounded-lg" iconClassName="size-4" />
                <div className="flex flex-col">
                  <span className="text-sm font-bold text-foreground leading-tight">
                    {lang === "bn" ? "কুরআন অন্বেষা" : "Quran Explorer"}
                  </span>
                  <span className="text-[10px] text-muted-foreground font-medium">
                    {lang === "bn" ? "প্রধান মেনু (☰)" : "Main Menu (☰)"}
                  </span>
                </div>
              </div>
              
              <button
                type="button"
                onClick={() => setMobileOpen(false)}
                className="flex size-8.5 items-center justify-center rounded-xl border border-border/80 bg-background text-muted-foreground hover:text-foreground hover:bg-secondary transition-colors cursor-pointer active:scale-95"
                aria-label={lang === "bn" ? "বন্ধ করুন" : "Close"}
              >
                <X className="size-4.5" />
              </button>
            </div>

            {/* ড্রয়ার স্ক্রলযোগ্য বডি */}
            <div className="flex-1 overflow-y-auto px-4 py-3 space-y-4">

              {/* ১. প্রোফাইল / একাউন্ট সেকশন */}
              <div className="p-3 rounded-2xl bg-secondary/60 border border-border/60 space-y-2.5">
                {user ? (
                  <div className="space-y-2">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2 min-w-0">
                        <div className="size-8 rounded-full bg-primary/20 text-primary flex items-center justify-center font-bold text-xs shrink-0">
                          {user.email ? user.email.charAt(0).toUpperCase() : <User className="size-4" />}
                        </div>
                        <div className="min-w-0">
                          <p className="text-xs font-semibold text-foreground truncate">
                            {user.email || "User"}
                          </p>
                          <div className="flex items-center gap-1.5 mt-0.5">
                            <span className="size-2 rounded-full bg-emerald-500 inline-block animate-pulse"></span>
                            <span className="text-[10px] text-emerald-600 dark:text-emerald-400 font-medium">
                              {lang === "bn" ? "সংযুক্ত" : "Connected"}
                            </span>
                          </div>
                        </div>
                      </div>

                      <button
                        type="button"
                        onClick={() => {
                          setMobileOpen(false);
                          handleLogout();
                        }}
                        className="flex items-center gap-1 px-2.5 py-1 text-xs font-medium rounded-lg text-destructive hover:bg-destructive/10 transition-colors border border-destructive/20 cursor-pointer"
                      >
                        <LogOut className="size-3.5" />
                        <span>{lang === "bn" ? "লগআউট" : "Logout"}</span>
                      </button>
                    </div>

                    {isAdmin && (
                      <Link
                        to="/admin"
                        onClick={() => setMobileOpen(false)}
                        className="w-full flex items-center justify-center gap-1.5 py-1.5 rounded-xl bg-primary/10 hover:bg-primary/20 text-primary border border-primary/20 text-xs font-semibold transition-all"
                      >
                        <LayoutGrid className="size-3.5" />
                        <span>{lang === "bn" ? "অ্যাডমিন ড্যাশবোর্ড" : "Admin Dashboard"}</span>
                      </Link>
                    )}
                  </div>
                ) : (
                  <div className="space-y-1.5">
                    <div className="text-xs text-muted-foreground">
                      {lang === "bn" ? "আপনার প্রোফাইল ও বুকমার্ক সিঙ্ক করতে" : "To sync bookmarks & profile"}
                    </div>
                    <Link
                      to="/auth"
                      onClick={() => setMobileOpen(false)}
                      className="w-full flex items-center justify-center gap-2 py-2 px-3 rounded-xl bg-primary text-primary-foreground text-xs font-semibold shadow-xs hover:bg-primary/90 transition-all cursor-pointer"
                    >
                      <LogIn className="size-4" />
                      <span>{lang === "bn" ? "লগইন / একাউন্ট খুলুন" : "Login / Register"}</span>
                    </Link>
                  </div>
                )}
              </div>

              {/* ২. ভাষা ও থিম কুইক কন্ট্রোল */}
              <div className="space-y-2.5 p-3 rounded-2xl bg-secondary/30 border border-border/50">
                {/* ভাষা পরিবর্তন (বাংলা / English) */}
                <div className="space-y-1">
                  <div className="flex items-center justify-between text-[11px] font-medium text-muted-foreground px-1">
                    <span>{lang === "bn" ? "ভাষা (Language)" : "Language"}</span>
                    <span className="font-mono uppercase text-primary font-semibold">{lang}</span>
                  </div>
                  <div className="grid grid-cols-2 gap-1.5 p-1 bg-background/80 rounded-xl border border-border/60">
                    <button
                      type="button"
                      onClick={() => updatePref("lang", "bn")}
                      className={`py-1.5 text-xs font-medium rounded-lg transition-all cursor-pointer ${
                        lang === "bn" 
                          ? "bg-primary text-primary-foreground font-bold shadow-xs" 
                          : "text-muted-foreground hover:text-foreground"
                      }`}
                    >
                      বাংলা (BN)
                    </button>
                    <button
                      type="button"
                      onClick={() => updatePref("lang", "en")}
                      className={`py-1.5 text-xs font-medium rounded-lg transition-all cursor-pointer ${
                        lang === "en" 
                          ? "bg-primary text-primary-foreground font-bold shadow-xs" 
                          : "text-muted-foreground hover:text-foreground"
                      }`}
                    >
                      English (EN)
                    </button>
                  </div>
                </div>

                {/* থিম পরিবর্তন (ডার্ক, সেপিয়া, স্লেট, লাইট) */}
                <div className="space-y-1 pt-1">
                  <div className="flex items-center justify-between text-[11px] font-medium text-muted-foreground px-1">
                    <span>{lang === "bn" ? "থিম ও ডিসপ্লে" : "Theme Mode"}</span>
                    <span className="text-primary font-semibold">{getThemeDetails().name}</span>
                  </div>
                  <div className="grid grid-cols-2 gap-1.5">
                    {THEMES.map((th) => {
                      const Icon = th.icon;
                      const isSelected = currentTheme === th.id;
                      return (
                        <button
                          key={th.id}
                          type="button"
                          onClick={() => setThemeMode(th.id)}
                          className={`flex items-center gap-1.5 px-2 py-1.5 rounded-xl border text-xs transition-all cursor-pointer ${
                            isSelected
                              ? "border-primary bg-primary/10 text-primary font-semibold shadow-2xs"
                              : "border-border/60 bg-background/60 text-muted-foreground hover:text-foreground hover:bg-secondary"
                          }`}
                        >
                          <Icon className="size-3.5 shrink-0" />
                          <span className="truncate">{lang === "bn" ? th.bn : th.en}</span>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* ডুয়াল সাপোর্ট অফলাইন সিঙ্ক অ্যাকশন */}
                <div className="pt-1 flex items-center justify-between p-2.5 rounded-xl bg-secondary/50 border border-border/80">
                  <div className="flex flex-col">
                    <span className="text-xs font-semibold text-foreground">
                      {lang === "bn" ? "অফলাইন/অনলাইন ডাটা সিঙ্ক" : "Offline/Online Data Sync"}
                    </span>
                    <span className="text-[10px] text-muted-foreground">
                      {lang === "bn" ? "ক্লিক করে ম্যানুয়ালি সিঙ্ক করুন" : "Click to manually sync"}
                    </span>
                  </div>
                  <DualSupportSyncBadge />
                </div>
              </div>

              {/* ৩. কুরআন ও গবেষণা লিঙ্কসমূহ */}
              <div className="space-y-1">
                <div className="text-[11px] font-bold text-muted-foreground uppercase tracking-wider px-2 py-1">
                  {lang === "bn" ? "কুরআন ও গবেষণা" : "Quran & Study"}
                </div>
                <div className="space-y-1">
                  {quranStudyLinks.map((item) => {
                    const Icon = item.icon;
                    const isActive = currentPath === item.to || (item.to !== "/" && currentPath.startsWith(item.to));
                    return (
                      <Link
                        key={item.to}
                        to={item.to}
                        onClick={() => setMobileOpen(false)}
                        className={`flex items-center justify-between p-2.5 rounded-xl transition-all ${
                          isActive
                            ? "bg-primary/15 text-primary font-semibold border border-primary/30"
                            : "text-foreground hover:bg-secondary/70 border border-transparent"
                        }`}
                      >
                        <div className="flex items-center gap-3 min-w-0">
                          <div className={`p-2 rounded-lg shrink-0 ${isActive ? "bg-primary/20 text-primary" : "bg-muted text-muted-foreground"}`}>
                            <Icon className="size-4" />
                          </div>
                          <div className="min-w-0">
                            <div className="text-xs font-semibold leading-tight truncate">{item.label}</div>
                            <div className="text-[10px] text-muted-foreground truncate">{item.desc}</div>
                          </div>
                        </div>
                        <ChevronRight className="size-4 text-muted-foreground/60 shrink-0" />
                      </Link>
                    );
                  })}
                </div>
              </div>

              {/* ৪. প্রবন্ধ ও লেখকবৃন্দ */}
              <div className="space-y-1">
                <div className="text-[11px] font-bold text-muted-foreground uppercase tracking-wider px-2 py-1">
                  {lang === "bn" ? "প্রবন্ধ ও প্রকাশনা" : "Articles & Research"}
                </div>
                <div className="space-y-1">
                  {researchLinks.map((item) => {
                    const Icon = item.icon;
                    const isActive = currentPath === item.to || (item.to !== "/" && currentPath.startsWith(item.to));
                    return (
                      <Link
                        key={item.to}
                        to={item.to}
                        onClick={() => setMobileOpen(false)}
                        className={`flex items-center justify-between p-2.5 rounded-xl transition-all ${
                          isActive
                            ? "bg-primary/15 text-primary font-semibold border border-primary/30"
                            : "text-foreground hover:bg-secondary/70 border border-transparent"
                        }`}
                      >
                        <div className="flex items-center gap-3 min-w-0">
                          <div className={`p-2 rounded-lg shrink-0 ${isActive ? "bg-primary/20 text-primary" : "bg-muted text-muted-foreground"}`}>
                            <Icon className="size-4" />
                          </div>
                          <div className="min-w-0">
                            <div className="text-xs font-semibold leading-tight truncate">{item.label}</div>
                            <div className="text-[10px] text-muted-foreground truncate">{item.desc}</div>
                          </div>
                        </div>
                        <ChevronRight className="size-4 text-muted-foreground/60 shrink-0" />
                      </Link>
                    );
                  })}
                </div>
              </div>

              {/* ৫. সিস্টেম ও সহায়িকা লিঙ্কসমূহ */}
              <div className="space-y-1">
                <div className="text-[11px] font-bold text-muted-foreground uppercase tracking-wider px-2 py-1">
                  {lang === "bn" ? "অ্যাপ ও সেটিংস" : "App & Settings"}
                </div>
                <div className="space-y-1">
                  {systemLinks.map((item) => {
                    const Icon = item.icon;
                    const isActive = currentPath === item.to || (item.to !== "/" && currentPath.startsWith(item.to));
                    return (
                      <Link
                        key={item.to}
                        to={item.to}
                        onClick={() => setMobileOpen(false)}
                        className={`flex items-center justify-between p-2.5 rounded-xl transition-all ${
                          isActive
                            ? "bg-primary/15 text-primary font-semibold border border-primary/30"
                            : "text-foreground hover:bg-secondary/70 border border-transparent"
                        }`}
                      >
                        <div className="flex items-center gap-3 min-w-0">
                          <div className={`p-2 rounded-lg shrink-0 ${isActive ? "bg-primary/20 text-primary" : "bg-muted text-muted-foreground"}`}>
                            <Icon className="size-4" />
                          </div>
                          <div className="min-w-0">
                            <div className="text-xs font-semibold leading-tight truncate">{item.label}</div>
                            <div className="text-[10px] text-muted-foreground truncate">{item.desc}</div>
                          </div>
                        </div>
                        <ChevronRight className="size-4 text-muted-foreground/60 shrink-0" />
                      </Link>
                    );
                  })}
                </div>
              </div>

            </div>

            {/* ড্রয়ার ফুটার */}
            <div className="p-3 border-t border-border/80 bg-muted/20 text-center">
              <p className="text-[11px] text-muted-foreground font-medium">
                কুরআন অন্বেষা • Quran Explorer v3.0.5
              </p>
              <p className="text-[10px] text-muted-foreground/80 mt-0.5">
                ডুয়াল সাপোর্ট অফলাইন + অনলাইন অটো-সিঙ্ক
              </p>
            </div>

          </div>
        </div>
      )}

      {/* ========================================================================= */}
      {/* মোবাইল বটম ন্যাভিগেশন বার (App Bottom Navigation Bar) */}
      {/* ========================================================================= */}
      <nav 
        aria-label="Mobile Bottom Navigation" 
        className="lg:hidden fixed bottom-0 left-0 right-0 z-40 bg-card/95 backdrop-blur-xl border-t border-border/80 shadow-[0_-4px_25px_rgba(0,0,0,0.15)] px-2 py-1 transition-all"
      >
        <div className="flex items-center justify-around max-w-md mx-auto">
          {/* ১. হোম */}
          <Link
            to="/"
            onClick={() => setMobileOpen(false)}
            className={`flex flex-col items-center justify-center py-1 px-2.5 rounded-xl transition-all cursor-pointer ${
              currentPath === "/" ? "text-primary font-bold" : "text-muted-foreground hover:text-foreground"
            }`}
          >
            <Home className="size-5" />
            <span className="text-[10px] font-medium mt-0.5">{lang === "bn" ? "হোম" : "Home"}</span>
          </Link>

          {/* ২. সূরা তালিকা */}
          <Link
            to="/surah/1"
            onClick={() => setMobileOpen(false)}
            className={`flex flex-col items-center justify-center py-1 px-2.5 rounded-xl transition-all cursor-pointer ${
              currentPath.startsWith("/surah") ? "text-primary font-bold" : "text-muted-foreground hover:text-foreground"
            }`}
          >
            <BookOpen className="size-5" />
            <span className="text-[10px] font-medium mt-0.5">{lang === "bn" ? "কুরআন" : "Quran"}</span>
          </Link>

          {/* ৩. গ্লোবাল সার্চ (সেন্টার কি অ্যাকশন বাটন) */}
          <button
            type="button"
            onClick={() => setSearchOpen(true)}
            aria-label={lang === "bn" ? "খুঁজুন" : "Search"}
            className="flex flex-col items-center justify-center py-0.5 px-2 group cursor-pointer"
          >
            <div className="size-10 rounded-full bg-primary text-primary-foreground flex items-center justify-center shadow-md -mt-3.5 border-2 border-background group-active:scale-95 transition-transform">
              <Search className="size-5" />
            </div>
            <span className="text-[10px] font-semibold text-primary mt-0.5">{lang === "bn" ? "খুঁজুন" : "Search"}</span>
          </button>

          {/* ৪. আর্টিকেল */}
          <Link
            to="/articles"
            onClick={() => setMobileOpen(false)}
            className={`flex flex-col items-center justify-center py-1 px-2.5 rounded-xl transition-all cursor-pointer ${
              currentPath.startsWith("/articles") ? "text-primary font-bold" : "text-muted-foreground hover:text-foreground"
            }`}
          >
            <FileText className="size-5" />
            <span className="text-[10px] font-medium mt-0.5">{lang === "bn" ? "আর্টিকেল" : "Articles"}</span>
          </Link>

          {/* ৫. প্রধান মেনু (☰) বাটন */}
          <button
            type="button"
            onClick={() => setMobileOpen(true)}
            aria-label={lang === "bn" ? "প্রধান মেনু খুলুন (☰)" : "Open Main Menu (☰)"}
            className={`flex flex-col items-center justify-center py-1 px-2.5 rounded-xl transition-all cursor-pointer ${
              mobileOpen ? "text-primary font-bold" : "text-muted-foreground hover:text-foreground"
            }`}
          >
            <div className="relative">
              <Menu className="size-5 stroke-[2.3]" />
              <span className="absolute -top-0.5 -right-1 size-2 bg-primary rounded-full ring-2 ring-card"></span>
            </div>
            <span className="text-[10px] font-bold mt-0.5 text-primary">{lang === "bn" ? "মেনু ☰" : "Menu ☰"}</span>
          </button>
        </div>
      </nav>
    </>
  );
}