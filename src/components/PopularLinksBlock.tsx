import { Link } from "@tanstack/react-router";
import { BookOpen, Flame, ArrowUpRight } from "lucide-react";
import { POPULAR_QURAN_LINKS } from "@/lib/quranSlugs";

interface PopularLinksBlockProps {
  lang?: "bn" | "en";
  variant?: "sidebar" | "footer" | "compact";
  activePath?: string;
}

export function PopularLinksBlock({
  lang = "bn",
  variant = "sidebar",
  activePath,
}: PopularLinksBlockProps) {
  if (variant === "footer") {
    return (
      <div className="mt-2 pt-5 border-t border-white/10">
        <div className="flex flex-col sm:flex-row sm:items-center gap-2.5 sm:gap-4">
          <Link
            to="/"
            hash="surah-list-section"
            onClick={(e) => {
              if (typeof window !== "undefined" && window.location.pathname === "/") {
                const el = document.getElementById("surah-list-section");
                if (el) {
                  e.preventDefault();
                  el.scrollIntoView({ behavior: "smooth" });
                }
              }
            }}
            title={
              lang === "en"
                ? "Browse all 114 Surahs & Ayahs"
                : "সকল ১১৪ সূরা ও আয়াতের তালিকায় যান"
            }
            className="group inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-[#0f5c4d] hover:bg-[#137260] text-white dark:bg-white/10 dark:hover:bg-[#0f5c4d]/80 dark:text-[#e0ceba] dark:hover:text-white border border-[#0f5c4d]/60 dark:border-[#e0ceba]/25 hover:border-[#e0ceba]/60 font-bold text-[11px] shrink-0 self-start transition-all cursor-pointer shadow-xs"
          >
            <Flame className="size-3 text-[#e0ceba] shrink-0" />
            <span>
              {lang === "en"
                ? "Popular Surahs & Ayahs"
                : "জনপ্রিয় সূরা ও আয়াতসমূহ (Popular Links)"}
            </span>
            <ArrowUpRight className="size-3 opacity-75 group-hover:opacity-100 group-hover:translate-x-0.5 transition-all shrink-0" />
          </Link>

          <nav
            aria-label={lang === "en" ? "Popular Quran Links" : "জনপ্রিয় সূরা ও আয়াতসমূহ"}
            className="flex flex-wrap items-center gap-1.5 sm:gap-2"
          >
            {POPULAR_QURAN_LINKS.map((item) => (
              <Link
                key={item.id}
                to={item.to as any}
                className="group inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-white/[0.06] hover:bg-[#0f5c4d]/70 border border-white/10 hover:border-[#e0ceba]/40 text-[11px] sm:text-xs font-medium text-neutral-200 hover:text-white transition-colors cursor-pointer"
              >
                <span>{lang === "en" ? item.title_en : item.title_bn}</span>
                <ArrowUpRight className="size-3 opacity-60 group-hover:opacity-100 shrink-0" />
              </Link>
            ))}
          </nav>
        </div>
      </div>
    );
  }

  return (
    <aside
      aria-label={lang === "en" ? "Popular Surahs & Ayahs" : "জনপ্রিয় সূরা ও আয়াতসমূহ"}
      className="rounded-2xl border border-border/80 bg-card/90 p-4 space-y-3 shadow-xs backdrop-blur-xs"
    >
      <div className="flex items-center justify-between gap-2 pb-2 border-b border-border/60">
        <div className="flex items-center gap-1.5">
          <span className="size-7 rounded-lg bg-[#0f5c4d]/15 dark:bg-[#e0ceba]/10 flex items-center justify-center text-[#0f5c4d] dark:text-[#e0ceba]">
            <Flame className="size-3.5" />
          </span>
          <div>
            <h2 className="text-xs sm:text-[13px] font-bold text-foreground leading-tight">
              {lang === "en" ? "Popular Surahs & Ayahs" : "জনপ্রিয় সূরা ও আয়াতসমূহ"}
            </h2>
            <p className="text-[10px] text-muted-foreground">
              {lang === "en" ? "Popular Quick-Access Links" : "দ্রুত পাঠ ও জনপ্রিয় লিংক"}
            </p>
          </div>
        </div>
        <BookOpen className="size-3.5 text-muted-foreground/60" />
      </div>

      <nav className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-1 gap-1.5">
        {POPULAR_QURAN_LINKS.map((item) => {
          const isActive = activePath === item.to;
          return (
            <Link
              key={item.id}
              to={item.to as any}
              className={`group flex items-center justify-between gap-2 px-2.5 py-2 rounded-xl border text-xs transition-all ${
                isActive
                  ? "border-primary bg-primary/10 text-primary font-bold"
                  : "border-border/60 bg-background/60 hover:bg-muted/70 hover:border-primary/40 text-foreground/90 font-medium"
              }`}
            >
              <span className="truncate">
                {lang === "en" ? item.title_en : item.title_bn}
              </span>
              <ArrowUpRight className="size-3.5 shrink-0 text-muted-foreground group-hover:text-primary group-hover:translate-x-0.5 transition-all" />
            </Link>
          );
        })}
      </nav>
    </aside>
  );
}
