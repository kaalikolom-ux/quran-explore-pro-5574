import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import {
  Outlet,
  Link,
  createRootRouteWithContext,
  useRouter,
  useRouterState,
  Asset,
  useTags,
  Scripts,
} from "@tanstack/react-router";
import {
  useEffect,
  useState,
  lazy,
  memo,
  Suspense,
  type ReactNode,
} from "react";

import appCss from "../styles.css?url";
import { PrefsProvider } from "../lib/prefs";
import { SiteHeader } from "../components/SiteHeader";
import { SiteBottomBar } from "../components/SiteBottomBar";
import { SiteFooter } from "../components/SiteFooter";
import { onAuthChange } from "../lib/auth";
import { DEFAULT_FB_APP_ID } from "../lib/site";
import { buildRootGraphSchema } from "../lib/seoSchema";
import { scheduleOnFirstInteractionOrIdle } from "../lib/utils";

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
  const { lang } = usePrefs();
  const isEn = lang === "en";
  return (
    <div className="flex min-h-[70vh] items-center justify-center bg-background px-4">
      <div className="max-w-md text-center">
        <h1 className="text-7xl font-bold text-foreground">404</h1>
        <h2 className="mt-4 text-xl font-semibold text-foreground">
          {isEn ? "Page Not Found" : "পাতাটি খুঁজে পাওয়া যায়নি"}
        </h2>
        <p className="mt-2 text-sm text-muted-foreground">
          {isEn
            ? "The page you are looking for does not exist or has been moved."
            : "আপনি যে পাতাটি খুঁজছেন তা পাওয়া যায়নি বা সরানো হয়েছে।"}
        </p>
        <div className="mt-6">
          <Link
            to="/"
            className="inline-flex items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
          >
            {isEn ? "Back to Home" : "হোমে ফিরুন"}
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
      { name: "theme-color", content: "#cfb89e" },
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
      { rel: "alternate", type: "text/plain", title: "LLMs Context", href: "https://www.quraan.bd/llms.txt" },
      { rel: "ai-catalog", type: "application/ai-catalog+json", title: "Agentic Resource Discovery Catalog", href: "https://www.quraan.bd/.well-known/ai-catalog.json" },
      { rel: "ard", type: "application/ai-catalog+json", title: "Agentic Resource Discovery Manifest", href: "https://www.quraan.bd/.well-known/ard.json" },
      {
        rel: "preload",
        href: "/fonts/Bornomala-Regular.woff2",
        as: "font",
        type: "font/woff2",
        crossOrigin: "anonymous",
      },
      {
        rel: "preload",
        href: "/fonts/Bornomala-Bold.woff2",
        as: "font",
        type: "font/woff2",
        crossOrigin: "anonymous",
      },
      { rel: "icon", href: "/favicon.svg", type: "image/svg+xml" },
      { rel: "icon", href: "/favicon.ico", sizes: "any" },
      { rel: "apple-touch-icon", href: "/apple-touch-icon.png" },
      { rel: "manifest", href: "/manifest.webmanifest" },
    ],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify(buildRootGraphSchema()),
      },
      {
        src: "/psi-logo-inspector.js?v=4",
        defer: true,
      },
    ],
  }),
  shellComponent: RootShell,
  component: RootComponent,
  notFoundComponent: NotFoundComponent,
  errorComponent: ErrorComponent,
});

function CleanHeadContent() {
  const router = useRouter();
  const pathname = useRouterState({
    select: (s) => s.location.pathname,
  });
  const tags = useTags();
  const isHome = pathname === "/";
  const visibleTags = isHome
    ? tags.filter((tag) => {
        if (tag.tag === "link") {
          const rel = tag.attrs?.rel;
          if (rel === "modulepreload") return false;
          if (
            rel === "stylesheet" &&
            typeof tag.attrs?.href === "string" &&
            tag.attrs.href.includes("styles-")
          ) {
            return false;
          }
        }
        if (
          tag.tag === "script" &&
          typeof tag.attrs?.src === "string" &&
          tag.attrs.src.includes("psi-logo-inspector")
        ) {
          return false;
        }
        return true;
      })
    : tags;

  return (
    <>
      {visibleTags.map((tag, idx) => (
        <Asset
          {...tag}
          key={`head-${tag.tag}-${idx}-${typeof tag.attrs?.href === "string" ? tag.attrs.href : typeof tag.attrs?.name === "string" ? tag.attrs.name : typeof tag.attrs?.property === "string" ? tag.attrs.property : ""}`}
          nonce={router.options.ssr?.nonce}
        />
      ))}
    </>
  );
}

