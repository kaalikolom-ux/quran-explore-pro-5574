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
import { useEffect, type ReactNode } from "react";

import appCss from "../styles.css?url";
import { PrefsProvider } from "../lib/prefs";
import { SiteHeader } from "../components/SiteHeader";
import { SiteFooter } from "../components/SiteFooter";
import { SiteBottomBar } from "../components/SiteBottomBar";
import { BackToTop } from "../components/BackToTop";
import { Toaster } from "../components/ui/sonner";
import { supabase } from "../integrations/supabase/client";
import { useQueryPersistence } from "../lib/query-persist";
import { useDualSupportSync } from "../lib/dualSupportSync";
import { registerOfflineWorker } from "../lib/pwa";
import { runOneTimeStoragePurge } from "../lib/offline";
import { DEFAULT_FB_APP_ID } from "../lib/site";
import { VisitorTrackerMount } from "../lib/visitorTracker";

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
          <SiteFooter />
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
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      { title: "কুরআন অন্বেষা — প্রতিটি শব্দের অর্থ, সহজ অনুবাদ ও গবেষণা" },
      {
        name: "description",
        content:
          "পবিত্র কুরআনের প্রতিটি শব্দের বাংলা অর্থ, উচ্চারণ, সহজ অনুবাদ ও আধুনিক গবেষণা। ১১৪টি সুরা, শব্দকোষ ও প্রবন্ধ পড়ুন কুরআন অন্বেষা প্ল্যাটফর্মে।",
      },
      { name: "keywords", content: "কুরআন, শব্দে শব্দে কুরআন, কুরআন অনুবাদ, বাংলা কুরআন, আল কুরআন, Quran Bangla, Word by word Quran, Quran Explorer, কুরআন অন্বেষা" },
      { name: "robots", content: "index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1" },
      { name: "author", content: "আলম এম., কুরআন অন্বেষা" },
      { name: "publisher", content: "কুরআন অন্বেষা — Quran Explorer" },
      { httpEquiv: "content-language", content: "bn" },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "https://wooniche.com/" },
      { property: "og:site_name", content: "কুরআন অন্বেষা — Quran Explorer" },
      { property: "og:locale", content: "bn_BD" },
      { property: "og:locale:alternate", content: "en_US" },
      ...(DEFAULT_FB_APP_ID ? [{ property: "fb:app_id", content: DEFAULT_FB_APP_ID }] : []),
      { property: "og:title", content: "কুরআন অন্বেষা — প্রতিটি শব্দের অর্থ, সহজ অনুবাদ ও গবেষণা" },
      {
        property: "og:description",
        content:
          "পবিত্র কুরআনের প্রতিটি শব্দের বাংলা অর্থ, উচ্চারণ, সহজ অনুবাদ ও আধুনিক গবেষণা। ১১৪টি সুরা, শব্দকোষ ও প্রবন্ধ পড়ুন কুরআন অন্বেষা প্ল্যাটফর্মে।",
      },
      { property: "og:image", content: "https://wooniche.com/og-image.jpg" },
      { property: "og:image:secure_url", content: "https://wooniche.com/og-image.jpg" },
      { property: "og:image:type", content: "image/jpeg" },
      { property: "og:image:width", content: "1200" },
      { property: "og:image:height", content: "630" },
      { property: "og:image:alt", content: "পবিত্র কুরআন অন্বেষা — শব্দার্থ ও সহজ বাংলা অনুবাদ" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: "কুরআন অন্বেষা — প্রতিটি শব্দের অর্থ, সহজ অনুবাদ ও গবেষণা" },
      {
        name: "twitter:description",
        content:
          "পবিত্র কুরআনের প্রতিটি শব্দের বাংলা অর্থ, উচ্চারণ, সহজ অনুবাদ ও আধুনিক গবেষণা। ১১৪টি সুরা, শব্দকোষ ও প্রবন্ধ পড়ুন কুরআন অন্বেষা প্ল্যাটফর্মে।",
      },
      { name: "twitter:image", content: "https://wooniche.com/og-image.jpg" },
      { name: "theme-color", content: "#fbf7ee" },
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
      { rel: "canonical", href: "https://wooniche.com/" },
      { rel: "sitemap", type: "application/xml", title: "Sitemap", href: "https://wooniche.com/sitemap.xml" },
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
              "@id": "https://wooniche.com/#website",
              "url": "https://wooniche.com/",
              "name": "কুরআন অন্বেষা — Quran Explorer",
              "description": "পবিত্র কুরআনের শব্দে শব্দে বাংলা অর্থ, উচ্চারণ, প্রামাণ্য অনুবাদ ও আধুনিক বিজ্ঞানভিত্তিক গবেষণা।",
              "inLanguage": "bn",
              "potentialAction": {
                "@type": "SearchAction",
                "target": {
                  "@type": "EntryPoint",
                  "urlTemplate": "https://wooniche.com/?search={search_term_string}",
                },
                "query-input": "required name=search_term_string",
              },
            },
            {
              "@type": "Organization",
              "@id": "https://wooniche.com/#organization",
              "name": "কুরআন অন্বেষা — Quran Explorer",
              "url": "https://wooniche.com/",
              "logo": {
                "@type": "ImageObject",
                "@id": "https://wooniche.com/#logo",
                "url": "https://wooniche.com/favicon.png",
                "caption": "কুরআন অন্বেষা লোগো",
              },
              "image": {
                "@id": "https://wooniche.com/#logo",
              },
              "sameAs": [
                "https://facebook.com/quranexplore",
                "https://x.com/quranexplore",
                "https://youtube.com/@quranexplore",
                "https://t.me/quranexplore",
                "https://github.com/kaalikolom-ux/quran-explore-pro-5574",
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
              :root{--background:#fbf7ee;--foreground:#2c231b;--primary:#125b68;--card:#f4ecdc;--border:#e2d3bb;--gradient-hero:radial-gradient(ellipse 80% 65% at 50% -5%,rgba(225,175,95,0.32) 0%,transparent 75%),linear-gradient(180deg,#d3b88e 0%,#e1cbb0 35%,#eedfc8 70%,#fbf7ee 100%)}
              html.dark{--background:#131416;--foreground:#f1f3f5;--primary:#2dd4bf;--card:#1c1d22;--border:rgba(255,255,255,0.10);--gradient-hero:linear-gradient(180deg,#030b0e 0%,#081820 60%,#131416 100%)}
              html.theme-sepia{--background:#fbf7ee;--foreground:#2c231b;--primary:#125b68;--card:#f4ecdc;--border:#e2d3bb;--gradient-hero:radial-gradient(ellipse 80% 65% at 50% -5%,rgba(225,175,95,0.32) 0%,transparent 75%),linear-gradient(180deg,#d3b88e 0%,#e1cbb0 35%,#eedfc8 70%,#fbf7ee 100%)}
              html,body{margin:0;padding:0;background-color:var(--background,#fbf7ee);color:var(--foreground,#2c231b);font-family:'Noto Sans Bengali',-apple-system,BlinkMacSystemFont,sans-serif;min-height:100vh;-webkit-font-smoothing:antialiased}
              a{color:inherit;text-decoration:none}
              svg{max-width:100%}
            `,
          }}
        />
        <script
          dangerouslySetInnerHTML={{
            __html: `(function(){if(typeof window!=="undefined"&&window.location.hostname==="www.wooniche.com"){window.location.replace(window.location.href.replace("://www.","://"));return;}try{var p=JSON.parse(localStorage.getItem("quran_explorer_unified_prefs_v1")||"{}");if(!p._defaultThemeV2){p._defaultThemeV2=true;if(!p.themeMode||p.themeMode==="dark"){p.themeMode="sepia";p.dark=false;}try{localStorage.setItem("quran_explorer_unified_prefs_v1",JSON.stringify(p));}catch(err){}}var m=p.themeMode||(p.dark===true?"dark":"sepia");document.documentElement.classList.remove("dark","theme-sepia","theme-slate","theme-light");if(m==="dark"){document.documentElement.classList.add("dark");}else{document.documentElement.classList.add("theme-sepia");}}catch(e){document.documentElement.classList.remove("dark","theme-slate","theme-light");document.documentElement.classList.add("theme-sepia");}})();`,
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

function AuthSync() {
  const router = useRouter();
  useEffect(() => {
    const { data } = supabase.auth.onAuthStateChange((event) => {
      if (event !== "SIGNED_IN" && event !== "SIGNED_OUT" && event !== "USER_UPDATED") return;
      router.invalidate();
    });
    return () => data.subscription.unsubscribe();
  }, [router]);
  return null;
}

function OfflineBoot() {
  useQueryPersistence();
  useDualSupportSync();
  useEffect(() => {
    if (typeof window !== "undefined") {
      if ("requestIdleCallback" in window) {
        (window as any).requestIdleCallback(() => {
          runOneTimeStoragePurge();
        });
      } else {
        setTimeout(runOneTimeStoragePurge, 2000);
      }
      void registerOfflineWorker();
    }
  }, []);
  return null;
}

function RootComponent() {
  const { queryClient } = Route.useRouteContext();
  const pathname = useRouterState({ select: (s) => s.location.pathname });
  const isAdminRoute = pathname.startsWith("/admin");
  const isEmbedRoute = pathname.startsWith("/embed");
  const isBareLayout = isAdminRoute || isEmbedRoute;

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
        <OfflineBoot />
        <VisitorTrackerMount />
        <div className="flex min-h-screen flex-col bg-background w-full min-w-0">
          {!isBareLayout && <SiteHeader />}
          <main className="flex-1 pb-16 lg:pb-0">
            <Outlet />
          </main>
          {!isBareLayout && <SiteFooter />}
        </div>
        <SiteBottomBar />
        {!isBareLayout && <BackToTop />}
        <Toaster />
      </PrefsProvider>
    </QueryClientProvider>
  );
}