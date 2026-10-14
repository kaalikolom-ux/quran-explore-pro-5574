import React from "react";
import { RefreshCw } from "lucide-react";
import { useDualSupportSync } from "@/lib/dualSupportSync";
import { usePrefs } from "@/lib/prefs";

interface DualSupportSyncBadgeProps {
  className?: string;
  showLabel?: boolean;
  variant?: "default" | "ghost" | "headerDark";
}

export function DualSupportSyncBadge({ className = "", showLabel = false, variant = "default" }: DualSupportSyncBadgeProps) {
  const { isOnline, isSyncing, lastSyncedAt, syncNow } = useDualSupportSync();
  const { lang } = usePrefs();

  const formattedTime = lastSyncedAt
    ? new Date(lastSyncedAt).toLocaleTimeString("bn-BD", {
        hour: "2-digit",
        minute: "2-digit",
      })
    : null;

  const tooltipText = isOnline
    ? formattedTime
      ? (lang === "bn" ? `অনলাইন সংযুক্ত (সর্বশেষ সিঙ্ক: ${formattedTime}) — সিঙ্ক করতে ক্লিক করুন` : `Online Synced (Last: ${formattedTime}) — Click to sync`)
      : (lang === "bn" ? "অনলাইন সংযুক্ত — ডাটা সিঙ্কড (সিঙ্ক করতে ক্লিক করুন)" : "Online Synced — Click to sync")
    : (lang === "bn" ? "অফলাইন মোড সক্রিয় — স্থানীয় ডাটা থেকে চলছে" : "Offline Mode Active — Using local data");

  const handleClick = async () => {
    try {
      await syncNow();
    } catch (e) {
      console.warn("Sync badge trigger notice:", e);
    }
  };

  const isGhost = variant === "ghost";
  const isHeaderDark = variant === "headerDark";

  // কোনো টেক্সট ছাড়া শুধুমাত্র আকর্ষণীয় Sync Icon ও অনলাইন/অফলাইন স্ট্যাটাস ডট
  return (
    <button
      type="button"
      onClick={handleClick}
      disabled={isSyncing}
      className={
        isGhost
          ? `relative flex size-10 items-center justify-center rounded-xl text-stone-300 hover:text-[#ecd599] hover:bg-white/10 transition-all cursor-pointer active:scale-95 shrink-0 ${className}`
          : isHeaderDark
          ? `relative flex size-7.5 sm:size-8.5 items-center justify-center rounded-xl border border-[#b88e58]/35 bg-[#12171f] hover:bg-white/10 text-[#ecd599] hover:border-[#b88e58]/60 transition-all cursor-pointer shadow-2xs active:scale-95 shrink-0 ${className}`
          : `relative flex size-7.5 sm:size-8.5 items-center justify-center rounded-xl border border-border/80 bg-card/90 hover:bg-secondary text-[#b88e58] hover:text-[#ecd599] transition-all cursor-pointer shadow-2xs active:scale-95 shrink-0 ${className}`
      }
      title={tooltipText}
      aria-label={isOnline ? "Sync Status: Online" : "Sync Status: Offline"}
    >
      <RefreshCw
        className={`${
          isGhost ? "size-4.5" : "size-3.5 sm:size-4"
        } ${isHeaderDark || isGhost ? "text-[#ecd599]" : "text-[#b88e58] dark:text-[#ecd599]"} transition-transform ${
          isSyncing ? "animate-spin text-[#ecd599]" : "hover:rotate-45"
        }`}
      />
      
      {/* ছোট স্ট্যাটাস ডট (অনলাইনে গোল্ডেন, অফলাইনে অ্যাম্বার) */}
      <span className={`absolute ${isGhost ? "top-1.5 right-1.5" : "top-1 right-1"} flex size-2 pointer-events-none`}>
        <span
          className={`absolute inline-flex size-full rounded-full opacity-75 ${
            isOnline ? "animate-ping bg-[#b88e58]" : "bg-amber-400"
          }`}
        />
        <span
          className={`relative inline-flex size-2 rounded-full ring-1 ${isHeaderDark || isGhost ? "ring-[#12171f]" : "ring-card"} ${
            isOnline ? "bg-[#b88e58]" : "bg-amber-500"
          }`}
        />
      </span>
    </button>
  );
}