const FALLBACK_CRITICAL_CSS = `
              @font-face{font-family:'Bornomala';font-style:normal;font-weight:100 500;font-display:swap;src:url('/fonts/Bornomala-Regular.woff2') format('woff2');unicode-range:U+0951-0952,U+0964-0965,U+0980-09FE,U+1CD0,U+1CD2,U+1CD5-1CD6,U+1CD8,U+1CE1,U+1CEA,U+1CED,U+1CF2,U+1CF5-1CF7,U+200C-200D,U+20B9,U+25CC,U+A8F1}
              @font-face{font-family:'Bornomala';font-style:normal;font-weight:600 900;font-display:swap;src:url('/fonts/Bornomala-Bold.woff2') format('woff2');unicode-range:U+0951-0952,U+0964-0965,U+0980-09FE,U+1CD0,U+1CD2,U+1CD5-1CD6,U+1CD8,U+1CE1,U+1CEA,U+1CED,U+1CF2,U+1CF5-1CF7,U+200C-200D,U+20B9,U+25CC,U+A8F1}
              @font-face{font-family:'Bornomala Fallback';font-style:normal;font-weight:100 500;src:local('Noto Sans Bengali'),local('NotoSansBengali-Regular'),local('Noto Sans Bengali Regular'),local('Noto Serif Bengali'),local('Lohit Bengali'),local('Lohit-Bengali'),local('FreeSerif'),local('Nirmala UI'),local('Vrinda'),local('Kohinoor Bangla');size-adjust:83%;ascent-override:92.3%;descent-override:32.9%;line-gap-override:46.7%}
              @font-face{font-family:'Bornomala Fallback';font-style:normal;font-weight:600 900;src:local('Noto Sans Bengali Bold'),local('NotoSansBengali-Bold'),local('Noto Sans Bengali'),local('Noto Serif Bengali Bold'),local('Noto Serif Bengali'),local('Lohit Bengali'),local('Lohit-Bengali'),local('FreeSerif'),local('Nirmala UI Bold'),local('Nirmala UI'),local('Vrinda');size-adjust:83%;ascent-override:92.3%;descent-override:32.9%;line-gap-override:46.7%}
              @font-face{font-family:'Quran Sans Latin';font-style:normal;font-weight:100 900;font-display:swap;src:url('/fonts/quran-latin-home.woff2') format('woff2-variations'),url('/fonts/quran-latin-home.woff2') format('woff2');unicode-range:U+0020-007E,U+00A0,U+2013-2014,U+2018-201D,U+2022,U+2026}
              @font-face{font-family:'Amiri Home';font-style:normal;font-weight:400;font-display:swap;src:url('/fonts/amiri-home.woff2') format('woff2');unicode-range:U+0020,U+060C,U+061B,U+061F,U+0621-063A,U+0640-064A,U+0671,U+06CC,U+06D2}
              :root{--background:#cfb89e;--foreground:#17201c;--primary:#083c32;--card:#b8a186;--accent:#a38a6e;--muted:#b29b80;--secondary:#ad9579;--border:rgba(54,38,22,0.34);--gradient-hero:radial-gradient(ellipse at top,rgba(184,161,134,0.28) 0%,transparent 65%),linear-gradient(180deg,rgba(54,38,22,0.12) 0%,transparent 72%)}
              html.theme-sepia{--background:#cfb89e;--foreground:#17201c;--primary:#083c32;--card:#b8a186;--accent:#a38a6e;--muted:#b29b80;--secondary:#ad9579;--border:rgba(54,38,22,0.34);--gradient-hero:radial-gradient(ellipse at top,rgba(184,161,134,0.28) 0%,transparent 65%),linear-gradient(180deg,rgba(54,38,22,0.12) 0%,transparent 72%)}
              html.dark{--background:#222220;--foreground:#e0ceba;--primary:#e0ceba;--card:#000000;--accent:#1a1a18;--muted:#161614;--secondary:#181816;--border:rgba(224,206,186,0.24);--gradient-hero:radial-gradient(ellipse 75% 60% at 18% 12%,rgba(255,255,255,0.03) 0%,transparent 65%),linear-gradient(155deg,rgba(255,255,255,0.015) 0%,rgba(0,0,0,0.22) 100%)}
              html,body{margin:0;padding:0;background-color:var(--background,#cfb89e);color:var(--foreground,#17201c);font-family:'Quran Sans Latin','Bornomala','Bornomala Fallback','Noto Sans Bengali',-apple-system,BlinkMacSystemFont,sans-serif;min-height:100vh;-webkit-font-smoothing:antialiased}
              .bg-tech-grid,.bg-honeycomb{background-image:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='56' height='97' viewBox='0 0 56 97'%3E%3Cpath d='M28 0V16.167M0 32.333L28 16.167L56 32.333M0 32.333V64.667M56 32.333V64.667M0 64.667L28 80.833L56 64.667M28 80.833V97' fill='none' stroke='%234a351e' stroke-opacity='0.34' stroke-width='0.55'/%3E%3C/svg%3E");background-position:0 0;background-size:56px 97px}
              html.dark .bg-tech-grid,html.dark .bg-honeycomb{background-color:#222220;background-image:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='56' height='97' viewBox='0 0 56 97'%3E%3Cpath d='M28 0V16.167M0 32.333L28 16.167L56 32.333M0 32.333V64.667M56 32.333V64.667M0 64.667L28 80.833L56 64.667M28 80.833V97' fill='none' stroke='%23E0CEBA' stroke-opacity='0.22' stroke-width='0.55'/%3E%3C/svg%3E"),radial-gradient(ellipse 72% 56% at 15% 8%,rgba(224,206,186,0.04) 0%,transparent 72%),linear-gradient(150deg,#282825 0%,#222220 52%,#1b1b19 100%);background-position:0 0,0 0,0 0;background-size:56px 97px,100% 100%,100% 100%;background-repeat:repeat,no-repeat,no-repeat}
              html.theme-sepia .bg-tech-grid,html.theme-sepia .bg-honeycomb{background-image:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='56' height='97' viewBox='0 0 56 97'%3E%3Cpath d='M28 0V16.167M0 32.333L28 16.167L56 32.333M0 32.333V64.667M56 32.333V64.667M0 64.667L28 80.833L56 64.667M28 80.833V97' fill='none' stroke='%234a351e' stroke-opacity='0.34' stroke-width='0.55'/%3E%3C/svg%3E");background-position:0 0;background-size:56px 97px}
              header[data-site-header="true"]{background-color:transparent!important;background-image:linear-gradient(180deg,#000 0%,#000 42%,rgba(0,0,0,.95) 54%,rgba(0,0,0,.8) 72%,rgba(0,0,0,.6) 88%,rgba(0,0,0,.44) 100%)!important;border-bottom:none!important;box-shadow:none!important;-webkit-backdrop-filter:none!important;backdrop-filter:none!important;overflow:visible!important}header[data-site-header="true"]>*{position:relative;z-index:2}header[data-site-header="true"]::after{content:""!important;position:absolute!important;left:0!important;right:0!important;top:100%!important;height:30px!important;pointer-events:none!important;z-index:1!important;background:linear-gradient(180deg,rgba(0,0,0,.44) 0%,rgba(0,0,0,.22) 32%,rgba(0,0,0,.07) 66%,rgba(0,0,0,0) 100%)!important}
              footer[data-site-footer="true"]{background-color:transparent!important;background-image:linear-gradient(180deg,rgba(0,0,0,.42) 0%,rgba(0,0,0,.84) 26px,#000 60px,#000 100%)!important;border-top:none!important;box-shadow:none!important;-webkit-backdrop-filter:none!important;backdrop-filter:none!important;contain:layout style!important;overflow-x:clip!important;overflow-y:visible!important}footer[data-site-footer="true"]::before{content:""!important;position:absolute!important;left:0!important;right:0!important;bottom:100%!important;height:32px!important;pointer-events:none!important;z-index:0!important;background:linear-gradient(180deg,rgba(0,0,0,0) 0%,rgba(0,0,0,.06) 35%,rgba(0,0,0,.2) 68%,rgba(0,0,0,.42) 100%)!important}
              @media (max-width:1023px){:root,html,body{color-scheme:light!important}header[data-site-header="true"] div[aria-label="Mobile Top Sub-Navigation"]{background-color:transparent!important;background-image:none!important;-webkit-backdrop-filter:none!important;backdrop-filter:none!important;border-top-color:rgba(255,255,255,.07)!important;box-shadow:none!important}nav[aria-label="Universal Mobile Bottom Navigation"]{background-color:transparent!important;background-image:linear-gradient(180deg,rgba(0,0,0,.36) 0%,rgba(0,0,0,.6) 24%,rgba(0,0,0,.86) 52%,rgba(0,0,0,.97) 78%,#000 100%)!important;border-top:none!important;box-shadow:none!important;-webkit-backdrop-filter:none!important;backdrop-filter:none!important;overflow:visible!important}nav[aria-label="Universal Mobile Bottom Navigation"]>*{position:relative;z-index:1}nav[aria-label="Universal Mobile Bottom Navigation"]::before{content:""!important;position:absolute!important;left:0!important;right:0!important;bottom:100%!important;height:32px!important;pointer-events:none!important;z-index:0!important;background:linear-gradient(180deg,rgba(0,0,0,0) 0%,rgba(0,0,0,.06) 35%,rgba(0,0,0,.19) 68%,rgba(0,0,0,.36) 100%)!important}}
              a{color:inherit;text-decoration:none}
              svg{max-width:100%}
            `;

