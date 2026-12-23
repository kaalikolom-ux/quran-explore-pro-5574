import { useState, useEffect } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { getSurahSlugParam } from "@/lib/quranSlugs";
import { Bookmark, ExternalLink, Trash2 } from "lucide-react";

import { usePrefs } from "@/lib/prefs";
import { useBookmarks } from "@/lib/bookmarks";
import { Button } from "@/components/ui/button";
import { Pagination } from "@/components/ui/pagination";
import { useResponsivePageSize } from "@/hooks/use-mobile";
import { PageHeroBackground } from "@/components/PageHeroBackground";

export const Route = createFileRoute("/bookmarks")({
  head: () => ({
    meta: [
      { title: "বুকমার্কসমূহ — কুরআন অন্বেষা | Quran Explorer" },
      { name: "description", content: "আপনার সংরক্ষিত পবিত্র কুরআনের সুরা, আয়াত ও গবেষণামূলক আর্টিকেলসমূহ।" },
    ],
    links: [
      { rel: "canonical", href: "https://www.quraan.bd/bookmarks" },
    ],
  }),
  component: BookmarksPage,
});

function BookmarksPage() {
  const { t, lang } = usePrefs();
  const isEn = lang === "en";
  const { bookmarks, removeBookmark, clearBookmarks } = useBookmarks();
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = useResponsivePageSize(18, 10);
  const totalPages = Math.max(1, Math.ceil(bookmarks.length / itemsPerPage));

  useEffect(() => {
    if (currentPage > 1 && currentPage > totalPages) {
      setCurrentPage(Math.max(1, totalPages));
    }
  }, [totalPages, currentPage]);

  const safeCurrentPage = Math.min(currentPage, totalPages);
  const paginatedBookmarks = bookmarks.slice(
    (safeCurrentPage - 1) * itemsPerPage,
    safeCurrentPage * itemsPerPage
  );

  return (
    <div className="min-h-screen bg-transparent text-foreground">
      {/* হিরো ব্যানার সেকশন */}
      <section className="relative overflow-hidden text-foreground pb-8 sm:pb-12 pt-6 sm:pt-10 contain-paint bg-[var(--gradient-hero)] transition-colors duration-300 border-b border-border">
        <PageHeroBackground alt="বুকমার্কসমূহ — কুরআন অন্বেষা" fadeBottom />

        <div className="relative z-10 mx-auto max-w-4xl px-4">
          <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4">
            <div>
              <span className="inline-flex items-center gap-1.5 rounded-full border border-[#0f5c4d]/25 bg-[#0f5c4d]/10 text-[#0f5c4d] dark:border-[#e0ceba]/25 dark:bg-white/10 dark:text-[#e0ceba] px-3.5 py-1 text-xs font-semibold tracking-wide shadow-xs backdrop-blur-md mb-2.5 transition-colors">
                <Bookmark className="size-3.5 text-[#0f5c4d] dark:text-[#e0ceba]" />
                <span>{isEn ? "Saved Collection" : "সংরক্ষিত তালিকা"}</span>
              </span>
              <h1 className="text-2xl sm:text-3xl md:text-4xl font-bold font-serif text-foreground leading-snug">
                {t("bookmarks")}
              </h1>
              <p className="mt-2 text-xs sm:text-sm text-[#4b3c2e]/90 dark:text-[#f4f4f6]/85 max-w-xl leading-relaxed font-normal">
                {isEn
                  ? "Your saved Surahs, Ayahs, and research articles will stay safely stored here."
                  : "আপনার পছন্দের সুরা, আয়াত এবং গবেষণামূলক প্রবন্ধসমূহ এখানে নিরাপদে সংরক্ষিত থাকবে।"}
              </p>
            </div>

            {bookmarks.length > 0 && (
              <Button variant="outline" size="sm" onClick={clearBookmarks} className="text-xs cursor-pointer border-destructive/40 text-destructive hover:bg-destructive/10 shrink-0">
                <Trash2 className="size-3.5 mr-1.5 text-destructive" /> {isEn ? "Clear All" : "সব মুছে ফেলুন"}
              </Button>
            )}
          </div>
        </div>
      </section>

      <div className="mx-auto w-full max-w-4xl px-4 py-8 sm:py-12">

      {bookmarks.length === 0 ? (
        <div className="card-soft mt-8 p-12 text-center">
          <Bookmark className="mx-auto size-12 text-muted-foreground/40" />
          <p className="mt-4 text-sm text-muted-foreground">
            {isEn
              ? "No Surahs, Ayahs, or articles have been bookmarked yet."
              : "এখনো কোনো সুরা, আয়াত বা আর্টিকেল বুকমার্ক করা হয়নি।"}
          </p>
          <Button asChild className="mt-6">
            <Link to="/">{t("readQuran")}</Link>
          </Button>
        </div>
      ) : (
        <>
          <div id="bookmarks-top" className="scroll-mt-6" />
          <div className="mt-8 grid gap-4 sm:grid-cols-2">
            {paginatedBookmarks.map((b, index) => {
              const isArticle = b.kind === "article";
              const isAyah = b.kind === "ayah";
              const surahId = "surah" in b ? String(b.surah) : "1";
              const ayahNum = isAyah && "ayah" in b ? String(b.ayah) : undefined;
              const articleSlug = isArticle && "slug" in b ? b.slug : "";

              return (
                <div
                  key={index}
                  className="card-soft group relative flex items-center justify-between p-5 rounded-xl sm:rounded-2xl border border-border bg-card hover:border-primary dark:hover:border-[#b88e58]/80 hover:shadow-[0_4px_22px_rgba(184,142,88,0.22)] hover:-translate-y-0.5 transition-all duration-300 overflow-hidden contain-paint"
                >
                  <PageHeroBackground alt={b.label} intensity="subtle" loading="lazy" />
                  <div aria-hidden="true" className="absolute -right-8 -top-8 w-24 h-24 rounded-full bg-[#b88e58]/15 blur-xl pointer-events-none" />
                  <div aria-hidden="true" className="absolute -left-8 -bottom-8 w-24 h-24 rounded-full bg-[#b88e58]/10 blur-xl pointer-events-none" />

                  <div className="relative z-10 flex items-center justify-between w-full">
                    {isArticle ? (
                      <Link
                        to="/articles/$slug"
                        params={{ slug: articleSlug }}
                        className="flex-1 min-w-0 pr-3"
                      >
                        <div className="flex items-center gap-2">
                          <span className="inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-[10px] sm:text-[11px] font-semibold text-[#8e5a07] dark:text-[#ecd599] border border-[#c4aa82]/60 dark:border-[#b88e58]/40 bg-[#fbf7ee]/90 dark:bg-[#12171f]/90 shadow-2xs">
                            {isEn ? "Article" : "আর্টিকেল"}
                          </span>
                        </div>
                        <h3 className="mt-2 text-base font-bold text-stone-900 dark:text-white truncate group-hover:text-primary transition-colors flex items-center gap-1.5">
                          {b.label}
                          <ExternalLink className="size-3.5 opacity-0 group-hover:opacity-100 transition-opacity text-primary shrink-0" />
                        </h3>
                      </Link>
                    ) : (
                      <Link
                        to={ayahNum ? "/surah/$id/$ayah" : "/surah/$id"}
                        params={
                          ayahNum
                            ? { id: getSurahSlugParam(Number(surahId)), ayah: String(ayahNum) }
                            : { id: getSurahSlugParam(Number(surahId)) }
                        }
                        className="flex-1 min-w-0 pr-3"
                      >
                        <div className="flex items-center gap-2">
                          <span className="inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-[10px] sm:text-[11px] font-semibold text-[#8e5a07] dark:text-[#ecd599] border border-[#c4aa82]/60 dark:border-[#b88e58]/40 bg-[#fbf7ee]/90 dark:bg-[#12171f]/90 shadow-2xs">
                            {isEn ? (isAyah ? "Ayah" : "Surah") : isAyah ? "আয়াত" : "সুরা"}
                          </span>
                          <span className="text-xs text-[#5c4936] dark:text-stone-300 font-semibold">
                            {surahId}{ayahNum ? `:${ayahNum}` : ""}
                          </span>
                        </div>
                        <h3 className="mt-2 text-base font-bold text-stone-900 dark:text-white truncate group-hover:text-primary transition-colors flex items-center gap-1.5">
                          {b.label}
                          <ExternalLink className="size-3.5 opacity-0 group-hover:opacity-100 transition-opacity text-primary shrink-0" />
                        </h3>
                      </Link>
                    )}

                    <Button
                      variant="ghost"
                      size="icon"
                      className="shrink-0 text-[#5c4936] dark:text-stone-300 hover:text-destructive hover:bg-destructive/10"
                      title={isEn ? "Remove bookmark" : "রিমুভ করুন"}
                      onClick={(e) => {
                        e.stopPropagation();
                        removeBookmark(b);
                      }}
                    >
                      <Trash2 className="size-4" />
                    </Button>
                  </div>
                </div>
              );
            })}
          </div>

          {totalPages > 1 && (
            <div className="mt-8">
              <Pagination
                currentPage={safeCurrentPage}
                totalPages={totalPages}
                totalItems={bookmarks.length}
                itemsPerPage={itemsPerPage}
                onPageChange={(p) => {
                  setCurrentPage(p);
                  const el = document.getElementById("bookmarks-top");
                  if (el) {
                    el.scrollIntoView({ behavior: "smooth", block: "start" });
                  }
                }}
                scrollToId="bookmarks-top"
              />
            </div>
          )}
        </>
      )}
      </div>
    </div>
  );
}