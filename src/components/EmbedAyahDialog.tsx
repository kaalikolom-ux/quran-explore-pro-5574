import React, { useState, useMemo } from "react";
import { Copy, Check, Code2, ExternalLink, Sparkles, Moon, Sun, BookOpen } from "lucide-react";
import { toast } from "sonner";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { localNumber } from "@/lib/quran";

interface EmbedAyahDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  surahId: number;
  surahName: string;
  ayahNum: number;
  arabicText?: string;
  translationText?: string;
}

export function EmbedAyahDialog({
  open,
  onOpenChange,
  surahId,
  surahName,
  ayahNum,
  arabicText = "",
  translationText = "",
}: EmbedAyahDialogProps) {
  const [theme, setTheme] = useState<"dark" | "light" | "sepia">("sepia");
  const [showWbw, setShowWbw] = useState(true);
  const [showAudio, setShowAudio] = useState(true);
  const [copiedHtml, setCopiedHtml] = useState(false);
  const [copiedMd, setCopiedMd] = useState(false);

  const embedUrl = useMemo(() => {
    const params = new URLSearchParams();
    params.set("ayah", String(ayahNum));
    params.set("theme", theme);
    if (!showWbw) params.set("wbw", "false");
    if (!showAudio) params.set("audio", "false");
    return `https://wooniche.com/embed/surah/${surahId}?${params.toString()}`;
  }, [surahId, ayahNum, theme, showWbw, showAudio]);

  const directUrl = `https://wooniche.com/surah/${surahId}?ayah=${ayahNum}`;

  const embedHtmlCode = useMemo(() => {
    const borderColor = theme === "light" ? "#e2e8f0" : theme === "sepia" ? "#e4d3b6" : "#334155";
    const bgAttr = theme === "light" ? "#f8fafc" : theme === "sepia" ? "#fbf0d9" : "#0b1320";

    return `<!-- পবিত্র কুরআন অন্বেষা (Quran Explorer) এম্বেড উইজেট -->
<div style="max-width:680px;margin:16px auto;font-family:system-ui,-apple-system,sans-serif;">
  <iframe src="${embedUrl}" width="100%" height="280" frameborder="0" style="border:1px solid ${borderColor};border-radius:12px;background:${bgAttr};display:block;box-shadow:0 4px 12px rgba(0,0,0,0.08);" title="সুরা ${surahName} — আয়াত ${ayahNum}" loading="lazy"></iframe>
  <div style="text-align:right;margin-top:6px;font-size:12px;color:#64748b;">
    উৎস: <a href="${directUrl}" target="_blank" rel="noopener" style="color:#0284c7;text-decoration:underline;font-weight:600;">পবিত্র কুরআন অন্বেষা (শব্দে শব্দে বাংলা অর্থ) ↗</a>
  </div>
</div>`;
  }, [embedUrl, directUrl, surahName, ayahNum, theme]);

  const markdownCode = `[পবিত্র কুরআন অন্বেষা: সুরা ${surahName} (আয়াত ${localNumber(ayahNum, "bn")})](${directUrl})`;

  const handleCopyHtml = () => {
    if (typeof navigator !== "undefined" && navigator.clipboard) {
      navigator.clipboard.writeText(embedHtmlCode);
      setCopiedHtml(true);
      toast.success("উইজেট HTML এম্বেড কোড কপি করা হয়েছে!");
      setTimeout(() => setCopiedHtml(false), 2500);
    }
  };

  const handleCopyMarkdown = () => {
    if (typeof navigator !== "undefined" && navigator.clipboard) {
      navigator.clipboard.writeText(markdownCode);
      setCopiedMd(true);
      toast.success("মার্কডাউন রেফারেন্স লিংক কপি করা হয়েছে!");
      setTimeout(() => setCopiedMd(false), 2500);
    }
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-2xl w-[95vw] max-h-[90vh] overflow-y-auto p-4 sm:p-6">
        <DialogHeader className="text-left">
          <div className="flex items-center gap-2">
            <div className="size-8 rounded-lg bg-primary/10 text-primary flex items-center justify-center">
              <Code2 className="size-4" />
            </div>
            <div>
              <DialogTitle className="text-base sm:text-lg font-bold text-foreground">
                আয়াত এম্বেড উইজেট (Embed Ayah)
              </DialogTitle>
              <DialogDescription className="text-xs text-muted-foreground mt-0.5">
                সুরা {surahName} : আয়াত {localNumber(ayahNum, "bn")} এর কার্ড আপনার ব্লগ বা ওয়েবসাইটে যুক্ত করুন
              </DialogDescription>
            </div>
          </div>
        </DialogHeader>

        {/* কনফিগারেশন কন্ট্রোলস */}
        <div className="mt-2 space-y-4">
          <div className="flex items-center justify-between gap-3 flex-wrap p-3 rounded-xl bg-secondary/50 border border-border/50 text-xs">
            {/* থিম সিলেকশন */}
            <div className="flex items-center gap-2">
              <span className="font-semibold text-muted-foreground">থিম:</span>
              <div className="inline-flex rounded-lg border border-border/60 p-0.5 bg-background">
                <button
                  type="button"
                  onClick={() => setTheme("dark")}
                  className={`px-2.5 py-1 rounded-md text-[11px] font-medium transition-colors cursor-pointer flex items-center gap-1 ${
                    theme === "dark" ? "bg-primary text-primary-foreground" : "text-muted-foreground hover:text-foreground"
                  }`}
                >
                  <Moon className="size-3" />
                  <span>ডার্ক</span>
                </button>
                <button
                  type="button"
                  onClick={() => setTheme("light")}
                  className={`px-2.5 py-1 rounded-md text-[11px] font-medium transition-colors cursor-pointer flex items-center gap-1 ${
                    theme === "light" ? "bg-primary text-primary-foreground" : "text-muted-foreground hover:text-foreground"
                  }`}
                >
                  <Sun className="size-3" />
                  <span>লাইট</span>
                </button>
                <button
                  type="button"
                  onClick={() => setTheme("sepia")}
                  className={`px-2.5 py-1 rounded-md text-[11px] font-medium transition-colors cursor-pointer flex items-center gap-1 ${
                    theme === "sepia" ? "bg-primary text-primary-foreground" : "text-muted-foreground hover:text-foreground"
                  }`}
                >
                  <BookOpen className="size-3" />
                  <span>সেপিয়া</span>
                </button>
              </div>
            </div>

            {/* শব্দে শব্দে অর্থ টগল */}
            <label className="flex items-center gap-2 cursor-pointer select-none">
              <input
                type="checkbox"
                checked={showWbw}
                onChange={(e) => setShowWbw(e.target.checked)}
                className="size-4 rounded border-border text-primary focus:ring-primary cursor-pointer"
              />
              <span className="font-medium text-foreground">শব্দে শব্দে অর্থ</span>
            </label>

            {/* অডিও প্লেয়ার টগল */}
            <label className="flex items-center gap-2 cursor-pointer select-none">
              <input
                type="checkbox"
                checked={showAudio}
                onChange={(e) => setShowAudio(e.target.checked)}
                className="size-4 rounded border-border text-primary focus:ring-primary cursor-pointer"
              />
              <span className="font-medium text-foreground">অডিও বাটন</span>
            </label>
          </div>

          {/* লাইভ প্রিভিউ */}
          <div>
            <div className="flex items-center justify-between mb-1.5">
              <span className="text-xs font-semibold text-muted-foreground">লাইভ প্রিভিউ:</span>
              <a
                href={embedUrl}
                target="_blank"
                rel="noopener"
                className="text-[11px] text-primary hover:underline inline-flex items-center gap-1"
              >
                <span>নতুন ট্যাবে দেখুন</span>
                <ExternalLink className="size-3" />
              </a>
            </div>
            <div className="rounded-xl border border-border/60 overflow-hidden shadow-xs bg-muted/20 p-2 flex justify-center">
              <iframe
                src={embedUrl}
                title={`সুরা ${surahName} — আয়াত ${ayahNum}`}
                className="w-full rounded-lg border border-border/40 shadow-xs"
                style={{ height: showWbw ? "280px" : "210px" }}
              />
            </div>
          </div>

          {/* কোড বক্স */}
          <div>
            <div className="flex items-center justify-between mb-1.5">
              <span className="text-xs font-semibold text-muted-foreground">
                HTML এম্বেড কোড (WordPress, Blogspot ও যেকোনো সাইটে পেস্ট করুন):
              </span>
              <span className="text-[10px] text-emerald-600 dark:text-emerald-400 font-medium">
                ★ স্বয়ংক্রিয় ডু-ফলো ব্যাকলিংক অন্তর্ভুক্ত
              </span>
            </div>
            <div className="relative">
              <pre className="p-3 rounded-xl bg-slate-950 text-slate-200 text-[11px] font-mono leading-relaxed overflow-x-auto max-h-32 border border-slate-800">
                {embedHtmlCode}
              </pre>
              <Button
                size="sm"
                onClick={handleCopyHtml}
                className="absolute top-2 right-2 h-7 text-xs gap-1.5 shadow-sm"
              >
                {copiedHtml ? <Check className="size-3 text-emerald-400" /> : <Copy className="size-3" />}
                <span>{copiedHtml ? "কপি হয়েছে!" : "কোড কপি করুন"}</span>
              </Button>
            </div>
          </div>

          {/* মার্কডাউন রেফারেন্স */}
          <div className="pt-2 border-t border-border/40 flex items-center justify-between gap-2 flex-wrap">
            <span className="text-xs text-muted-foreground">
              ফোরাম, সোশ্যাল মিডিয়া বা রেডিটের জন্য সরাসরি লিংক:
            </span>
            <Button
              size="sm"
              variant="outline"
              onClick={handleCopyMarkdown}
              className="h-7 text-xs gap-1.5"
            >
              {copiedMd ? <Check className="size-3 text-emerald-600" /> : <Copy className="size-3" />}
              <span>{copiedMd ? "কপি হয়েছে!" : "মার্কডাউন লিংক কপি"}</span>
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
