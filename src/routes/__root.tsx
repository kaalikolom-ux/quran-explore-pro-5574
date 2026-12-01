import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import {
  Outlet,
  Link,
  createRootRouteWithContext,
  useRouter,
  useRouterState,
  HeadContent,
  Scripts,
} from "@tanstack/react-router";
import { useEffect, lazy, Suspense, type ReactNode } from "react";

import appCss from "../styles.css?url";
import { PrefsProvider } from "../lib/prefs";
import { SiteHeader } from "../components/SiteHeader";
import { SiteBottomBar } from "../components/SiteBottomBar";
import { onAuthChange } from "../lib/auth";
import { DEFAULT_FB_APP_ID } from "../lib/site";

const SiteFooter = lazy(() =>
  import("../components/SiteFooter").then((m) => ({ default: m.SiteFooter }))
);

const BackToTop = lazy(() =>
  import("../components/BackToTop").then((m) => ({ default: m.BackToTop }))
);
const Toaster = lazy(() =>
  import("../components/ui/sonner").then((m) => ({ default: m.Toaster }))
);
const OfflineBoot = lazy(() =>
  import("../components/OfflineBoot").then((m) => ({ default: m.OfflineBoot }))
);
const GoogleOneTap = lazy(() =>
  import("../components/GoogleOneTap").then((m) => ({ default: m.GoogleOneTap }))
);

function NotFoundComponent() {
  return (
    <div className="flex min-h-[70vh] items-center justify-center bg-background px-4">
      <div className="max-w-md text-center">
        <h1 className="text-7xl font-bold text-foreground">404</h1>
        <h2 className="mt-4 text-xl font-semibold text-foreground">পাতাটি খুঁজে পাওয়া যায়নি</h2>
        <p className="mt-2 text-sm text-muted-foreground">
          Page not found — the page you are looking for does not exist.
        </p>
        <div className="mt-6">
          <Link
            to="/"
            className="inline-flex items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
          >
            হোমে ফিরুন
          </Link>
        </div>
      </div>
    </div>
  );
}

let fallbackQueryClient: QueryClient | null = null;
function getRootQueryClient(): QueryClient {
  if (!fallbackQueryClient) {
    fallbackQueryClient = new QueryClient();
  }
  return fallbackQueryClient;
}

function ErrorComponent({ error, reset }: { error: Error; reset: () => void }) {
  console.error(error);
  const router = useRouter();

  let queryClient: QueryClient | undefined;
  try {
    const ctx = Route.useRouteContext();
    queryClient = ctx?.queryClient;
  } catch {
    queryClient = undefined;
  }
  const clientToUse = queryClient || getRootQueryClient();

  return (
    <QueryClientProvider client={clientToUse}>
      <PrefsProvider>
        <div className="flex min-h-screen flex-col bg-background w-full min-w-0">
          <SiteHeader />
          <main className="flex-1 flex items-center justify-center bg-background px-4 py-12 pb-20 lg:pb-12">
            <div className="max-w-md text-center space-y-4">
              <div className="mx-auto size-12 rounded-2xl bg-amber-500/10 border border-amber-500/20 flex items-center justify-center text-amber-500 text-xl font-bold">
                !
              </div>
              <h1 className="text-xl font-bold tracking-tight text-foreground">
                পাতাটি লোড হয়নি
              </h1>
              <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
                {error?.message || "কিছু একটা সমস্যা হয়েছে। আবার চেষ্টা করুন।"}
              </p>
              <div className="pt-3 flex flex-wrap items-center justify-center gap-2.5">
                <button
                  type="button"
                  onClick={() => {
                    router.invalidate();
                    reset();
                  }}
                  className="inline-flex items-center justify-center rounded-xl bg-primary px-4 py-2 text-xs sm:text-sm font-semibold text-primary-foreground shadow-xs transition-colors hover:bg-primary/90 cursor-pointer"
                >
                  আবার চেষ্টা করুন
                </button>
                <a
                  href="/"
                  className="inline-flex items-center justify-center rounded-xl border border-input bg-card px-4 py-2 text-xs sm:text-sm font-semibold text-foreground transition-colors hover:bg-secondary cursor-pointer"
                >
                  হোমে ফিরুন
                </a>
                <a
                  href="/auth"
                  className="inline-flex items-center justify-center rounded-xl border border-emerald-500/30 bg-emerald-500/10 px-4 py-2 text-xs sm:text-sm font-semibold text-emerald-600 dark:text-emerald-400 transition-colors hover:bg-emerald-500/20 cursor-pointer"
                >
                  লগইন করুন
                </a>
              </div>
            </div>
          </main>
          <Suspense fallback={null}>
            <SiteFooter />
          </Suspense>
        </div>
        <SiteBottomBar />
      </PrefsProvider>
    </QueryClientProvider>
  );
}

