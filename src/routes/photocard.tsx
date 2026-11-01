import React, { useState, useEffect } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { Zap, Sliders } from "lucide-react";
import { AyahPhotoCardGenerator } from "@/components/AyahPhotoCardGenerator";
import { AyahPhotoCardLiteGenerator } from "@/components/AyahPhotoCardLiteGenerator";

interface PhotocardSearchParams {
  mode?: "lite" | "pro";
  surah?: number;
  ayah?: number;
  from?: number;
  to?: number;
}

export const Route = createFileRoute("/photocard")({
  validateSearch: (search: Record<string, unknown>): PhotocardSearchParams => {
    const rawMode = String(search.mode || "").toLowerCase();
    const mode: "lite" | "pro" | undefined =
      rawMode === "pro" ? "pro" : rawMode === "lite" ? "lite" : undefined;

    const surah = search.surah ? Math.max(1, Math.min(114, Number(search.surah))) : undefined;
    const ayah = search.ayah ? Math.max(1, Number(search.ayah)) : undefined;
    const from = search.from ? Math.max(1, Number(search.from)) : undefined;
    const to = search.to ? Math.max(1, Number(search.to)) : undefined;

    return {
      mode,
      surah,
      ayah,
      from,
      to,
    };
  },
  head: () => ({
    meta: [
      {
        title: "কুরআন আয়াত ফটোকার্ড জেনারেটর — সহজ ও প্রো ফটোকার্ড স্টুডিও | কুরআন অন্বেষা",
      },
      {
        name: "description",
        content:
          "পবিত্র কুরআনের যেকোনো সুরার আয়াতের দৃষ্টিনন্দন ফটোকার্ড তৈরি করুন। সহজ ফটোকার্ড (Lite) দিয়ে দ্রুত সোশ্যাল শেয়ার অথবা প্রো ফটোকার্ড (Pro Studio) দিয়ে শব্দে শব্দে অর্থ ও বিস্তারিত কাস্টমাইজেশন করুন।",
      },
      {
        property: "og:title",
        content: "কুরআন আয়াত ফটোকার্ড জেনারেটর — সহজ ও প্রো ফটোকার্ড | কুরআন অন্বেষা",
      },
      {
        property: "og:description",
        content:
          "পবিত্র কুরআনের যেকোনো আয়াতের সহজ ও প্রো ফটোকার্ড তৈরি ও শেয়ার করুন।",
      },
      { property: "og:url", content: "https://www.quraan.bd/photocard" },
      { property: "og:type", content: "website" },
      { property: "og:image", content: "https://www.quraan.bd/og/photocard-preview.jpg?v=mockup-ui-20261025" },
      { property: "og:image:secure_url", content: "https://www.quraan.bd/og/photocard-preview.jpg?v=mockup-ui-20261025" },
      { property: "og:image:type", content: "image/jpeg" },
      { property: "og:image:width", content: "1200" },
      { property: "og:image:height", content: "630" },
      { property: "og:image:alt", content: "কুরআন আয়াত ফটোকার্ড জেনারেটর — কুরআন অন্বেষা" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: "কুরআন আয়াত ফটোকার্ড জেনারেটর — কুরআন অন্বেষা" },
      {
        name: "twitter:description",
        content:
          "পবিত্র কুরআনের যেকোনো আয়াতের সহজ ও প্রো ফটোকার্ড তৈরি ও শেয়ার করুন।",
      },
      { name: "twitter:image", content: "https://www.quraan.bd/og/photocard-preview.jpg?v=mockup-ui-20261025" },
    ],
    links: [{ rel: "canonical", href: "https://www.quraan.bd/photocard" }],
  }),
  component: PhotocardRouteComponent,
});

function PhotocardRouteComponent() {
  const search = Route.useSearch();
  const navigate = Route.useNavigate();
  const [activeMode, setActiveMode] = useState<"lite" | "pro">(
    search.mode === "pro" ? "pro" : "lite"
  );

  useEffect(() => {
    if (search.mode === "pro" || search.mode === "lite") {
      setActiveMode(search.mode);
    }
  }, [search.mode]);

  const handleModeChange = (mode: "lite" | "pro") => {
    setActiveMode(mode);
    navigate({
      search: (prev: Record<string, unknown>) => ({
        ...prev,
        mode,
      }),
    });
  };

  const surahId = search.surah || (activeMode === "lite" ? 2 : 4);
  const ayahFrom = search.from || search.ayah || (activeMode === "lite" ? 255 : 142);
  const ayahTo = search.to || ayahFrom;

  return (
    <div className="min-h-screen bg-background pb-12">
      {/* Top Mode Segmented Switcher */}
      <div className="w-full bg-background/95 backdrop-blur-md border-b border-border/60 py-3 px-4">
        <div className="max-w-md mx-auto flex items-center justify-center p-1 rounded-2xl bg-muted/80 border border-border/80 shadow-xs">
          <button
            type="button"
            onClick={() => handleModeChange("lite")}
            className={`flex-1 flex items-center justify-center gap-2 py-2 px-3 sm:px-4 rounded-xl text-xs sm:text-sm font-bold transition-all cursor-pointer ${
              activeMode === "lite"
                ? "bg-[#b88e58] text-black shadow-md scale-100"
                : "text-muted-foreground hover:text-foreground"
            }`}
          >
            <Zap className="size-4" />
            <span>সহজ ফটোকার্ড (Lite)</span>
          </button>
          <button
            type="button"
            onClick={() => handleModeChange("pro")}
            className={`flex-1 flex items-center justify-center gap-2 py-2 px-3 sm:px-4 rounded-xl text-xs sm:text-sm font-bold transition-all cursor-pointer ${
              activeMode === "pro"
                ? "bg-[#b88e58] text-black shadow-md scale-100"
                : "text-muted-foreground hover:text-foreground"
            }`}
          >
            <Sliders className="size-4" />
            <span>প্রো ফটোকার্ড (Pro)</span>
          </button>
        </div>
      </div>

      {/* Render Active Generator */}
      {activeMode === "lite" ? (
        <AyahPhotoCardLiteGenerator
          initialSurah={surahId}
          initialAyah={ayahFrom}
          onSwitchToPro={() => handleModeChange("pro")}
        />
      ) : (
        <AyahPhotoCardGenerator
          initialSurah={surahId}
          initialAyah={ayahFrom}
          initialToAyah={ayahTo}
          onSwitchToLite={() => handleModeChange("lite")}
        />
      )}
    </div>
  );
}
