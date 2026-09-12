import React from "react";
import { RefreshCw } from "lucide-react";
import { useDualSupportSync } from "@/lib/dualSupportSync";
import { usePrefs } from "@/lib/prefs";
import { toast } from "sonner";

interface DualSupportSyncBadgeProps {
  className?: string;
  showLabel?: boolean;
}

export function DualSupportSyncBadge({ className = "", showLabel = false }: DualSupportSyncBadgeProps) {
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
    if (isOnline) {
      toast.info(lang === "bn" ? "ডাটা সিঙ্ক হচ্ছে..." : "Syncing data...", { duration: 1500 });
      try {
        await syncNow();
        toast.success(lang === "bn" ? "ডাটা সফলভাবে সিঙ্ক হয়েছে!" : "Data synced successfully!", { duration: 2000 });
      } catch (e) {
        toast.error(lang === "bn" ? "সিঙ্ক ব্যর্থ হয়েছে, পুনরায় চেষ্টা করুন" : "Sync failed, please try again");
      }
    } else {
      toast.info(lang === "bn" ? "বর্তমানে অফলাইন মোডে আছেন। সংরক্ষিত স্থানীয় ডাটা ব্যবহৃত হচ্ছে।" : "Currently offline. Using saved local data.", { duration: 2500 });
    }
  };

  // ডিফল্ট হেডার মোড: কোনো দীর্ঘ লেখা ছাড়া শুধুমাত্র আকর্ষণীয় Sync Icon ও অনলাইন/অফলাইন স্ট্যাটাস ডট
  if (!showLabel) {
    return (
      <button
        type="button"
        onClick={handleClick}
        disabled={isSyncing}
        className={`relative flex size-8.5 sm:size-9 items-center justify-center rounded-xl border border-border/80 bg-card/90 hover:bg-secondary text-foreground transition-all cursor-pointer shadow-2xs active:scale-95 shrink-0 ${className}`}
        title={tooltipText}
        aria-label={isOnline ? "Sync Status: Online" : "Sync Status: Offline"}
      >
        <RefreshCw className={`size-4 text-foreground/80 transition-transform ${isSyncing ? "animate-spin text-primary" : "hover:rotate-45"}`} />
        
        {/* ছোট স্ট্যাটাস ডট (অনলাইনে সবুজ, অফলাইনে অ্যাম্বার) */}
        <span className="absolute top-1.5 right-1.5 flex size-2 pointer-events-none">
          <span
            className={`absolute inline-flex size-full rounded-full opacity-75 ${
              isOnline ? "animate-ping bg-emerald-400" : "bg-amber-400"
            }`}
          />
          <span
            className={`relative inline-flex size-2 rounded-full ring-1 ring-card ${
              isOnline ? "bg-emerald-500" : "bg-amber-500"
            }`}
          />
        </span>
      </button>
    );
  }

  // বিস্তারিত লেবেল মোড (মোবাইল ড্রয়ারের ভেতরে ব্যবহারের জন্য)
  return (
    <div
      onClick={handleClick}
      role="button"
      tabIndex={0}
      className={`inline-flex items-center justify-center gap-2 rounded-xl border px-3 py-2 text-xs font-medium transition-all cursor-pointer ${
        isOnline
          ? "border-emerald-500/30 bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 hover:bg-emerald-500/15"
          : "border-amber-500/30 bg-amber-500/10 text-amber-600 dark:text-amber-400 hover:bg-amber-500/15"
      } ${className}`}
      title={tooltipText}
    >
      <span className="relative flex size-2 shrink-0">
        <span
          className={`absolute inline-flex size-full rounded-full opacity-75 ${
            isOnline ? "animate-ping bg-emerald-400" : "bg-amber-400"
          }`}
        />
        <span
          className={`relative inline-flex size-2 rounded-full ${
            isOnline ? "bg-emerald-500" : "bg-amber-500"
          }`}
        />
      </span>

      <span className="select-none font-semibold">
        {isOnline
          ? (lang === "en" ? "Online (Synced)" : "অনলাইন (সিঙ্কড)")
          : (lang === "en" ? "Offline Mode" : "অফলাইন মোড")}
      </span>

      <RefreshCw className={`size-3.5 ml-1 ${isSyncing ? "animate-spin" : ""}`} />
    </div>
  );
}

