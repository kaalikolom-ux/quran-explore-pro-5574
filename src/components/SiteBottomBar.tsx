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
  Info,
  Menu,
  X,
  LogIn,
  LogOut,
  LayoutGrid,
  Compass,
  Download,
  ChevronRight,
  Layers,
  Flame,
  Eye,
  ChevronDown,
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
    { to: "/lexicon", label: lang === "bn" ? "অভিধান" : "Lexicon", icon: BookA },
    { to: "/articles", label: lang === "bn" ? "আর্টিকেল" : "Articles", icon: FileText },
    { to: "/authors", label: lang === "bn" ? "লেখকবৃন্দ" : "Authors", icon: PenTool },
    { to: "/bookmarks", label: lang === "bn" ? "বুকমার্ক" : "Bookmarks", icon: Bookmark },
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
    { to: "/about", label: lang === "bn" ? "পরিচিতি" : "About", icon: Info },
    { to: "/readme", label: lang === "bn" ? "অন্বেষা" : "Readme", icon: Compass },
    { to: "/contact", label: lang === "bn" ? "যোগাযোগ" : "Contact", icon: Mail },
  ];

  return (
    <>
      {/* ========================================================================= */}
      {/* মোবাইল ও সকল পেজের সার্বজনীন বটম নেভিগেশন বার (Bottom Bar) */}
      {/* ৫টি কলাম: ১. লগইন/আউট (খুব বামে), ২. পঠন ও প্রদর্শন লেয়ার কন্ট্রোল/সেটিংস, ৩. হোম (মাঝে), ৪. লেখকবৃন্দ, ৫. হ্যামবার্গার মেনু */}
      {/* কোনো টেক্সট ছাড়া শুধু আইকন এবং সকল ক্ষেত্রে অ্যাক্টিভ স্টেট ও টুলটিপ */}
      {/* ========================================================================= */}
      <nav
        aria-label="Universal Mobile Bottom Navigation"
        className="lg:hidden fixed bottom-0 left-0 right-0 z-40 h-14 bg-[#0b0f13]/98 backdrop-blur-md border-t border-[#b88e58]/35 flex items-center justify-around px-2 safe-area-bottom shadow-2xl select-none"
      >
        <div className="w-full max-w-md sm:max-w-lg mx-auto flex items-center justify-around">
          {/* ১. লগইন / লগআউট (Login / Logout - খুব বামে) */}
          {user ? (
            <button
              type="button"
              onClick={handleLogout}
              title={lang === "bn" ? "লগআউট" : "Log out"}
              aria-label={lang === "bn" ? "লগআউট" : "Log out"}
              className="flex size-11 items-center justify-center rounded-xl text-rose-400 hover:text-rose-300 hover:bg-rose-500/15 transition-all cursor-pointer active:scale-95"
            >
              <LogOut className="size-5 text-rose-400" />
            </button>
          ) : (
            (() => {
              const isActive = currentPath === "/auth";
              return (
                <Link
                  to="/auth"
                  title={lang === "bn" ? "লগইন করুন" : "Sign In"}
                  aria-label={lang === "bn" ? "লগইন করুন" : "Sign In"}
                  className={`flex size-11 items-center justify-center rounded-xl transition-all cursor-pointer active:scale-95 ${
                    isActive
                      ? "bg-[#b88e58]/25 border border-[#ecd599]/60 shadow-[0_0_12px_rgba(236,213,153,0.35)]"
                      : "hover:bg-white/10"
                  }`}
                >
                  <LogIn className={`size-5 transition-colors ${isActive ? "text-[#ecd599] drop-shadow-[0_0_6px_rgba(236,213,153,0.7)]" : "text-[#c4aa82] hover:text-[#ecd599]"}`} />
                  <span className="sr-only">{lang === "bn" ? "লগইন করুন" : "Sign In"}</span>
                </Link>
              );
            })()
          )}

          {/* ২. পঠন ও প্রদর্শন লেয়ার কন্ট্রোল (এডমিন) / সেটিংস (সাধারণ ইউজার) */}
          {user && isAdmin ? (
            (() => {
              const isActive = currentPath.startsWith("/admin");
              return (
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
                  className={`flex size-11 items-center justify-center rounded-xl transition-all cursor-pointer active:scale-95 ${
                    isActive
                      ? "bg-[#b88e58]/25 border border-[#ecd599]/60 shadow-[0_0_12px_rgba(236,213,153,0.35)]"
                      : "hover:bg-white/10"
                  }`}
                >
                  <Layers className={`size-5 transition-colors ${isActive ? "text-[#ecd599] drop-shadow-[0_0_6px_rgba(236,213,153,0.7)]" : "text-[#c4aa82] hover:text-[#ecd599]"}`} />
                  <span className="sr-only">{lang === "bn" ? "লেয়ার কন্ট্রোল" : "Display Layers"}</span>
                </Link>
              );
            })()
          ) : (
            (() => {
              const isActive = currentPath === "/settings";
              return (
                <Link
                  to="/settings"
                  title={lang === "bn" ? "সেটিংস" : "Settings"}
                  aria-label={lang === "bn" ? "সেটিংস" : "Settings"}
                  className={`flex size-11 items-center justify-center rounded-xl transition-all cursor-pointer active:scale-95 ${
                    isActive
                      ? "bg-[#b88e58]/25 border border-[#ecd599]/60 shadow-[0_0_12px_rgba(236,213,153,0.35)]"
                      : "hover:bg-white/10"
                  }`}
                >
                  <Settings className={`size-5 transition-colors ${isActive ? "text-[#ecd599] drop-shadow-[0_0_6px_rgba(236,213,153,0.7)]" : "text-[#c4aa82] hover:text-[#ecd599]"}`} />
                  <span className="sr-only">{lang === "bn" ? "সেটিংস" : "Settings"}</span>
                </Link>
              );
            })()
          )}

          {/* ৩. হোম (Home - মাঝে) */}
          {(() => {
            const isActive = currentPath === "/";
            return (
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
                className={`flex size-11 items-center justify-center rounded-xl transition-all cursor-pointer active:scale-95 ${
                  isActive
                    ? "bg-[#b88e58]/25 border border-[#ecd599]/60 shadow-[0_0_12px_rgba(236,213,153,0.35)]"
                    : "hover:bg-white/10"
                }`}
              >
                <Home className={`size-5 transition-colors ${isActive ? "text-[#ecd599] drop-shadow-[0_0_6px_rgba(236,213,153,0.7)]" : "text-[#c4aa82] hover:text-[#ecd599]"}`} />
                <span className="sr-only">{lang === "bn" ? "হোম" : "Home"}</span>
              </Link>
            );
          })()}

          {/* ৪. লেখকবৃন্দ (Authors) */}
          {(() => {
            const isActive = currentPath.startsWith("/authors");
            return (
              <Link
                to="/authors"
                title={lang === "bn" ? "লেখকবৃন্দ" : "Authors"}
                aria-label={lang === "bn" ? "লেখকবৃন্দ" : "Authors"}
                className={`flex size-11 items-center justify-center rounded-xl transition-all cursor-pointer active:scale-95 ${
                  isActive
                    ? "bg-[#b88e58]/25 border border-[#ecd599]/60 shadow-[0_0_12px_rgba(236,213,153,0.35)]"
                    : "hover:bg-white/10"
                }`}
              >
                <PenTool className={`size-5 transition-colors ${isActive ? "text-[#ecd599] drop-shadow-[0_0_6px_rgba(236,213,153,0.7)]" : "text-[#c4aa82] hover:text-[#ecd599]"}`} />
                <span className="sr-only">{lang === "bn" ? "লেখকবৃন্দ" : "Authors"}</span>
              </Link>
            );
          })()}

          {/* ৫. Hamburger Menu (☰) - ড্রয়ার মেনু টগল */}
          <button
            type="button"
            onClick={() => setMobileOpen(!mobileOpen)}
            title={lang === "bn" ? "মেনু (☰)" : "Menu (☰)"}
            aria-label={lang === "bn" ? "মেনু (☰)" : "Menu (☰)"}
            className={`flex size-11 items-center justify-center rounded-xl transition-all cursor-pointer active:scale-95 ${
              mobileOpen
                ? "bg-[#b88e58]/25 border border-[#ecd599]/60 shadow-[0_0_12px_rgba(236,213,153,0.35)]"
                : "hover:bg-white/10"
            }`}
          >
            {mobileOpen ? (
              <X className="size-5 text-[#ecd599] drop-shadow-[0_0_6px_rgba(236,213,153,0.7)]" />
            ) : (
              <Menu className="size-5 text-[#c4aa82] hover:text-[#ecd599]" />
            )}
          </button>
        </div>
      </nav>

      {/* ========================================================================= */}
      {/* স্লাইড-আউট নেভিগেশন ড্রয়ার প্যানেল (সকল পেজ থেকে উন্মুক্তযোগ্য) */}
      {/* ========================================================================= */}
      {mobileOpen && (
        <div className="fixed inset-0 z-50 flex justify-end">
          {/* ব্যাকড্রপ ওভারলে (ক্লিক করলে মেনু বন্ধ হবে) */}
          <div
            className="fixed inset-0 bg-black/60 backdrop-blur-xs transition-opacity animate-in fade-in duration-200"
            onClick={() => setMobileOpen(false)}
            aria-hidden="true"
          />

          {/* ড্রয়ার প্যানেল */}
          <div className="relative w-full max-w-[280px] sm:max-w-xs h-full bg-[#0b0f13] text-stone-100 border-l border-[#b88e58]/25 shadow-2xl flex flex-col z-10 animate-in slide-in-from-right duration-200">
            {/* ড্রয়ার হেডার */}
            <div className="flex items-center justify-between px-4 py-3.5 border-b border-[#b88e58]/20 bg-[#12171f]">
              <span className="text-sm font-bold text-stone-100">
                {lang === "bn" ? "মেনু" : "Menu"}
              </span>
              <button
                type="button"
                onClick={() => setMobileOpen(false)}
                className="p-1 text-stone-400 hover:text-white transition-colors cursor-pointer"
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
                      className={`flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-all cursor-pointer ${
                        isActive
                          ? "bg-[#b88e58]/20 text-[#ecd599] font-bold border border-[#b88e58]/30"
                          : "text-white/90 hover:bg-white/10 hover:text-[#ecd599]"
                      }`}
                    >
                      <Icon className={`size-4 shrink-0 ${isActive ? "text-[#ecd599]" : "text-[#c4aa82]"}`} />
                      <span>{item.label}</span>
                    </Link>

                    {/* বিষয়ভিত্তিক গবেষণা (৯টি বিষয়) ও ক্যাটাগরিসমূহ */}
                    {item.to === "/articles" && (
                      <div className="pl-4 space-y-1.5 my-1.5 border-l-2 border-[#b88e58]/30 ml-5">
                        {/* বিষয়ভিত্তিক গবেষণা (৯টি বিষয়) অ্যাকর্ডিয়ন */}
                        <div className="rounded-xl border border-[#b88e58]/30 bg-[#12171f] p-1">
                          <button
                            type="button"
                            onClick={() => setTopicsAccordionOpen(!topicsAccordionOpen)}
                            className="w-full flex items-center justify-between px-2 py-1.5 text-xs font-semibold text-white/90 hover:text-[#ecd599] transition-colors cursor-pointer"
                          >
                            <div className="flex items-center gap-1.5">
                              <Layers className="size-3.5 text-[#ecd599]" />
                              <span>{lang === "bn" ? "বিষয়ভিত্তিক গবেষণা" : "By Topics"}</span>
                              <span className="text-[10px] font-mono px-1 py-0.5 rounded bg-[#b88e58]/25 text-[#ecd599] font-bold leading-none">
                                ৯
                              </span>
                            </div>
                            <ChevronDown
                              className={`size-3.5 text-[#c4aa82] transition-transform duration-200 ${
                                topicsAccordionOpen ? "rotate-180" : ""
                              }`}
                            />
                          </button>

                          {topicsAccordionOpen && (
                            <div className="mt-1 space-y-0.5 max-h-60 overflow-y-auto pr-1 border-t border-[#b88e58]/20 pt-1">
                              <Link
                                to="/articles/topics"
                                onClick={() => setMobileOpen(false)}
                                className="flex items-center justify-between p-1.5 rounded-lg bg-[#b88e58]/20 text-[11px] font-bold text-[#ecd599] hover:bg-[#b88e58]/30 transition-colors mb-1"
                              >
                                <span>{lang === "bn" ? "সকল বিষয় বিস্তারিত দেখুন →" : "View All Topics →"}</span>
                                <ChevronRight className="size-3 text-[#ecd599]" />
                              </Link>
                              {ARTICLE_TOPICS.map((topic) => (
                                <Link
                                  key={topic.slug}
                                  to="/articles"
                                  search={{ topic: topic.slug }}
                                  onClick={() => setMobileOpen(false)}
                                  className="flex items-center justify-between p-1.5 rounded-lg hover:bg-white/10 text-[11px] transition-colors"
                                >
                                  <span className="truncate flex-1 font-medium text-white/90 hover:text-[#ecd599]">
                                    {lang === "en" && topic.name_en ? topic.name_en : topic.name_bn}
                                  </span>
                                  <ChevronRight className="size-3 text-[#c4aa82] shrink-0" />
                                </Link>
                              ))}
                            </div>
                          )}
                        </div>

                        {/* ফিচার্ড পোস্ট অ্যাকর্ডিয়ন */}
                        <div className="rounded-xl border border-amber-500/30 bg-[#12171f] p-1">
                          <button
                            type="button"
                            onClick={() => setFeaturedAccordionOpen(!featuredAccordionOpen)}
                            className="w-full flex items-center justify-between px-2 py-1.5 text-xs font-semibold text-white/90 hover:text-[#ecd599] transition-colors cursor-pointer"
                          >
                            <div className="flex items-center gap-1.5">
                              <Flame className="size-3.5 text-amber-400 fill-amber-400/20" />
                              <span>{lang === "bn" ? "ফিচার্ড পোস্ট (সর্বাধিক পঠিত)" : "Featured Posts (Top 15)"}</span>
                              <span className="text-[10px] font-mono px-1 py-0.5 rounded bg-amber-500/25 text-amber-300 font-bold leading-none">
                                ১৫
                              </span>
                            </div>
                            <ChevronDown
                              className={`size-3.5 text-[#c4aa82] transition-transform duration-200 ${
                                featuredAccordionOpen ? "rotate-180" : ""
                              }`}
                            />
                          </button>

                          {featuredAccordionOpen && (
                            <div className="mt-1 space-y-0.5 max-h-60 overflow-y-auto pr-1 border-t border-amber-500/20 pt-1">
                              {featuredArticles.map((art, idx) => {
                                const rank = idx + 1;
                                return (
                                  <Link
                                    key={art.slug}
                                    to="/articles/$slug"
                                    params={{ slug: art.slug }}
                                    onClick={() => setMobileOpen(false)}
                                    className="flex items-center gap-2 p-1.5 rounded-lg hover:bg-white/10 text-[11px] transition-colors"
                                  >
                                    <span
                                      className={`size-4.5 rounded text-[10px] font-bold flex items-center justify-center shrink-0 ${
                                        rank === 1
                                          ? "bg-amber-500/25 text-amber-300 font-bold"
                                          : rank === 2
                                          ? "bg-slate-400/25 text-slate-200 font-bold"
                                          : rank === 3
                                          ? "bg-amber-700/30 text-amber-300 font-bold"
                                          : "bg-white/10 text-[#c4aa82]"
                                      }`}
                                    >
                                      {lang === "bn" ? formatNumberBn(rank) : rank}
                                    </span>
                                    <span className="truncate flex-1 font-medium text-white/90 hover:text-[#ecd599]">
                                      {lang === "en" && art.title_en ? art.title_en : art.title_bn}
                                    </span>
                                    {art.views > 0 && (
                                      <span className="text-[9px] text-[#c4aa82] font-mono shrink-0 flex items-center gap-0.5">
                                        <Eye className="size-2.5 opacity-70" />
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
                            className="flex items-center justify-between px-3 py-1.5 rounded-lg text-xs text-[#c4aa82] hover:text-[#ecd599] hover:bg-white/10 transition-colors"
                          >
                            <span>{lang === "en" && c.name_en ? c.name_en : c.name_bn}</span>
                            <ChevronRight className="size-3 opacity-60 text-[#c4aa82]" />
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
                  className="flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium text-white/90 hover:bg-white/10 hover:text-[#ecd599] transition-all"
                >
                  <Layers className="size-4 shrink-0 text-[#c4aa82]" />
                  <span>{lang === "en" && m.label_en ? m.label_en : m.label_bn}</span>
                </a>
              ))}
            </div>

            {/* ড্রয়ার ফুটার: Login / Logout */}
            <div className="p-3 border-t border-[#b88e58]/20 bg-[#12171f]">
              {user ? (
                <div className="space-y-2">
                  <div className="px-1 text-[11px] text-[#c4aa82] truncate">
                    {user.email}
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      setMobileOpen(false);
                      handleLogout();
                    }}
                    className="w-full flex items-center justify-center gap-2 py-2 px-3 rounded-xl text-xs font-semibold text-rose-400 hover:bg-rose-500/10 border border-rose-500/20 transition-colors cursor-pointer"
                  >
                    <LogOut className="size-4 text-rose-400" />
                    <span>{lang === "bn" ? "লগআউট" : "Logout"}</span>
                  </button>
                </div>
              ) : (
                <Link
                  to="/auth"
                  onClick={() => setMobileOpen(false)}
                  className="w-full flex items-center justify-center gap-2 py-2.5 px-4 rounded-xl text-xs font-semibold bg-[#b88e58] text-white hover:bg-[#a67d48] transition-colors shadow-xs"
                >
                  <LogIn className="size-4 text-white" />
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
