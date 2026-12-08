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
  Menu,
  X,
  LogIn,
  LogOut,
  CircleUserRound,
  LayoutGrid,
  Compass,
  Download,
  ChevronRight,
  ExternalLink,
  Layers,
  Flame,
  Eye,
  ChevronDown,
  Sparkles,
  Zap,
  Sliders,
  ShieldCheck,
  ArrowRight,
} from "lucide-react";
import { useQueryClient } from "@tanstack/react-query";
import { usePrefs } from "@/lib/prefs";
import { useIsAdmin, signOutFast, useSession } from "@/lib/auth";
import { toast } from "sonner";
import { useCategories, useMenuItems } from "@/lib/menu";
import { useFeaturedArticles } from "@/lib/featuredArticles";
import { formatNumberBn } from "@/lib/visitorTracker";
import { ARTICLE_TOPICS } from "@/lib/articleTopics";
import { scrollToHero } from "@/lib/utils";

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
  const [speedTestAccordionOpen, setSpeedTestAccordionOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const { user } = useSession();
  const routerState = useRouterState();
  const navigate = useNavigate();
  const queryClient = useQueryClient();
  const currentPath = routerState.location.pathname;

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
    {
      to: "/speedtest",
      label: lang === "bn" ? "স্পিড টেস্ট" : "Speed Test",
      icon: Gauge,
      isSpeedTest: true,
    },
  ];

  return (
    <>
      {/* ========================================================================= */}
      {/* মোবাইল ও সকল পেজের সার্বজনীন বটম নেভিগেশন বার (Bottom Bar) */}
      {/* ৫টি কলাম: ১. লগইন / প্রোফাইল (খুব বামে), ২. পঠন ও প্রদর্শন লেয়ার কন্ট্রোল/সেটিংস, ৩. হোম (মাঝে), ৪. লেখকবৃন্দ, ৫. হ্যামবার্গার মেনু */}
      {/* কোনো টেক্সট ছাড়া শুধু আইকন এবং সকল ক্ষেত্রে অ্যাক্টিভ স্টেট ও টুলটিপ */}
      {/* ========================================================================= */}
      <nav
        aria-label="Universal Mobile Bottom Navigation"
        className="lg:hidden fixed bottom-0 left-0 right-0 z-40 h-14 bg-card/95 dark:bg-black backdrop-blur-md border-t border-border dark:border-white/15 flex items-center justify-around px-2 safe-area-bottom shadow-lg select-none"
      >
        <div className="w-full max-w-md sm:max-w-lg mx-auto flex items-center justify-around">
          {/* ১. লগআউট অবস্থায় লগইন / লগইন অবস্থায় প্রোফাইল */}
          {user ? (
            <Link
              to="/profile"
              title={
                lang === "bn"
                  ? `প্রোফাইল (${user.user_metadata?.display_name || user.email || ""})`
                  : `Profile (${user.user_metadata?.display_name || user.email || ""})`
              }
              aria-label={lang === "bn" ? "প্রোফাইল" : "Profile"}
              data-testid="bottom-bar-profile-link"
              className={`flex size-11 items-center justify-center rounded-xl transition-all cursor-pointer active:scale-95 group ${
                currentPath === "/profile"
                  ? "golden-active font-bold shadow-xs"
                  : "golden-hover text-primary"
              }`}
            >
              <CircleUserRound className="size-5" />
              <span className="sr-only">{lang === "bn" ? "প্রোফাইল" : "Profile"}</span>
            </Link>
          ) : (
            <Link
              to="/auth"
              title={lang === "bn" ? "লগইন করুন" : "Sign In"}
              aria-label={lang === "bn" ? "লগইন করুন" : "Sign In"}
              data-testid="bottom-bar-login-link"
              className={`flex size-11 items-center justify-center rounded-xl transition-all cursor-pointer active:scale-95 group ${
                currentPath === "/auth"
                  ? "golden-active font-bold shadow-xs"
                  : "golden-hover text-primary"
              }`}
            >
              <LogIn className="size-5" />
              <span className="sr-only">{lang === "bn" ? "লগইন করুন" : "Sign In"}</span>
            </Link>
          )}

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
                  : "golden-hover text-muted-foreground"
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
                  : "golden-hover text-muted-foreground"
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
                : "golden-hover text-muted-foreground"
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
                : "golden-hover text-muted-foreground"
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
                : "golden-hover text-muted-foreground"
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

                if (item.isSpeedTest) {
                  return (
                    <div key="speedtest-mobile" className="space-y-1">
                      <button
                        type="button"
                        onClick={() => setSpeedTestAccordionOpen((prev) => !prev)}
                        className={`group w-full flex items-center justify-between px-3 py-2.5 rounded-xl text-sm font-medium transition-all cursor-pointer ${
                          speedTestAccordionOpen
                            ? "bg-[#b88e58] text-black font-bold shadow-xs [&>svg]:text-black"
                            : "text-foreground/90 hover:bg-[#b88e58] hover:text-black hover:font-bold [&:hover>svg]:text-black"
                        }`}
                      >
                        <div className="flex items-center gap-3">
                          <Gauge className={`size-4 shrink-0 transition-colors ${speedTestAccordionOpen ? "text-black" : "text-muted-foreground group-hover:text-black"}`} />
                          <span className={speedTestAccordionOpen ? "text-black font-bold" : "group-hover:text-black group-hover:font-bold"}>{item.label}</span>
                        </div>
                        <ChevronDown className={`size-4 transition-transform duration-200 ${speedTestAccordionOpen ? "rotate-180 text-black" : "text-muted-foreground group-hover:text-black"}`} />
                      </button>

                      {speedTestAccordionOpen && (
                        <div className="pl-3 space-y-2.5 my-2 border-l-2 border-[#b88e58]/35 ml-4 animate-in fade-in-50 duration-150">
                          {/* ১। ইন্টারনেট স্পিড টেস্ট (সরাসরি ক্লিকেবল লিঙ্ক) */}
                          <a
                            href="https://testmynet.quraan.bd/"
                            target="_blank"
                            rel="noopener noreferrer"
                            onClick={() => setMobileOpen(false)}
                            className="flex items-center justify-between px-2.5 py-2 rounded-lg text-xs bg-secondary/50 text-foreground/90 hover:bg-[#b88e58] hover:text-black font-medium transition-colors"
                          >
                            <div className="flex items-center gap-1.5 font-bold">
                              <Gauge className="size-3 text-amber-500" />
                              <span>{lang === "bn" ? "ইন্টারনেট স্পিড টেস্ট" : "Internet Speed Test"}</span>
                            </div>
                            <ExternalLink className="size-3 opacity-60" />
                          </a>

                          {/* ২। গুগুল পেইজস্পিড ইন্সাইড */}
                          <div className="space-y-1">
                            <div className="flex items-center gap-1.5 text-xs font-bold text-foreground">
                              <Zap className="size-3 text-emerald-500" />
                              <span>{lang === "bn" ? "গুগুল পেইজস্পিড ইন্সাইড" : "Google Pagespeed Inside"}</span>
                            </div>
                            <div className="grid grid-cols-2 gap-1.5 pl-4">
                              <a
                                href="https://pagespeed.quraan.bd/?url=https://www.quraan.bd/"
                                target="_blank"
                                rel="noopener noreferrer"
                                onClick={() => setMobileOpen(false)}
                                className="flex items-center justify-between px-2.5 py-1.5 rounded-lg text-xs bg-secondary/50 text-foreground/90 hover:bg-[#b88e58] hover:text-black font-medium transition-colors"
                              >
                                <span>{lang === "bn" ? "এই সাইট" : "This Site"}</span>
                                <ExternalLink className="size-2.5 opacity-60" />
                              </a>
                              <a
                                href="https://pagespeed.quraan.bd/"
                                target="_blank"
                                rel="noopener noreferrer"
                                onClick={() => setMobileOpen(false)}
                                className="flex items-center justify-between px-2.5 py-1.5 rounded-lg text-xs bg-secondary/50 text-foreground/90 hover:bg-[#b88e58] hover:text-black font-medium transition-colors"
                              >
                                <span>{lang === "bn" ? "অন্য সাইট" : "Other Site"}</span>
                                <ExternalLink className="size-2.5 opacity-60" />
                              </a>
                            </div>
                          </div>

                          {/* ৩। সাইট চেক */}
                          <div className="space-y-1">
                            <div className="flex items-center gap-1.5 text-xs font-bold text-foreground">
                              <ShieldCheck className="size-3 text-sky-500" />
                              <span>{lang === "bn" ? "সাইট চেক" : "Sitecheck"}</span>
                            </div>
                            <div className="grid grid-cols-2 gap-1.5 pl-4">
                              <a
                                href="https://sitecheck.quraan.bd/scan/4b374b0f-ec7a"
                                target="_blank"
                                rel="noopener noreferrer"
                                onClick={() => setMobileOpen(false)}
                                className="flex items-center justify-between px-2.5 py-1.5 rounded-lg text-xs bg-secondary/50 text-foreground/90 hover:bg-[#b88e58] hover:text-black font-medium transition-colors"
                              >
                                <span>{lang === "bn" ? "এই সাইট" : "This Site"}</span>
                                <ExternalLink className="size-2.5 opacity-60" />
                              </a>
                              <a
                                href="https://sitecheck.quraan.bd/"
                                target="_blank"
                                rel="noopener noreferrer"
                                onClick={() => setMobileOpen(false)}
                                className="flex items-center justify-between px-2.5 py-1.5 rounded-lg text-xs bg-secondary/50 text-foreground/90 hover:bg-[#b88e58] hover:text-black font-medium transition-colors"
                              >
                                <span>{lang === "bn" ? "অন্য সাইট" : "Other Site"}</span>
                                <ExternalLink className="size-2.5 opacity-60" />
                              </a>
                            </div>
                          </div>

                          {/* ৪। স্পিড টেস্ট হাব ও ফুল ড্যাশবোর্ড */}
                          <Link
                            to="/speedtest"
                            onClick={() => setMobileOpen(false)}
                            className="flex items-center justify-between px-2.5 py-2 rounded-lg text-xs bg-[#b88e58]/20 text-foreground font-semibold hover:bg-[#b88e58] hover:text-black transition-colors"
                          >
                            <div className="flex items-center gap-1.5">
                              <Sparkles className="size-3 text-[#a16e03] dark:text-[#b88e58]" />
                              <span>{lang === "bn" ? "স্পিড টেস্ট হাব ও ফুল ড্যাশবোর্ড" : "Speed Test Hub & Dashboard"}</span>
                            </div>
                            <ArrowRight className="size-3 opacity-60" />
                          </Link>
                        </div>
                      )}
                    </div>
                  );
                }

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
    </>
  );
}
