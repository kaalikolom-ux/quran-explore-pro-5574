import React, { useState } from "react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog";
import { Zap, Sliders } from "lucide-react";
import { AyahPhotoCardGenerator } from "./AyahPhotoCardGenerator";
import { AyahPhotoCardLiteGenerator } from "./AyahPhotoCardLiteGenerator";
import { usePrefs } from "@/lib/prefs";
import type { QuranAyah } from "@/components/SurahReaderClient";

export interface AyahPhotoCardDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  surahId?: number;
  initialAyah?: number;
  initialToAyah?: number;
  ayahsData?: QuranAyah[];
}

export function AyahPhotoCardDialog({
  open,
  onOpenChange,
  surahId = 4,
  initialAyah = 142,
  initialToAyah,
  ayahsData,
}: AyahPhotoCardDialogProps) {
  const { lang } = usePrefs();
  const isEn = lang === "en";
  const [dialogMode, setDialogMode] = useState<"lite" | "pro">("lite");

  if (!open) return null;

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-[1400px] w-[98vw] max-h-[96vh] overflow-y-auto p-2 sm:p-5 md:p-6 bg-card border-border shadow-2xl rounded-2xl">
        <DialogHeader className="sr-only">
          <DialogTitle>{isEn ? "Quran Ayah Photocard Studio" : "কুরআন আয়াত ফটোকার্ড পপ-আপ"}</DialogTitle>
          <DialogDescription>
            {isEn
              ? "Create and share high-resolution Quran Ayah photocards in Lite or Pro Studio mode."
              : "সহজ অথবা প্রো মোডে দৃষ্টিনন্দন আয়াত ফটোকার্ড তৈরি ও শেয়ার করুন।"}
          </DialogDescription>
        </DialogHeader>

        {/* Dialog Mode Switcher */}
        <div className="max-w-xs mx-auto flex items-center justify-center p-1 rounded-xl bg-muted/80 border border-border/80 mb-2">
          <button
            type="button"
            onClick={() => setDialogMode("lite")}
            className={`flex-1 flex items-center justify-center gap-1.5 py-1.5 px-3 rounded-lg text-xs font-bold transition-all cursor-pointer ${
              dialogMode === "lite"
                ? "bg-[#b88e58] text-black shadow-xs"
                : "text-muted-foreground hover:text-foreground"
            }`}
          >
            <Zap className="size-3.5" />
            <span>{isEn ? "Simple (Lite)" : "সহজ (Lite)"}</span>
          </button>
          <button
            type="button"
            onClick={() => setDialogMode("pro")}
            className={`flex-1 flex items-center justify-center gap-1.5 py-1.5 px-3 rounded-lg text-xs font-bold transition-all cursor-pointer ${
              dialogMode === "pro"
                ? "bg-[#b88e58] text-black shadow-xs"
                : "text-muted-foreground hover:text-foreground"
            }`}
          >
            <Sliders className="size-3.5" />
            <span>{isEn ? "Pro Studio" : "প্রো (Pro Studio)"}</span>
          </button>
        </div>

        {dialogMode === "lite" ? (
          <AyahPhotoCardLiteGenerator
            initialSurah={surahId}
            initialAyah={initialAyah}
            initialAyahsData={ayahsData}
            onClose={() => onOpenChange(false)}
            isDialogMode={true}
            onSwitchToPro={() => setDialogMode("pro")}
          />
        ) : (
          <AyahPhotoCardGenerator
            initialSurah={surahId}
            initialAyah={initialAyah}
            initialToAyah={initialToAyah || initialAyah}
            initialAyahsData={ayahsData}
            onClose={() => onOpenChange(false)}
            isDialogMode={true}
            onSwitchToLite={() => setDialogMode("lite")}
          />
        )}
      </DialogContent>
    </Dialog>
  );
}
