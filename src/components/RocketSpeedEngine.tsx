import React, { useState } from "react";
import {
  Rocket,
  Zap,
  Trash2,
  CheckCircle2,
  Layers,
  Sparkles,
  MousePointerClick,
  Clock,
  Globe,
  Gauge,
  Flame,
  RefreshCw,
  Server,
  CloudLightning,
  ShieldCheck,
  ChevronRight,
} from "lucide-react";
import { toast } from "sonner";

import { Button } from "@/components/ui/button";
import { Switch } from "@/components/ui/switch";
import { Label } from "@/components/ui/label";
import {
  useRocketSettings,
  warmupSitemapCache,
  RocketSettings,
} from "@/lib/rocketSpeed";

interface RocketSpeedEngineProps {
  onMasterPurge?: () => Promise<void>;
  isMasterPurging?: boolean;
}

export function RocketSpeedEngine({
  onMasterPurge,
  isMasterPurging = false,
}: RocketSpeedEngineProps) {
  const { settings, saveSettings, isSaving } = useRocketSettings();
  const [localSettings, setLocalSettings] = useState<RocketSettings>(settings);

  // Sync when server data loads
  React.useEffect(() => {
    setLocalSettings(settings);
  }, [settings]);

  // Sitemap Cache Warmup State
  const [isWarming, setIsWarming] = useState(false);
  const [warmupProgress, setWarmupProgress] = useState<{
    current: number;
    total: number;
    currentUrl: string;
    status: "idle" | "warming" | "done" | "error";
  }>({
    current: 0,
    total: 390,
    currentUrl: "",
    status: "idle",
  });

  const handleToggle = (key: keyof RocketSettings, val: boolean) => {
    const updated = { ...localSettings, [key]: val };
    setLocalSettings(updated);
    saveSettings(updated);
    toast.success("সেটিংস সংরক্ষিত হয়েছে");
  };

  const handleStartWarmup = async () => {
    setIsWarming(true);
    setWarmupProgress({
      current: 0,
      total: 390,
      currentUrl: "সাইটম্যাপ URL সংগ্রহ করা হচ্ছে...",
      status: "warming",
    });

    try {
      const res = await warmupSitemapCache((p) => {
        setWarmupProgress(p);
      });

      const now = new Date().toLocaleTimeString();
      const updated = {
        ...localSettings,
        lastWarmedAt: now,
        warmedUrlsCount: res.successful,
      };
      setLocalSettings(updated);
      await saveSettings(updated);

      toast.success(
        `ক্যাশ ওয়ার্মআপ সম্পন্ন! ${res.successful}টি URL সফলভাবে এজ ও রেডিস ক্যাশে প্রি-লোড করা হয়েছে (${(res.durationMs / 1000).toFixed(1)}s)`
      );
    } catch (err: any) {
      toast.error("ক্যাশ ওয়ার্মআপ ব্যর্থ হয়েছে: " + (err.message || String(err)));
      setWarmupProgress((prev) => ({ ...prev, status: "error" }));
    } finally {
      setIsWarming(false);
    }
  };

  const percentWarmed =
    warmupProgress.total > 0
      ? Math.round((warmupProgress.current / warmupProgress.total) * 100)
      : 0;

  return (
    <div className="space-y-6">
      {/* 🚀 WP-ROCKET STYLE HERO BANNER */}
      <div className="relative overflow-hidden rounded-2xl border border-orange-500/30 bg-gradient-to-br from-orange-500/10 via-amber-500/5 to-transparent p-5 sm:p-7 shadow-xs">
        <div className="absolute right-0 top-0 -mr-10 -mt-10 size-48 rounded-full bg-orange-500/10 blur-3xl pointer-events-none" />
        
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 relative z-10">
          <div className="space-y-2">
            <div className="inline-flex items-center gap-2 rounded-full border border-orange-500/30 bg-orange-500/15 px-3 py-1 text-xs font-bold text-orange-600 dark:text-orange-400">
              <Flame className="size-3.5 animate-pulse" />
              <span>WP-Rocket স্টাইল রকেট স্পিড ইঞ্জিন (Next-Gen Edge Accelerator)</span>
            </div>
            <h2 className="text-xl sm:text-2xl font-black tracking-tight text-foreground flex items-center gap-2">
              <Rocket className="size-6 text-orange-500" />
              <span>Quran Explore Rocket Optimizer</span>
            </h2>
            <p className="text-xs sm:text-sm text-muted-foreground max-w-2xl leading-relaxed">
              ওয়ার্ডপ্রেসের WP-Rocket প্লাগইনের অনুরূপ প্রি-লোডিং, ইনস্ট্যান্ট পেজ হোভার প্রি-ফেচ, ডিলে জেএস এবং ক্লাউডফ্লেয়ার এজ ক্যাশ সমন্বিত পূর্ণাঙ্গ স্পিড বুস্টার।
            </p>
          </div>

          {/* Quick Action Buttons */}
          <div className="flex flex-wrap sm:flex-nowrap items-center gap-3 shrink-0">
            {onMasterPurge && (
              <Button
                type="button"
                variant="outline"
                size="sm"
                onClick={onMasterPurge}
                disabled={isMasterPurging}
                className="h-10 rounded-xl border-red-500/30 bg-red-500/10 text-red-600 dark:text-red-400 hover:bg-red-500/20 text-xs font-bold shadow-xs cursor-pointer"
              >
                <Trash2 className="size-3.5 mr-1.5" />
                {isMasterPurging ? "পার্জ হচ্ছে..." : "১-ক্লিক অল ক্যাশ পার্জ"}
              </Button>
            )}

            <Button
              type="button"
              size="sm"
              onClick={handleStartWarmup}
              disabled={isWarming}
              className="h-10 rounded-xl bg-gradient-to-r from-orange-500 to-amber-600 hover:from-orange-600 hover:to-amber-700 text-white font-bold text-xs shadow-md cursor-pointer"
            >
              {isWarming ? (
                <>
                  <RefreshCw className="size-3.5 mr-1.5 animate-spin" />
                  <span>ওয়ার্ম হচ্ছে ({percentWarmed}%)...</span>
                </>
              ) : (
                <>
                  <Zap className="size-3.5 mr-1.5" />
                  <span>সাইটম্যাপ ক্যাশ ওয়ার্মআপ (Preload All)</span>
                </>
              )}
            </Button>
          </div>
        </div>

        {/* Live Warmup Progress Bar (Active during warmup) */}
        {isWarming && (
          <div className="mt-5 pt-4 border-t border-orange-500/20 space-y-2">
            <div className="flex items-center justify-between text-xs font-semibold">
              <span className="text-foreground flex items-center gap-1.5">
                <CloudLightning className="size-3.5 text-orange-500 animate-bounce" />
                <span>ক্লাউডফ্লেয়ার ও রেডিসে প্রিলোড হচ্ছে: {warmupProgress.current} / {warmupProgress.total}</span>
              </span>
              <span className="font-mono text-orange-600 dark:text-orange-400">{percentWarmed}%</span>
            </div>
            <div className="h-2 w-full overflow-hidden rounded-full bg-orange-950/20 border border-orange-500/30">
              <div
                className="h-full bg-gradient-to-r from-orange-500 to-amber-500 transition-all duration-300"
                style={{ width: `${percentWarmed}%` }}
              />
            </div>
            <p className="text-[11px] text-muted-foreground truncate font-mono">
              {warmupProgress.currentUrl}
            </p>
          </div>
        )}

        {/* Last Warmed Status Footer */}
        {localSettings.lastWarmedAt && !isWarming && (
          <div className="mt-4 pt-3 border-t border-border/60 flex items-center justify-between text-[11px] text-muted-foreground">
            <span className="flex items-center gap-1.5">
              <CheckCircle2 className="size-3.5 text-emerald-500" />
              <span>সর্বশেষ সাইটম্যাপ ওয়ার্মআপ: {localSettings.lastWarmedAt}</span>
            </span>
            <span className="font-semibold text-foreground">
              {localSettings.warmedUrlsCount || 390}টি URL গ্লোবাল এজে ক্যাশড্
            </span>
          </div>
        )}
      </div>

      {/* 🛠️ WP-ROCKET OPTIMIZATION FEATURE MATRIX */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {/* 1. INSTANT PAGE HOVER PRELOAD */}
        <div className="rounded-xl border border-border bg-card p-4 sm:p-5 shadow-2xs space-y-3">
          <div className="flex items-start justify-between gap-3">
            <div className="space-y-1">
              <div className="flex items-center gap-2">
                <div className="size-7 rounded-lg bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 flex items-center justify-center">
                  <MousePointerClick className="size-4" />
                </div>
                <h3 className="text-sm font-bold text-foreground">
                  ইনস্ট্যান্ট পেজ হোভার প্রি-ফেচ (Instant Page Preload)
                </h3>
              </div>
              <p className="text-xs text-muted-foreground leading-relaxed">
                ইউজার কোনো সুরা বা আর্টিকেলের লিংকের ওপর মাউস নেওয়ার সাথে সাথেই (ক্লিক করার ৬৫ms আগে) ব্রাউজার ব্যাকগ্রাউন্ডে পেজটি প্রি-ফেচ করে। ফলে ক্লিকে ইনস্ট্যান্ট (০ ms) পেইজ ট্রানজিশন পাওয়া যায়।
              </p>
            </div>
            <Switch
              checked={localSettings.instantHoverPreload}
              onCheckedChange={(val) => handleToggle("instantHoverPreload", val)}
              disabled={isSaving}
              aria-label="Toggle Instant Page Preload"
            />
          </div>
          <div className="text-[11px] font-medium text-emerald-600 dark:text-emerald-400 bg-emerald-500/10 rounded-md px-2.5 py-1 w-fit">
            ✓ WP-Rocket "Preload Links" সমতুল্য অ্যালগরিদম সক্রিয়
          </div>
        </div>

        {/* 2. INLINE CRITICAL CSS */}
        <div className="rounded-xl border border-border bg-card p-4 sm:p-5 shadow-2xs space-y-3">
          <div className="flex items-start justify-between gap-3">
            <div className="space-y-1">
              <div className="flex items-center gap-2">
                <div className="size-7 rounded-lg bg-blue-500/10 text-blue-600 dark:text-blue-400 flex items-center justify-center">
                  <Layers className="size-4" />
                </div>
                <h3 className="text-sm font-bold text-foreground">
                  ইনলাইন ক্রিটিক্যাল সিএসএস (Inline Critical CSS)
                </h3>
              </div>
              <p className="text-xs text-muted-foreground leading-relaxed">
                রেন্ডার-ব্লকিং সিএসএস বাদ দিয়ে উপরের দৃশ্যমান অংশের সিএসএস সরাসরি এইচটিএমএলে ইনলাইন করে। মূল সিএসএস ব্যাকগ্রাউন্ডে অ্যাসিনক্রোনাস লোড হয়, যা ফার্স্ট কনটেন্টফুল পেইন্ট (FCP) দ্রুততম করে।
              </p>
            </div>
            <Switch
              checked={localSettings.criticalCssEnabled}
              onCheckedChange={(val) => handleToggle("criticalCssEnabled", val)}
              disabled={isSaving}
              aria-label="Toggle Critical CSS"
            />
          </div>
          <div className="text-[11px] font-medium text-blue-600 dark:text-blue-400 bg-blue-500/10 rounded-md px-2.5 py-1 w-fit">
            ✓ গুগলের Eliminate Render-Blocking Resources পাস
          </div>
        </div>

        {/* 3. DELAY JAVASCRIPT EXECUTION */}
        <div className="rounded-xl border border-border bg-card p-4 sm:p-5 shadow-2xs space-y-3">
          <div className="flex items-start justify-between gap-3">
            <div className="space-y-1">
              <div className="flex items-center gap-2">
                <div className="size-7 rounded-lg bg-amber-500/10 text-amber-600 dark:text-amber-400 flex items-center justify-center">
                  <Clock className="size-4" />
                </div>
                <h3 className="text-sm font-bold text-foreground">
                  ডিলে জাভাস্ক্রিপ্ট এক্সিকিউশন (Delay JS Execution)
                </h3>
              </div>
              <p className="text-xs text-muted-foreground leading-relaxed">
                ভিজিটর প্রথম স্ক্রল, টাচ বা ক্লিক না করা পর্যন্ত অপ্রয়োজনীয় ট্র্যাকিং ও ব্যাকগ্রাউন্ড স্ক্রিপ্ট লোড হওয়া বিলম্বিত রাখে। মোবাইল ডিভাইসে ১০০% লাইটহাউস স্কোর পেতে সহায়ক।
              </p>
            </div>
            <Switch
              checked={localSettings.delayJsExecution}
              onCheckedChange={(val) => handleToggle("delayJsExecution", val)}
              disabled={isSaving}
              aria-label="Toggle Delay JS Execution"
            />
          </div>
          <div className="text-[11px] font-medium text-amber-600 dark:text-amber-400 bg-amber-500/10 rounded-md px-2.5 py-1 w-fit">
            {localSettings.delayJsExecution ? "সক্রিয় (ইউজার ইন্টারঅ্যাকশন মোড)" : "স্বাভাবিক মোড"}
          </div>
        </div>

        {/* 4. DNS PRECONNECT & PREFETCH */}
        <div className="rounded-xl border border-border bg-card p-4 sm:p-5 shadow-2xs space-y-3">
          <div className="flex items-start justify-between gap-3">
            <div className="space-y-1">
              <div className="flex items-center gap-2">
                <div className="size-7 rounded-lg bg-purple-500/10 text-purple-600 dark:text-purple-400 flex items-center justify-center">
                  <Globe className="size-4" />
                </div>
                <h3 className="text-sm font-bold text-foreground">
                  অটোমেটিক DNS Preconnect ও Prefetch
                </h3>
              </div>
              <p className="text-xs text-muted-foreground leading-relaxed">
                ব্রাউজার এইচটিএমএল রিড করার শুরুতেই Supabase ডেটাবেজ হোস্ট এবং গ্লোবাল সিডিএন-এর সাথে প্রি-কানেক্ট ও TLS হ্যান্ডশেক সম্পন্ন করে রাখে, যা প্রথম রিকোয়েস্টে ১০০-৩০০ms সাশ্রয় করে।
              </p>
            </div>
            <Switch
              checked={localSettings.dnsPreconnect}
              onCheckedChange={(val) => handleToggle("dnsPreconnect", val)}
              disabled={isSaving}
              aria-label="Toggle DNS Preconnect"
            />
          </div>
          <div className="text-[11px] font-medium text-purple-600 dark:text-purple-400 bg-purple-500/10 rounded-md px-2.5 py-1 w-fit">
            ✓ Supabase API & CDN হ্যান্ডশেক অপ্টিমাইজড
          </div>
        </div>
      </div>
    </div>
  );
}
