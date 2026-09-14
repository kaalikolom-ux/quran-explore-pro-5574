import React, { useState } from "react";
import {
  TAJWEED_RULES,
  type TajweedRuleType,
  type TajweedRuleInfo
} from "@/lib/tajweedEngine";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Switch } from "@/components/ui/switch";
import { Palette, Info, HelpCircle, CheckCircle2, ChevronRight, X } from "lucide-react";

interface TajweedLegendProps {
  showTajweed: boolean;
  onToggleTajweed: (enabled: boolean) => void;
  lang?: "bn" | "en";
  activeRuleModal?: TajweedRuleInfo | null;
  onCloseRuleModal?: () => void;
}

export const TajweedLegend: React.FC<TajweedLegendProps> = ({
  showTajweed,
  onToggleTajweed,
  lang = "bn",
  activeRuleModal,
  onCloseRuleModal
}) => {
  const [selectedRule, setSelectedRule] = useState<TajweedRuleInfo | null>(null);
  const [isFullGuideOpen, setIsFullGuideOpen] = useState(false);

  // Active rule to display in the modal (either from prop or local state)
  const currentModalRule = activeRuleModal || selectedRule;

  const handleCloseModal = () => {
    setSelectedRule(null);
    if (onCloseRuleModal) onCloseRuleModal();
  };

  const rulesList = Object.values(TAJWEED_RULES);

  return (
    <>
      <div className="w-full rounded-2xl border border-border/70 bg-card/60 backdrop-blur-md p-3 sm:p-4 shadow-xs space-y-3 transition-all">
        {/* টপ বার: টাইটেল ও সুইচ */}
        <div className="flex flex-wrap items-center justify-between gap-2.5 pb-2 border-b border-border/40">
          <div className="flex items-center gap-2">
            <div className="size-7 rounded-lg bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 flex items-center justify-center">
              <Palette className="size-4" />
            </div>
            <div>
              <h3 className="text-xs sm:text-sm font-bold text-foreground flex items-center gap-1.5">
                <span>{lang === "bn" ? "রঙিন তাজবীদ নির্দেশিকা" : "Color Tajweed Guide"}</span>
                <span className="text-[10px] font-semibold px-2 py-0.5 rounded-full bg-primary/10 text-primary border border-primary/20">
                  {lang === "bn" ? "বিশুদ্ধ তিলাওয়াত" : "Accurate Recitation"}
                </span>
              </h3>
              <p className="text-[11px] text-muted-foreground hidden sm:block">
                {lang === "bn"
                  ? "হরফের রঙ দেখে সঠিক নিয়মে গুন্নাহ, ইখফা, মাদ্দ ও ক্বলক্বলাহ আদায় করুন"
                  : "Recognize Tajweed rules by color for proper madd, ghunnah, ikhfa & qalqalah"}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            {/* সম্পূর্ণ তাজবীদ গাইড বোতাম */}
            <Button
              type="button"
              variant="outline"
              size="sm"
              onClick={() => setIsFullGuideOpen(true)}
              className="h-8 px-2.5 text-xs font-semibold rounded-xl border-border hover:bg-secondary cursor-pointer"
            >
              <Info className="size-3.5 mr-1 text-primary" />
              <span>{lang === "bn" ? "সব নিয়ম" : "All Rules"}</span>
            </Button>

            {/* অন/অফ টগল */}
            <div className="flex items-center gap-2 pl-2 border-l border-border/60">
              <span className="text-xs font-medium text-muted-foreground select-none">
                {showTajweed ? (lang === "bn" ? "চালু" : "ON") : (lang === "bn" ? "বন্ধ" : "OFF")}
              </span>
              <Switch
                checked={showTajweed}
                onCheckedChange={onToggleTajweed}
                aria-label={lang === "bn" ? "তাজবীদ রঙ টগল" : "Toggle Tajweed Colors"}
              />
            </div>
          </div>
        </div>

        {/* তাজবীদ কালার ব্যাজ তালিকা */}
        <div className="flex items-center gap-1.5 sm:gap-2 overflow-x-auto pb-1 scrollbar-none text-xs">
          {rulesList.map((rule) => {
            return (
              <button
                key={rule.type}
                type="button"
                onClick={() => setSelectedRule(rule)}
                className="group shrink-0 inline-flex items-center gap-1.5 px-2.5 py-1 rounded-xl border border-border/60 hover:border-primary/40 bg-background/50 hover:bg-muted/70 transition-all cursor-pointer select-none active:scale-95"
                title={lang === "bn" ? `${rule.nameBn}: ${rule.summaryBn}` : `${rule.nameEn}: ${rule.summaryEn}`}
              >
                <span
                  className="size-2.5 rounded-full shrink-0 shadow-xs"
                  style={{ backgroundColor: rule.colorHex }}
                />
                <span className="text-[11px] sm:text-xs font-medium text-foreground group-hover:text-primary transition-colors whitespace-nowrap">
                  {lang === "bn" ? rule.nameBn.split(" ")[0] : rule.nameEn.split(" ")[0]}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* একক রুল পপওভার / ডায়ালগ */}
      {currentModalRule && (
        <Dialog open={true} onOpenChange={(open) => !open && handleCloseModal()}>
          <DialogContent className="max-w-md rounded-3xl p-6 bg-card border-border/80 shadow-2xl">
            <DialogHeader className="space-y-2">
              <div className="flex items-center gap-3">
                <div
                  className="size-10 rounded-2xl flex items-center justify-center text-white shadow-md shrink-0"
                  style={{ backgroundColor: currentModalRule.colorHex }}
                >
                  <Palette className="size-5" />
                </div>
                <div>
                  <DialogTitle className="text-base sm:text-lg font-bold text-foreground">
                    {lang === "bn" ? currentModalRule.nameBn : currentModalRule.nameEn}
                  </DialogTitle>
                  <DialogDescription className="text-xs text-muted-foreground">
                    {lang === "bn" ? `সময়কাল: ${currentModalRule.harakat}` : `Duration: ${currentModalRule.harakat}`}
                  </DialogDescription>
                </div>
              </div>
            </DialogHeader>

            <div className="space-y-4 pt-2 text-xs sm:text-sm">
              {/* সংক্ষিপ্ত সারসংক্ষেপ */}
              <div
                className="p-3.5 rounded-2xl border text-foreground leading-relaxed"
                style={{
                  backgroundColor: currentModalRule.badgeBg,
                  borderColor: currentModalRule.colorHex + "40"
                }}
              >
                <p className="font-semibold text-foreground">
                  {lang === "bn" ? currentModalRule.summaryBn : currentModalRule.summaryEn}
                </p>
              </div>

              {/* বিস্তারিত বিবরণ */}
              <div className="space-y-1.5">
                <h4 className="font-bold text-foreground text-xs uppercase tracking-wider">
                  {lang === "bn" ? "নিয়মের বিবরণ:" : "Rule Details:"}
                </h4>
                <p className="text-muted-foreground leading-relaxed text-xs">
                  {lang === "bn" ? currentModalRule.detailedBn : currentModalRule.detailedEn}
                </p>
              </div>

              {/* কুরআনিক উদাহরণ */}
              <div className="space-y-2 pt-2 border-t border-border/60">
                <h4 className="font-bold text-foreground text-xs uppercase tracking-wider">
                  {lang === "bn" ? "কুরআনিক উদাহরণ:" : "Quranic Examples:"}
                </h4>
                <div className="flex flex-wrap gap-2" dir="rtl">
                  {currentModalRule.examples.map((ex, idx) => (
                    <span
                      key={idx}
                      className="px-3 py-1.5 rounded-xl border border-border/80 bg-background/80 font-serif text-base text-foreground font-bold shadow-2xs"
                    >
                      {ex}
                    </span>
                  ))}
                </div>
              </div>

              <div className="pt-2 flex justify-end">
                <Button
                  size="sm"
                  onClick={handleCloseModal}
                  className="rounded-xl px-5 font-semibold cursor-pointer"
                >
                  {lang === "bn" ? "ঠিক আছে" : "Got it"}
                </Button>
              </div>
            </div>
          </DialogContent>
        </Dialog>
      )}

      {/* সম্পূর্ণ তাজবীদ গাইড ডায়ালগ (All Rules) */}
      <Dialog open={isFullGuideOpen} onOpenChange={setIsFullGuideOpen}>
        <DialogContent className="max-w-2xl max-h-[85vh] overflow-y-auto rounded-3xl p-6 bg-card border-border/80 shadow-2xl">
          <DialogHeader className="space-y-1 pb-2 border-b border-border/60">
            <DialogTitle className="text-lg sm:text-xl font-bold text-foreground flex items-center gap-2">
              <Palette className="size-5 text-emerald-500" />
              <span>{lang === "bn" ? "পবিত্র কুরআনের পূর্ণাঙ্গ রঙিন তাজবীদ নির্দেশিকা" : "Complete Color Tajweed Guide"}</span>
            </DialogTitle>
            <DialogDescription className="text-xs text-muted-foreground">
              {lang === "bn"
                ? "পবিত্র কুরআনের বিশুদ্ধ তিলাওয়াতের জন্য ৭টি প্রধান তাজবীদ নিয়ম এবং তাদের রঙের বিবরণ।"
                : "7 primary Tajweed rules and their distinctive colors for authentic Quranic recitation."}
            </DialogDescription>
          </DialogHeader>

          <div className="space-y-3 py-3">
            {rulesList.map((rule) => (
              <div
                key={rule.type}
                className="p-3.5 rounded-2xl border border-border/70 bg-background/50 hover:bg-muted/40 transition-all space-y-2"
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2.5">
                    <span
                      className="size-3 rounded-full shrink-0 shadow-sm"
                      style={{ backgroundColor: rule.colorHex }}
                    />
                    <h4 className="text-sm font-bold text-foreground">
                      {lang === "bn" ? rule.nameBn : rule.nameEn}
                    </h4>
                  </div>
                  <span className="text-[10px] font-semibold px-2 py-0.5 rounded-full bg-secondary text-muted-foreground border border-border">
                    {rule.harakat}
                  </span>
                </div>

                <p className="text-xs text-muted-foreground leading-relaxed pl-5.5">
                  {lang === "bn" ? rule.detailedBn : rule.detailedEn}
                </p>

                <div className="flex items-center gap-2 pl-5.5 pt-1" dir="rtl">
                  <span className="text-[11px] font-sans text-muted-foreground font-normal ml-2" dir="ltr">
                    {lang === "bn" ? "উদাহরণ:" : "Examples:"}
                  </span>
                  {rule.examples.map((ex, i) => (
                    <span
                      key={i}
                      className="px-2 py-0.5 rounded-lg border border-border/60 bg-card font-serif text-sm font-bold text-foreground"
                    >
                      {ex}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>

          <div className="pt-2 flex justify-end border-t border-border/60">
            <Button
              size="sm"
              onClick={() => setIsFullGuideOpen(false)}
              className="rounded-xl px-5 font-semibold cursor-pointer"
            >
              {lang === "bn" ? "বন্ধ করুন" : "Close"}
            </Button>
          </div>
        </DialogContent>
      </Dialog>
    </>
  );
};

export default TajweedLegend;
