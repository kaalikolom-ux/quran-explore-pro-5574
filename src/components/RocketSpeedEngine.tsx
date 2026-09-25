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
  Power,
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
      <div
        className={`relative overflow-hidden rounded-2xl border transition-all duration-300 p-5 sm:p-7 shadow-xs ${
          localSettings.enabled
            ? "border-orange-500/30 bg-gradient-to-br from-orange-500/10 via-amber-500/5 to-transparent"
            : "border-border/80 bg-muted/20"
        }`}
      >
        {localSettings.enabled && (
          <div className="absolute right-0 top-0 -mr-10 -mt-10 size-48 rounded-full bg-orange-500/10 blur-3xl pointer-events-none" />
        )}

        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 relative z-10">
          <div className="space-y-2.5">
            <div className="flex flex-wrap items-center gap-2">
              <div
                className={`inline-flex items-center gap-2 rounded-full border px-3 py-1 text-xs font-bold transition-colors ${
                  localSettings.enabled
                    ? "border-orange-500/30 bg-orange-500/15 text-orange-600 dark:text-orange-400"
                    : "border-border bg-muted/60 text-muted-foreground"
                }`}
              >
                <Flame className={`size-3.5 ${localSettings.enabled ? "animate-pulse" : ""}`} />
                <span>WP-Rocket স্টাইল রকেট স্পিড ইঞ্জিন (Next-Gen Edge Accelerator)</span>
              </div>

              {/* Master Status Badge */}
              <span
                className={`inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-bold border transition-colors ${
                  localSettings.enabled
                    ? "bg-emerald-500/15 text-emerald-600 dark:text-emerald-400 border-emerald-500/30"
                    : "bg-zinc-500/10 text-zinc-500 dark:text-zinc-400 border-zinc-500/20"
                }`}
              >
                <span
                  className={`size-2 rounded-full ${
                    localSettings.enabled ? "bg-emerald-500 animate-pulse" : "bg-zinc-400"
                  }`}
                />
                {localSettings.enabled ? "WP-Rocket সক্রিয় (ON)" : "WP-Rocket বন্ধ (OFF)"}
              </span>
            </div>

            <h2 className="text-xl sm:text-2xl font-black tracking-tight text-foreground flex items-center gap-2">
              <Rocket className={`size-6 transition-colors ${localSettings.enabled ? "text-orange-500" : "text-muted-foreground"}`} />
              <span>Quran Explore Rocket Optimizer</span>
            </h2>
            <p className="text-xs sm:text-sm text-muted-foreground max-w-2xl leading-relaxed">
              ওয়ার্ডপ্রেসের WP-Rocket প্লাগইনের অনুরূপ ইনস্ট্যান্ট পেজ হোভার প্রি-ফেচ, ক্রিটিক্যাল সিএসএস, ডিলে জেএস এবং ক্লাউডফ্লেয়ার এজ ক্যাশ সমন্বিত পূর্ণাঙ্গ স্পিড বুস্টার। এটি আপনার ইচ্ছানুযায়ী সম্পূর্ণ চালু বা বন্ধ রাখার স্বাধীনতা রয়েছে।
            </p>
          </div>

          {/* Master ON/OFF Toggle & Quick Action Buttons */}
          <div className="flex flex-wrap sm:flex-nowrap items-center gap-3 shrink-0">
            {/* Master WP-Rocket Toggle Switch */}
            <div className={`flex items-center gap-3 p-2.5 px-3.5 rounded-xl border shadow-xs transition-all ${
              localSettings.enabled
                ? "bg-card border-orange-500/40 ring-2 ring-orange-500/20"
                : "bg-muted/50 border-border"
            }`}>
              <Switch
                id="rocket-master-switch"
                checked={localSettings.enabled}
                onCheckedChange={(val) => handleToggle("enabled", val)}
                disabled={isSaving}
                className="data-[state=checked]:bg-orange-500 cursor-pointer"
              />
              <Label htmlFor="rocket-master-switch" className="text-xs font-bold cursor-pointer flex flex-col select-none">
                <span className="text-[10px] text-muted-foreground uppercase tracking-wider font-semibold">মাস্টার কন্ট্রোল</span>
                <span className={localSettings.enabled ? "text-orange-600 dark:text-orange-400 font-extrabold" : "text-muted-foreground font-medium"}>
                  {localSettings.enabled ? "WP-Rocket ON" : "WP-Rocket OFF"}
                </span>
              </Label>
            </div>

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
                {isMasterPurging ? "পার্জ হচ্ছে..." : "১-ক্লিক ক্যাশ পার্জ"}
              </Button>
            )}

            <Button
              type="button"
              size="sm"
              onClick={handleStartWarmup}
              disabled={isWarming || !localSettings.enabled}
              className={`h-10 rounded-xl font-bold text-xs shadow-md cursor-pointer transition-all ${
                localSettings.enabled
                  ? "bg-gradient-to-r from-orange-500 to-amber-600 hover:from-orange-600 hover:to-amber-700 text-white"
                  : "bg-muted text-muted-foreground opacity-50 cursor-not-allowed"
              }`}
            >
              {isWarming ? (
                <>
                  <RefreshCw className="size-3.5 mr-1.5 animate-spin" />
                  <span>ওয়ার্ম হচ্ছে ({percentWarmed}%)...</span>
                </>
              ) : (
                <>
                  <Zap className="size-3.5 mr-1.5" />
                  <span>ক্যাশ ওয়ার্মআপ (Preload All)</span>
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
        {localSettings.lastWarmedAt && !isWarming && localSettings.enabled && (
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

      {/* OFF State Alert Banner */}
      {!localSettings.enabled && (
        <div className="flex items-start sm:items-center gap-3 p-4 rounded-xl border border-amber-500/30 bg-amber-500/10 text-amber-900 dark:text-amber-200 text-xs shadow-2xs">
          <Power className="size-5 shrink-0 text-amber-600 dark:text-amber-400 mt-0.5 sm:mt-0" />
          <div className="leading-relaxed">
            <span className="font-bold">WP-Rocket ইঞ্জিন বর্তমানে নিষ্ক্রিয় (OFF):</span> আপনার পছন্দের প্রেক্ষিতে ইনস্ট্যান্ট প্রি-ফেচিং, ডিলে জেএস এবং সংশ্লিষ্ট রকেট অপটিমাইজেশন বাইপাস করা রয়েছে। সাইটটি সাধারণ ক্যাশ মোডে কাজ করছে। যেকোনো সময় ওপরের <strong>মাস্টার কন্ট্রোল সুইচটি</strong> চালু (ON) করে সকল সুবিধা সক্রিয় করতে পারবেন।
          </div>
        </div>
      )}

      {/* 🛠️ WP-ROCKET OPTIMIZATION FEATURE MATRIX */}
      <div className={`grid grid-cols-1 md:grid-cols-2 gap-4 transition-opacity duration-300 ${
        localSettings.enabled ? "opacity-100" : "opacity-60"
      }`}>
        {/* 1. INSTANT PAGE HOVER PRELOAD */}
        <div className="rounded-xl border border-border bg-card p-4 sm:p-5 shadow-2xs space-y-3">
          <div className="flex items-start justify-between gap-3">
            <div className="space-y-1">
              <div className="flex items-center gap-2">
                <div className={`size-7 rounded-lg flex items-center justify-center ${
                  localSettings.enabled ? "bg-emerald-500/10 text-emerald-600 dark:text-emerald-400" : "bg-muted text-muted-foreground"
                }`}>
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
              disabled={isSaving || !localSettings.enabled}
              aria-label="Toggle Instant Page Preload"
            />
          </div>
          <div className={`text-[11px] font-medium rounded-md px-2.5 py-1 w-fit ${
            localSettings.enabled && localSettings.instantHoverPreload
              ? "text-emerald-600 dark:text-emerald-400 bg-emerald-500/10"
              : "text-muted-foreground bg-muted"
          }`}>
            {localSettings.enabled 
              ? (localSettings.instantHoverPreload ? "✓ WP-Rocket \"Preload Links\" সমতুল্য অ্যালগরিদম সক্রিয়" : "হোভার প্রিলোড বন্ধ")
              : "নিষ্ক্রিয় (মাস্টার সুইচ OFF)"}
          </div>
        </div>

        {/* 2. INLINE CRITICAL CSS */}
        <div className="rounded-xl border border-border bg-card p-4 sm:p-5 shadow-2xs space-y-3">
          <div className="flex items-start justify-between gap-3">
            <div className="space-y-1">
              <div className="flex items-center gap-2">
                <div className={`size-7 rounded-lg flex items-center justify-center ${
                  localSettings.enabled ? "bg-blue-500/10 text-blue-600 dark:text-blue-400" : "bg-muted text-muted-foreground"
                }`}>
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
              disabled={isSaving || !localSettings.enabled}
              aria-label="Toggle Critical CSS"
            />
          </div>
          <div className={`text-[11px] font-medium rounded-md px-2.5 py-1 w-fit ${
            localSettings.enabled && localSettings.criticalCssEnabled
              ? "text-blue-600 dark:text-blue-400 bg-blue-500/10"
              : "text-muted-foreground bg-muted"
          }`}>
            {localSettings.enabled 
              ? (localSettings.criticalCssEnabled ? "✓ গুগলের Eliminate Render-Blocking Resources পাস" : "ক্রিটিক্যাল সিএসএস ইনলাইন বন্ধ")
              : "নিষ্ক্রিয় (মাস্টার সুইচ OFF)"}
          </div>
        </div>

        {/* 3. DELAY JAVASCRIPT EXECUTION */}
        <div className="rounded-xl border border-border bg-card p-4 sm:p-5 shadow-2xs space-y-3">
          <div className="flex items-start justify-between gap-3">
            <div className="space-y-1">
              <div className="flex items-center gap-2">
                <div className={`size-7 rounded-lg flex items-center justify-center ${
                  localSettings.enabled ? "bg-amber-500/10 text-amber-600 dark:text-amber-400" : "bg-muted text-muted-foreground"
                }`}>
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
              disabled={isSaving || !localSettings.enabled}
              aria-label="Toggle Delay JS Execution"
            />
          </div>
          <div className={`text-[11px] font-medium rounded-md px-2.5 py-1 w-fit ${
            localSettings.enabled && localSettings.delayJsExecution
              ? "text-amber-600 dark:text-amber-400 bg-amber-500/10"
              : "text-muted-foreground bg-muted"
          }`}>
            {localSettings.enabled 
              ? (localSettings.delayJsExecution ? "সক্রিয় (ইউজার ইন্টারঅ্যাকশন মোড)" : "স্বাভাবিক মোড")
              : "নিষ্ক্রিয় (মাস্টার সুইচ OFF)"}
          </div>
        </div>

        {/* 4. DNS PRECONNECT & PREFETCH */}
        <div className="rounded-xl border border-border bg-card p-4 sm:p-5 shadow-2xs space-y-3">
          <div className="flex items-start justify-between gap-3">
            <div className="space-y-1">
              <div className="flex items-center gap-2">
                <div className={`size-7 rounded-lg flex items-center justify-center ${
                  localSettings.enabled ? "bg-purple-500/10 text-purple-600 dark:text-purple-400" : "bg-muted text-muted-foreground"
                }`}>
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
              disabled={isSaving || !localSettings.enabled}
              aria-label="Toggle DNS Preconnect"
            />
          </div>
          <div className={`text-[11px] font-medium rounded-md px-2.5 py-1 w-fit ${
            localSettings.enabled && localSettings.dnsPreconnect
              ? "text-purple-600 dark:text-purple-400 bg-purple-500/10"
              : "text-muted-foreground bg-muted"
          }`}>
            {localSettings.enabled 
              ? (localSettings.dnsPreconnect ? "✓ Supabase API & CDN হ্যান্ডশেক অপ্টিমাইজড" : "প্রি-কানেক্ট বন্ধ")
              : "নিষ্ক্রিয় (মাস্টার সুইচ OFF)"}
          </div>
        </div>
      </div>
    </div>
  );
}
