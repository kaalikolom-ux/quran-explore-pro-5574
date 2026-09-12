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
    { to: "/surah/1", label: lang === "bn" ? "সূরা তালিকা" : "Surah List", icon: BookOpen },
    { to: "/#topics", label: lang === "bn" ? "বিষয়ভিত্তিক আয়াত" : "Thematic Quran", icon: Layers },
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

            {/* ৫. এডমিনের জন্য ড্যাশবোর্ড বাটন, ভিজিটরদের জন্য সেটিংস CTA বাটন */}
            {user && isAdmin ? (
              <Link
                to="/admin"
                title={lang === "bn" ? "ড্যাশবোর্ড (Dashboard)" : "Admin Dashboard"}
                aria-label="Dashboard"
                className={`flex size-8 sm:size-8.5 items-center justify-center rounded-xl border border-border/80 bg-card/90 text-foreground hover:bg-secondary transition-all cursor-pointer shrink-0 shadow-2xs active:scale-95 ${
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
                className={`flex size-8 sm:size-8.5 items-center justify-center rounded-xl border border-border/80 bg-card/90 text-foreground hover:bg-secondary transition-colors cursor-pointer shrink-0 shadow-2xs active:scale-95 ${
                  currentPath === "/settings" ? "border-primary text-primary font-bold bg-secondary" : "text-muted-foreground hover:text-foreground"
                }`}
              >
                <Settings className="size-4 hover:rotate-45 transition-transform" />
              </Link>
            )}

            {/* ৬. লগইন / লগআউট বাটন (ডেস্কটপ ও ট্যাবলেটে দৃশ্যমান, মোবাইলে হ্যামবার্গার ড্রয়ারে সংরক্ষিত) */}
            {user ? (
              <button
                type="button"
                onClick={handleLogout}
                title={lang === "bn" ? "লগআউট করুন" : "Log out"}
                aria-label="Logout"
                className="hidden md:flex size-8 sm:size-8.5 items-center justify-center rounded-xl border border-border/80 bg-card/90 text-muted-foreground hover:bg-destructive/10 hover:text-destructive hover:border-destructive/30 transition-colors cursor-pointer shrink-0 shadow-2xs active:scale-95"
              >
                <LogOut className="size-3.5 sm:size-4" />
              </button>
            ) : (
              <Link
                to="/auth"
                title={lang === "bn" ? "লগইন করুন" : "Sign In"}
                aria-label="Login"
                className="hidden md:flex size-8 sm:size-8.5 items-center justify-center rounded-xl border border-border/80 bg-card/90 text-foreground hover:bg-secondary hover:text-primary transition-colors cursor-pointer shrink-0 shadow-2xs active:scale-95"
              >
                <LogIn className="size-3.5 sm:size-4" />
              </Link>
            )}

            {/* ৭. মোবাইল হ্যামবার্গার মেনু বাটন (☰) - কোনো রাউন্ডেড বর্ডার বা ব্যাকগ্রাউন্ড ছাড়া শুধুমাত্র ☰ আইকন */}
            <button
              type="button"
              onClick={() => setMobileOpen(!mobileOpen)}
              className="flex items-center justify-center p-1 border-0 bg-transparent text-foreground hover:text-primary transition-colors cursor-pointer lg:hidden shrink-0 shadow-none outline-none focus:outline-none"
              aria-label={mobileOpen ? (lang === "bn" ? "মেনু বন্ধ করুন" : "Close menu") : (lang === "bn" ? "প্রধান মেনু (☰)" : "Main Menu (☰)")}
              title={lang === "bn" ? "প্রধান মেনু (☰)" : "Main Menu (☰)"}
            >
              {mobileOpen ? (
                <X className="size-6 stroke-[2.2]" />
              ) : (
                <Menu className="size-6 stroke-[2.2]" />
              )}
            </button>
          </div>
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
                  <Link
                    key={item.to}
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
                );
              })}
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
    </>
  );
}