import React, { useEffect, useMemo, useRef, useState } from "react";
import { Link } from "@tanstack/react-router";
import { useQuery } from "@tanstack/react-query";
import {
  Activity,
  Archive,
  ArrowRight,
  Bell,
  BookA,
  BookOpen,
  Check,
  ChevronLeft,
  ChevronRight,
  Compass,
  FileText,
  HardDriveDownload,
  Headphones,
  Image as ImageIcon,
  Info,
  LayoutGrid,
  LogIn,
  Pause,
  Play,
  Search,
  Settings,
  Sparkles,
  TrendingUp,
  Wifi,
  WifiOff,
  Bookmark,
} from "lucide-react";

import { useBookmarks } from "@/lib/bookmarks";
import { useSiteNotifications } from "@/lib/notifications";
import { useSession } from "@/lib/auth";
import { getFullSurahAudioPath, getFullSurahRemoteUrl, resolveFullSurahAudioSrc, useOnline } from "@/lib/offline";
import { getAyahPath, getSurahSlugParam, toBnDigits } from "@/lib/quranSlugs";
import { SURAH_META_MAP } from "@/lib/surahMeta";
import { Typewriter } from "@/components/Typewriter";
import { SocialShareBar } from "@/components/SocialShareBar";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";

const LazyNotificationsSheet = React.lazy(() =>
  import("@/components/NotificationsSheet").then((m) => ({
    default: m.NotificationsSheet,
  })),
);

export const LAST_READ_STORAGE_KEY = "quraan_last_read_v1";

interface LastReadState {
  surah: number;
  ayah: number;
}

interface LiveAyahSlide {
  surah: number;
  ayah: number;
  refBn: string;
  refEn: string;
  quoteBn: string;
  quoteEn: string;
  arabic: string;
  tagBn: string;
  tagEn: string;
}

const LIVE_AYAH_SLIDES: LiveAyahSlide[] = [
  {
    surah: 94,
    ayah: 5,
    refBn: "সূরা ৯৪:৫-৬",
    refEn: "Surah 94:5-6",
    quoteBn: "“নিশ্চয়ই কষ্টের সাথেই স্বস্তি রয়েছে।”",
    quoteEn: "“Indeed, with hardship comes ease.”",
    arabic: "فَإِنَّ مَعَ الْعُسْرِ يُسْرًا",
    tagBn: "আশা ও প্রশান্তি",
    tagEn: "Hope & Comfort",
  },
  {
    surah: 2,
    ayah: 255,
    refBn: "সূরা ২:২৫৫",
    refEn: "Surah 2:255",
    quoteBn: "“আল্লাহ — তিনি ব্যতীত কোনো উপাস্য নেই; তিনি চিরঞ্জীব, সর্বসত্তার ধারক।”",
    quoteEn: "“Allah — there is no deity except Him, the Ever-Living, the Sustainer of all.”",
    arabic: "اللَّهُ لَا إِلَٰهَ إِلَّا هُوَ الْحَيُّ الْقَيُّومُ",
    tagBn: "আয়াতুল কুরসি",
    tagEn: "Ayat al-Kursi",
  },
  {
    surah: 4,
    ayah: 82,
    refBn: "সূরা ৪:৮২",
    refEn: "Surah 4:82",
    quoteBn: "“তারা কি কুরআন নিয়ে গভীর গবেষণা করে না? এতে বহু বৈপরীত্য থাকত।”",
    quoteEn: "“Do they not reflect upon the Qur’an? They would have found much inconsistency.”",
    arabic: "أَفَلَا يَتَدَبَّرُونَ الْقُرْآنَ",
    tagBn: "তাদাব্বুরের মানদণ্ড",
    tagEn: "Standard of Reflection",
  },
  {
    surah: 51,
    ayah: 47,
    refBn: "সূরা ৫১:৪৭",
    refEn: "Surah 51:47",
    quoteBn: "“আমি নিজ ক্ষমতায় মহাকাশ নির্মাণ করেছি এবং আমিই এর সম্প্রসারণকারী।”",
    quoteEn: "“We built the heaven with might, and indeed We are expanding it.”",
    arabic: "وَالسَّمَاءَ بَنَيْنَاهَا بِأَيْدٍ وَإِنَّا لَمُوسِعُونَ",
    tagBn: "মহাবিশ্ব সম্প্রসারণ",
    tagEn: "Expanding Universe",
  },
  {
    surah: 21,
    ayah: 30,
    refBn: "সূরা ২১:৩০",
    refEn: "Surah 21:30",
    quoteBn: "“আকাশ ও পৃথিবী মিশে ছিল, অতঃপর আমি পৃথক করেছি এবং পানি থেকে প্রাণ সৃষ্টি করেছি।”",
    quoteEn: "“The heavens and earth were a joined entity, and We made from water every living thing.”",
    arabic: "وَجَعَلْنَا مِنَ الْمَاءِ كُلَّ شَيْءٍ حَيٍّ",
    tagBn: "সৃষ্টিতত্ত্ব ও প্রাণ",
    tagEn: "Cosmology & Life",
  },
  {
    surah: 57,
    ayah: 25,
    refBn: "সূরা ৫৭:২৫",
    refEn: "Surah 57:25",
    quoteBn: "“আর আমি লৌহ অবতীর্ণ করেছি, যাতে রয়েছে প্রচণ্ড শক্তি ও মানবজাতির বহু কল্যাণ।”",
    quoteEn: "“And We sent down iron, wherein is great military might and benefits for people.”",
    arabic: "وَأَنزَلْنَا الْحَدِيدَ فِيهِ بَأْسٌ شَدِيدٌ",
    tagBn: "লোহার মহাজাগতিক উৎস",
    tagEn: "Cosmic Origin of Iron",
  },
];

interface LiveArticleSlide {
  slug: string;
  titleBn: string;
  titleEn: string;
}

const FALLBACK_ARTICLE_SLIDES: LiveArticleSlide[] = [
  {
    slug: "surah-ghafir-40-40-eternal-punishment",
    titleBn: "মন্দ কাজের প্রতিফল কি অনন্তকালীন হতে পারে? — সূরা ৪০:৪০",
    titleEn: "Can Recompense for Evil Be Eternal? Surah Ghafir (40:40)",
  },
  {
    slug: "earth-grave-barzakh-resurrection-quran",
    titleBn: "পৃথিবীই সবার জন্য সামগ্রিক ‘কবর’, বারজাখ ও পুনরুত্থান",
    titleEn: "The Earth as Humanity's Collective Grave, Barzakh & Hashr",
  },
  {
    slug: "surah-tahrim-66-1-divine-law",
    titleBn: "আল্লাহর বিধানের সর্বোচ্চতা: সূরা আত-তাহরীম (৬৬:১)",
    titleEn: "Supremacy of Divine Law: Surah At-Tahrim (66:1)",
  },
];

