import React from "react";
import { Wifi, WifiOff, RefreshCw, CheckCircle2 } from "lucide-react";
import { useDualSupportSync } from "@/lib/dualSupportSync";
import { usePrefs } from "@/lib/prefs";

export function DualSupportSyncBadge({ className = "" }: { className?: string }) {
  const { isOnline, isSyncing, lastSyncedAt, syncNow } = useDualSupportSync();
  const { lang } = usePrefs();

  const formattedTime = lastSyncedAt
    ? new Date(lastSyncedAt).toLocaleTimeString("bn-BD", {
        hour: "2-digit",
        minute: "2-digit",
      })
    : null;

  return (
    <div
      className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-[11px] font-medium transition-all ${
        isOnline
          ? "border-emerald-500/30 bg-emerald-500/10 text-emerald-600 dark:text-emerald-400"
          : "border-amber-500/30 bg-amber-500/10 text-amber-600 dark:text-amber-400"
      } ${className}`}
      title={
        isOnline
          ? formattedTime
            ? `অনলাইন সংযুক্ত (সর্বশেষ সিঙ্ক: ${formattedTime})`
            : "অনলাইন সংযুক্ত — ডাটা সিঙ্কড"
          : "অফলাইন মোড সক্রিয় — স্থানীয় সংরক্ষিত ডাটা থেকে চলছে"
      }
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
          ? lang === "en"
            ? "Online (Synced)"
            : "অনলাইন (সিঙ্কড)"
          : lang === "en"
          ? "Offline Mode"
          : "অফলাইন মোড"}
      </span>

      {isOnline && (
        <button
          type="button"
          onClick={syncNow}
          disabled={isSyncing}
          className="ml-0.5 rounded p-0.5 text-current hover:bg-emerald-500/20 active:scale-95 transition-all cursor-pointer"
          title="এখনই ডাটা সিঙ্ক করুন"
          aria-label="Sync Now"
        >
          <RefreshCw className={`size-2.5 ${isSyncing ? "animate-spin" : ""}`} />
        </button>
      )}
    </div>
  );
}