export const Route = createRootRouteWithContext<{ queryClient: QueryClient }>()({
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      { httpEquiv: "content-type", content: "text/html; charset=utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      { title: "কুরআন অন্বেষা — শব্দে শব্দে বাংলা অর্থ, আধুনিক ভাবানুবাদ ও বৈজ্ঞানিক অনুবাদ | Qur'an Explorer: Quran Scientific Translation" },
      {
        name: "description",
        content: "কুরআন অন্বেষা (Qur'an Explorer): পবিত্র কুরআনের প্রতিটি আয়াতের শব্দে শব্দে অর্থ, সহজ বাংলা অনুবাদ, আধুনিক ভাবানুবাদ ও বিজ্ঞানভিত্তিক মহাজাগতিক অনুবাদ (Scientific Translation)। ১১৪টি সূরা, শব্দকোষ ও গবেষণামূলক প্রবন্ধ।",
      },
      { name: "keywords", content: "কুরআন অন্বেষা, Quran Explorer, Qur'an Explorer, বৈজ্ঞানিক অনুবাদ, Scientific Translation, কুরআনের বৈজ্ঞানিক অনুবাদ, Quran Scientific Translation, আধুনিক ভাবানুবাদ, শব্দে শব্দে কুরআন, তাদাব্বুর, তাফসীর" },
      { name: "robots", content: "index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1" },
      { name: "author", content: "আলম এম., কুরআন অন্বেষা" },
      { name: "publisher", content: "কুরআন অন্বেষা — Quran Explorer" },
      { httpEquiv: "content-language", content: "bn" },
      { property: "og:site_name", content: "কুরআন অন্বেষা — Quran Explorer" },
      { property: "og:locale", content: "bn_BD" },
      { property: "og:locale:alternate", content: "en_US" },
      ...(DEFAULT_FB_APP_ID ? [{ property: "fb:app_id", content: DEFAULT_FB_APP_ID }] : []),
      { name: "theme-color", content: "#e0ceba" },
      ...((typeof process !== "undefined" && (process.env?.GOOGLE_SITE_VERIFICATION || process.env?.VITE_GOOGLE_SITE_VERIFICATION)) ||
      (typeof import.meta !== "undefined" && ((import.meta as any).env?.GOOGLE_SITE_VERIFICATION || (import.meta as any).env?.VITE_GOOGLE_SITE_VERIFICATION))
        ? [{
            name: "google-site-verification",
            content:
              (typeof process !== "undefined" && (process.env?.GOOGLE_SITE_VERIFICATION || process.env?.VITE_GOOGLE_SITE_VERIFICATION)) ||
              (typeof import.meta !== "undefined" && ((import.meta as any).env?.GOOGLE_SITE_VERIFICATION || (import.meta as any).env?.VITE_GOOGLE_SITE_VERIFICATION)),
          }]
        : []),
    ],
    links: [
      { rel: "sitemap", type: "application/xml", title: "Sitemap", href: "https://www.quraan.bd/sitemap.xml" },
      { rel: "preconnect", href: "https://fonts.googleapis.com" },
      { rel: "preconnect", href: "https://fonts.gstatic.com", crossOrigin: "anonymous" },
      {
        rel: "stylesheet",
        href: "https://fonts.googleapis.com/css2?family=Cinzel:wght@700;800;900&family=Montserrat:wght@600;700;800&family=Playfair+Display:ital,wght@0,700;0,800;0,900;1,700&display=swap",
      },
      {
        rel: "preload",
        href: "/fonts/noto-sans-bengali-v33.woff2",
        as: "font",
        type: "font/woff2",
        crossOrigin: "anonymous",
      },
      {
        rel: "stylesheet",
        href: appCss,
      },
      { rel: "icon", href: "/favicon.svg", type: "image/svg+xml" },
      { rel: "icon", href: "/favicon.ico", sizes: "any" },
      { rel: "apple-touch-icon", href: "/apple-touch-icon.png" },
      { rel: "manifest", href: "/manifest.webmanifest" },
    ],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@graph": [
            {
              "@type": "WebSite",
              "@id": "https://www.quraan.bd/#website",
              "url": "https://www.quraan.bd/",
              "name": "কুরআন অন্বেষা — Quran Explorer",
              "alternateName": [
                "কুরআন অন্বেষা",
                "Qur'an Explorer",
                "Quran Explorer",
                "বৈজ্ঞানিক অনুবাদ",
                "Scientific Translation",
                "কুরআনের বৈজ্ঞানিক অনুবাদ",
                "Quran Scientific Translation"
              ],
              "description": "পবিত্র কুরআনের প্রতিটি আয়াতের শব্দে শব্দে অর্থ, সহজ বাংলা অনুবাদ, আধুনিক ভাবানুবাদ ও বিজ্ঞানভিত্তিক মহাজাগতিক অনুবাদ (Scientific Translation)।",
              "inLanguage": "bn",
              "potentialAction": {
                "@type": "SearchAction",
                "target": {
                  "@type": "EntryPoint",
                  "urlTemplate": "https://www.quraan.bd/?search={search_term_string}",
                },
                "query-input": "required name=search_term_string",
              },
            },
            {
              "@type": "Organization",
              "@id": "https://www.quraan.bd/#organization",
              "name": "কুরআন অন্বেষা — Quran Explorer",
              "alternateName": [
                "কুরআন অন্বেষা",
                "Qur'an Explorer",
                "Quran Explorer",
                "বৈজ্ঞানিক অনুবাদ",
                "Scientific Translation",
                "কুরআনের বৈজ্ঞানিক অনুবাদ",
                "Quran Scientific Translation"
              ],
              "url": "https://www.quraan.bd/",
              "logo": {
                "@type": "ImageObject",
                "@id": "https://www.quraan.bd/#logo",
                "url": "https://www.quraan.bd/favicon.png",
                "caption": "কুরআন অন্বেষা লোগো",
              },
              "image": {
                "@id": "https://www.quraan.bd/#logo",
              },
              "sameAs": [
                "https://facebook.com/quranexplore",
                "https://x.com/quranexplore",
                "https://youtube.com/@quranexplore",
                "https://instagram.com/quranexplore",
                "https://t.me/quranexplore",
                "https://github.com/kaalikolom-ux",
              ],
            },
          ],
        }),
      },
    ],
  }),
  shellComponent: RootShell,
  component: RootComponent,
  notFoundComponent: NotFoundComponent,
  errorComponent: ErrorComponent,
});

