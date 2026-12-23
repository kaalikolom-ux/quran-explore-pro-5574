import React, { Component, Suspense, useEffect, useRef } from "react";
import { Loader2, ChevronDown, ChevronUp, CheckCircle2, Sparkles, AlertTriangle, RotateCcw } from "lucide-react";

function isStaleChunkError(message: string): boolean {
  return /dynamically imported module|Loading chunk|MIME type|ChunkLoadError/i.test(message);
}

class AdminSectionErrorBoundary extends Component<
  { title: string; children: React.ReactNode },
  { hasError: boolean; message: string }
> {
  constructor(props: { title: string; children: React.ReactNode }) {
    super(props);
    this.state = { hasError: false, message: "" };
  }

  static getDerivedStateFromError(error: Error) {
    return { hasError: true, message: error?.message || "অজানা ত্রুটি ঘটেছে" };
  }

  override componentDidCatch(error: Error) {
    const msg = error?.message || "";
    if (!isStaleChunkError(msg) || typeof window === "undefined") return;
    try {
      const last = Number(sessionStorage.getItem("__qbd_admin_chunk_reload") || "0");
      if (Date.now() - last > 15000) {
        sessionStorage.setItem("__qbd_admin_chunk_reload", String(Date.now()));
        window.location.reload();
      }
    } catch {}
  }

  override render() {
    if (this.state.hasError) {
      const chunkMismatch = isStaleChunkError(this.state.message);
      return (
        <div className="rounded-xl border border-destructive/40 bg-destructive/5 p-5 text-xs space-y-2.5">
          <div className="flex items-center gap-2 font-semibold text-destructive">
            <AlertTriangle className="size-4 shrink-0" />
            <span>
              {chunkMismatch
                ? "নতুন আপডেট ডিপ্লয় হয়েছে — পেজ রিলোড করে এই সেকশনটি খুলুন"
                : `${this.props.title} সেকশনটি লোড করতে সমস্যা হয়েছে`}
            </span>
          </div>
          <p className="font-mono text-[11px] text-muted-foreground break-all">
            {this.state.message}
          </p>
          <div className="flex flex-wrap items-center gap-2">
            {chunkMismatch && (
              <button
                type="button"
                onClick={() => window.location.reload()}
                className="inline-flex items-center gap-1.5 rounded border border-primary/50 bg-primary text-primary-foreground px-3 py-1.5 font-semibold hover:opacity-90 cursor-pointer"
              >
                <RotateCcw className="size-3.5" />
                <span>পেজ রিলোড করুন</span>
              </button>
            )}
            <button
              type="button"
              onClick={() => this.setState({ hasError: false, message: "" })}
              className="inline-flex items-center gap-1.5 rounded border border-border bg-background px-3 py-1.5 font-medium text-foreground hover:bg-muted cursor-pointer"
            >
              <RotateCcw className="size-3.5" />
              <span>আবার চেষ্টা করুন</span>
            </button>
          </div>
        </div>
      );
    }
    return this.props.children;
  }
}

interface AdminLazySectionProps {
  sectionId: string;
  title: string;
  subtitle?: string | undefined;
  badge?: string | undefined;
  icon?: React.ComponentType<{ className?: string }> | undefined;
  activated: boolean;
  isActive: boolean;
  isProgrammaticScrollRef?: React.MutableRefObject<boolean> | undefined;
  onActivate: (sectionId: string) => void;
  onSelectTitle?: ((sectionId: string) => void) | undefined;
  headerActions?: React.ReactNode;
  children: React.ReactNode;
  minHeightClass?: string | undefined;
}

/**
 * Smart lazy wrapper for One-Page Admin Dashboard sections.
 * - Renders an anchored, scroll-targetable card (`#admin-section-${sectionId}`)
 * - Activates & mounts heavy child modules only when:
 *   1) user clicks the section (via Left Sidebar / Topbar / Load button), OR
 *   2) section stays visible in/near viewport for 180ms (ignores rapid scroll-jumps past middle sections)
 */