type TrendingTickerItem =
  | { id: string; kind: "article"; slug: string; titleBn: string; titleEn: string; tagBn: string; tagEn: string }
  | { id: string; kind: "ayah"; surah: number; ayah: number; titleBn: string; titleEn: string; tagBn: string; tagEn: string }
  | { id: string; kind: "surah"; surah: number; titleBn: string; titleEn: string; tagBn: string; tagEn: string }
  | { id: string; kind: "topic"; slug: string; titleBn: string; titleEn: string; tagBn: string; tagEn: string };

const BASE_TRENDING_ITEMS: TrendingTickerItem[] = [
  {
    id: "tr-art-40-40",
    kind: "article",
    slug: "surah-ghafir-40-40-eternal-punishment",
    titleBn: "মন্দ কাজের প্রতিফল কি অনন্তকালীন হতে পারে? (সূরা ৪০:৪০)",
    titleEn: "Can Evil's Recompense Be Eternal? Surah Ghafir (40:40)",
    tagBn: "আর্টিকেল",
    tagEn: "Article",
  },
  {
    id: "tr-ayah-2-255",
    kind: "ayah",
    surah: 2,
    ayah: 255,
    titleBn: "আয়াতুল কুরসি (২:২৫৫) — শব্দে শব্দে অর্থ ও বৈজ্ঞানিক অনুবাদ",
    titleEn: "Ayat al-Kursi (2:255) — Word-by-Word & Scientific Translation",
    tagBn: "জনপ্রিয় আয়াত",
    tagEn: "Popular Ayah",
  },
  {
    id: "tr-surah-36",
    kind: "surah",
    surah: 36,
    titleBn: "সূরা ইয়াসিন (৩৬) — বাংলা উচ্চারণ, শব্দমূল ও পূর্ণ তাফসীর",
    titleEn: "Surah Ya-Sin (36) — Arabic, Roots & Scientific Tafsir",
    tagBn: "সূরা ৩৬",
    tagEn: "Surah 36",
  },
  {
    id: "tr-topic-universe",
    kind: "topic",
    slug: "universe-expansion",
    titleBn: "মহাবিশ্ব সম্প্রসারণ (সূরা ৫১:৪৭) — বিজ্ঞান ও কুরআন হাব",
    titleEn: "Expanding Universe (Surah 51:47) — Science & Quran Hub",
    tagBn: "বিজ্ঞান",
    tagEn: "Science",
  },
  {
    id: "tr-surah-67",
    kind: "surah",
    surah: 67,
    titleBn: "সূরা আল-মুলক (৬৭) — আরবি পাঠ, অনুবাদ ও তাদাব্বুর",
    titleEn: "Surah Al-Mulk (67) — Reading, Roots & Reflection",
    tagBn: "সূরা ৬৭",
    tagEn: "Surah 67",
  },
];

interface HeroMetroBentoProps {
  lang: "bn" | "en";
  isAdmin: boolean;
  onOpenSearch: (initialQuery: string) => void;
}

