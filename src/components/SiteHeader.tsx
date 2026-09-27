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
import { useQueryClient } from "@tanstack/react-query";
import { usePrefs, type ThemeMode } from "@/lib/prefs";
import { useIsAdmin, signOutFast } from "@/lib/auth";
import { useHeaderSettings } from "@/lib/site";
import { supabase } from "@/integrations/supabase/client";
import { toast } from "sonner";
import { useCategories, useMenuItems } from "@/lib/menu";
import { QuranExplorerLogo } from "@/components/QuranExplorerLogo";
import { GlobalSearchDialog } from "@/components/GlobalSearchDialog";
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
  const [mobileOpen, setMobileOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [user, setUser] = useState<any>(null);
  const routerState = useRouterState();
  const navigate = useNavigate();
  const queryClient = useQueryClient();
  const currentPath = routerState.location.pathname;

  const currentTheme: ThemeMode = themeMode || (prefs.dark ? "dark" : "sepia");

  const THEMES: { id: ThemeMode; bn: string; en: string; icon: typeof Moon }[] = [
    { id: "dark", bn: "ব্ল্যাক অ্যান্ড গোল্ড", en: "Black & Gold Dark", icon: Moon },
    { id: "sepia", bn: "মুসহাফ সেপিয়া", en: "Mushaf Sepia", icon: BookOpen },
    { id: "slate", bn: "নরম স্লেট", en: "Soft Slate", icon: Sparkles },
    { id: "light", bn: "ইয়েলো লাইট", en: "Yellow Light", icon: Sun },
  ];

  const cycleTheme = () => {
    let next: ThemeMode = "dark";
    if (currentTheme === "dark") next = "sepia";
    else if (currentTheme === "sepia") next = "slate";
    else if (currentTheme === "slate") next = "light";
    else if (currentTheme === "light") next = "dark";

    setThemeMode(next);

    const themeNames: Record<ThemeMode, { bn: string; en: string }> = {
      dark: { bn: "ব্ল্যাক অ্যান্ড গোল্ড", en: "Black & Gold Dark" },
      sepia: { bn: "মুসহাফ সেপিয়া", en: "Mushaf Sepia" },
      slate: { bn: "নরম স্লেট", en: "Soft Slate" },
      light: { bn: "ইয়েলো লাইট", en: "Yellow Light" },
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
          icon: <Moon className="size-4 text-[#eab308]" />,
          name: lang === "bn" ? "ব্ল্যাক অ্যান্ড গোল্ড" : "Black & Gold Dark",
          title: lang === "bn" ? "থিম: ব্ল্যাক অ্যান্ড গোল্ড (ক্লিক করলে মুসহাফ সেপিয়া হবে)" : "Theme: Black & Gold Dark (Click for Mushaf Sepia)",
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
          title: lang === "bn" ? "থিম: নরম স্লেট (ক্লিক করলে ইয়েলো লাইট হবে)" : "Theme: Soft Slate (Click for Yellow Light)",
        };
      case "light":
      default:
        return {
          icon: <Sun className="size-4 text-[#ca8a04]" />,
          name: lang === "bn" ? "ইয়েলো লাইট" : "Yellow Light",
          title: lang === "bn" ? "থিম: ইয়েলো লাইট (ক্লিক করলে ব্ল্যাক অ্যান্ড গোল্ড হবে)" : "Theme: Yellow Light (Click for Black & Gold Dark)",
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
        <div className="w-full flex h-14 sm:h-16 items-center justify-between px-2 sm:px-5 lg:px-6 xl:px-8">
          
          {/* লোগো ও ব্র্যান্ডিং (Left side - সবসময় সম্পূর্ণ দৃশ্যমান, shrink-0) */}
          <Link 
            to="/" 
            title={lang === "bn" ? "কুরআন অন্বেষা — হোম" : "Quran Explorer — Home"}
            aria-label={lang === "bn" ? "কুরআন অন্বেষা — হোম" : "Quran Explorer — Home"}
            className="group flex items-center gap-1.5 sm:gap-2.5 shrink-0 select-none mr-1 sm:mr-4"
          >
            <QuranLogoBadge className="h-7.5 w-7.5 sm:h-9 sm:w-9 rounded-xl shrink-0" iconClassName="size-4 sm:size-5" />
            <div className="flex flex-col justify-center leading-none shrink-0">
              <QuranExplorerLogo size="md" className="h-5 sm:h-7" />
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

              if (item.to === "/articles" && menuCategories.length > 0) {
                return (
                  <div key={item.to} className="relative group">
                    <Link
                      to={item.to}
                      title={item.label}
                      className={`flex items-center gap-1 xl:gap-1.5 rounded-lg px-1.5 xl:px-2.5 py-1.5 text-xs font-medium transition-all whitespace-nowrap ${
                        isActive
                          ? "bg-secondary text-foreground font-semibold"
                          : "text-muted-foreground hover:bg-muted hover:text-foreground"
                      }`}
                    >
                      <Icon className="size-3.5 shrink-0 hidden xl:block" />
                      <span>{item.label}</span>
                      <ChevronRight className="size-3 rotate-90 opacity-60 ml-0.5" />
                    </Link>

                    {/* ড্রপডাউন মেনু যখন show_in_menu সক্রিয় ক্যাটাগরি রয়েছে */}
                    <div className="invisible group-hover:visible group-focus-within:visible opacity-0 group-hover:opacity-100 group-focus-within:opacity-100 transition-all duration-150 absolute top-full left-0 pt-1 z-50 min-w-[180px]">
                      <div className="rounded-xl border border-border/80 bg-popover/95 backdrop-blur-md p-1.5 shadow-xl text-xs space-y-0.5">
                        <Link
                          to="/articles"
                          className="flex items-center gap-2 px-2.5 py-1.5 rounded-lg font-medium text-foreground hover:bg-secondary transition-colors"
                        >
                          <span>{lang === "bn" ? "সকল আর্টিকেল" : "All Articles"}</span>
                        </Link>
                        <div className="my-1 border-t border-border/40" />
                        {menuCategories.map((c: any) => (
                          <Link
                            key={c.id || c.slug}
                            to="/articles"
                            search={{ category: c.slug }}
                            rel="nofollow"
                            className="flex items-center justify-between px-2.5 py-1.5 rounded-lg text-muted-foreground hover:text-foreground hover:bg-secondary transition-colors"
                          >
                            <span>{lang === "en" && c.name_en ? c.name_en : c.name_bn}</span>
                          </Link>
                        ))}
                      </div>
                    </div>
                  </div>
                );
              }

              return (
                <Link
                  key={item.to}
                  to={item.to}
                  title={item.label}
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

            {/* কাস্টম হেডার মেনু আইটেমসমূহ (যদি MenuAdmin এ হেডার মেনু যোগ করা থাকে) */}
            {customMenuItems.map((m: any) => (
              <a
                key={m.id}
                href={m.href}
                className="flex items-center gap-1 xl:gap-1.5 rounded-lg px-1.5 xl:px-2.5 py-1.5 text-xs font-medium text-muted-foreground hover:bg-muted hover:text-foreground transition-all whitespace-nowrap"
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
              aria-label={lang === "bn" ? "থিম পরিবর্তন করুন" : "Toggle Theme"}
              className="flex size-8.5 items-center justify-center rounded-xl border border-border/80 bg-card/90 text-foreground hover:bg-secondary transition-all cursor-pointer group shrink-0 shadow-2xs active:scale-95"
            >
              <span className="transition-transform duration-200 group-hover:scale-115">
                {getThemeDetails().icon}
              </span>
            </button>

            {/* ২. Language (ডেস্কটপ) */}
            {headerSettings?.showLangSwitch !== false && (
              <button
                type="button"
                onClick={toggleLang}
                title={lang === "bn" ? "Switch to English" : "বাংলায় পরিবর্তন করুন"}
                aria-label={lang === "bn" ? "Switch to English" : "বাংলায় পরিবর্তন করুন"}
                className="flex h-8.5 items-center gap-1 rounded-xl border border-border/80 bg-card/90 px-2 text-xs font-semibold text-foreground hover:bg-secondary transition-colors cursor-pointer shrink-0 shadow-2xs active:scale-95"
              >
                <Languages className="size-3.5 text-primary" />
                <span className="uppercase font-mono text-[11px]">{lang}</span>
              </button>
            )}

            {/* ৩. Search (ডেস্কটপ সার্চ বাটন Ctrl + K) */}
            {headerSettings?.showSearch !== false && (
              <button
                type="button"
                onClick={() => setSearchOpen(true)}
                title={lang === "bn" ? "কুরআন, বিষয় ও আর্টিকেল খুঁজুন (Ctrl + K)" : "Search Quran, Topics & Articles (Ctrl + K)"}
                aria-label="Search"
                className="flex size-8.5 2xl:w-auto 2xl:px-2.5 items-center justify-center rounded-xl border border-border/80 bg-card/90 text-muted-foreground hover:text-foreground hover:bg-secondary transition-all cursor-pointer text-xs group shrink-0 shadow-2xs active:scale-95"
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

            {/* ৪. Sync (ডেস্কটপ ডুয়াল সাপোর্ট অফলাইন/অনলাইন সিঙ্ক আইকন বাটন) */}
            <DualSupportSyncBadge className="flex shrink-0 size-8.5" />

            {/* ৫. ডেস্কটপ এডমিন ড্যাশবোর্ড / সেটিংস বাটন */}
            {user && isAdmin ? (
              <Link
                to="/admin"
                title={lang === "bn" ? "ড্যাশবোর্ড (Dashboard)" : "Admin Dashboard"}
                aria-label="Dashboard"
                className={`flex size-8.5 items-center justify-center rounded-xl border border-border/80 bg-card/90 text-foreground hover:bg-secondary transition-all cursor-pointer shrink-0 shadow-2xs active:scale-95 ${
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
                className={`flex size-8.5 items-center justify-center rounded-xl border border-border/80 bg-card/90 text-foreground hover:bg-secondary transition-colors cursor-pointer shrink-0 shadow-2xs active:scale-95 ${
                  currentPath === "/settings" ? "border-primary text-primary font-bold bg-secondary" : "text-muted-foreground hover:text-foreground"
                }`}
              >
                <Settings className="size-4 hover:rotate-45 transition-transform" />
              </Link>
            )}

            {/* ৬. ডেস্কটপ লগইন / লগআউট বাটন */}
            {user ? (
              <button
                type="button"
                onClick={handleLogout}
                title={lang === "bn" ? "লগআউট" : "Log out"}
                aria-label={lang === "bn" ? "লগআউট" : "Log out"}
                className="flex size-8.5 items-center justify-center rounded-xl border border-border/80 bg-card/90 text-muted-foreground hover:bg-destructive/10 hover:text-destructive hover:border-destructive/30 transition-colors cursor-pointer shrink-0 shadow-2xs active:scale-95"
              >
                <LogOut className="size-3.5 sm:size-4" />
              </button>
            ) : (
              <Link
                to="/auth"
                title={lang === "bn" ? "লগইন করুন" : "Sign In"}
                aria-label={lang === "bn" ? "লগইন করুন" : "Sign In"}
                className="flex size-8.5 items-center justify-center rounded-xl border border-border/80 bg-card/90 text-foreground hover:bg-secondary hover:text-primary transition-colors cursor-pointer shrink-0 shadow-2xs active:scale-95"
              >
                <LogIn className="size-3.5 sm:size-4" />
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
            aria-label={lang === "bn" ? "থিম পরিবর্তন করুন" : "Toggle Theme"}
            className="flex size-10 items-center justify-center rounded-xl text-muted-foreground hover:text-foreground hover:bg-secondary/70 transition-all cursor-pointer group active:scale-95"
          >
            <span className="transition-transform duration-200 group-hover:scale-115 [&>svg]:size-5">
              {getThemeDetails().icon}
            </span>
          </button>

          {/* ২. Language */}
          {headerSettings?.showLangSwitch !== false && (
            <button
              type="button"
              onClick={toggleLang}
              title={lang === "bn" ? "Switch to English" : "বাংলায় পরিবর্তন করুন"}
              aria-label={lang === "bn" ? "Switch to English" : "বাংলায় পরিবর্তন করুন"}
              className="flex h-10 px-2.5 items-center justify-center gap-1.5 rounded-xl text-muted-foreground hover:text-foreground hover:bg-secondary/70 transition-colors cursor-pointer active:scale-95"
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
              className="flex size-10 items-center justify-center rounded-xl text-primary hover:bg-secondary/70 transition-colors cursor-pointer active:scale-95"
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
                ? "text-primary bg-primary/10 font-bold"
                : "text-muted-foreground hover:text-foreground hover:bg-secondary/70"
            }`}
          >
            <Download className="size-5 text-emerald-600 dark:text-emerald-400" />
          </Link>

          {/* ৫. Sync */}
          <DualSupportSyncBadge variant="ghost" className="size-10" />
        </div>
      </header>

      {/* গ্লোবাল সার্চ ডায়ালগ */}
      <GlobalSearchDialog open={searchOpen} onOpenChange={setSearchOpen} />

      {/* ========================================================================= */}
      {/* মোবাইল হ্যামবার্গার ড্রয়ার: শুধু মেন্যু ও Login/Logout */}
      {/* ========================================================================= */}
      {mobileOpen && (
        <div className="lg:hidden fixed inset-0 z-50 flex justify-end">
          {/* ব্যাকড্রপ ওভারলে (ক্লিক করলে মেনু বন্ধ হবে) */}
          <div 
            className="fixed inset-0 bg-black/60 backdrop-blur-xs transition-opacity animate-in fade-in duration-200"
            onClick={() => setMobileOpen(false)}
            aria-hidden="true"
          />

          {/* ড্রয়ার প্যানেল */}
          <div className="relative w-full max-w-[280px] sm:max-w-xs h-full bg-card text-card-foreground border-l border-border shadow-2xl flex flex-col z-10 animate-in slide-in-from-right duration-200">
            
            {/* ড্রয়ার হেডার */}
            <div className="flex items-center justify-between px-4 py-3.5 border-b border-border bg-muted/40">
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

            {/* শুধু মেন্যু লিঙ্কসমূহ */}
            <div className="flex-1 overflow-y-auto p-2.5 space-y-0.5">
              {navItems.map((item) => {
                const Icon = item.icon;
                const isActive = currentPath === item.to || (item.to !== "/" && currentPath.startsWith(item.to));
                return (
                  <React.Fragment key={item.to}>
                    <Link
                      to={item.to}
                      onClick={() => setMobileOpen(false)}
                      className={`flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-all ${
                        isActive
                          ? "bg-primary/15 text-primary font-bold"
                          : "text-foreground/90 hover:bg-secondary hover:text-foreground"
                      }`}
                    >
                      <Icon className="size-4 shrink-0 text-muted-foreground" />
                      <span>{item.label}</span>
                    </Link>

                    {/* যদি show_in_menu সক্রিয় ক্যাটাগরি থাকে, সাব-লিঙ্ক হিসেবে ড্রয়ারে দেখাবে */}
                    {item.to === "/articles" && menuCategories.length > 0 && (
                      <div className="pl-6 space-y-1 my-1 border-l-2 border-primary/20 ml-5">
                        {menuCategories.map((c: any) => (
                          <Link
                            key={c.id || c.slug}
                            to="/articles"
                            search={{ category: c.slug }}
                            rel="nofollow"
                            onClick={() => setMobileOpen(false)}
                            className="flex items-center justify-between px-3 py-1.5 rounded-lg text-xs text-muted-foreground hover:text-foreground hover:bg-secondary/60 transition-colors"
                          >
                            <span>{lang === "en" && c.name_en ? c.name_en : c.name_bn}</span>
                            <ChevronRight className="size-3 opacity-40" />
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
                  className="flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium text-foreground/90 hover:bg-secondary hover:text-foreground transition-all"
                >
                  <Layers className="size-4 shrink-0 text-muted-foreground" />
                  <span>{lang === "en" && m.label_en ? m.label_en : m.label_bn}</span>
                </a>
              ))}
            </div>

            {/* শুধু Login / Logout */}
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

      {/* ========================================================================= */}
      {/* মোবাইল বটম নেভিগেশন বার (মোবাইল ভিউ ও মোবাইল অ্যাপ) */}
      {/* ৫টি আইকন: ১. লগইন/আউট (খুব বামে), ২. সেটিংস/এডমিন, ৩. হোম (মাঝে), ৪. লেখকবৃন্দ, ৫. হ্যামবার্গার মেনু */}
      {/* কোনো টেক্সট ছাড়া শুধু আইকন এবং সকল ক্ষেত্রে টুলটিপ */}
      {/* ========================================================================= */}
      <nav
        aria-label="Mobile Bottom Navigation"
        className="lg:hidden fixed bottom-0 left-0 right-0 z-40 h-14 bg-background/95 backdrop-blur-md border-t border-border/80 flex items-center justify-around px-2 safe-area-bottom shadow-lg"
      >
        {/* ১. লগইন / লগআউট (Login / Logout - খুব বামে) */}
        {user ? (
          <button
            type="button"
            onClick={handleLogout}
            title={lang === "bn" ? "লগআউট" : "Log out"}
            aria-label={lang === "bn" ? "লগআউট" : "Log out"}
            className="flex size-11 items-center justify-center rounded-xl text-muted-foreground hover:text-destructive hover:bg-destructive/10 transition-all cursor-pointer active:scale-95"
          >
            <LogOut className="size-5" />
          </button>
        ) : (
          <Link
            to="/auth"
            title={lang === "bn" ? "লগইন করুন" : "Sign In"}
            aria-label={lang === "bn" ? "লগইন করুন" : "Sign In"}
            className={`flex size-11 items-center justify-center rounded-xl transition-all cursor-pointer active:scale-95 ${
              currentPath === "/auth"
                ? "text-primary bg-primary/10 font-bold"
                : "text-muted-foreground hover:text-foreground hover:bg-secondary/70"
            }`}
          >
            <LogIn className="size-5" />
          </Link>
        )}

        {/* ২. সেটিংস / এডমিন ড্যাশবোর্ড (Settings / Admin Dashboard) */}
        {user && isAdmin ? (
          <Link
            to="/admin"
            title={lang === "bn" ? "এডমিন ড্যাশবোর্ড" : "Admin Dashboard"}
            aria-label={lang === "bn" ? "এডমিন ড্যাশবোর্ড" : "Admin Dashboard"}
            className={`flex size-11 items-center justify-center rounded-xl transition-all cursor-pointer active:scale-95 ${
              currentPath.startsWith("/admin")
                ? "text-[#1c5576] dark:text-[#58b4e8] bg-primary/10 font-bold"
                : "text-muted-foreground hover:text-foreground hover:bg-secondary/70"
            }`}
          >
            <LayoutGrid className="size-5" />
          </Link>
        ) : (
          <Link
            to="/settings"
            title={lang === "bn" ? "সেটিংস" : "Settings"}
            aria-label={lang === "bn" ? "সেটিংস" : "Settings"}
            className={`flex size-11 items-center justify-center rounded-xl transition-all cursor-pointer active:scale-95 ${
              currentPath === "/settings"
                ? "text-primary bg-primary/10 font-bold"
                : "text-muted-foreground hover:text-foreground hover:bg-secondary/70"
            }`}
          >
            <Settings className="size-5" />
          </Link>
        )}

        {/* ৩. হোম (Home - মাঝে) */}
        <Link
          to="/"
          title={lang === "bn" ? "হোম" : "Home"}
          aria-label={lang === "bn" ? "হোম" : "Home"}
          className={`flex size-11 items-center justify-center rounded-xl transition-all cursor-pointer active:scale-95 ${
            currentPath === "/"
              ? "text-primary bg-primary/10 font-bold"
              : "text-muted-foreground hover:text-foreground hover:bg-secondary/70"
          }`}
        >
          <Home className="size-5" />
        </Link>

        {/* ৪. লেখকবৃন্দ (Authors) */}
        <Link
          to="/authors"
          title={lang === "bn" ? "লেখকবৃন্দ" : "Authors"}
          aria-label={lang === "bn" ? "লেখকবৃন্দ" : "Authors"}
          className={`flex size-11 items-center justify-center rounded-xl transition-all cursor-pointer active:scale-95 ${
            currentPath.startsWith("/authors")
              ? "text-primary bg-primary/10 font-bold"
              : "text-muted-foreground hover:text-foreground hover:bg-secondary/70"
          }`}
        >
          <PenTool className="size-5" />
        </Link>

        {/* ৫. Hamburger Menu (☰) - কোনো রাউন্ডেড বর্ডার নেই, শুধু আইকন */}
        <button
          type="button"
          onClick={() => setMobileOpen(!mobileOpen)}
          title={lang === "bn" ? "মেনু (☰)" : "Menu (☰)"}
          aria-label={lang === "bn" ? "মেনু (☰)" : "Menu (☰)"}
          className={`flex size-11 items-center justify-center rounded-xl transition-all cursor-pointer active:scale-95 ${
            mobileOpen
              ? "text-primary bg-primary/10 font-bold"
              : "text-muted-foreground hover:text-foreground hover:bg-secondary/70"
          }`}
        >
          {mobileOpen ? <X className="size-5" /> : <Menu className="size-5" />}
        </button>
      </nav>
    </>
  );
}