export function AdminLazySection({
  sectionId,
  title,
  subtitle,
  badge,
  icon: Icon,
  activated,
  isActive,
  isProgrammaticScrollRef,
  onActivate,
  onSelectTitle,
  headerActions,
  children,
  minHeightClass = "min-h-[140px]",
}: AdminLazySectionProps) {
  const containerRef = useRef<HTMLElement | null>(null);
  const [collapsed, setCollapsed] = React.useState(false);

  useEffect(() => {
    if (activated) return;
    const el = containerRef.current;
    if (!el || typeof IntersectionObserver === "undefined") return;

    let dwellTimer: ReturnType<typeof setTimeout> | null = null;

    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (!entry) return;

        if (entry.isIntersecting) {
          if (dwellTimer) clearTimeout(dwellTimer);
          dwellTimer = setTimeout(() => {
            if (!isProgrammaticScrollRef?.current) {
              onActivate(sectionId);
            }
          }, 180);
        } else if (dwellTimer) {
          clearTimeout(dwellTimer);
          dwellTimer = null;
        }
      },
      {
        rootMargin: "160px 0px",
        threshold: 0.02,
      }
    );

    observer.observe(el);
    return () => {
      if (dwellTimer) clearTimeout(dwellTimer);
      observer.disconnect();
    };
  }, [activated, sectionId, onActivate, isProgrammaticScrollRef]);

  return (
    <section
      ref={containerRef}
      id={`admin-section-${sectionId}`}
      data-admin-section={sectionId}
      className={`scroll-mt-14 rounded-2xl border transition-all duration-200 bg-[#fffcf7]/95 dark:bg-[#0c0d0f]/95 shadow-sm backdrop-blur-sm ${
        isActive
          ? "border-[#b88e58]/70 dark:border-[#b88e58]/45 ring-1 ring-[#b88e58]/25 shadow-md"
          : "border-[#c4aa82]/60 dark:border-[#b88e58]/25"
      }`}
    >
      {/* Section Header */}
      <div
        className={`flex flex-wrap items-center justify-between gap-2 px-4 py-3 border-b transition-colors rounded-t-2xl ${
          isActive
            ? "bg-gradient-to-r from-[#b88e58]/15 via-[#ecd599]/10 to-transparent border-[#b88e58]/35"
            : "bg-[#f8f3e8]/90 dark:bg-[#141518]/90 border-[#c4aa82]/40 dark:border-[#b88e58]/25"
        }`}
      >
        <div className="flex items-center gap-2.5 min-w-0">
          {Icon && (
            <div
              className={`size-8 rounded-lg flex items-center justify-center shrink-0 ${
                isActive
                  ? "bg-gradient-to-br from-[#b07818] to-[#b88e58] text-white shadow-xs"
                  : "bg-[#b88e58]/15 text-[#8e5a07] dark:text-[#ecd599]"
              }`}
            >
              <Icon className="size-4" />
            </div>
          )}
          <div className="min-w-0">
            <div className="flex items-center gap-2 flex-wrap">
              <button
                type="button"
                onClick={() => {
                  onActivate(sectionId);
                  onSelectTitle?.(sectionId);
                }}
                className="text-left text-sm sm:text-base font-bold text-[#1d2327] dark:text-[#f0f0f1] hover:text-[#8e5a07] dark:hover:text-[#ecd599] transition-colors cursor-pointer"
              >
                {title}
              </button>
              {badge && (
                <span className="inline-flex items-center rounded-full bg-amber-500/15 border border-amber-500/30 px-2 py-0.5 text-[10px] font-semibold text-amber-800 dark:text-[#ecd599]">
                  {badge}
                </span>
              )}
              {activated && (
                <span className="inline-flex items-center gap-1 rounded-full bg-emerald-500/10 px-2 py-0.5 text-[10px] font-medium text-emerald-700 dark:text-emerald-300">
                  <CheckCircle2 className="size-3" />
                  সক্রিয়
                </span>
              )}
            </div>
            {subtitle && (
              <p className="text-[11px] text-[#646970] dark:text-[#9ca3af] truncate mt-0.5">
                {subtitle}
              </p>
            )}
          </div>
        </div>

        <div className="flex items-center gap-2 flex-wrap">
          {headerActions}
          {activated ? (
            <button
              type="button"
              onClick={() => setCollapsed((prev) => !prev)}
              className="inline-flex items-center gap-1 px-2.5 py-1 rounded border border-border bg-background/80 hover:bg-muted text-[11px] font-medium text-muted-foreground cursor-pointer transition-colors"
              title={collapsed ? "সেকশন প্রসারিত করুন" : "সেকশন গুটিয়ে রাখুন"}
            >
              {collapsed ? (
                <>
                  <span>খুলুন</span>
                  <ChevronDown className="size-3.5" />
                </>
              ) : (
                <>
                  <span>গুটান</span>
                  <ChevronUp className="size-3.5" />
                </>
              )}
            </button>
          ) : (
            <button
              type="button"
              onClick={() => onActivate(sectionId)}
              className="inline-flex items-center gap-1.5 px-3 py-1 rounded border border-[#b88e58]/50 bg-[#b88e58]/10 hover:bg-[#b88e58]/20 text-[11px] font-semibold text-[#8e5a07] dark:text-[#ecd599] cursor-pointer transition-colors"
            >
              <Sparkles className="size-3" />
              <span>এখনই লোড করুন</span>
            </button>
          )}
        </div>
      </div>

      {/* Section Content Body */}
      {!collapsed && (
        <div className={`p-3 sm:p-5 ${!activated ? minHeightClass : ""}`}>
          {activated ? (
            <AdminSectionErrorBoundary title={title}>
              <Suspense
                fallback={
                  <div className="py-12 flex flex-col items-center justify-center gap-2.5 text-xs text-muted-foreground">
                    <Loader2 className="size-6 animate-spin text-[#b07818]" />
                    <span>সেকশন মডিউল লোড হচ্ছে...</span>
                  </div>
                }
              >
                {children}
              </Suspense>
            </AdminSectionErrorBoundary>
          ) : (
            <div
              onClick={() => onActivate(sectionId)}
              className="flex flex-col sm:flex-row items-center justify-between gap-3 rounded-lg border border-dashed border-[#c4aa82]/60 dark:border-[#b88e58]/35 bg-[#faf8f4] dark:bg-[#14171b] px-4 py-6 cursor-pointer hover:border-[#b88e58] transition-colors"
            >
              <div className="text-center sm:text-left">
                <p className="text-xs font-semibold text-[#1d2327] dark:text-[#f0f0f1]">
                  {title} — প্রস্তুত রয়েছে (Lazy Loaded)
                </p>
                <p className="text-[11px] text-[#646970] dark:text-[#9ca3af] mt-0.5">
                  পারফরম্যান্স দ্রুত রাখতে স্ক্রল করে সামনে এলে বা এখানে ক্লিক করলে স্বয়ংক্রিয়ভাবে ডেটা লোড হবে।
                </p>
              </div>
              <span className="inline-flex items-center gap-1.5 rounded-lg bg-gradient-to-r from-[#b07818] to-[#b88e58] px-3 py-1.5 text-xs font-semibold text-white shadow-xs shrink-0">
                লোড ও ওপেন করুন
              </span>
            </div>
          )}
        </div>
      )}
    </section>
  );
}