export function HeroMetroBento({
  lang,
  isAdmin,
  onOpenSearch,
}: HeroMetroBentoProps) {
  const { bookmarks } = useBookmarks();
  const { user } = useSession();
  const notifications = useSiteNotifications(lang);
  const online = useOnline();

  const [isClient, setIsClient] = useState(false);
  const [lastRead, setLastRead] = useState<LastReadState>({ surah: 2, ayah: 255 });
  const [cachedSurahCount, setCachedSurahCount] = useState<number>(0);
  const [nativeVault, setNativeVault] = useState<{
    available: boolean;
    arabic: number;
    bangla: number;
  }>({ available: false, arabic: 0, bangla: 0 });

  const [ayahIndex, setAyahIndex] = useState(0);
  const [ayahPaused, setAyahPaused] = useState(false);
  const [articleIndex, setArticleIndex] = useState(0);
  const [trendingIndex, setTrendingIndex] = useState(0);
  const [trendingPaused, setTrendingPaused] = useState(false);
  const [policyModalOpen, setPolicyModalOpen] = useState(false);

  const featuredAnalyticsQuery = useQuery<{ topArticles?: Array<{ slug: string; title_bn: string; title_en?: string | null; views?: number }> }>({
    queryKey: ["hero-trending-featured"],
    enabled: isClient && online,
    queryFn: async () => {
      const res = await fetch("/api/public/analytics?type=featured");
      if (!res.ok) return { topArticles: [] };
      return res.json();
    },
    staleTime: 5 * 60 * 1000,
    retry: false,
    refetchOnWindowFocus: false,
  });

  // Sample recitation player for Al-Fatihah inside the Audio Metro tile
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const [audioState, setAudioState] = useState<"idle" | "loading" | "playing" | "paused">("idle");

  useEffect(() => {
    setIsClient(true);

    // 1. Read last-read progress or fallback to first ayah/surah bookmark
    try {
      const raw = localStorage.getItem(LAST_READ_STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        const s = Number(parsed?.surah);
        const a = Number(parsed?.ayah);
        if (s >= 1 && s <= 114 && a >= 1) {
          setLastRead({ surah: s, ayah: a });
        }
      }
    } catch {}

    // 2. Count cached surahs in IndexedDB (read-only)
    if ("indexedDB" in window) {
      try {
        const req = indexedDB.open("quran_offline_storage_v7", 1);
        req.onsuccess = () => {
          try {
            const db = req.result;
            if (!db.objectStoreNames.contains("offline_surahs")) return;
            const tx = db.transaction("offline_surahs", "readonly");
            const countReq = tx.objectStore("offline_surahs").count();
            countReq.onsuccess = () => {
              const n = Number(countReq.result) || 0;
              setCachedSurahCount(Math.min(114, n));
            };
          } catch {}
        };
      } catch {}
    }

    // 3. Check Android Native Vault bridge if present
    const readNativeVault = () => {
      const w = window as any;
      const qNative = w.QuranNative;
      const qAndroid = w.QuraanAndroid;
      const canOpen = Boolean(qNative?.openVault || qAndroid?.openVault);
      let arabic = 0;
      let bangla = 0;
      if (typeof qNative?.getVaultCountsJson === "function") {
        try {
          const parsed = JSON.parse(qNative.getVaultCountsJson() || "{}");
          arabic = Number(parsed?.arabic) || 0;
          bangla = Number(parsed?.bangla) || 0;
        } catch {}
      } else if (w.__quraanVaultCounts && typeof w.__quraanVaultCounts === "object") {
        arabic = Number(w.__quraanVaultCounts.arabic) || 0;
        bangla = Number(w.__quraanVaultCounts.bangla) || 0;
      } else if (qNative) {
        arabic = Number(qNative?.getSavedSurahCount?.()) || 0;
        bangla = Number(qNative?.getSavedBanglaCount?.()) || 0;
      }
      setNativeVault({ available: canOpen, arabic, bangla });
    };
    readNativeVault();

    return () => {
      if (audioRef.current) {
        audioRef.current.pause();
        audioRef.current = null;
      }
    };
  }, []);

  // Build dynamic article headline slides from notifications feed when loaded
  const articleSlides: LiveArticleSlide[] = React.useMemo(() => {
    const postItems = (notifications.data?.items || []).filter(
      (i) => i.kind === "post" && i.slug,
    );
    if (postItems.length >= 2) {
      return postItems.slice(0, 5).map((p) => ({
        slug: p.slug!,
        titleBn: p.title_bn || FALLBACK_ARTICLE_SLIDES[0]!.titleBn,
        titleEn: p.title_en || p.title_bn || FALLBACK_ARTICLE_SLIDES[0]!.titleEn,
      }));
    }
    return FALLBACK_ARTICLE_SLIDES;
  }, [notifications.data?.items]);

  // Build live QURAAN.BD Trending Ticker list combining real top-read analytics + popular Surahs/Topics
  const trendingItems: TrendingTickerItem[] = useMemo(() => {
    const liveArticles = (featuredAnalyticsQuery.data?.topArticles || [])
      .filter((a) => a && a.slug && (a.title_bn || a.title_en))
      .slice(0, 6)
      .map<TrendingTickerItem>((a) => ({
        id: `tr-live-${a.slug}`,
        kind: "article",
        slug: a.slug,
        titleBn: a.title_bn || a.title_en || "",
        titleEn: a.title_en || a.title_bn || "",
        tagBn: "জনপ্রিয় পাঠ",
        tagEn: "Trending",
      }));

    if (liveArticles.length === 0) return BASE_TRENDING_ITEMS;

    const mixed: TrendingTickerItem[] = [];
    const seenSlugs = new Set<string>();
    const staticSurahPool = BASE_TRENDING_ITEMS.filter((item) => item.kind !== "article");
    for (let i = 0; i < liveArticles.length; i++) {
      const art = liveArticles[i]!;
      if (art.kind === "article" && !seenSlugs.has(art.slug)) {
        seenSlugs.add(art.slug);
        mixed.push(art);
      }
      const surahSlot = staticSurahPool[i];
      if (surahSlot) mixed.push(surahSlot);
    }
    return mixed.length > 0 ? mixed : BASE_TRENDING_ITEMS;
  }, [featuredAnalyticsQuery.data?.topArticles]);

  // Live Tile rotation timers
  useEffect(() => {
    if (ayahPaused) return;
    const timer = window.setInterval(() => {
      setAyahIndex((prev) => (prev + 1) % LIVE_AYAH_SLIDES.length);
    }, 7000);
    return () => window.clearInterval(timer);
  }, [ayahPaused]);

  useEffect(() => {
    const timer = window.setInterval(() => {
      setArticleIndex((prev) => (prev + 1) % Math.max(1, articleSlides.length));
    }, 8500);
    return () => window.clearInterval(timer);
  }, [articleSlides.length]);

  useEffect(() => {
    if (trendingPaused) return;
    const timer = window.setInterval(() => {
      setTrendingIndex((prev) => (prev + 1) % Math.max(1, trendingItems.length));
    }, 4500);
    return () => window.clearInterval(timer);
  }, [trendingPaused, trendingItems.length]);

  const activeAyahSlide = LIVE_AYAH_SLIDES[ayahIndex] ?? LIVE_AYAH_SLIDES[0]!;
  const activeArticleSlide = articleSlides[articleIndex % articleSlides.length] ?? FALLBACK_ARTICLE_SLIDES[0]!;
  const activeTrending = trendingItems[trendingIndex % trendingItems.length] ?? BASE_TRENDING_ITEMS[0]!;

  const lastReadMeta = SURAH_META_MAP[lastRead.surah] ?? SURAH_META_MAP[2]!;
  const lastReadSurahParam = getSurahSlugParam(lastRead.surah);
  const lastReadAyahStr = String(lastRead.ayah);

  const fmtNum = (n: number) => (lang === "bn" ? toBnDigits(n) : String(n));
  const displayBookmarkCount = isClient ? bookmarks.length : 0;
  const displayUnreadCount = isClient ? notifications.unreadCount : 0;
  const displayVaultCount = isClient
    ? nativeVault.available
      ? nativeVault.arabic
      : cachedSurahCount
    : 0;

  const handleToggleSampleAudio = async (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();

    if (audioState === "playing" && audioRef.current) {
      audioRef.current.pause();
      setAudioState("paused");
      return;
    }

    if (audioState === "paused" && audioRef.current) {
      try {
        await audioRef.current.play();
        setAudioState("playing");
      } catch {}
      return;
    }

    setAudioState("loading");
    try {
      let src = await resolveFullSurahAudioSrc(1).catch(() => "");
      if (!src) src = getFullSurahRemoteUrl(1) || getFullSurahAudioPath(1);
      const audio = new Audio(src);
      audio.onended = () => setAudioState("idle");
      audio.onerror = () => setAudioState("idle");
      audioRef.current = audio;
      await audio.play();
      setAudioState("playing");
    } catch {
      setAudioState("idle");
    }
  };

  const handleVaultTileClick = (e: React.MouseEvent) => {
    if (typeof window !== "undefined") {
      const w = window as any;
      if (typeof w.QuranNative?.openVault === "function") {
        e.preventDefault();
        w.QuranNative.openVault();
        return;
      }
      if (typeof w.QuraanAndroid?.openVault === "function") {
        e.preventDefault();
        w.QuraanAndroid.openVault();
        return;
      }
    }
  };

  const scrollToSurahList = () => {
    const el = document.getElementById("surah-list-section");
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <section
      id="hero-section"
      className="relative overflow-hidden text-foreground pt-3 pb-6 sm:pt-6 sm:pb-10 contain-paint bg-[var(--gradient-hero)] border-b border-border transition-colors duration-300 scroll-mt-16 sm:scroll-mt-20"
    >
      <div className="relative z-10 mx-auto w-full max-w-6xl px-3 sm:px-4">
        {/* স্ক্রিন রিডার ও SEO ক্রলারদের জন্য অ্যাক্সেসিবল H1 */}
        <h1 className="sr-only">
          {lang === "bn"
            ? "কুরআন বুঝে পড়ুন — কুরআন অন্বেষা (শব্দে শব্দে অর্থ ও বৈজ্ঞানিক অনুবাদ | Quran Explorer)"
            : "The Holy Quran — Quran Explorer (Word by Word Translation & Scientific Research)"}
        </h1>

        {/* শীর্ষ মেট্রো ও QURAAN.BD ট্রেন্ডিং টিকার বার */}
        <div
          onMouseEnter={() => setTrendingPaused(true)}
          onMouseLeave={() => setTrendingPaused(false)}
          className="flex items-center justify-between gap-2 mb-2.5 sm:mb-3 px-0.5 h-8"
        >
          <div className="flex items-center gap-2 min-w-0 flex-1">
            {/* QURAAN.BD ট্রেন্ডিং ব্র্যান্ড ব্যাজ (TRENDING নয়, QURAAN.BD নামেই) */}
            <Link
              to="/articles"
              search={{} as any}
              aria-label={lang === "bn" ? "QURAAN.BD জনপ্রিয় ও ট্রেন্ডিং" : "QURAAN.BD Trending"}
              className="inline-flex items-center gap-1.5 bg-[#0f5c4d] hover:bg-[#0b473b] text-white border border-white/20 px-2.5 py-1 font-mono text-[10.5px] sm:text-xs font-extrabold tracking-widest uppercase shrink-0 transition-colors"
            >
              <TrendingUp className="size-3.5 text-[#f3dfbe] shrink-0" />
              <span>QURAAN.BD</span>
            </Link>

            {/* সচল ট্রেন্ডিং টিকার লিংক */}
            <div className="flex items-center gap-1.5 min-w-0 flex-1 overflow-hidden">
              {(() => {
                const titleText = lang === "bn" ? activeTrending.titleBn : activeTrending.titleEn;
                const tagText = lang === "bn" ? activeTrending.tagBn : activeTrending.tagEn;
                const linkCls =
                  "metro-live-slide group flex items-center gap-1.5 min-w-0 text-xs font-medium text-[#17201c] hover:text-[#0f5c4d] dark:text-[#e0ceba] dark:hover:text-[#f3dfbe] transition-colors";
                const inner = (
                  <>
                    <span className="hidden md:inline-flex items-center px-1.5 py-0.5 text-[10px] font-bold border border-foreground/20 bg-foreground/5 text-foreground/80 shrink-0">
                      {tagText}
                    </span>
                    <span className="truncate">{titleText}</span>
                    <ArrowRight className="hidden sm:inline-block size-3 shrink-0 opacity-70 group-hover:translate-x-0.5 transition-transform" />
                  </>
                );

                if (activeTrending.kind === "article") {
                  return (
                    <Link
                      key={activeTrending.id}
                      to="/articles/$slug"
                      params={{ slug: activeTrending.slug }}
                      className={linkCls}
                    >
                      {inner}
                    </Link>
                  );
                }
                if (activeTrending.kind === "ayah") {
                  return (
                    <Link
                      key={activeTrending.id}
                      to="/surah/$id/$ayah"
                      params={{
                        id: getSurahSlugParam(activeTrending.surah),
                        ayah: String(activeTrending.ayah),
                      }}
                      className={linkCls}
                    >
                      {inner}
                    </Link>
                  );
                }
                if (activeTrending.kind === "surah") {
                  return (
                    <Link
                      key={activeTrending.id}
                      to="/surah/$id"
                      params={{ id: getSurahSlugParam(activeTrending.surah) }}
                      className={linkCls}
                    >
                      {inner}
                    </Link>
                  );
                }
                return (
                  <Link
                    key={activeTrending.id}
                    to="/topics/$slug"
                    params={{ slug: activeTrending.slug }}
                    className={linkCls}
                  >
                    {inner}
                  </Link>
                );
              })()}
            </div>

            {/* ম্যানুয়াল ট্রেন্ডিং স্ক্রল কন্ট্রোল (ডেস্কটপ) */}
            <div className="hidden sm:flex items-center border border-border bg-foreground/5 shrink-0">
              <button
                type="button"
                onClick={() =>
                  setTrendingIndex(
                    (prev) => (prev - 1 + trendingItems.length) % Math.max(1, trendingItems.length),
                  )
                }
                aria-label={lang === "bn" ? "পূর্ববর্তী ট্রেন্ডিং" : "Previous trending"}
                className="p-0.5 hover:bg-foreground/10 text-foreground/75 cursor-pointer"
              >
                <ChevronLeft className="size-3.5" />
              </button>
              <button
                type="button"
                onClick={() =>
                  setTrendingIndex((prev) => (prev + 1) % Math.max(1, trendingItems.length))
                }
                aria-label={lang === "bn" ? "পরবর্তী ট্রেন্ডিং" : "Next trending"}
                className="p-0.5 hover:bg-foreground/10 text-foreground/75 cursor-pointer"
              >
                <ChevronRight className="size-3.5" />
              </button>
            </div>
          </div>

          <div className="hidden md:flex items-center gap-2 shrink-0">
            {isClient && !user && (
              <Link
                to={"/auth" as any}
                className="inline-flex items-center gap-1 bg-[#d4b483] hover:bg-[#e0c496] text-[#11161b] px-2.5 py-0.5 text-[10.5px] sm:text-[11px] font-bold tracking-wide transition-colors"
              >
                <LogIn className="size-3 shrink-0" />
                <span>{lang === "bn" ? "লগইন" : "Sign In"}</span>
              </Link>
            )}

            <span
              className="inline-flex items-center gap-1.5 font-mono text-[10.5px] sm:text-[11px] font-semibold text-foreground/85"
              title={
                online
                  ? lang === "bn"
                    ? "অনলাইন সিঙ্ক সক্রিয় এবং অফলাইন ক্যাশ প্রস্তুত"
                    : "Online Sync Active & Offline Cache Ready"
                  : lang === "bn"
                  ? "অফলাইন মোডে চলছে"
                  : "Running in Offline Mode"
              }
            >
              {online ? (
                <Wifi className="size-3 text-[#0f5c4d] dark:text-[#4ade80] shrink-0" />
              ) : (
                <WifiOff className="size-3 text-amber-600 dark:text-amber-400 shrink-0" />
              )}
              <span>
                <span className="hidden sm:inline">v7.1 • </span>
                {lang === "bn"
                  ? online
                    ? "অফলাইন রেডি"
                    : "অফলাইন মোড"
                  : online
                  ? "Offline Ready"
                  : "Offline"}
              </span>
            </span>
          </div>
        </div>

        {/* Full-Width Nokia Lumia / Metro Live Tile Bento Grid */}
        <div className="grid grid-cols-4 lg:grid-cols-12 gap-2 sm:gap-2.5 lg:gap-3">
          {/* ১. প্রধান বাম মেট্রো টাইল (২×২ মোবাইলে, ৫ কলাম × ২ রো ডেস্কটপে): কুরআন পাঠ + টাইপরাইটার + সর্বশেষ */}
          <div className="metro-tile metro-tile-emerald col-span-2 row-span-2 lg:col-span-5 lg:row-span-2 flex flex-col justify-between p-3 sm:p-5 min-h-[176px] sm:min-h-[252px] lg:min-h-[272px]">
            {/* উপরের সারি: কফ আইকন ও ব্যাজ */}
            <div className="flex items-start justify-between gap-2">
              <button
                type="button"
                onClick={scrollToSurahList}
                aria-label={lang === "bn" ? "সুরা তালিকা দেখুন" : "View Surah list"}
                style={{ color: "#ffffff" }}
                className="flex items-center justify-center size-10 sm:size-12 border border-white/25 bg-black/20 text-white metro-arabic text-2xl sm:text-3xl leading-none cursor-pointer hover:bg-black/35 transition-colors shrink-0"
              >
                ق
              </button>

              <Link
                to="/surah/$id/$ayah"
                params={{ id: lastReadSurahParam, ayah: lastReadAyahStr }}
                className="inline-flex items-center gap-1 border border-white/30 bg-black/25 hover:bg-black/45 text-white px-2 py-1 text-[10px] sm:text-[11px] font-bold tracking-wide transition-colors shrink-0"
                title={
                  lang === "bn"
                    ? "শেষ পড়া আয়াত থেকে চালু করুন"
                    : "Resume from last read verse"
                }
              >
                <span>{lang === "bn" ? "সর্বশেষ" : "RESUME"}</span>
                <ArrowRight className="size-3 shrink-0" />
              </Link>
            </div>

            {/* মাঝখানের অংশ: মূল শিরোনাম + টাইপরাইটার (ডেস্কটপ) */}
            <div className="my-2 sm:my-3 min-w-0">
              <h2 className="text-base sm:text-2xl lg:text-[28px] font-bold font-serif text-white leading-tight">
                {lang === "bn" ? "কুরআন বুঝে পড়ুন" : "Understand the Qur’an"}
              </h2>

              <div className="hidden sm:flex mt-1.5 min-h-[28px] items-center text-sm md:text-base font-bold font-serif text-[#f3dfbe]">
                <Typewriter
                  words={
                    lang === "bn"
                      ? [
                          "শব্দে শব্দে অর্থসহ",
                          "বিজ্ঞানভিত্তিক ব্যাখ্যায়",
                          "সহজ বাংলা অনুবাদে",
                          "প্রামাণ্য তথ্যসূত্রসহ",
                        ]
                      : [
                          "word by word",
                          "with scientific context",
                          "in clear translation",
                          "with authentic notes",
                        ]
                  }
                  delayBetweenWords={4200}
                  className="text-[#f3dfbe]"
                />
              </div>

              <p className="hidden lg:block mt-1.5 text-xs text-white/85 leading-relaxed line-clamp-2">
                {lang === "bn"
                  ? "প্রতিটি শব্দের আরবি মূলধাতু, উচ্চারণ ও আধুনিক তাদাব্বুর অনুবাদ।"
                  : "Arabic roots, phonetics, and scientific concordance for every verse."}
              </p>
            </div>

            {/* নিচের সারি: সরাসরি পাঠ শুরু + শেষ পড়া সূরা শর্টকাট */}
            <div className="flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-white/15">
              <Link
                to="/surah/$id/$ayah"
                params={{ id: lastReadSurahParam, ayah: lastReadAyahStr }}
                className="text-[11px] sm:text-xs font-medium text-white/95 hover:text-[#f3dfbe] truncate transition-colors"
              >
                {lang === "bn"
                  ? `সূরা ${lastReadMeta.name_bn} • ${toBnDigits(lastRead.surah)}:${toBnDigits(lastRead.ayah)}`
                  : `${lastReadMeta.name_en} • ${lastRead.surah}:${lastRead.ayah}`}
              </Link>

              <button
                type="button"
                onClick={scrollToSurahList}
                className="hidden sm:inline-flex items-center gap-1.5 bg-white text-[#0b3d33] hover:bg-[#f3dfbe] px-2.5 py-1 text-[11px] font-extrabold uppercase tracking-wider cursor-pointer transition-colors shrink-0"
              >
                <BookOpen className="size-3.5 shrink-0" />
                <span>{lang === "bn" ? "১১৪ সূরা" : "114 Surahs"}</span>
              </button>
            </div>
          </div>

          {/* ২. মাঝের ২×২ ইউটিলিটি মিনি-টাইল ক্লাস্টার: আপডেট, সার্চ, বুকমার্ক, ৪:৮২ যাচাই */}
          <div className="col-span-2 row-span-2 lg:col-span-3 lg:row-span-2 grid grid-cols-2 grid-rows-2 gap-2 sm:gap-2.5 lg:gap-3">
            {/* ২ক. আপডেট (Notifications Drawer) */}
            <button
              type="button"
              onClick={notifications.openNotifications}
              className="metro-tile metro-tile-emerald flex flex-col justify-between p-2.5 sm:p-3.5 text-left cursor-pointer"
            >
              <div className="flex items-start justify-between w-full">
                <Bell className="size-5 sm:size-6 text-amber-300 shrink-0" />
                <span className="font-mono text-sm sm:text-lg font-extrabold leading-none text-white tabular-nums">
                  {displayUnreadCount > 0 ? fmtNum(displayUnreadCount) : fmtNum(notifications.data?.items?.length || 0)}
                </span>
              </div>
              <div>
                <span className="block text-xs sm:text-sm font-bold text-white leading-tight">
                  {lang === "bn" ? "আপডেট" : "Updates"}
                </span>
                <span className="hidden sm:block text-[10.5px] text-white/85 mt-0.5 truncate">
                  {lang === "bn" ? "নতুন পোস্ট ও অনুবাদ" : "Latest posts & sync"}
                </span>
              </div>
            </button>

            {/* ২খ. সার্চ (Global Search ⌘K) */}
            <button
              type="button"
              onClick={() => onOpenSearch("")}
              className="metro-tile metro-tile-emerald flex flex-col justify-between p-2.5 sm:p-3.5 text-left cursor-pointer"
            >
              <div className="flex items-start justify-between w-full">
                <Search className="size-5 sm:size-6 text-[#d4f5ec] shrink-0" />
                <kbd className="hidden sm:inline-block font-mono text-[10px] font-bold px-1.5 py-0.5 border border-white/25 bg-black/20 text-white/95">
                  ⌘K
                </kbd>
              </div>
              <div>
                <span className="block text-xs sm:text-sm font-bold text-white leading-tight">
                  {lang === "bn" ? "সার্চ" : "Search"}
                </span>
                <span className="hidden sm:block text-[10.5px] text-white/85 mt-0.5 truncate">
                  {lang === "bn" ? "আয়াত, মূলধাতু ও শব্দ" : "Verses, roots & topics"}
                </span>
              </div>
            </button>

            {/* ২গ. বুকমার্ক */}
            <Link
              to="/bookmarks"
              className="metro-tile metro-tile-emerald flex flex-col justify-between p-2.5 sm:p-3.5 text-left"
            >
              <div className="flex items-start justify-between w-full">
                <Bookmark className="size-5 sm:size-6 text-[#f3dfbe] fill-[#f3dfbe]/90 shrink-0" />
                <span className="font-mono text-sm sm:text-lg font-extrabold leading-none text-white tabular-nums">
                  {fmtNum(displayBookmarkCount)}
                </span>
              </div>
              <div>
                <span className="block text-xs sm:text-sm font-bold text-white leading-tight">
                  {lang === "bn" ? "বুকমার্ক" : "Bookmarks"}
                </span>
                <span className="hidden sm:block text-[10.5px] text-white/85 font-medium mt-0.5 truncate">
                  {lang === "bn" ? "সংরক্ষিত আয়াত ও নোট" : "Saved verses & reads"}
                </span>
              </div>
            </Link>

            {/* ২ঘ. ৪:৮২ যাচাই / মানদণ্ড */}
            <button
              type="button"
              onClick={() => setPolicyModalOpen(true)}
              className="metro-tile metro-tile-emerald flex flex-col justify-between p-2.5 sm:p-3.5 text-left cursor-pointer"
            >
              <div className="flex items-start justify-between w-full">
                <Check className="size-5 sm:size-6 text-[#d4f5ec] stroke-[2.75] shrink-0" />
                <span className="font-mono text-[10px] sm:text-[11px] font-bold text-[#f3dfbe]">
                  {lang === "bn" ? "৪:৮২" : "4:82"}
                </span>
              </div>
              <div>
                <span className="block text-xs sm:text-sm font-bold text-white leading-tight">
                  {lang === "bn" ? "যাচাই" : "Verify"}
                </span>
                <span className="hidden sm:block text-[10.5px] text-white/85 mt-0.5 truncate">
                  {lang === "bn" ? "বৈপরীত্যহীন নীতি" : "4:82 consistency"}
                </span>
              </div>
            </button>
          </div>

          {/* ৩. ডান কলাম (মোবাইলে ২য় ও ৩য় সারি পুরো প্রস্থ, ডেস্কটপে ৪ কলাম × ২ রো) */}
          <div className="col-span-4 lg:col-span-4 lg:row-span-2 grid grid-cols-2 gap-2 sm:gap-2.5 lg:gap-3">
            {/* ৩ক. অফলাইন অডিও ভল্ট */}
            <Link
              to="/download"
              onClick={handleVaultTileClick}
              className="metro-tile metro-tile-red flex flex-col justify-between p-3 sm:p-4 min-h-[112px] sm:min-h-[126px]"
            >
              <div className="flex items-center justify-between gap-1.5">
                <div className="flex items-center gap-1.5">
                  <Archive className="size-4 sm:size-5 text-white shrink-0" />
                  <span className="text-sm sm:text-base font-extrabold text-white">
                    {lang === "bn" ? "ভল্ট" : "Vault"}
                  </span>
                </div>
                <span className="px-1.5 py-0.5 bg-black/25 border border-white/25 text-[10px] sm:text-[11px] font-mono font-extrabold text-white tabular-nums shrink-0">
                  {fmtNum(displayVaultCount)}/{fmtNum(114)}
                </span>
              </div>

              <div className="mt-2">
                <p className="text-xs sm:text-sm font-bold text-white leading-tight">
                  {lang === "bn" ? "অফলাইন ভল্ট" : "Offline Vault"}
                </p>
                <p className="text-[10.5px] sm:text-[11px] text-[#ffe4e6] font-medium mt-0.5 leading-snug">
                  {lang === "bn"
                    ? "আরবি টেক্সট ও ক্যাশড সূরা"
                    : "Cached offline text & APK"}
                </p>
              </div>
            </Link>

            {/* ৩খ. বাংলা অনুবাদ ও অডিও প্লেয়ার (MP3 Live Preview) */}
            <div className="metro-tile metro-tile-emerald flex flex-col justify-between p-3 sm:p-4 min-h-[112px] sm:min-h-[126px]">
              <div className="flex items-center justify-between gap-1.5">
                <button
                  type="button"
                  onClick={handleToggleSampleAudio}
                  aria-label={
                    audioState === "playing"
                      ? lang === "bn"
                        ? "তিলাওয়াত থামান"
                        : "Pause recitation"
                      : lang === "bn"
                      ? "নমুনা তিলাওয়াত শুনুন"
                      : "Play sample recitation"
                  }
                  className="inline-flex items-center gap-1.5 px-2 py-1 bg-black/20 hover:bg-black/35 border border-white/25 text-white text-[10.5px] font-bold cursor-pointer transition-colors shrink-0"
                >
                  {audioState === "playing" ? (
                    <Pause className="size-3.5 fill-current shrink-0" />
                  ) : audioState === "loading" ? (
                    <Activity className="size-3.5 animate-pulse shrink-0" />
                  ) : (
                    <Play className="size-3.5 fill-current shrink-0" />
                  )}
                  <span>
                    {audioState === "playing"
                      ? lang === "bn"
                        ? "চলছে"
                        : "Playing"
                      : lang === "bn"
                      ? "শুনুন"
                      : "Listen"}
                  </span>
                </button>
                <span className="font-mono text-[10px] sm:text-[11px] font-extrabold tracking-wider text-[#f3dfbe]">
                  MP3
                </span>
              </div>

              <Link to="/surah/$id" params={{ id: "1-al-fatihah" }} className="mt-2 block group">
                <p className="text-xs sm:text-sm font-bold text-white group-hover:text-[#f3dfbe] transition-colors leading-tight flex items-center gap-1.5">
                  <Headphones className="size-3.5 shrink-0 opacity-90" />
                  <span>{lang === "bn" ? "বাংলা ও তিলাওয়াত" : "Audio Player"}</span>
                </p>
                <p className="text-[10.5px] sm:text-[11px] text-white/85 mt-0.5 leading-snug">
                  {lang === "bn"
                    ? "মানুষের কণ্ঠে শব্দে শব্দে প্লেয়ার"
                    : "Recitation & word-by-word"}
                </p>
              </Link>
            </div>

            {/* ৩গ. আর্টিক্যাল (Live Rotating Title Tile — আজকের আয়াতের সাথে স্থান বদলকৃত) */}
            <Link
              to={"/articles" as any}
              className="metro-tile metro-tile-emerald col-span-2 flex flex-col justify-between p-3 sm:p-4 min-h-[126px] sm:min-h-[134px]"
            >
              <div className="flex items-start justify-between gap-2">
                <div className="flex items-center gap-2">
                  <FileText className="size-5 text-[#f3dfbe] shrink-0" />
                  <span className="text-sm sm:text-base font-bold text-white leading-tight">
                    {lang === "bn" ? "আর্টিক্যাল" : "Articles"}
                  </span>
                </div>
                <span className="font-mono text-[10px] sm:text-[11px] font-bold px-1.5 py-0.5 border border-white/25 bg-black/20 text-[#f3dfbe] shrink-0">
                  {lang === "bn" ? "গবেষণা" : "ESSAYS"}
                </span>
              </div>

              <div key={activeArticleSlide.slug} className="metro-live-slide mt-2 min-h-[56px] flex flex-col justify-between">
                <p className="text-xs sm:text-sm font-semibold text-white/95 line-clamp-2 leading-snug min-h-[38px]">
                  {lang === "bn" ? activeArticleSlide.titleBn : activeArticleSlide.titleEn}
                </p>
                <span className="inline-flex items-center gap-1 text-[10.5px] sm:text-[11px] text-[#f3dfbe] mt-1 font-medium">
                  <span>{lang === "bn" ? "সকল গবেষণা প্রবন্ধ দেখুন" : "Browse all research articles"}</span>
                  <ArrowRight className="size-3 shrink-0" />
                </span>
              </div>
            </Link>
          </div>

          {/* ৪. নিচের মেট্রো সারিতে আজকের আয়াত ও ৪টি এক্সপ্লোর টাইল */}
          <div className="col-span-4 lg:col-span-12 grid grid-cols-4 lg:grid-cols-12 gap-2 sm:gap-2.5 lg:gap-3">
            {/* ৪ক. আজকের আয়াত (LIVE TILE — স্বয়ংক্রিয়ভাবে আয়াত পরিবর্তন হয়) */}
            <div
              onMouseEnter={() => setAyahPaused(true)}
              onMouseLeave={() => setAyahPaused(false)}
              className="metro-tile metro-tile-emerald col-span-2 row-span-2 lg:col-span-5 lg:row-span-1 flex flex-col justify-between p-2.5 sm:p-4 min-h-[126px]"
            >
              <div className="flex items-center justify-between gap-1.5 sm:gap-2">
                <span className="inline-flex items-center gap-1 text-[10px] sm:text-xs font-extrabold tracking-wide text-[#d4f5ec] uppercase min-w-0">
                  <Sparkles className="size-3 sm:size-3.5 text-[#f3dfbe] shrink-0" />
                  <span className="truncate">
                    {lang === "bn" ? "আজকের আয়াত" : "TODAY'S VERSE"}
                  </span>
                  <span className="hidden sm:inline shrink-0">
                    {lang === "bn" ? " (LIVE TILE)" : " (LIVE TILE)"}
                  </span>
                </span>

                <div className="flex items-center gap-1 sm:gap-1.5 shrink-0">
                  <span className="hidden sm:inline text-xs font-bold text-[#f3dfbe] whitespace-nowrap">
                    {lang === "bn" ? activeAyahSlide.refBn : activeAyahSlide.refEn}
                  </span>
                  <div className="flex items-center border border-white/20 bg-black/20">
                    <button
                      type="button"
                      onClick={() =>
                        setAyahIndex((prev) => (prev - 1 + LIVE_AYAH_SLIDES.length) % LIVE_AYAH_SLIDES.length)
                      }
                      aria-label={lang === "bn" ? "পূর্ববর্তী আয়াত" : "Previous verse"}
                      className="p-0.5 hover:bg-white/15 text-white/85 cursor-pointer"
                    >
                      <ChevronLeft className="size-3 sm:size-3.5" />
                    </button>
                    <button
                      type="button"
                      onClick={() =>
                        setAyahIndex((prev) => (prev + 1) % LIVE_AYAH_SLIDES.length)
                      }
                      aria-label={lang === "bn" ? "পরবর্তী আয়াত" : "Next verse"}
                      className="p-0.5 hover:bg-white/15 text-white/85 cursor-pointer"
                    >
                      <ChevronRight className="size-3 sm:size-3.5" />
                    </button>
                  </div>
                </div>
              </div>

              <Link
                key={activeAyahSlide.surah + "-" + activeAyahSlide.ayah}
                to="/surah/$id/$ayah"
                params={{
                  id: getSurahSlugParam(activeAyahSlide.surah),
                  ayah: String(activeAyahSlide.ayah),
                }}
                className="metro-live-slide group block mt-1.5 sm:mt-2"
              >
                <p className="text-xs sm:text-base font-bold text-white group-hover:text-[#f3dfbe] transition-colors leading-snug line-clamp-3 sm:line-clamp-2 min-h-[38px]">
                  {lang === "bn" ? activeAyahSlide.quoteBn : activeAyahSlide.quoteEn}
                </p>
                <div className="mt-1 sm:mt-1.5 flex items-center justify-between gap-2 text-[10.5px] sm:text-[11px] text-white/85">
                  <span className="sm:hidden truncate font-semibold text-[#f3dfbe]">
                    {lang === "bn"
                      ? `${activeAyahSlide.refBn} • পড়ুন →`
                      : `${activeAyahSlide.refEn} • Read →`}
                  </span>
                  <span className="hidden sm:inline truncate">
                    {lang === "bn"
                      ? `${activeAyahSlide.tagBn} • শব্দমূল ও অনুবাদ পড়ুন →`
                      : `${activeAyahSlide.tagEn} • Read root & translation →`}
                  </span>
                  <span style={{ color: "#f3dfbe" }} className="hidden sm:inline-block metro-arabic text-sm text-[#f3dfbe] shrink-0">
                    {activeAyahSlide.arabic}
                  </span>
                </div>
              </Link>
            </div>

            {/* ৪খ. অভিধান, ফটোকার্ড, বিষয়সমূহ / ড্যাশবোর্ড / সেটিংস / তথ্য */}
            <div className="col-span-2 row-span-2 lg:col-span-7 lg:row-span-1 grid grid-cols-2 lg:grid-cols-4 gap-2 sm:gap-2.5 lg:gap-3">
              {/* অভিধান */}
              <Link
                to={"/lexicon" as any}
                className="metro-tile metro-tile-emerald flex flex-col justify-between p-2.5 sm:p-3.5"
              >
                <BookA className="size-5 sm:size-6 text-[#d4f5ec] shrink-0" />
                <div>
                  <span className="block text-xs sm:text-sm font-bold text-white leading-tight">
                    {lang === "bn" ? "অভিধান" : "Lexicon"}
                  </span>
                  <span className="hidden sm:block text-[10.5px] text-white/85 mt-0.5 truncate">
                    {lang === "bn" ? "১,৬৪২+ আরবি মূল" : "1,642+ Arabic roots"}
                  </span>
                </div>
              </Link>

              {/* ফটোকার্ড */}
              <Link
                to="/photocard"
                className="metro-tile metro-tile-emerald flex flex-col justify-between p-2.5 sm:p-3.5"
              >
                <ImageIcon className="size-5 sm:size-6 text-[#fbbf24] shrink-0" />
                <div>
                  <span className="block text-xs sm:text-sm font-bold text-white leading-tight">
                    {lang === "bn" ? "ফটোকার্ড" : "Photo Card"}
                  </span>
                  <span className="hidden sm:block text-[10.5px] text-white/85 mt-0.5 truncate">
                    {lang === "bn" ? "আয়াত কার্ড তৈরি" : "Shareable Ayah cards"}
                  </span>
                </div>
              </Link>

              {/* বিষয়ভিত্তিক হাব */}
              <Link
                to="/topics"
                className="metro-tile metro-tile-emerald flex flex-col justify-between p-2.5 sm:p-3.5"
              >
                <Compass className="size-5 sm:size-6 text-[#f3dfbe] shrink-0" />
                <div>
                  <span className="block text-xs sm:text-sm font-bold text-white leading-tight">
                    {lang === "bn" ? "বিষয়সমূহ" : "Topics"}
                  </span>
                  <span className="hidden sm:block text-[10.5px] text-white/85 mt-0.5 truncate">
                    {lang === "bn" ? "২৩টি বৈজ্ঞানিক হাব" : "23 thematic hubs"}
                  </span>
                </div>
              </Link>

              {/* অ্যাডমিন ড্যাশবোর্ড বা তথ্য / সেটিংস */}
              <Link
                to={isAdmin ? "/admin" : "/settings"}
                className="metro-tile metro-tile-red flex flex-col justify-between p-2.5 sm:p-3.5"
              >
                <div className="flex items-start justify-between w-full">
                  {isAdmin ? (
                    <LayoutGrid className="size-5 sm:size-6 text-white shrink-0" />
                  ) : (
                    <Settings className="size-5 sm:size-6 text-white shrink-0" />
                  )}
                  <Info className="size-3.5 text-white/75 hidden sm:block" />
                </div>
                <div>
                  <span className="block text-xs sm:text-sm font-bold text-white leading-tight">
                    {isAdmin
                      ? lang === "bn"
                        ? "ড্যাশবোর্ড"
                        : "Dashboard"
                      : lang === "bn"
                      ? "সেটিংস"
                      : "Settings"}
                  </span>
                  <span className="hidden sm:block text-[10.5px] text-[#ffe4e6] font-medium mt-0.5 truncate">
                    {isAdmin
                      ? lang === "bn"
                        ? "অ্যাডমিন প্যানেল"
                        : "Admin Workspace"
                      : lang === "bn"
                      ? "ফন্ট, থিম ও স্তর"
                      : "Display & layers"}
                  </span>
                </div>
              </Link>
            </div>
          </div>
        </div>

        {/* নিচের সাব-ফুটার: সোশ্যাল শেয়ার + অ্যাপ ডাউনলোড / অন্বেষা পরিচিতি */}
        <div className="mt-3 sm:mt-4 flex flex-wrap items-center justify-between gap-3 pt-2.5 border-t border-border/60">
          <SocialShareBar lang={lang} className="justify-center sm:justify-start" />

          <div className="flex items-center gap-2 ml-auto">
            <Link
              to="/download"
              className="inline-flex items-center gap-1.5 border border-[#17201c]/30 bg-[#b8a186] hover:bg-[#c6b199] text-[#17201c] hover:border-[#083c32]/65 dark:border-white/20 dark:bg-[#161b22] dark:hover:bg-[#1c242f] dark:text-[#e0ceba] dark:hover:border-[#e0ceba]/55 px-2.5 py-1 text-[11px] font-semibold transition-colors"
            >
              <HardDriveDownload className="size-3.5 text-[#083c32] dark:text-[#d4b483] shrink-0" />
              <span>{lang === "bn" ? "অ্যান্ড্রয়েড অ্যাপ (APK)" : "Android APK"}</span>
            </Link>
            <Link
              to="/readme"
              className="inline-flex items-center gap-1.5 border border-[#17201c]/30 bg-[#b8a186] hover:bg-[#c6b199] text-[#17201c] hover:border-[#083c32]/65 dark:border-white/20 dark:bg-[#161b22] dark:hover:bg-[#1c242f] dark:text-[#e0ceba] dark:hover:border-[#e0ceba]/55 px-2.5 py-1 text-[11px] font-semibold transition-colors"
            >
              <Info className="size-3.5 text-[#083c32] dark:text-[#d4b483] shrink-0" />
              <span>{lang === "bn" ? "পরিচিতি" : "About"}</span>
            </Link>
          </div>
        </div>
      </div>

      {/* ৪:৮২ তাদাব্বুর ও বৈপরীত্যহীনতা মানদণ্ড মডাল */}
      <Dialog open={policyModalOpen} onOpenChange={setPolicyModalOpen}>
        <DialogContent className="sm:max-w-lg rounded-none border-border">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2 font-serif text-lg">
              <Sparkles className="size-4 text-primary shrink-0" />
              <span>
                {lang === "bn"
                  ? "কুরআনকে কুরআনের ভাষায় (সূরা ৪:৮২ মানদণ্ড)"
                  : "The Qur’an by the Qur’an (Surah 4:82 Standard)"}
              </span>
            </DialogTitle>
            <DialogDescription className="text-xs sm:text-sm leading-relaxed pt-1">
              {lang === "bn"
                ? "শব্দমূল • ব্যাকরণ • শাব্দিক অর্থ • ভাবানুবাদ • বৈজ্ঞানিক অনুবাদ"
                : "Roots • Grammar • Literal Meaning • Interpretive & Scientific Translation"}
            </DialogDescription>
          </DialogHeader>

          <div className="space-y-3 text-xs sm:text-sm leading-relaxed text-foreground/90">
            <blockquote className="border-l-2 border-primary pl-3 py-1 bg-muted/40">
              <p className="font-arabic text-xl text-right leading-loose mb-1">
                أَفَلَا يَتَدَبَّرُونَ الْقُرْآنَ ۚ وَلَوْ كَانَ مِنْ عِندِ غَيْرِ اللَّهِ لَوَجَدُوا فِيهِ اخْتِلَافًا كَثِيرًا
              </p>
              <p className="font-serif italic text-primary">
                {lang === "bn"
                  ? "“তারা কি কুরআন নিয়ে চিন্তা-গবেষণা করে না? এটি যদি আল্লাহ ছাড়া অন্য কারও পক্ষ থেকে হতো, তবে তারা এতে বহু বৈপরীত্য পেত।” — সূরা আন-নিসা (৪:৮২)"
                  : "“Do they not reflect upon the Qur’an? Had it been from other than Allah, they would have found within it much inconsistency.” — Surah An-Nisa (4:82)"}
              </p>
            </blockquote>

            <p className="font-semibold text-foreground">
              {lang === "bn"
                ? "“অনুবাদ আমাদের প্রয়াস, কুরআনই আমাদের মানদণ্ড।”"
                : "“Translation is our endeavor; the Qur’an is our standard.”"}
            </p>
            <p className="text-muted-foreground text-xs">
              {lang === "bn"
                ? "যদি কোনো মানবিক অনুবাদ বা ব্যাখ্যা কুরআনের সামগ্রিক বক্তব্যের সাথে সাংঘর্ষিক হয়, তবে কুরআনের অভ্যন্তরীণ সুসংগতিই চূড়ান্ত মানদণ্ড হিসেবে গণ্য হবে।"
                : "Any interpretive translation is constantly refined against the Qur’an's internal linguistic and conceptual consistency."}
            </p>

            <div className="flex flex-wrap justify-end gap-2 pt-2">
              <Link
                to="/surah/$id/$ayah"
                params={{ id: "4-an-nisa", ayah: "82" }}
                onClick={() => setPolicyModalOpen(false)}
                className="inline-flex items-center gap-1.5 bg-[#0f5c4d] hover:bg-[#0b473b] text-white px-4 py-2 text-xs font-bold transition-colors"
              >
                <span>{lang === "bn" ? "সূরা ৪:৮২ বিস্তারিত পড়ুন" : "Open Surah 4:82"}</span>
                <ArrowRight className="size-3.5 shrink-0" />
              </Link>
            </div>
          </div>
        </DialogContent>
      </Dialog>

      {/* নোটিফিকেশন ও আপডেট ড্রয়ার (হিরোর 'আপডেট' টাইল ক্লিক করলে খুলবে) */}
      {notifications.notifOpen && (
        <React.Suspense fallback={null}>
          <LazyNotificationsSheet
            open={notifications.notifOpen}
            onOpenChange={notifications.setNotifOpen}
            data={notifications.data}
            isLoading={notifications.isLoading}
            isFetching={notifications.isFetching}
            error={notifications.error}
            unseenBaselineMs={notifications.baselineMs}
            readKeys={notifications.readKeys}
            onSelectItem={notifications.markItemRead}
            onRefresh={notifications.refreshAndSync}
            onMarkAllRead={notifications.markAllRead}
          />
        </React.Suspense>
      )}
    </section>
  );
}