function RootShell({ children }: { children: ReactNode }) {
  return (
    <html lang="bn" className="theme-sepia">
      <head>
        <HeadContent />
        <style
          dangerouslySetInnerHTML={{
            __html: `
              :root{--background:#e0ceba;--foreground:#17201c;--primary:#0f5c4d;--card:rgba(255,250,243,0.90);--border:rgba(92,67,40,0.28);--gradient-hero:radial-gradient(ellipse at top,rgba(15,92,77,0.09) 0%,transparent 65%),linear-gradient(180deg,rgba(15,92,77,0.06) 0%,transparent 70%)}
              html.theme-sepia{--background:#e0ceba;--foreground:#17201c;--primary:#0f5c4d;--card:rgba(255,250,243,0.90);--border:rgba(92,67,40,0.28);--gradient-hero:radial-gradient(ellipse at top,rgba(15,92,77,0.09) 0%,transparent 65%),linear-gradient(180deg,rgba(15,92,77,0.06) 0%,transparent 70%)}
              html.dark{--background:#26292e;--foreground:#e0ceba;--primary:#e0ceba;--card:rgba(46,50,56,0.86);--border:rgba(224,206,186,0.22);--gradient-hero:radial-gradient(ellipse at top,rgba(255,255,255,0.06) 0%,transparent 65%),linear-gradient(180deg,rgba(255,255,255,0.04) 0%,transparent 70%)}
              html,body{margin:0;padding:0;background-color:var(--background,#e0ceba);color:var(--foreground,#17201c);font-family:'Noto Sans Bengali',-apple-system,BlinkMacSystemFont,sans-serif;min-height:100vh;-webkit-font-smoothing:antialiased}
              .bg-tech-grid,.bg-honeycomb{background-image:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='56' height='97' viewBox='0 0 56 97'%3E%3Cpath d='M28 0V16.167M0 32.333L28 16.167L56 32.333M0 32.333V64.667M56 32.333V64.667M0 64.667L28 80.833L56 64.667M28 80.833V97' fill='none' stroke='%235c4328' stroke-opacity='0.36' stroke-width='0.55'/%3E%3C/svg%3E");background-position:0 0;background-size:56px 97px}
              html.dark .bg-tech-grid,html.dark .bg-honeycomb{background-image:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='56' height='97' viewBox='0 0 56 97'%3E%3Cpath d='M28 0V16.167M0 32.333L28 16.167L56 32.333M0 32.333V64.667M56 32.333V64.667M0 64.667L28 80.833L56 64.667M28 80.833V97' fill='none' stroke='%23E0CEBA' stroke-opacity='0.24' stroke-width='0.55'/%3E%3C/svg%3E");background-position:0 0;background-size:56px 97px}
              html.theme-sepia .bg-tech-grid,html.theme-sepia .bg-honeycomb{background-image:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='56' height='97' viewBox='0 0 56 97'%3E%3Cpath d='M28 0V16.167M0 32.333L28 16.167L56 32.333M0 32.333V64.667M56 32.333V64.667M0 64.667L28 80.833L56 64.667M28 80.833V97' fill='none' stroke='%235c4328' stroke-opacity='0.36' stroke-width='0.55'/%3E%3C/svg%3E");background-position:0 0;background-size:56px 97px}
              a{color:inherit;text-decoration:none}
              svg{max-width:100%}
            `,
          }}
        />
        <script
          dangerouslySetInnerHTML={{
            __html: `(function(){if(typeof window!=="undefined"){try{var _h=window.location.hash||"";if(_h&&(_h.indexOf("id_token=")!==-1||_h.indexOf("access_token=")!==-1)){var _p=new URLSearchParams(_h.replace(/^#/,""));var _idt=_p.get("id_token");if(_idt){sessionStorage.setItem("quran_pending_google_id_token",_idt);try{localStorage.setItem("quran_pending_google_id_token",_idt);}catch(e){}}var _st=_p.get("state");if(_st){sessionStorage.setItem("quran_pending_google_state",_st);try{localStorage.setItem("quran_pending_google_state",_st);}catch(e){}}}}catch(e){}if(window.location.hostname==="wooniche.com"||window.location.hostname==="www.wooniche.com"||window.location.hostname==="quraan.bd"||window.location.hostname==="quran.wooniche.com"||window.location.hostname.endsWith(".workers.dev")){try{var t=localStorage.getItem("quran_auth_token_v1")||localStorage.getItem("quran_explorer_session_v1");if(t){var tok=typeof t==="string"&&t.startsWith("{")?(JSON.parse(t).token||JSON.parse(t).access_token):t;if(tok){document.cookie="quran_anwesha_token="+tok+"; path=/; domain=.quraan.bd; max-age="+(3600*24*30)+"; SameSite=Lax; Secure";}}}catch(err){}window.location.replace("https://www.quraan.bd"+window.location.pathname+window.location.search+window.location.hash);return;}try{var p=JSON.parse(localStorage.getItem("quran_explorer_unified_prefs_v1")||"{}");if(!p._themeLightDefaultV2){p._themeLuxuryGoldV1=true;p._themeLightDefaultV2=true;p.themeMode="sepia";p.dark=false;try{localStorage.setItem("quran_explorer_unified_prefs_v1",JSON.stringify(p));}catch(err){}}var m=p.themeMode==="dark"?"dark":"sepia";document.documentElement.classList.remove("dark","theme-sepia");if(m==="dark"){document.documentElement.classList.add("dark");}else{document.documentElement.classList.add("theme-sepia");}}catch(e){document.documentElement.classList.remove("dark");document.documentElement.classList.add("theme-sepia");}}})();`,
          }}
        />
      </head>
      <body className="min-h-screen bg-background font-sans text-foreground antialiased selection:bg-primary/20 selection:text-primary">
        {children}
        <Scripts />
      </body>
    </html>
  );
}