// Preserve server-injected #critical-home-css during React 19 hydration so FOUC never occurs before app-full-css loads.
const INITIAL_CRITICAL_CSS =
  typeof document !== "undefined"
    ? (document.getElementById("critical-home-css")?.textContent || FALLBACK_CRITICAL_CSS)
    : FALLBACK_CRITICAL_CSS;

const CriticalHomeStyle = memo(function CriticalHomeStyle() {
  return (
    <style
      id="critical-home-css"
      suppressHydrationWarning
      dangerouslySetInnerHTML={{
        __html: INITIAL_CRITICAL_CSS,
      }}
    />
  );
}, () => true);

function DeferredAppCss({ isHome }: { isHome: boolean }) {
  const [deferredCssReady, setDeferredCssReady] = useState(false);

  useEffect(() => {
    if (deferredCssReady) return;
    if (!isHome) {
      setDeferredCssReady(true);
      return;
    }
    return scheduleOnFirstInteractionOrIdle(() => setDeferredCssReady(true), 8000);
  }, [isHome, deferredCssReady]);

  if (isHome && !deferredCssReady) return null;

  return (
    <link
      id="app-full-css"
      rel="stylesheet"
      href={appCss}
      suppressHydrationWarning
    />
  );
}

function RootShell({ children }: { children: ReactNode }) {
  const pathname = useRouterState({
    select: (s) => s.location.pathname,
  });
  const isHome = pathname === "/";

  useEffect(() => {
    if (!isHome || typeof document === "undefined") return;
    return scheduleOnFirstInteractionOrIdle(() => {
      if (
        (window as unknown as { __PSI_LOGO_INSPECTOR_INIT__?: boolean })
          .__PSI_LOGO_INSPECTOR_INIT__ ||
        document.querySelector('script[src*="psi-logo-inspector"]')
      ) {
        return;
      }
      const s = document.createElement("script");
      s.src = "/psi-logo-inspector.js?v=4";
      s.defer = true;
      const nonceEl = document.querySelector("script[nonce]");
      const n = nonceEl?.getAttribute("nonce") || (nonceEl as HTMLScriptElement | null)?.nonce;
      if (n) s.nonce = n;
      document.head.appendChild(s);
    }, 12000);
  }, [isHome]);

  return (
    <html lang="bn" className="theme-sepia" suppressHydrationWarning>
      <head>
        <CleanHeadContent />
        <CriticalHomeStyle />
        <DeferredAppCss isHome={isHome} />
        <script
          suppressHydrationWarning
          dangerouslySetInnerHTML={{
            __html: `(function(){if(typeof window!=="undefined"){try{var _h=window.location.hash||"";if(_h&&(_h.indexOf("id_token=")!==-1||_h.indexOf("access_token=")!==-1)){var _p=new URLSearchParams(_h.replace(/^#/,""));var _idt=_p.get("id_token");if(_idt){sessionStorage.setItem("quran_pending_google_id_token",_idt);try{localStorage.setItem("quran_pending_google_id_token",_idt);}catch(e){}}var _st=_p.get("state");if(_st){sessionStorage.setItem("quran_pending_google_state",_st);try{localStorage.setItem("quran_pending_google_state",_st);}catch(e){}}}}catch(e){}if(window.location.hostname==="wooniche.com"||window.location.hostname==="www.wooniche.com"||window.location.hostname==="quraan.bd"||window.location.hostname==="quran.wooniche.com"||window.location.hostname.endsWith(".workers.dev")){try{var t=localStorage.getItem("quran_auth_token_v1")||localStorage.getItem("quran_explorer_session_v1");if(t){var tok=typeof t==="string"&&t.startsWith("{")?(JSON.parse(t).token||JSON.parse(t).access_token):t;if(tok){document.cookie="quran_anwesha_token="+tok+"; path=/; domain=.quraan.bd; max-age="+(3600*24*30)+"; SameSite=Lax; Secure";}}}catch(err){}window.location.replace("https://www.quraan.bd"+window.location.pathname+window.location.search+window.location.hash);return;}try{var _uth=localStorage.getItem("quran_explorer_user_theme_v1");var raw=localStorage.getItem("quran_explorer_unified_prefs_v1");if(_uth!=="dark"&&_uth!=="sepia"&&raw){var p=JSON.parse(raw);if(p&&p._themeUserSelected&&(p.themeMode==="dark"||p.themeMode==="sepia")){_uth=p.themeMode;try{localStorage.setItem("quran_explorer_user_theme_v1",_uth);}catch(err){}}}var isMob=window.innerWidth<1024||Boolean(window.QuranNative)||(navigator.userAgent||"").indexOf("QuranExplorer")!==-1;var vpMode=isMob?"sepia":((_uth==="dark"||_uth==="sepia")?_uth:"dark");document.documentElement.classList.remove("dark","theme-sepia");document.documentElement.classList.add(vpMode==="dark"?"dark":"theme-sepia");var mt=document.querySelector('meta[name="theme-color"]');if(mt){mt.setAttribute("content",vpMode==="dark"?"#222220":"#cfb89e");}}catch(e){var fbMode="sepia";try{var _fbMob=typeof window!=="undefined"&&(window.innerWidth<1024||Boolean(window.QuranNative)||(navigator.userAgent||"").indexOf("QuranExplorer")!==-1);if(!_fbMob){var _ft=localStorage.getItem("quran_explorer_user_theme_v1");fbMode=(_ft==="dark"||_ft==="sepia")?_ft:"dark";}}catch(err){}document.documentElement.classList.remove("dark","theme-sepia");document.documentElement.classList.add(fbMode==="dark"?"dark":"theme-sepia");}}})();`,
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

function ClientDeferredOverlays({ isBareLayout }: { isBareLayout: boolean }) {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) return null;

  return (
    <>
      <Suspense fallback={null}>
        <OfflineBoot />
      </Suspense>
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
    </>
  );
}

function RootComponent() {
  const { queryClient } = Route.useRouteContext();
  const pathname = useRouterState({ select: (s) => s.location.pathname });
  const isAdminRoute = pathname.startsWith("/admin");
  const isEmbedRoute = pathname.startsWith("/embed");
  const isBareLayout = isAdminRoute || isEmbedRoute;
  const showHoneycomb = shouldShowHoneycombBackground(pathname);

  // Activate full stylesheet on first user interaction or idle (or immediately when navigating off /)
  // so initial `/` load never pays double style/layout recalculation during FCP/TBT/SpeedIndex.


  // Load secondary decorative display fonts asynchronously on interaction or idle
  // so they never block FCP/LCP or trigger cold-trace penalties.
  useEffect(() => {
    if (typeof document === "undefined") return;
    if (document.getElementById("google-display-fonts")) return;
    return scheduleOnFirstInteractionOrIdle(() => {
      if (document.getElementById("google-display-fonts")) return;
      const link = document.createElement("link");
      link.id = "google-display-fonts";
      link.rel = "stylesheet";
      link.href =
        "https://fonts.googleapis.com/css2?family=Cinzel:wght@700;800;900&family=Montserrat:wght@600;700;800&family=Playfair+Display:ital,wght@0,700;0,800;0,900;1,700&display=swap";
      document.head.appendChild(link);
    }, 30000);
  }, []);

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
        <div
          className={`flex min-h-screen flex-col w-full min-w-0 relative bg-background ${
            showHoneycomb ? "bg-honeycomb" : ""
          }`}
        >
          {/* Top Atmospheric Radial Aura (Pure CSS radial gradient — zero blur filter GPU pass) */}
          {showHoneycomb && (
            <>
              <div
                className="pointer-events-none fixed -top-32 left-1/2 h-80 w-[64rem] -translate-x-1/2 dark:hidden z-0"
                style={{
                  background:
                    "radial-gradient(ellipse 65% 65% at 50% 35%, rgba(15, 92, 77, 0.08) 0%, rgba(181, 137, 56, 0.06) 40%, transparent 75%)",
                }}
                aria-hidden="true"
              />
              <div
                className="pointer-events-none fixed -top-32 left-1/2 h-80 w-[64rem] -translate-x-1/2 hidden dark:block z-0"
                style={{
                  background:
                    "radial-gradient(ellipse 65% 65% at 25% 25%, rgba(255, 255, 255, 0.03) 0%, rgba(224, 206, 186, 0.02) 42%, transparent 75%)",
                }}
                aria-hidden="true"
              />
            </>
          )}
          {!isBareLayout && <SiteHeader />}
          <SiteBottomBar />
          <main className="flex-1 pb-16 lg:pb-0 relative z-10">
            <Outlet />
          </main>
          {!isBareLayout && <SiteFooter />}
        </div>
        <ClientDeferredOverlays isBareLayout={isBareLayout} />
      </PrefsProvider>
    </QueryClientProvider>
  );
}