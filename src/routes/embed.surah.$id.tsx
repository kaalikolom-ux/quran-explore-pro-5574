import { createFileRoute } from "@tanstack/react-router";
import { useQuery } from "@tanstack/react-query";
import { useState, useRef, useEffect, useMemo } from "react";
import { Play, Pause, ExternalLink, Sparkles } from "lucide-react";
import { ALL_SURAHS_DATABASE } from "@/lib/quranSearchEngine";
import { SURAH_META_MAP } from "@/lib/surahMeta";
import { localNumber } from "@/lib/quran";

type EmbedSearch = {
  ayah?: number;
  theme?: "sepia" | "dark";
  wbw?: boolean;
  audio?: boolean;
};

export const Route = createFileRoute("/embed/surah/$id")({
  validateSearch: (search: Record<string, unknown>): EmbedSearch => {
    return {
      ayah: search.ayah ? Math.max(1, Number(search.ayah)) : 1,
      theme: (search.theme as "sepia" | "dark") || "sepia",
      wbw: search.wbw !== undefined ? search.wbw === true || search.wbw === "true" || search.wbw === "1" : true,
      audio: search.audio !== undefined ? search.audio === true || search.audio === "true" || search.audio === "1" : true,
    };
  },
  head: ({ params, search }) => {
    const sId = Number(params.id) || 1;
    const surahMeta = SURAH_META_MAP[sId] || SURAH_META_MAP[1];
    const ayahNum = search.ayah || 1;
    return {
      meta: [
        { title: `সুরা ${surahMeta.name_bn} — আয়াত ${ayahNum} | কুরআন অন্বেষা` },
        { name: "description", content: `পবিত্র কুরআন অন্বেষা থেকে সুরা ${surahMeta.name_bn}-এর ${ayahNum} নং আয়াতের শব্দে শব্দে বাংলা অর্থ ও প্রামাণ্য অনুবাদ।` },
        { name: "robots", content: "index, follow" },
      ],
      links: [
        { rel: "canonical", href: `https://www.quraan.bd/surah/${sId}?ayah=${ayahNum}` },
      ],
    };
  },
  component: EmbedSurahPage,
});

