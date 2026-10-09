import { useNavigate } from "@tanstack/react-router";
import { Sparkles, ArrowRight } from "lucide-react";
import { usePrefs } from "@/lib/prefs";

interface SparkleCtaNoticeProps {
  className?: string;
  variant?: "hero" | "card" | "subtle";
}

export function SparkleCtaNotice({ className = "", variant = "hero" }: SparkleCtaNoticeProps) {
  const { lang } = usePrefs();
  const navigate = useNavigate();

  const text =
    lang === "bn"
      ? "লগইন করুন - সাইটের সব কন্টেন্ট উপভোগ করুন।"
      : "Log in - Enjoy all the content on the site.";

  const isHero = variant === "hero";

  const handleClick = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    navigate({ to: "/auth" });
  };

  return (
    <div className={`relative w-full max-w-xl mx-auto flex items-center justify-center rounded-2xl ${className}`}>
      {/* চার কোণায় স্থির থিম তারাবাত্তি (Still & Fixed Sparkles) */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute -left-1.5 -top-1.5 select-none z-40 text-xs sm:text-sm font-bold opacity-90 transition-none"
        style={{ color: "var(--sparkle-star1)" }}
      >
        ✦
      </span>
      <span
        aria-hidden="true"
        className="pointer-events-none absolute -right-1.5 -top-1.5 select-none z-40 text-xs sm:text-sm font-bold opacity-90 transition-none"
        style={{ color: "var(--sparkle-star2)" }}
      >
        ✦
      </span>
      <span
        aria-hidden="true"
        className="pointer-events-none absolute -left-1.5 -bottom-1.5 select-none z-40 text-xs sm:text-sm font-bold opacity-90 transition-none"
        style={{ color: "var(--sparkle-star3)" }}
      >
        ★
      </span>
      <span
        aria-hidden="true"
        className="pointer-events-none absolute -right-1.5 -bottom-1.5 select-none z-40 text-xs sm:text-sm font-bold opacity-90 transition-none"
        style={{ color: "var(--sparkle-star4)" }}
      >
        ★
      </span>

      {/* বক্স টাইপ সেন্টার্ড CTA বাটন — স্থির লাইট গোল্ডেন ব্যাকগ্রাউন্ড */}
      <button
        type="button"
        onClick={handleClick}
        className="group relative z-30 w-full flex items-center justify-center rounded-xl border px-3 sm:px-4 py-2.5 sm:py-3.5 text-xs sm:text-sm font-semibold tracking-wide transition-all duration-200 hover:scale-[1.01] active:scale-[0.99] cursor-pointer select-none text-center shadow-xs backdrop-blur-md"
        style={{
          borderColor: "var(--sparkle-border)",
          background: "var(--sparkle-bg)",
          boxShadow: "0 2px 10px var(--sparkle-glow)",
          color: "var(--sparkle-text)",
        }}
      >
        <div className="flex items-center justify-center gap-2 sm:gap-2.5 w-full text-center mx-auto font-sans">
          <Sparkles className="size-3.5 sm:size-4 shrink-0" style={{ color: "var(--sparkle-text)" }} />
          <span className="leading-normal font-medium">
            {text}
          </span>
          <Sparkles className="size-3.5 sm:size-4 shrink-0" style={{ color: "var(--sparkle-accent)" }} />
        </div>
      </button>
    </div>
  );
}
