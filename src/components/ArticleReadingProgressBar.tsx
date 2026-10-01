import React, { useEffect, useState, useMemo, useCallback } from "react";
import { ArrowDown, ArrowUp, Clock, BookOpen, Check } from "lucide-react";
import { formatNumberBn } from "@/lib/visitorTracker";

export interface ArticleReadingProgressBarProps {
  /** The DOM ID of the main article content container */
  targetContentId?: string;
  /** Raw content string to calculate total word count and estimated read time */
  content?: string;
  /** Current language ("bn" | "en") */
  lang?: "bn" | "en";
}

/**
 * Article Reading Progress Bar & Interactive Vertical Arrow Percent Forwarder
 * - Ultra-thin (2.5px - 3px) linear reading progress bar fixed to the top viewport edge
 * - Interactive scrubber: clicking anywhere along the top bar jumps directly to that section
 * - Floating capsule widget with vertical arrow and live reading percentage (e.g. "↓ ৪৫%")
 * - Percent Forwarder: clicking smoothly advances the reader forward down the post (or back to top when complete)
 * - Length Awareness: prominently displays post length (~X minutes read / words) so readers gauge length instantly
 */
export function ArticleReadingProgressBar({
  targetContentId = "article-content-root",
  content = "",
  lang = "bn",
}: ArticleReadingProgressBarProps) {
  const [progress, setProgress] = useState<number>(0);
  const [isHoveringBar, setIsHoveringBar] = useState<boolean>(false);
  const [hoverPercent, setHoverPercent] = useState<number>(0);

  // Calculate word count & estimated reading time (~200 words per minute)
  const { readingMinutes, wordCount } = useMemo(() => {
    if (!content) return { readingMinutes: 1, wordCount: 0 };
    const text = content
      .replace(/<[^>]*>/g, " ")
      .replace(/&[a-z0-9#]+;/gi, " ")
      .replace(/[#*_`~>-]/g, " ")
      .replace(/\s+/g, " ")
      .trim();
    const words = text ? text.split(/\s+/).filter(Boolean).length : 0;
    const minutes = Math.max(1, Math.ceil(words / 200));
    return { readingMinutes: minutes, wordCount: words };
  }, [content]);

  // Real-time scroll listener computing reading percentage
  useEffect(() => {
    if (typeof window === "undefined") return;

    let ticking = false;

    const calculateProgress = () => {
      const currentScroll = window.scrollY || document.documentElement.scrollTop || document.body.scrollTop || 0;
      const contentEl = document.getElementById(targetContentId);

      if (!contentEl) {
        // Fallback: document scroll
        const totalDocScroll = document.documentElement.scrollHeight - window.innerHeight;
        if (totalDocScroll <= 0) {
          setProgress(100);
        } else {
          const p = Math.min(100, Math.max(0, Math.round((currentScroll / totalDocScroll) * 100)));
          setProgress(p);
        }
        return;
      }

      const rect = contentEl.getBoundingClientRect();
      const contentTop = rect.top + currentScroll;
      const contentHeight = contentEl.offsetHeight;

      // Start calculation smoothly from page top so user sees instant feedback from the first scroll
      const endScroll = Math.max(1, contentTop + contentHeight - window.innerHeight * 0.6);

      if (currentScroll <= 0) {
        setProgress(0);
      } else if (currentScroll >= endScroll) {
        setProgress(100);
      } else {
        const rawPercent = (currentScroll / endScroll) * 100;
        setProgress(Math.min(100, Math.max(1, Math.round(rawPercent))));
      }
    };

    const handleScroll = () => {
      if (!ticking) {
        window.requestAnimationFrame(() => {
          calculateProgress();
          ticking = false;
        });
        ticking = true;
      }
    };

    calculateProgress();
    window.addEventListener("scroll", handleScroll, { passive: true });
    window.addEventListener("resize", handleScroll, { passive: true });

    // Recalculate after initial layout and font loading
    const timer = setTimeout(calculateProgress, 250);

    return () => {
      clearTimeout(timer);
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("resize", handleScroll);
    };
  }, [targetContentId, content]);

  // Click handler for top progress bar scrubber (jump to percentage)
  const handleBarClick = useCallback(
    (e: React.MouseEvent<HTMLDivElement>) => {
      if (typeof window === "undefined") return;
      const rect = e.currentTarget.getBoundingClientRect();
      const clickX = e.clientX - rect.left;
      const ratio = Math.max(0, Math.min(1, clickX / rect.width));

      const contentEl = document.getElementById(targetContentId);
      if (contentEl) {
        const currentScroll = window.scrollY || document.documentElement.scrollTop || 0;
        const elRect = contentEl.getBoundingClientRect();
        const contentTop = elRect.top + currentScroll;
        const contentHeight = contentEl.offsetHeight;
        const endScroll = Math.max(1, contentTop + contentHeight - window.innerHeight * 0.6);
        const targetY = ratio * endScroll;
        window.scrollTo({ top: targetY, behavior: "smooth" });
      } else {
        const docHeight = document.documentElement.scrollHeight - window.innerHeight;
        window.scrollTo({ top: ratio * docHeight, behavior: "smooth" });
      }
    },
    [targetContentId]
  );

  // Mouse move on top bar for preview tooltip
  const handleBarMouseMove = useCallback((e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const clickX = e.clientX - rect.left;
    const ratio = Math.max(0, Math.min(1, clickX / rect.width));
    setHoverPercent(Math.round(ratio * 100));
  }, []);

  // Percent Forwarder Click Action
  const handleForwarderClick = useCallback(() => {
    if (typeof window === "undefined") return;

    if (progress >= 92) {
      // Completed reading -> smoothly return to top of article
      window.scrollTo({ top: 0, behavior: "smooth" });
      return;
    }

    // Forward down by ~75% viewport height (keeps ~25% reading context overlap)
    const forwardStep = Math.round(window.innerHeight * 0.75);
    window.scrollBy({ top: forwardStep, behavior: "smooth" });
  }, [progress]);

  // Circular gauge calculations for the floating capsule
  const circleRadius = 10;
  const circumference = 2 * Math.PI * circleRadius; // ~62.83
  const strokeOffset = circumference - (progress / 100) * circumference;
  const isCompleted = progress >= 92;

  // Localized texts
  const progressText = lang === "bn" ? `${formatNumberBn(progress)}%` : `${progress}%`;
  const timeText =
    lang === "bn"
      ? `~${formatNumberBn(readingMinutes)} মিনিট পাঠ`
      : `~${readingMinutes} min read`;
  const shortTimeText =
    lang === "bn"
      ? `~${formatNumberBn(readingMinutes)}মি`
      : `~${readingMinutes}m`;

  const tooltipText =
    lang === "bn"
      ? isCompleted
        ? "পড়া সম্পন্ন (১০০%) • ক্লিক করে শীর্ষে ফিরে যান"
        : `পড়ার অগ্রগতি: ${progressText} (দৈর্ঘ্য: ${timeText}) • ক্লিক করে নিচে এগিয়ে যান (Forward)`
      : isCompleted
      ? "Reading complete (100%) • Click to return to top"
      : `Reading progress: ${progressText} (Length: ${timeText}) • Click to forward down`;

  return (
    <>
      {/* 1. ULTRA-THIN FIXED TOP READING PROGRESS BAR WITH INTERACTIVE SCRUBBER */}
      <div
        className="fixed top-0 left-0 right-0 z-[100] h-2.5 cursor-pointer group select-none"
        onClick={handleBarClick}
        onMouseMove={handleBarMouseMove}
        onMouseEnter={() => setIsHoveringBar(true)}
        onMouseLeave={() => setIsHoveringBar(false)}
        title={
          lang === "bn"
            ? `পড়ার অগ্রগতি: ${progressText} • যেকোনো স্থানে ক্লিক করে নির্দিষ্ট অংশে যান`
            : `Reading progress: ${progressText} • Click anywhere to scrub`
        }
      >
        {/* Visual track background */}
        <div className="w-full h-[3.5px] sm:h-[4px] bg-primary/20 dark:bg-white/10 overflow-hidden transition-all duration-150 group-hover:h-[6px]">
          {/* Animated gradient progress fill */}
          <div
            className="h-full bg-gradient-to-r from-teal-400 via-emerald-400 to-amber-400 transition-[width] duration-100 ease-out relative shadow-[0_0_10px_rgba(45,212,191,0.8)]"
            style={{ width: `${progress}%` }}
          >
            {/* Glowing leading edge pulse */}
            {progress > 0 && progress < 100 && (
              <div className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-1/2 size-2.5 rounded-full bg-amber-400 shadow-[0_0_10px_rgba(245,158,11,1)]" />
            )}
          </div>
        </div>

        {/* Floating scrubber hover percentage chip */}
        {isHoveringBar && (
          <div
            className="absolute top-2.5 -translate-x-1/2 px-2 py-0.5 rounded-md bg-popover/95 text-popover-foreground text-[10px] font-mono font-bold shadow-md border border-border/80 pointer-events-none transition-all backdrop-blur-xs"
            style={{ left: `${hoverPercent}%` }}
          >
            {lang === "bn" ? `${formatNumberBn(hoverPercent)}% এ যান` : `Jump to ${hoverPercent}%`}
          </div>
        )}
      </div>

      {/* 2. FLOATING CAPSULE: VERTICAL ARROW WITH LIVE PERCENT FORWARDER & POST LENGTH */}
      <aside
        id="article-reading-forwarder"
        data-testid="article-reading-forwarder"
        aria-label={tooltipText}
        title={tooltipText}
        className="fixed bottom-36 right-2.5 sm:bottom-40 sm:right-6 lg:bottom-28 lg:right-6 z-40 flex items-center rounded-2xl border border-border/80 bg-card/90 dark:bg-card/95 text-foreground backdrop-blur-md shadow-lg transition-all duration-300 hover:border-primary/50 hover:shadow-2xl select-none p-1 group"
      >
        {/* Forwarder Button with Circular Progress Gauge & Vertical Arrow */}
        <button
          type="button"
          onClick={handleForwarderClick}
          aria-label={tooltipText}
          className="flex items-center gap-1.5 px-1.5 sm:px-2 py-1 rounded-xl text-foreground hover:text-primary hover:bg-primary/10 active:scale-95 transition-all duration-200 cursor-pointer"
        >
          {/* Circular dial with vertical arrow inside */}
          <div className="relative size-6 shrink-0 flex items-center justify-center">
            <svg className="size-6 -rotate-90" viewBox="0 0 26 26">
              {/* Background ring */}
              <circle
                cx="13"
                cy="13"
                r={circleRadius}
                fill="none"
                stroke="currentColor"
                strokeWidth="2.5"
                className="text-border/60 dark:text-border/40"
              />
              {/* Active animated progress ring */}
              <circle
                cx="13"
                cy="13"
                r={circleRadius}
                fill="none"
                stroke="currentColor"
                strokeWidth="2.5"
                strokeDasharray={circumference}
                strokeDashoffset={strokeOffset}
                strokeLinecap="round"
                className={`transition-all duration-150 ${
                  isCompleted ? "text-emerald-500" : "text-primary"
                }`}
              />
            </svg>

            {/* Vertical arrow icon (downward when reading forward, upward when finished) */}
            <div className="absolute inset-0 flex items-center justify-center">
              {isCompleted ? (
                <ArrowUp className="size-3 text-emerald-600 dark:text-emerald-400 group-hover:-translate-y-0.5 transition-transform duration-200" />
              ) : (
                <ArrowDown className="size-3 text-primary group-hover:translate-y-0.5 transition-transform duration-200" />
              )}
            </div>
          </div>

          {/* Live Reading Percentage */}
          <span className="text-xs font-bold font-mono tracking-tight text-foreground group-hover:text-primary transition-colors">
            {progressText}
          </span>
        </button>

        {/* Subtle vertical divider */}
        <div className="w-[1px] h-4 bg-border/70 dark:bg-border/50 shrink-0 mx-0.5" />

        {/* Post Length Indicator (helps readers understand article length) */}
        <div
          className="flex items-center gap-1 px-1.5 py-1 text-muted-foreground"
          title={
            lang === "bn"
              ? `পোস্টের মোট দৈর্ঘ্য: ${timeText} (মোট ${formatNumberBn(wordCount)} শব্দ)`
              : `Post total length: ${timeText} (${wordCount} words)`
          }
        >
          <Clock className="size-3 text-primary/70 shrink-0" />
          {/* Mobile short length */}
          <span className="sm:hidden text-[10px] font-medium leading-none">
            {shortTimeText}
          </span>
          {/* Desktop full length */}
          <span className="hidden sm:inline text-[11px] font-medium leading-none whitespace-nowrap">
            {timeText}
          </span>
        </div>
      </aside>
    </>
  );
}
