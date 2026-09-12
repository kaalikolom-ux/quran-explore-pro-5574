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
  Download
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



function LogoutDoorIcon({ className = "size-4.5" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" className={className}>
      <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4" />
      <polyline points="16 17 21 12 16 7" />
      <line x1="21" y1="12" x2="9" y2="12" />
    </svg>
  );
}

function LoginDoorIcon({ className = "size-4.5" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" className={className}>
      <path d="M15 3h4a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2h-4" />
      <polyline points="10 17 15 12 10 7" />
      <line x1="15" y1="12" x2="3" y2="12" />
    </svg>
  );
}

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
          icon: <Moon className="size-3.5 sm:size-4 text-[#58b4e8]" />,
          name: lang === "bn" ? "মিডনাইট ডার্ক" : "Midnight Dark",
          title: lang === "bn" ? "থিম: মিডনাইট ডার্ক (ক্লিক করলে মুসহাফ সেপিয়া হবে)" : "Theme: Midnight Dark (Click for Mushaf Sepia)",
        };
      case "sepia":
        return {
          icon: <BookOpen className="size-3.5 sm:size-4 text-[#1f6f43]" />,
          name: lang === "bn" ? "মুসহাফ সেপিয়া" : "Mushaf Sepia",
          title: lang === "bn" ? "থিম: মুসহাফ সেপিয়া (ক্লিক করলে নরম স্লেট হবে)" : "Theme: Mushaf Sepia (Click for Soft Slate)",
        };
      case "slate":
        return {
          icon: <Sparkles className="size-3.5 sm:size-4 text-[#2563eb]" />,
          name: lang === "bn" ? "নরম স্লেট" : "Soft Slate",
          title: lang === "bn" ? "থিম: নরম স্লেট (ক্লিক করলে স্বাভাবিক লাইট হবে)" : "Theme: Soft Slate (Click for Natural Light)",
        };
      case "light":
      default:
        return {
          icon: <Sun className="size-3.5 sm:size-4 text-[#f59e0b]" />,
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

  return (
    <header className={`${headerSettings?.stickyHeader !== false ? "sticky top-0" : "relative"} z-50 w-full border-b border-border/40 bg-background/95 backdrop-blur-md transition-colors`}>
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
      <div className="w-full flex h-14 sm:h-16 items-center justify-between px-3 sm:px-5 lg:px-6 xl:px-8">
        
        {/* লোগো ও ব্র্যান্ডিং (Zero-Latency Standalone Kaushan Script Logo) */}
        <Link to="/" className="group flex items-center gap-1.5 sm:gap-2.5 shrink-0 select-none mr-2 sm:mr-4">
          <QuranLogoBadge className="h-7.5 w-7.5 sm:h-9 sm:w-9 rounded-xl" iconClassName="size-4 sm:size-5" />
          <div className="flex flex-col justify-center leading-none">
            <QuranExplorerLogo size="md" className="h-5 sm:h-7" />
            <span className="hidden xl:block text-[11px] text-muted-foreground font-medium tracking-wide mt-0.5 whitespace-nowrap">
              {headerSettings?.tagline || (lang === "bn" ? "শব্দে শব্দে কুরআন অন্বেষা" : "Word by Word Exploration")}
            </span>
          </div>
        </Link>

        {/* প্রধান ন্যাভিগেশন মেনু (ডেস্কটপ - lg স্ক্রিন থেকে দৃশ্যমান, ফ্লুইড ফুল-উইডথ) */}
        <nav className="hidden lg:flex items-center gap-0.5 xl:gap-1.5 2xl:gap-2 shrink-0">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = currentPath === item.to || (item.to !== "/" && currentPath.startsWith(item.to));
            // সেটিংস ও ড্যাশবোর্ড ডান পাশের অ্যাকশন বারে আইকন হিসেবে রয়েছে, তাই টপ বারে বাদ রাখা হলো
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

        {/* অ্যাকশন আইকনসমূহ */}
        <div className="flex items-center gap-1 sm:gap-1.5 shrink-0 ml-2 sm:ml-4">
          {/* ডুয়াল সাপোর্ট অফলাইন/অনলাইন সিঙ্ক ব্যাজ */}
          <DualSupportSyncBadge className="hidden xl:inline-flex mr-1" />

          {/* গ্লোবাল স্মার্ট সার্চ বাটন */}
          {headerSettings?.showSearch !== false && (
            <button
              type="button"
              onClick={() => setSearchOpen(true)}
              title={lang === "bn" ? "কুরআন, বিষয় ও আর্টিকেল খুঁজুন (Ctrl + K)" : "Search Quran, Topics & Articles (Ctrl + K)"}
              aria-label="Search"
              className="flex items-center justify-center size-7.5 sm:size-8 2xl:w-auto 2xl:px-2.5 rounded-lg border border-border bg-card text-muted-foreground hover:text-foreground hover:bg-secondary transition-all cursor-pointer text-xs group shrink-0"
            >
              <Search className="size-3.5 text-primary group-hover:scale-110 transition-transform" />
              <span className="hidden 2xl:inline font-medium text-[11px] ml-1.5">
                {lang === "bn" ? "অনুসন্ধান..." : "Search..."}
              </span>
              <kbd className="hidden 2xl:inline-flex items-center rounded border border-border/80 bg-muted/80 px-1 text-[9px] font-mono font-semibold text-muted-foreground ml-1.5">
                ⌘K
              </kbd>
            </button>
          )}
          
          {headerSettings?.showLangSwitch !== false && (
            <button
              type="button"
              onClick={toggleLang}
              title={lang === "bn" ? "Switch to English" : "বাংলায় পরিবর্তন করুন"}
              className="flex h-7.5 sm:h-8 items-center gap-1 rounded-lg border border-border bg-card px-1.5 sm:px-2 text-xs font-semibold text-foreground hover:bg-secondary transition-colors cursor-pointer shrink-0"
            >
              <Languages className="size-3 sm:size-3.5 text-muted-foreground" />
              <span className="uppercase font-mono text-[10px] sm:text-[11px]">{lang}</span>
            </button>
          )}

          {/* থিম পরিবর্তন বাটন (১ ক্লিকে চক্রাকারে ৪টি থিম পরিবর্তন) */}
          <button
            type="button"
            onClick={cycleTheme}
            title={getThemeDetails().title}
            aria-label="Toggle Theme"
            className="flex size-7.5 sm:size-8 items-center justify-center rounded-lg border border-border bg-card text-foreground hover:bg-secondary transition-all cursor-pointer group shrink-0"
          >
            <span className="transition-transform duration-200 group-hover:scale-115">
              {getThemeDetails().icon}
            </span>
          </button>

          {/* এডমিনের জন্য ড্যাশবোর্ড বাটন, ভিজিটরদের জন্য সেটিংস বাটন */}
          {user && isAdmin ? (
            <Link
              to="/admin"
              title={lang === "bn" ? "ড্যাশবোর্ড (Dashboard)" : "Admin Dashboard"}
              aria-label="Dashboard"
              className={`hidden sm:flex size-7.5 sm:size-8 items-center justify-center rounded-lg border border-border bg-card text-foreground hover:bg-secondary transition-all cursor-pointer shrink-0 ${
                currentPath.startsWith("/admin") ? "border-[#2A6F97] dark:border-[#58b4e8] text-[#1c5576] dark:text-[#58b4e8] font-bold bg-secondary" : "text-muted-foreground hover:text-foreground"
              }`}
            >
              <LayoutGrid className="size-3.5 sm:size-4 hover:scale-110 transition-transform text-[#1c5576] dark:text-[#58b4e8]" />
            </Link>
          ) : (
            <Link
              to="/settings"
              title={lang === "bn" ? "সেটিংস ও পছন্দসমূহ" : "Settings & Preferences"}
              aria-label="Settings"
              className={`hidden sm:flex size-7.5 sm:size-8 items-center justify-center rounded-lg border border-border bg-card text-foreground hover:bg-secondary transition-colors cursor-pointer shrink-0 ${
                currentPath === "/settings" ? "border-primary text-primary font-bold bg-secondary" : "text-muted-foreground hover:text-foreground"
              }`}
            >
              <Settings className="size-3.5 sm:size-4 hover:rotate-45 transition-transform" />
            </Link>
          )}

          {/* লগইন / লগআউট বাটন (মোবাইল ও ডেস্কটপ উভয়েই দৃশ্যমান - মোবাইলে হ্যামবার্গার ত্রি-লাইন মেনুর ঠিক বামে) */}
          {user ? (
            <button
              type="button"
              onClick={handleLogout}
              title={lang === "bn" ? "লগআউট করুন" : "Log out"}
              aria-label="Logout"
              className="flex size-7.5 sm:size-8 items-center justify-center rounded-lg border border-border bg-card text-muted-foreground hover:bg-destructive/10 hover:text-destructive hover:border-destructive/30 transition-colors cursor-pointer shrink-0"
            >
              <LogOut className="size-3.5 sm:size-4" />
            </button>
          ) : (
            <Link
              to="/auth"
              title={lang === "bn" ? "লগইন করুন" : "Sign In"}
              aria-label="Login"
              className="flex size-7.5 sm:size-8 items-center justify-center rounded-lg border border-border bg-card text-foreground hover:bg-secondary transition-colors cursor-pointer shrink-0"
            >
              <LogIn className="size-3.5 sm:size-4" />
            </Link>
          )}

          {/* মোবাইল হ্যামবার্গার ত্রি-লাইন মেনু বাটন (মোবাইলে সর্ব ডানে, যার ঠিক বামে লগইন/লগআউট বাটন) */}
          <button
            type="button"
            onClick={() => setMobileOpen(!mobileOpen)}
            className="flex size-7.5 sm:size-8 items-center justify-center rounded-lg border border-border bg-card text-foreground lg:hidden hover:bg-secondary transition-colors cursor-pointer shrink-0"
            aria-label="Toggle menu"
          >
            {mobileOpen ? <X className="size-3.5 sm:size-4" /> : <Menu className="size-3.5 sm:size-4" />}
          </button>
        </div>
      </div>

      {/* গ্লোবাল সার্চ ডায়ালগ */}
      <GlobalSearchDialog open={searchOpen} onOpenChange={setSearchOpen} />

      {/* মোবাইল ড্রপডাউন মেনু (Centered Aligned) */}
      {mobileOpen && (
        <div className="border-b border-border bg-card p-4 lg:hidden space-y-1.5 animate-in slide-in-from-top duration-200 shadow-md">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = currentPath === item.to || (item.to !== "/" && currentPath.startsWith(item.to));
            return (
              <Link
                key={item.to}
                to={item.to}
                onClick={() => setMobileOpen(false)}
                className={`flex items-center justify-center gap-2.5 rounded-lg px-4 py-2.5 text-sm font-medium transition-all text-center ${
                  isActive
                    ? "bg-secondary text-foreground font-semibold"
                    : "text-muted-foreground hover:bg-muted hover:text-foreground"
                }`}
              >
                <Icon className="size-4 text-[#1c5576] dark:text-[#58b4e8]" />
                <span>{item.label}</span>
              </Link>
            );
          })}

          <div className="pt-2 border-t border-border space-y-2">
            {/* ডুয়াল সাপোর্ট অফলাইন/অনলাইন সিঙ্ক ব্যাজ (মোবাইল) */}
            <DualSupportSyncBadge className="w-full justify-center py-2 text-xs" />

            {/* মোবাইল থিম পরিবর্তন বাটন */}
            <button
              type="button"
              onClick={cycleTheme}
              className="w-full flex items-center justify-center gap-2 rounded-lg px-4 py-2.5 text-sm font-medium text-foreground hover:bg-muted transition-all cursor-pointer text-center"
            >
              <div className="flex items-center justify-center gap-2">
                <span className="size-4 flex items-center justify-center">
                  {getThemeDetails().icon}
                </span>
                <span>{lang === "bn" ? "থিম পরিবর্তন" : "Switch Theme"}</span>
                <span className="text-xs font-semibold text-primary bg-primary/10 px-2 py-0.5 rounded-full border border-primary/20 ml-1">
                  {getThemeDetails().name}
                </span>
              </div>
            </button>



            {user ? (
              <button
                type="button"
                onClick={() => {
                  setMobileOpen(false);
                  handleLogout();
                }}
                className="w-full flex items-center justify-center gap-2.5 rounded-lg px-4 py-2.5 text-sm font-medium text-destructive hover:bg-destructive/10 transition-all cursor-pointer text-center"
              >
                <LogoutDoorIcon className="size-4" />
                <span>{lang === "bn" ? "লগআউট" : "Logout"}</span>
              </button>
            ) : (
              <Link
                to="/auth"
                onClick={() => setMobileOpen(false)}
                className="flex items-center justify-center gap-2.5 rounded-lg px-4 py-2.5 text-sm font-medium text-foreground bg-secondary transition-all text-center"
              >
                <LoginDoorIcon className="size-4 text-[#1c5576] dark:text-[#58b4e8]" />
                <span>{lang === "bn" ? "লগইন করুন" : "Login"}</span>
              </Link>
            )}
          </div>
        </div>
      )}
    </header>
  );
}