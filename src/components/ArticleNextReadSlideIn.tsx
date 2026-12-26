// src/components/ArticleNextReadSlideIn.tsx
import React, { useState, useEffect } from "react";
import { Link } from "@tanstack/react-router";
import { X, Sparkles, ArrowRight } from "lucide-react";
import type { TargetArticleInfo } from "@/lib/relatedArticles";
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

  // Pick the most relevant, unread, diverse article ONLY on client (avoids heavy SSR scoring)
  const [nextArticle, setNextArticle] = useState<StaticArticleMeta | null>(null);

  useEffect(() => {
    if (typeof window === "undefined" || !currentArticle || isDismissed) return;
    let cancelled = false;

    import("@/lib/relatedArticles")
      .then(({ findRelatedArticles }) => {
        if (cancelled) return;
        const candidates = findRelatedArticles(currentArticle, 12, {
          currentSlug: activeSlug,
          excludeSlugs: [activeSlug, currentCanonical].filter(Boolean),
          excludeIds: currentArticle?.id ? [currentArticle.id] : [],
        });

        if (candidates && candidates.length > 0) {
          const nonDismissed = candidates.filter((c) => {
            const canonical = getCanonical(c.slug);
            return !dismissedSlugs.has(canonical) && !dismissedSlugs.has(c.slug);
          });
          const pool = nonDismissed.length > 0 ? nonDismissed : candidates;
          const unreadCandidates = pool.filter((c) => {
            const canonical = getCanonical(c.slug);
            return !readSlugs.has(canonical) && !readSlugs.has(c.slug);
          });
          const targetPool = unreadCandidates.length > 0 ? unreadCandidates : pool;
          if (targetPool.length > 0) {
            setNextArticle(targetPool[0] ?? null);
            return;
          }
        }

        if (fallbackNextArticle) {
          const fallbackCanonical = getCanonical(fallbackNextArticle.slug);
          if (fallbackCanonical !== currentCanonical && fallbackNextArticle.slug !== activeSlug) {
            setNextArticle({
              id: "fallback-next",
              slug: fallbackNextArticle.slug,
              title_bn: fallbackNextArticle.title_bn,
              title_en: fallbackNextArticle.title_en,
              excerpt_bn: "",
              excerpt_en: "",
              published: true,
              published_at: "",
              created_at: "",
            } as StaticArticleMeta);
            return;
          }
        }
        setNextArticle(null);
      })
      .catch(() => {});

    return () => {
      cancelled = true;
    };
  }, [currentArticle, activeSlug, currentCanonical, readSlugs, dismissedSlugs, fallbackNextArticle, isDismissed]);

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

        // Hide smoothly when user enters the site footer (ignore <footer> citations inside <article>/<blockquote>)
        const footerEl =
          document.querySelector<HTMLElement>('footer[data-site-footer="true"]') ||
          Array.from(document.querySelectorAll<HTMLElement>("footer")).find(
            (el) => !el.closest("article, blockquote"),
          ) ||
          null;
        const inFooter = footerEl
          ? footerEl.getBoundingClientRect().top < window.innerHeight - 24
          : false;

        // Show when user scrolls past 60% and hasn't entered footer
        // Hide if user scrolls back up near the top (< 25%) or reaches footer
        if (inFooter || progressPercent < 25) {
          setIsVisible(false);
        } else if (progressPercent >= 60) {
          setIsVisible(true);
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

  const [rightOffset, setRightOffset] = useState<number | null>(null);

  // Align right edge cleanly with desktop layout while clearing BackToTop pill
  useEffect(() => {
    if (typeof window === "undefined") return;

    const measureRightOffset = () => {
      if (window.innerWidth < 1024) {
        setRightOffset(null);
        return;
      }

      const clientWidth = document.documentElement.clientWidth || window.innerWidth;
      const targetCard = document.getElementById("article-right-sidebar");

      if (targetCard) {
        const rect = targetCard.getBoundingClientRect();
        if (rect.width > 0) {
          const calculated = Math.max(56, Math.round(clientWidth - rect.right));
          setRightOffset(calculated);
          return;
        }
      }
      setRightOffset(null);
    };

    measureRightOffset();
    const timer1 = setTimeout(measureRightOffset, 120);
    window.addEventListener("resize", measureRightOffset, { passive: true });

    return () => {
      clearTimeout(timer1);
      window.removeEventListener("resize", measureRightOffset);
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

  const badgeLabel = lang === "en" ? "Similar Passage" : "অনুরূপ পাঠ";

  return (
    <aside
      data-next-read-popup="true"
      aria-label={badgeLabel}
      style={
        rightOffset !== null
          ? { right: `${rightOffset}px` }
          : undefined
      }
      className={`fixed bottom-[70px] right-12 sm:bottom-20 sm:right-14 lg:bottom-6 lg:right-14 z-45 lg:z-30 w-[calc(100vw-68px)] max-w-[330px] sm:w-[340px] sm:max-w-[340px] transition-all duration-500 ease-out select-none ${
        isVisible
          ? "opacity-100 translate-y-0 pointer-events-auto scale-100"
          : "opacity-0 translate-y-6 pointer-events-none scale-95"
      }`}
    >
      <div
        data-next-read-card="true"
        className="relative z-30 flex items-center gap-2.5 w-full rounded-xl border border-[#8e5a07]/55 dark:border-[#b88e58]/65 bg-[#f3eadc] dark:bg-[#0b0c0e] text-[#17201c] dark:text-[#f0e5d5] px-3 py-2.5 overflow-hidden group hover:border-[#083c32]/70 dark:hover:border-[#ecd599] transition-colors duration-200 shadow-[0_14px_34px_rgba(23,32,28,0.22)] dark:shadow-[0_16px_40px_rgba(0,0,0,0.85)]"
      >
        {/* Solid opaque base layer + subtle golden ambient tint (never transparent on hover) */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-0 bg-[#f3eadc] dark:bg-[#0b0c0e]"
        />
        <PageHeroBackground
          alt={badgeLabel}
          intensity="subtle"
          loading="lazy"
        />

        {/* Clickable area matching SiteCheck card size: Icon + Similar Passage Badge + Heading only */}
        <Link
          to="/articles/$slug"
          params={{ slug: nextArticle.slug }}
          title={title}
          className="relative z-10 flex flex-1 min-w-0 items-center gap-3 text-left group/link"
        >
          <span
            className="flex size-9 shrink-0 items-center justify-center rounded-xl bg-[#b07818]/18 dark:bg-[#b88e58]/22 text-[#8e5a07] dark:text-[#ecd599] border border-[#b88e58]/35 shadow-2xs group-hover/link:scale-105 transition-transform"
            aria-hidden="true"
          >
            <Sparkles className="size-4" />
          </span>

          <span className="min-w-0 flex-1 flex flex-col">
            <span className="inline-flex items-center gap-1.5 min-w-0">
              <span className="px-1.5 py-0.5 rounded border border-[#b88e58]/40 bg-[#b07818]/12 dark:bg-[#b88e58]/20 text-[9.5px] font-bold tracking-wide text-[#8e5a07] dark:text-[#ecd599] leading-none shrink-0">
                {badgeLabel}
              </span>
            </span>
            <h4 className="mt-1 font-serif font-bold text-xs sm:text-[13px] text-foreground group-hover/link:text-[#8e5a07] dark:group-hover/link:text-[#ecd599] transition-colors truncate leading-snug">
              {title}
            </h4>
          </span>

          <ArrowRight
            className="size-3.5 text-muted-foreground group-hover/link:text-[#8e5a07] dark:group-hover/link:text-[#ecd599] group-hover/link:translate-x-0.5 transition-all shrink-0"
            aria-hidden="true"
          />
        </Link>

        {/* Close Button */}
        <button
          type="button"
          onClick={handleDismiss}
          aria-label={lang === "en" ? "Dismiss suggestion" : "পরামর্শ বন্ধ করুন"}
          title={lang === "en" ? "Dismiss" : "লুকান"}
          className="relative z-10 flex size-6 shrink-0 items-center justify-center rounded-full text-muted-foreground hover:text-foreground hover:bg-black/10 dark:hover:bg-white/10 transition-colors cursor-pointer"
        >
          <X className="size-3.5" />
        </button>
      </div>
    </aside>
  );
}