function shouldShowHoneycombBackground(pathname: string): boolean {
  const normalized = pathname.length > 1 ? pathname.replace(/\/+$/, "") : pathname || "/";
  if (
    normalized.startsWith("/admin") ||
    normalized.startsWith("/embed") ||
    normalized.startsWith("/auth") ||
    normalized.startsWith("/reset-password") ||
    normalized === "/p" ||
    normalized.startsWith("/p/")
  ) {
    return false;
  }
  // আর্টিক্যাল পেজ (/articles/$slug) হানিকম্ব ব্যাকগ্রাউন্ড ছাড়া ক্লিন থাকবে
  if (normalized.startsWith("/articles/") && normalized !== "/articles/topics") {
    return false;
  }
  return true;
}

function AuthSync() {
  const router = useRouter();
  useEffect(() => {
    return onAuthChange(() => {
      router.invalidate();
    });
  }, [router]);
  return null;
}

function RootComponent() {
  const { queryClient } = Route.useRouteContext();
  const pathname = useRouterState({ select: (s) => s.location.pathname });
  const isAdminRoute = pathname.startsWith("/admin");
  const isEmbedRoute = pathname.startsWith("/embed");
  const isBareLayout = isAdminRoute || isEmbedRoute;
  const showHoneycomb = shouldShowHoneycombBackground(pathname);

  if (isEmbedRoute) {
    return (
      <QueryClientProvider client={queryClient}>
        <PrefsProvider>
          <div className="min-h-screen bg-transparent w-full min-w-0 flex flex-col justify-center">
            <Outlet />
          </div>
        </PrefsProvider>
      </QueryClientProvider>
    );
  }

  return (
    <QueryClientProvider client={queryClient}>
      <PrefsProvider>
        <AuthSync />
        <Suspense fallback={null}>
          <OfflineBoot />
        </Suspense>
        <div
          className={`flex min-h-screen flex-col w-full min-w-0 relative bg-background ${
            showHoneycomb ? "bg-honeycomb" : ""
          }`}
        >
          {/* Top Atmospheric Radial Aura (matches Amilus Salihat emerald / charcoal-sand aesthetic on main pages) */}
          {showHoneycomb && (
            <div
              className="pointer-events-none fixed -top-32 left-1/2 h-72 w-[56rem] -translate-x-1/2 rounded-full bg-gradient-to-r from-[#0f5c4d]/10 via-[#b58938]/8 to-[#0f5c4d]/10 dark:from-[#e0ceba]/10 dark:via-white/5 dark:to-[#e0ceba]/8 blur-3xl opacity-80 dark:opacity-75 z-0"
              aria-hidden="true"
            />
          )}
          {!isBareLayout && <SiteHeader />}
          <main className="flex-1 pb-16 lg:pb-0 relative z-10">
            <Outlet />
          </main>
          {!isBareLayout && (
            <Suspense fallback={null}>
              <SiteFooter />
            </Suspense>
          )}
        </div>
        <SiteBottomBar />
        {!isBareLayout && (
          <Suspense fallback={null}>
            <BackToTop />
          </Suspense>
        )}
        {!isBareLayout && (
          <Suspense fallback={null}>
            <GoogleOneTap />
          </Suspense>
        )}
        <Suspense fallback={null}>
          <Toaster />
        </Suspense>
      </PrefsProvider>
    </QueryClientProvider>
  );
}