function EmbedSurahPage() {
  const { id } = Route.useParams();
  const search = Route.useSearch();
  const surahId = Number(id) || 1;
  const targetAyahNum = search.ayah || 1;
  const theme = search.theme || "sepia";
  const showWbw = search.wbw ?? true;
  const showAudio = search.audio ?? true;

  const surahMeta = useMemo(() => {
    return ALL_SURAHS_DATABASE.find((s) => s.id === surahId) || ALL_SURAHS_DATABASE[0];
  }, [surahId]);

  const { data: surahData, isLoading, isError } = useQuery({
    queryKey: ["embed-surah", surahId],
    queryFn: async () => {
      const res = await fetch(`/data/quran/surahs/${surahId}.json`);
      if (!res.ok) throw new Error("Surah not found");
      return res.json();
    },
    staleTime: 1000 * 60 * 60,
  });

  const ayah = useMemo(() => {
    if (!surahData?.ayahs) return null;
    return surahData.ayahs.find((a: any) => a.ayah === targetAyahNum) || surahData.ayahs[0];
  }, [surahData, targetAyahNum]);

  const [isPlaying, setIsPlaying] = useState(false);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  useEffect(() => {
    return () => {
      if (audioRef.current) {
        audioRef.current.pause();
        audioRef.current = null;
      }
    };
  }, []);

  const toggleAudio = () => {
    if (isPlaying && audioRef.current) {
      audioRef.current.pause();
      setIsPlaying(false);
      return;
    }

    const sStr = String(surahId).padStart(3, "0");
    const aStr = String(ayah?.ayah || targetAyahNum).padStart(3, "0");
    const audioUrl = `https://everyayah.com/data/Alafasy_128kbps/${sStr}${aStr}.mp3`;

    if (!audioRef.current) {
      audioRef.current = new Audio(audioUrl);
      audioRef.current.onended = () => setIsPlaying(false);
      audioRef.current.onerror = () => setIsPlaying(false);
    } else {
      audioRef.current.src = audioUrl;
    }

    audioRef.current.play()
      .then(() => setIsPlaying(true))
      .catch(() => setIsPlaying(false));
  };

  const themeClass =
    theme === "sepia"
      ? "theme-sepia bg-[#e0ceba] text-[#17201c] border-[#5c4328]/28"
      : "dark bg-[#26292e] text-[#e0ceba] border-[#e0ceba]/25";

  if (isLoading) {
    return (
      <div className={`p-4 rounded-xl border flex items-center justify-center min-h-[160px] ${themeClass}`}>
        <div className="flex items-center gap-2 text-xs text-muted-foreground animate-pulse">
          <Sparkles className="size-4 animate-spin" />
          <span>আয়াত লোড হচ্ছে...</span>
        </div>
      </div>
    );
  }

  if (isError || !ayah) {
    return (
      <div className={`p-4 rounded-xl border text-center ${themeClass}`}>
        <p className="text-xs text-red-500">সুরা বা আয়াত লোড করা সম্ভব হয়নি।</p>
      </div>
    );
  }

  const surahUrl = `https://www.quraan.bd/surah/${surahId}?ayah=${ayah.ayah}`;

  return (
    <div className={`w-full max-w-2xl mx-auto rounded-xl border p-4 sm:p-5 shadow-sm font-sans select-none transition-colors ${themeClass}`}>
      {/* হেডার */}
      <div className="flex items-center justify-between border-b border-border/40 pb-3 mb-3">
        <div className="flex items-center gap-2.5">
          <span className="flex size-7 sm:size-8 items-center justify-center rounded-lg bg-primary/10 text-primary text-xs sm:text-sm font-bold">
            {localNumber(surahMeta.id, "bn")}
          </span>
          <div>
            <div className="flex items-center gap-1.5 flex-wrap">
              <span className="text-xs sm:text-sm font-bold text-foreground">
                সুরা {surahMeta.name_bn}
              </span>
              <span className="text-[11px] text-muted-foreground font-normal">
                ({surahMeta.meaning_bn})
              </span>
            </div>
            <p className="text-[10px] sm:text-[11px] text-muted-foreground">
              আয়াত {localNumber(ayah.ayah, "bn")} • {surahMeta.type === "Meccan" ? "মাক্কী" : "মাদানী"}
            </p>
          </div>
        </div>

        <div className="text-right">
          <span className="arabic text-base sm:text-lg font-serif text-primary select-none">
            {surahMeta.name_arabic}
          </span>
        </div>
      </div>

      {/* আরবী টেক্সট (শব্দে শব্দে অর্থসহ) */}
      <div className="my-3">
        {showWbw && Array.isArray(ayah.words) && ayah.words.length > 0 ? (
          <div dir="rtl" className="w-full flex flex-wrap gap-1.5 sm:gap-2 justify-start my-2">
            {ayah.words.map((w: any, idx: number) => {
              const isMarker =
                w.grammar_bn === "মার্কার" ||
                w.char_type_name === "end" ||
                /^[\u0660-\u0669\d]+$/.test((w.text_uthmani || "").trim());

              if (isMarker) {
                return (
                  <div
                    key={idx}
                    className="flex flex-col items-center justify-center p-1 self-center select-none"
                    title={`আয়াত ${ayah.ayah} সমাপ্তি`}
                  >
                    <span className="inline-flex items-center justify-center min-w-7 h-7 px-1 rounded-full border border-primary/50 bg-primary/10 text-primary font-bold text-xs font-arabic">
                      ۝{w.text_uthmani}
                    </span>
                  </div>
                );
              }

              return (
                <div
                  key={idx}
                  className="flex flex-col items-center bg-card/40 hover:bg-card border border-border/40 rounded-lg px-2 py-1.5 min-w-[46px] transition-colors"
                >
                  <span className="arabic text-lg sm:text-xl leading-relaxed text-foreground select-text font-serif">
                    {w.text_uthmani}
                  </span>
                  <span className="text-[10px] text-primary/90 mt-0.5 text-center leading-tight">
                    {w.translation_bn}
                  </span>
                </div>
              );
            })}
          </div>
        ) : (
          <p
            dir="rtl"
            className="arabic text-xl sm:text-2xl text-right leading-loose text-foreground select-text font-serif my-2"
          >
            {ayah.words?.map((w: any) => w.text_uthmani).join(" ") || ayah.text_arabic}
          </p>
        )}
      </div>

      {/* বাংলা অনুবাদ */}
      <div className="border-l-2 border-primary/60 pl-3 my-3">
        <p className="text-xs sm:text-sm leading-relaxed text-foreground/90 select-text">
          {ayah.translation_bn}
        </p>
      </div>

      {/* ফুটার ও ব্যাকলিংক অ্যাট্রিবিউশন */}
      <div className="mt-4 pt-3 border-t border-border/40 flex items-center justify-between gap-2 flex-wrap">
        <div className="flex items-center gap-2">
          {showAudio && (
            <button
              type="button"
              onClick={toggleAudio}
              className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md text-[11px] font-medium bg-primary/10 hover:bg-primary/20 text-primary transition-colors cursor-pointer"
              title={isPlaying ? "তেলাওয়াত থামান" : "তেলাওয়াত শুনুন"}
            >
              {isPlaying ? <Pause className="size-3.5 fill-current" /> : <Play className="size-3.5 fill-current" />}
              <span>{isPlaying ? "থামান" : "শুনুন"}</span>
            </button>
          )}
        </div>

        {/* অথরিটেটিভ ব্যাকলিংক (Dofollow SEO Link) */}
        <a
          href={surahUrl}
          target="_blank"
          rel="noopener"
          className="inline-flex items-center gap-1 text-[11px] font-semibold text-primary hover:underline transition-colors"
          title="পবিত্র কুরআন অন্বেষায় সম্পূর্ণ সুরা ও তাফসির পড়ুন"
        >
          <span>পবিত্র কুরআন অন্বেষা (Quran Explorer)</span>
          <ExternalLink className="size-3" />
        </a>
      </div>
    </div>
  );
}
