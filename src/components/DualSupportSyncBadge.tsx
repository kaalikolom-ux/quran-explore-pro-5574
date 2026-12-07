import React from "react";
import { RefreshCw } from "lucide-react";
import { useDualSupportSync } from "@/lib/dualSupportSync";
import { usePrefs } from "@/lib/prefs";

interface DualSupportSyncBadgeProps {
  className?: string;
  showLabel?: boolean;
  variant?: "default" | "ghost";
}

export function DualSupportSyncBadge({ className = "", showLabel = false, variant = "default" }: DualSupportSyncBadgeProps) {
  const { isOnline, isSyncing, lastSyncedAt, syncNow } = useDualSupportSync();
  const { lang } = usePrefs();
  const [mounted, setMounted] = React.useState(false);

  React.useEffect(() => {
    setMounted(true);
  }, []);

  const showOnline = mounted ? isOnline : false;
  const showSyncing = mounted ? isSyncing : false;

  const formattedTime =
    mounted && lastSyncedAt
      ? new Date(lastSyncedAt).toLocaleTimeString("bn-BD", {
          hour: "2-digit",
          minute: "2-digit",
        })
      : null;

  const tooltipText = showOnline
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

  // কোনো টেক্সট ছাড়া শুধুমাত্র আকর্ষণীয় Sync Icon ও অনলাইন/অফলাইন স্ট্যাটাস ডট
  return (
    <button
      type="button"
      onClick={handleClick}
      disabled={showSyncing}
      className={
        isGhost
          ? `relative flex size-10 items-center justify-center rounded-xl text-[#b88e58] hover:text-[#ecd599] hover:bg-secondary/70 transition-all cursor-pointer active:scale-95 shrink-0 ${className}`
          : `relative flex size-7.5 sm:size-8.5 items-center justify-center rounded-xl border border-border/80 bg-card/90 hover:bg-secondary text-[#b88e58] hover:text-[#ecd599] transition-all cursor-pointer shadow-2xs active:scale-95 shrink-0 ${className}`
      }
      title={tooltipText}
      aria-label={showOnline ? "Sync Status: Online" : "Sync Status: Offline"}
    >
      <RefreshCw
        className={`${
          isGhost ? "size-4.5" : "size-3.5 sm:size-4"
        } text-[#b88e58] dark:text-[#ecd599] transition-transform ${
          showSyncing ? "animate-spin text-[#b88e58]" : "hover:rotate-45"
        }`}
      />
      
      {/* ছোট স্ট্যাটাস ডট (অনলাইনে গোল্ডেন, অফলাইনে অ্যাম্বার — শুধুমাত্র সক্রিয় সিঙ্কের সময় অ্যানিমেট হবে) */}
      <span className={`absolute ${isGhost ? "top-1.5 right-1.5" : "top-1 right-1"} flex size-2 pointer-events-none`}>
        {showSyncing && (
          <span className="absolute inline-flex size-full rounded-full opacity-75 animate-ping bg-[#b88e58]" />
        )}
        <span
          className={`relative inline-flex size-2 rounded-full ring-1 ring-card ${
            showOnline ? "bg-[#b88e58]" : "bg-amber-500"
          }`}
        />
      </span>
    </button>
  );
}

