// src/components/ArticleNextReadSlideIn.tsx
import React, { useState, useEffect, useMemo } from "react";
import { Link } from "@tanstack/react-router";
import { X, Sparkles, ArrowRight, Clock, BookOpen } from "lucide-react";
import { findRelatedArticles, TargetArticleInfo } from "@/lib/relatedArticles";
import { formatNumberBn } from "@/lib/visitorTracker";
import { StaticArticleMeta } from "@/lib/staticCategories";
import { SLUG_ALIASES } from "@/lib/slugAliases";
import { PageHeroBackground } from "@/components/PageHeroBackground";

interface ArticleNextReadSlideInProps {
  currentArticle: TargetArticleInfo;
  currentSlug?: string;
  targetContentId?: string;
  lang?: "bn" | "en";
  fallbackNextArticle?: {
    slug: string;
    title_bn: string;
    title_en?: string | null;
  } | null;
}

const READ_STORAGE_KEY = "qep_read_articles";
const DISMISSED_ARTICLES_KEY = "qep_dismissed_articles";

function getCanonical(slug?: string | null): string {
  if (!slug) return "";
  let clean = slug.trim();
  try {
    clean = decodeURIComponent(clean);
  } catch {}
  return SLUG_ALIASES[clean] || clean;
}

export function ArticleNextReadSlideIn({
  currentArticle,
  currentSlug,
  targetContentId = "article-content-root",
  lang = "bn",
  fallbackNextArticle,
}: ArticleNextReadSlideInProps) {
  const [isVisible, setIsVisible] = useState<boolean>(false);
  const [isDismissed, setIsDismissed] = useState<boolean>(true); // start true until client mount checks sessionStorage
  const [readSlugs, setReadSlugs] = useState<Set<string>>(new Set());
  const [dismissedSlugs, setDismissedSlugs] = useState<Set<string>>(new Set());

  const activeSlug = currentSlug || currentArticle?.slug || "";
  const currentCanonical = getCanonical(activeSlug);
  const articleKey = currentArticle?.id || currentCanonical || activeSlug;

  // Initialize and track read & dismissed articles in sessionStorage
  useEffect(() => {
    if (typeof window === "undefined" || !articleKey) return;

    try {
      // 1. Check if user dismissed suggestions on this specific article page
      const pageDismissed = sessionStorage.getItem(`dismissed_next_read_${articleKey}`) === "true";
      setIsDismissed(pageDismissed);

      // 2. Read visited/read articles in session
      const readList: string[] = JSON.parse(sessionStorage.getItem(READ_STORAGE_KEY) || "[]");
      const readSet = new Set<string>(readList.map(getCanonical));

      // Mark current article as read
      if (currentCanonical && !readSet.has(currentCanonical)) {
        readList.push(currentCanonical);
        readSet.add(currentCanonical);
        sessionStorage.setItem(READ_STORAGE_KEY, JSON.stringify(readList.slice(-50)));
      }
      setReadSlugs(readSet);

      // 3. Read individually dismissed suggestions
      const dismissedList: string[] = JSON.parse(sessionStorage.getItem(DISMISSED_ARTICLES_KEY) || "[]");
      setDismissedSlugs(new Set<string>(dismissedList.map(getCanonical)));
    } catch {
      setIsDismissed(false);
    }
  }, [articleKey, currentCanonical]);

  // Pick the most relevant, unread, diverse article
  const nextArticle: StaticArticleMeta | null = useMemo(() => {
    if (!currentArticle) return null;

    // Fetch top candidates using the new scoring & strict negative-exclusion engine
    const candidates = findRelatedArticles(currentArticle, 12, {
      currentSlug: activeSlug,
      excludeSlugs: [activeSlug, currentCanonical].filter(Boolean),
      excludeIds: currentArticle?.id ? [currentArticle.id] : [],
    });

    if (candidates && candidates.length > 0) {
      // 1. Filter out dismissed suggestions
      const nonDismissed = candidates.filter((c) => {
        const canonical = getCanonical(c.slug);
        return !dismissedSlugs.has(canonical) && !dismissedSlugs.has(c.slug);
      });
      const pool = nonDismissed.length > 0 ? nonDismissed : candidates;

      // 2. Filter out articles the user has already read during this session
      const unreadCandidates = pool.filter((c) => {
        const canonical = getCanonical(c.slug);
        return !readSlugs.has(canonical) && !readSlugs.has(c.slug);
      });

      // 3. Select candidate: Prioritize top unread candidate.
      // If user has read all candidates, pick the top pool candidate
      const targetPool = unreadCandidates.length > 0 ? unreadCandidates : pool;

      // Rotate among the top 3 qualifying candidates based on article slug hash
      // so recommendations are diverse across different articles instead of static
      if (targetPool.length > 0) {
        const hashSeed = (activeSlug || "").split("").reduce((acc, ch) => acc + ch.charCodeAt(0), 0);
        const topSlice = targetPool.slice(0, Math.min(3, targetPool.length));
        const selected = topSlice[hashSeed % topSlice.length] || targetPool[0];
        return selected;
      }
    }

    // Fallback: only if fallback is not identical to current article
    if (fallbackNextArticle) {
      const fallbackCanonical = getCanonical(fallbackNextArticle.slug);
      if (fallbackCanonical !== currentCanonical && fallbackNextArticle.slug !== activeSlug) {
        return {
          id: "fallback-next",
          slug: fallbackNextArticle.slug,
          title_bn: fallbackNextArticle.title_bn,
          title_en: fallbackNextArticle.title_en,
          excerpt_bn: "",
          excerpt_en: "",
          published: true,
          published_at: "",
          created_at: "",
        } as StaticArticleMeta;
      }
    }

    return null;
  }, [currentArticle, activeSlug, currentCanonical, readSlugs, dismissedSlugs, fallbackNextArticle]);

  // Scroll listener: trigger slide-in at 60% reading depth
  useEffect(() => {
    if (typeof window === "undefined" || isDismissed || !nextArticle) return;

    let ticking = false;

    const handleScroll = () => {
      if (ticking) return;
      ticking = true;

      window.requestAnimationFrame(() => {
        const currentScroll = window.scrollY || document.documentElement.scrollTop || 0;
        const contentEl = document.getElementById(targetContentId);

        let progressPercent = 0;
        if (contentEl) {
          const rect = contentEl.getBoundingClientRect();
          const contentTop = rect.top + currentScroll;
          const contentHeight = contentEl.offsetHeight;
          const endScroll = Math.max(1, contentTop + contentHeight - window.innerHeight * 0.6);
          progressPercent = (currentScroll / endScroll) * 100;
        } else {
          const totalDocScroll = document.documentElement.scrollHeight - window.innerHeight;
          progressPercent = totalDocScroll > 0 ? (currentScroll / totalDocScroll) * 100 : 0;
        }

        // Show when user scrolls past 60%
        // Hide if user scrolls back up near the top (< 25%)
        if (progressPercent >= 60) {
          setIsVisible(true);
        } else if (progressPercent < 25) {
          setIsVisible(false);
        }

        ticking = false;
      });
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    // Initial check in case page opened directly scrolled
    handleScroll();

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, [isDismissed, nextArticle, targetContentId]);

  const [sidebarLayout, setSidebarLayout] = useState<{ right: number; width: number } | null>(null);

  // Measure desktop sidebar position so the slide-in aligns 100% pixel-perfect with right sidebar widgets
  useEffect(() => {
    if (typeof window === "undefined") return;

    const measureSidebar = () => {
      if (window.innerWidth < 1024) {
        setSidebarLayout(null);
        return;
      }

      const clientWidth = document.documentElement.clientWidth || window.innerWidth;
      const targetCard =
        document.getElementById("article-sidebar-admin-card") ||
        document.getElementById("article-sidebar-stats-card") ||
        document.getElementById("article-right-sidebar");

      if (targetCard) {
        const rect = targetCard.getBoundingClientRect();
        if (rect.width > 0) {
          // Exact pixels from canvas right edge to target card's right border
          const rightOffset = Math.max(0, Math.round(clientWidth - rect.right));
          const cardWidth = Math.round(rect.width);
          setSidebarLayout({ right: rightOffset, width: cardWidth });
          return;
        }
      }
      setSidebarLayout(null);
    };

    measureSidebar();
    const timer1 = setTimeout(measureSidebar, 100);
    const timer2 = setTimeout(measureSidebar, 350);

    let ro: ResizeObserver | null = null;
    const targetCard =
      document.getElementById("article-sidebar-admin-card") ||
      document.getElementById("article-sidebar-stats-card") ||
      document.getElementById("article-right-sidebar");
    if (targetCard && typeof ResizeObserver !== "undefined") {
      ro = new ResizeObserver(measureSidebar);
      ro.observe(targetCard);
    }

    window.addEventListener("resize", measureSidebar, { passive: true });
    window.addEventListener("scroll", measureSidebar, { passive: true });

    return () => {
      clearTimeout(timer1);
      clearTimeout(timer2);
      ro?.disconnect();
      window.removeEventListener("resize", measureSidebar);
      window.removeEventListener("scroll", measureSidebar);
    };
  }, []);

  const handleDismiss = (e: React.MouseEvent) => {
    e.stopPropagation();
    setIsVisible(false);
    setIsDismissed(true);

    if (typeof window !== "undefined") {
      try {
        // Remember dismissal on this article page
        if (articleKey) {
          sessionStorage.setItem(`dismissed_next_read_${articleKey}`, "true");
        }
        // Also remember the specific article that was dismissed so it won't be recommended again
        if (nextArticle?.slug) {
          const canonical = getCanonical(nextArticle.slug);
          const dismissedList: string[] = JSON.parse(sessionStorage.getItem(DISMISSED_ARTICLES_KEY) || "[]");
          if (!dismissedList.includes(canonical)) {
            dismissedList.push(canonical);
            sessionStorage.setItem(DISMISSED_ARTICLES_KEY, JSON.stringify(dismissedList.slice(-30)));
          }
        }
      } catch {}
    }
  };

  if (!nextArticle || isDismissed) return null;

  const title = lang === "en" && nextArticle.title_en ? nextArticle.title_en : nextArticle.title_bn;
  const excerpt = lang === "en" && nextArticle.excerpt_en ? nextArticle.excerpt_en : nextArticle.excerpt_bn;
  const categoryName = nextArticle.category
    ? lang === "en" && (nextArticle.category as any).name_en
      ? (nextArticle.category as any).name_en
      : (nextArticle.category as any).name_bn
    : null;

  const wordCount = excerpt ? excerpt.split(/\s+/).length : 50;
  const estimatedMinutes = Math.max(3, Math.min(10, Math.ceil(wordCount / 20)));
  const timeText = lang === "bn" ? `~${formatNumberBn(estimatedMinutes)} মিনিট পাঠ` : `~${estimatedMinutes} min read`;

  return (
    <aside
      aria-label={lang === "en" ? "Recommended Next Read" : "পরবর্তী প্রস্তাবিত পাঠ"}
      style={
        sidebarLayout
          ? {
              right: `${sidebarLayout.right}px`,
              width: `${sidebarLayout.width}px`,
              maxWidth: `${sidebarLayout.width}px`,
            }
          : undefined
      }
      className={`fixed bottom-4 right-12 sm:bottom-6 sm:right-14 lg:bottom-6 lg:right-[max(3.5rem,calc((100vw-1024px)/2+8px))] xl:right-[max(3.5rem,calc((100vw-1152px)/2+8px))] z-30 w-[calc(100vw-56px)] max-w-[320px] sm:max-w-[340px] lg:w-72 xl:w-80 lg:max-w-72 xl:max-w-80 transition-all duration-500 ease-out select-none ${
        isVisible
          ? "opacity-100 translate-y-0 pointer-events-auto scale-100 shadow-2xl"
          : "opacity-0 translate-y-8 pointer-events-none scale-95 shadow-none"
      }`}
    >
      <div className="relative w-full rounded-2xl border border-[#c4aa82]/60 dark:border-[#8a6137]/40 bg-[var(--gradient-hero)] text-foreground backdrop-blur-md p-4 overflow-hidden group hover:border-[#8a6137]/80 transition-all duration-300 shadow-2xl contain-paint">
        {/* হোম পেইজের হিরো সেকশনের মতো ব্র্যান্ড ব্যাকগ্রাউন্ড আবহ ও সূক্ষ্ম আর্টওয়ার্ক */}
        <PageHeroBackground
          alt={lang === "en" ? "Recommended Next Read" : "পরবর্তী প্রস্তাবিত পাঠ"}
          intensity="subtle"
          loading="lazy"
        />

        {/* ব্রোঞ্জ অ্যাম্বিয়েন্ট আভা (Bronze Ambient Glow) */}
        <div
          aria-hidden="true"
          className="absolute -right-8 -top-8 w-28 h-28 rounded-full bg-[#573c22]/20 blur-2xl pointer-events-none"
        />
        <div
          aria-hidden="true"
          className="absolute -left-8 -bottom-8 w-28 h-28 rounded-full bg-[#573c22]/15 blur-2xl pointer-events-none"
        />

        {/* Top Header: Badge & Close Button */}
        <div className="flex items-center justify-between gap-2 mb-2 relative z-10">
          <div className="flex items-center gap-1.5 text-xs font-semibold text-[#8e5a07] dark:text-[#f5ebd7]">
            <span className="flex size-5 items-center justify-center rounded-md bg-[#573c22]/15 dark:bg-[#573c22]/30 text-[#8e5a07] dark:text-[#f5ebd7] border border-[#8a6137]/35 shadow-2xs">
              <Sparkles className="size-3" />
            </span>
            <span>{lang === "en" ? "Next Recommended Read" : "পরবর্তী প্রস্তাবিত পাঠ"}</span>
          </div>

          <button
            type="button"
            onClick={handleDismiss}
            aria-label={lang === "en" ? "Dismiss suggestion" : "পরামর্শ বন্ধ করুন"}
            title={lang === "en" ? "Dismiss" : "লুকান"}
            className="flex size-6 items-center justify-center rounded-full text-muted-foreground hover:text-foreground hover:bg-black/10 dark:hover:bg-white/10 transition-colors cursor-pointer"
          >
            <X className="size-3.5" />
          </button>
        </div>

        {/* Card Body: Clickable to go to the article */}
        <Link
          to="/articles/$slug"
          params={{ slug: nextArticle.slug }}
          className="block relative z-10 text-left group/link"
        >
          {/* Category & Time */}
          <div className="flex items-center gap-2 text-[11px] text-muted-foreground mb-1.5">
            {categoryName && (
              <span className="font-semibold text-[#8e5a07] dark:text-[#f5ebd7] bg-[#573c22]/15 dark:bg-[#573c22]/30 border border-[#8a6137]/35 px-1.5 py-0.2 rounded text-[10px]">
                {categoryName}
              </span>
            )}
            <span className="inline-flex items-center gap-1 font-mono text-[10px] text-foreground/70 dark:text-muted-foreground">
              <Clock className="size-3" />
              <span>{timeText}</span>
            </span>
          </div>

          {/* Title */}
          <h4 className="font-serif font-bold text-xs sm:text-sm text-foreground group-hover/link:text-[#8e5a07] dark:group-hover/link:text-[#f5ebd7] transition-colors line-clamp-2 leading-snug">
            {title}
          </h4>

          {/* Excerpt if present */}
          {excerpt && (
            <p className="mt-1 text-[11px] sm:text-xs text-foreground/80 dark:text-muted-foreground line-clamp-2 font-serif leading-relaxed">
              {excerpt}
            </p>
          )}

          {/* CTA Button */}
          <div className="mt-3 flex items-center justify-between pt-2 border-t border-[#c4aa82]/35 dark:border-border/60 text-xs font-semibold text-[#8e5a07] dark:text-[#f5ebd7]">
            <span className="inline-flex items-center gap-1 text-[11px] text-muted-foreground group-hover/link:text-[#8e5a07] dark:group-hover/link:text-[#f5ebd7] transition-colors">
              <BookOpen className="size-3" />
              <span>{lang === "en" ? "Continue Reading" : "পড়া চালিয়ে যান"}</span>
            </span>
            <span className="inline-flex items-center gap-1 rounded-lg bg-[#573c22]/15 dark:bg-[#573c22]/40 text-[#8e5a07] dark:text-[#f5ebd7] group-hover/link:bg-[#573c22] group-hover/link:text-[#f5ebd7] dark:group-hover/link:bg-[#573c22] dark:group-hover/link:text-[#f5ebd7] border border-[#8a6137]/45 px-2.5 py-1 text-xs font-semibold transition-all duration-200 shadow-xs">
              <span>{lang === "en" ? "Read Now" : "এখনই পড়ুন"}</span>
              <ArrowRight className="size-3 transition-transform duration-200 group-hover/link:translate-x-1" />
            </span>
          </div>
        </Link>
      </div>
    </aside>
  );
}
