import { ChevronLeft, ChevronRight, ChevronsLeft, ChevronsRight } from "lucide-react";
import { usePrefs } from "@/lib/prefs";
import { localNumber } from "@/lib/quran";
import { Button } from "@/components/ui/button";

export interface PaginationProps {
  currentPage: number;
  totalPages: number;
  onPageChange: (page: number) => void;
  getPageHref?: (page: number) => string;
  totalItems?: number;
  itemsPerPage?: number;
  className?: string;
  showItemCount?: boolean;
  scrollToId?: string;
}

export function Pagination({
  currentPage,
  totalPages,
  onPageChange,
  getPageHref,
  totalItems,
  itemsPerPage = 12,
  className = "",
  showItemCount = true,
  scrollToId,
}: PaginationProps) {
  const { lang } = usePrefs();

  if (totalPages <= 1) {
    return null;
  }

  const handlePageSelect = (page: number, e?: React.MouseEvent) => {
    if (e) e.preventDefault();
    if (page < 1 || page > totalPages || page === currentPage) return;
    onPageChange(page);
    if (scrollToId) {
      const el = document.getElementById(scrollToId);
      if (el) {
        el.scrollIntoView({ behavior: "smooth", block: "start" });
        return;
      }
    }
  };

  // Generate page numbers with smart mobile-first ellipsis
  const getPageNumbers = (): (number | string)[] => {
    if (totalPages <= 5) {
      return Array.from({ length: totalPages }, (_, i) => i + 1);
    }

    if (currentPage <= 3) {
      return [1, 2, 3, "...", totalPages];
    }

    if (currentPage >= totalPages - 2) {
      return [1, "...", totalPages - 2, totalPages - 1, totalPages];
    }

    return [1, "...", currentPage, "...", totalPages];
  };

  const pages = getPageNumbers();

  // Summary count
  const startItem = (currentPage - 1) * itemsPerPage + 1;
  const endItem = totalItems ? Math.min(currentPage * itemsPerPage, totalItems) : currentPage * itemsPerPage;

  return (
    <nav
      aria-label="Pagination Navigation"
      className={`mt-10 flex flex-col items-center justify-center gap-3 pt-6 border-t border-border/60 ${className}`}
    >
      {/* Page Controls */}
      <div className="flex flex-wrap items-center justify-center gap-1.5 sm:gap-2">
        {/* First Page Button (on larger screens) */}
        {totalPages > 4 && (
          <Button
            type="button"
            variant="outline"
            size="sm"
            disabled={currentPage === 1}
            onClick={() => handlePageSelect(1)}
            className="h-8.5 px-2 text-xs cursor-pointer hidden sm:inline-flex border-border/70 hover:bg-secondary/70 disabled:opacity-40"
            title={lang === "en" ? "First Page" : "প্রথম পৃষ্ঠা"}
            aria-label="First page"
          >
            <ChevronsLeft className="size-3.5" />
          </Button>
        )}

        {/* Previous Button */}
        <Button
          type="button"
          variant="outline"
          size="sm"
          disabled={currentPage === 1}
          onClick={() => handlePageSelect(currentPage - 1)}
          className="h-8.5 px-2.5 sm:px-3 text-xs font-medium cursor-pointer border-border/70 hover:bg-secondary/70 disabled:opacity-40 flex items-center gap-1"
          aria-label="Previous page"
        >
          <ChevronLeft className="size-3.5" />
          <span>{lang === "en" ? "Prev" : "পূর্ববর্তী"}</span>
        </Button>

        {/* Numbered Page Buttons */}
        <div className="flex items-center gap-1">
          {pages.map((p, idx) => {
            if (p === "...") {
              return (
                <span
                  key={`ellipsis-${idx}`}
                  className="px-1.5 text-xs text-muted-foreground select-none font-bold"
                >
                  &hellip;
                </span>
              );
            }

            const pageNum = Number(p);
            const isActive = pageNum === currentPage;

            if (getPageHref) {
              return (
                <Button
                  key={pageNum}
                  asChild
                  variant={isActive ? "default" : "outline"}
                  size="sm"
                  className={`h-8.5 min-w-[34px] px-2.5 text-xs font-semibold cursor-pointer transition-all ${
                    isActive
                      ? "bg-primary text-primary-foreground shadow-xs font-bold pointer-events-none"
                      : "border-border/70 text-foreground/80 hover:bg-secondary/70 hover:text-foreground"
                  }`}
                >
                  <a
                    href={getPageHref(pageNum)}
                    onClick={(e) => handlePageSelect(pageNum, e)}
                    aria-current={isActive ? "page" : undefined}
                    aria-label={`Page ${pageNum}`}
                  >
                    {localNumber(pageNum, lang)}
                  </a>
                </Button>
              );
            }

            return (
              <Button
                key={pageNum}
                type="button"
                variant={isActive ? "default" : "outline"}
                size="sm"
                onClick={() => handlePageSelect(pageNum)}
                className={`h-8.5 min-w-[34px] px-2.5 text-xs font-semibold cursor-pointer transition-all ${
                  isActive
                    ? "bg-primary text-primary-foreground shadow-xs font-bold pointer-events-none"
                    : "border-border/70 text-foreground/80 hover:bg-secondary/70 hover:text-foreground"
                }`}
                aria-current={isActive ? "page" : undefined}
                aria-label={`Page ${pageNum}`}
              >
                {localNumber(pageNum, lang)}
              </Button>
            );
          })}
        </div>

        {/* Next Button */}
        {getPageHref && currentPage < totalPages ? (
          <Button
            asChild
            variant="outline"
            size="sm"
            className="h-8.5 px-2.5 sm:px-3 text-xs font-medium cursor-pointer border-border/70 hover:bg-secondary/70 flex items-center gap-1"
          >
            <a
              href={getPageHref(currentPage + 1)}
              onClick={(e) => handlePageSelect(currentPage + 1, e)}
              aria-label="Next page"
            >
              <span>{lang === "en" ? "Next" : "পরবর্তী"}</span>
              <ChevronRight className="size-3.5" />
            </a>
          </Button>
        ) : (
          <Button
            type="button"
            variant="outline"
            size="sm"
            disabled={currentPage === totalPages}
            onClick={() => handlePageSelect(currentPage + 1)}
            className="h-8.5 px-2.5 sm:px-3 text-xs font-medium cursor-pointer border-border/70 hover:bg-secondary/70 disabled:opacity-40 flex items-center gap-1"
            aria-label="Next page"
          >
            <span>{lang === "en" ? "Next" : "পরবর্তী"}</span>
            <ChevronRight className="size-3.5" />
          </Button>
        )}

        {/* Last Page Button (on larger screens) */}
        {totalPages > 4 && (
          <Button
            type="button"
            variant="outline"
            size="sm"
            disabled={currentPage === totalPages}
            onClick={() => handlePageSelect(totalPages)}
            className="h-8.5 px-2 text-xs cursor-pointer hidden sm:inline-flex border-border/70 hover:bg-secondary/70 disabled:opacity-40"
            title={lang === "en" ? "Last Page" : "শেষ পৃষ্ঠা"}
            aria-label="Last page"
          >
            <ChevronsRight className="size-3.5" />
          </Button>
        )}
      </div>

      {/* Item Counter Summary */}
      {showItemCount && totalItems !== undefined && totalItems > 0 && (
        <p className="text-[11px] sm:text-xs text-muted-foreground font-medium text-center">
          {lang === "en" ? (
            <>
              Showing <span className="font-semibold text-foreground">{startItem}–{endItem}</span> of{" "}
              <span className="font-semibold text-foreground">{totalItems}</span> posts (Page{" "}
              <span className="font-semibold text-primary">{currentPage}</span> of{" "}
              <span className="font-semibold text-foreground">{totalPages}</span>)
            </>
          ) : (
            <>
              মোট <span className="font-semibold text-foreground">{localNumber(totalItems, "bn")}</span>টি পোস্টের মধ্যে{" "}
              <span className="font-semibold text-foreground">
                {localNumber(startItem, "bn")}–{localNumber(endItem, "bn")}
              </span> নম্বর পোস্ট দেখানো হচ্ছে (পৃষ্ঠা{" "}
              <span className="font-semibold text-primary">{localNumber(currentPage, "bn")}</span> /{" "}
              <span className="font-semibold text-foreground">{localNumber(totalPages, "bn")}</span>)
            </>
          )}
        </p>
      )}
    </nav>
  );
}
