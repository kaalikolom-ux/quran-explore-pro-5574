// src/components/ArticleAudioPlayer.tsx
import React, { useState, useEffect, useRef, useMemo, useCallback } from "react";
import { 
  Play, 
  Pause, 
  RotateCcw, 
  Volume2, 
  VolumeX, 
  Headphones, 
  FastForward, 
  Rewind,
  Sparkles,
  Gauge
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { extractReadableArticleChunks } from "@/lib/articleAudioParser";

interface ArticleAudioPlayerProps {
  title?: string | null;
  excerpt?: string | null;
  content?: string | null;
  lang?: "bn" | "en";
  className?: string;
}

export const ArticleAudioPlayer: React.FC<ArticleAudioPlayerProps> = ({
  title,
  excerpt,
  content,
  lang = "bn",
  className = "",
}) => {
  const [isSupported, setIsSupported] = useState<boolean>(true);
  const [isPlaying, setIsPlaying] = useState<boolean>(false);
  const [isPaused, setIsPaused] = useState<boolean>(false);
  const [currentIndex, setCurrentIndex] = useState<number>(0);
  const [playbackRate, setPlaybackRate] = useState<number>(1);
  const [voices, setVoices] = useState<SpeechSynthesisVoice[]>([]);
  const [selectedVoice, setSelectedVoice] = useState<SpeechSynthesisVoice | null>(null);

  const utteranceRef = useRef<SpeechSynthesisUtterance | null>(null);
  const isPlayingRef = useRef<boolean>(false);
  const currentIndexRef = useRef<number>(0);
  const playbackRateRef = useRef<number>(1);

  // Sync refs for event listeners
  isPlayingRef.current = isPlaying;
  currentIndexRef.current = currentIndex;
  playbackRateRef.current = playbackRate;

  // 1. Extract clean reading chunks
  const chunks = useMemo(() => {
    return extractReadableArticleChunks(title, excerpt, content, lang);
  }, [title, excerpt, content, lang]);

  // 2. Initialize Voices & SpeechSynthesis
  useEffect(() => {
    if (typeof window === "undefined" || !("speechSynthesis" in window)) {
      setIsSupported(false);
      return;
    }

    const synth = window.speechSynthesis;

    const updateVoices = () => {
      const available = synth.getVoices() || [];
      setVoices(available);

      if (available.length > 0) {
        if (lang === "bn") {
          // Look for Bengali voice (Bangladesh or India, Google or Microsoft)
          const bnVoice = available.find(
            (v) => v.lang.toLowerCase().startsWith("bn") || v.name.toLowerCase().includes("bangla") || v.name.toLowerCase().includes("bengali")
          );
          setSelectedVoice(bnVoice || null);
        } else {
          // English voice
          const enVoice = available.find(
            (v) => v.lang.toLowerCase().startsWith("en")
          );
          setSelectedVoice(enVoice || null);
        }
      }
    };

    updateVoices();
    if (synth.onvoiceschanged !== undefined) {
      synth.onvoiceschanged = updateVoices;
    }

    // Cleanup on unmount or navigation
    return () => {
      try {
        synth.cancel();
      } catch (e) {}
    };
  }, [lang]);

  // Stop playback when article changes
  useEffect(() => {
    if (typeof window !== "undefined" && "speechSynthesis" in window) {
      window.speechSynthesis.cancel();
    }
    setIsPlaying(false);
    setIsPaused(false);
    setCurrentIndex(0);
  }, [title, content]);

  // 3. Play a specific chunk by index
  const playChunk = useCallback((index: number) => {
    if (typeof window === "undefined" || !("speechSynthesis" in window)) return;
    const synth = window.speechSynthesis;

    if (index >= chunks.length) {
      // Completed reading the entire article
      synth.cancel();
      setIsPlaying(false);
      setIsPaused(false);
      setCurrentIndex(0);
      return;
    }

    synth.cancel();

    const textToSpeak = chunks[index];
    if (!textToSpeak || !textToSpeak.trim()) {
      playChunk(index + 1);
      return;
    }

    const utterance = new SpeechSynthesisUtterance(textToSpeak);
    utteranceRef.current = utterance;

    // Apply voice if available
    if (selectedVoice) {
      utterance.voice = selectedVoice;
      utterance.lang = selectedVoice.lang;
    } else {
      utterance.lang = lang === "en" ? "en-US" : "bn-BD";
    }

    utterance.rate = playbackRateRef.current;
    utterance.pitch = 1;

    utterance.onend = () => {
      if (isPlayingRef.current) {
        const nextIdx = index + 1;
        setCurrentIndex(nextIdx);
        playChunk(nextIdx);
      }
    };

    utterance.onerror = (e) => {
      // Ignore user-initiated cancellation
      if (e.error === "canceled" || e.error === "interrupted") {
        return;
      }
      console.warn("SpeechSynthesis error:", e);
      if (isPlayingRef.current && index + 1 < chunks.length) {
        const nextIdx = index + 1;
        setCurrentIndex(nextIdx);
        playChunk(nextIdx);
      } else {
        setIsPlaying(false);
        setIsPaused(false);
      }
    };

    synth.speak(utterance);
    setCurrentIndex(index);
    setIsPlaying(true);
    setIsPaused(false);
  }, [chunks, selectedVoice, lang]);

  // 4. Play / Pause Toggle
  const handleTogglePlay = () => {
    if (typeof window === "undefined" || !("speechSynthesis" in window)) return;
    const synth = window.speechSynthesis;

    if (isPlaying) {
      // Pause
      synth.pause();
      setIsPlaying(false);
      setIsPaused(true);
    } else if (isPaused) {
      // Resume
      synth.resume();
      setIsPlaying(true);
      setIsPaused(false);
    } else {
      // Start from beginning or current index
      playChunk(currentIndex);
    }
  };

  // 5. Reset / Stop
  const handleReset = () => {
    if (typeof window !== "undefined" && "speechSynthesis" in window) {
      window.speechSynthesis.cancel();
    }
    setIsPlaying(false);
    setIsPaused(false);
    setCurrentIndex(0);
  };

  // 6. Skip Forward / Backward
  const handleSkipNext = () => {
    if (currentIndex + 1 < chunks.length) {
      const nextIdx = currentIndex + 1;
      setCurrentIndex(nextIdx);
      if (isPlaying) {
        playChunk(nextIdx);
      }
    }
  };

  const handleSkipPrev = () => {
    if (currentIndex > 0) {
      const prevIdx = currentIndex - 1;
      setCurrentIndex(prevIdx);
      if (isPlaying) {
        playChunk(prevIdx);
      }
    }
  };

  // 7. Cycle Playback Rate: 0.8x -> 1.0x -> 1.25x -> 1.5x
  const handleCycleRate = () => {
    const rates = [0.8, 1.0, 1.25, 1.5];
    const currentRateIdx = rates.indexOf(playbackRate);
    const nextRate = rates[(currentRateIdx + 1) % rates.length];
    setPlaybackRate(nextRate);

    // If currently playing, restart current chunk with new rate
    if (isPlaying) {
      playbackRateRef.current = nextRate;
      playChunk(currentIndex);
    }
  };

  if (!isSupported || chunks.length === 0) {
    return null;
  }

  const progressPercent = chunks.length > 0 
    ? Math.min(100, Math.round(((currentIndex + (isPlaying ? 0.5 : 0)) / chunks.length) * 100))
    : 0;

  const currentSnippet = chunks[currentIndex] || "";

  return (
    <div
      className={`my-6 rounded-2xl border border-primary/20 bg-gradient-to-r from-primary/10 via-card to-background p-4 sm:p-5 shadow-xs transition-all ${className}`}
    >
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        {/* Left: Player Header & State */}
        <div className="flex items-center gap-3">
          <div className="relative flex items-center justify-center size-10 rounded-xl bg-primary/15 text-primary shadow-xs">
            {isPlaying ? (
              <Volume2 className="size-5 animate-pulse" />
            ) : (
              <Headphones className="size-5" />
            )}
            {/* Equalizer animation when playing */}
            {isPlaying && (
              <span className="absolute -top-1 -right-1 flex h-2.5 w-2.5">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-primary"></span>
              </span>
            )}
          </div>

          <div>
            <div className="flex items-center gap-2">
              <span className="text-sm font-bold text-foreground font-sans">
                {lang === "en" ? "Listen to Article" : "নিবন্ধটি শুনুন"}
              </span>
              <span className="inline-flex items-center gap-1 rounded-full bg-primary/15 px-2 py-0.5 text-[10px] font-semibold text-primary">
                <Sparkles className="size-2.5" />
                {lang === "en" ? "Free AI Voice" : "ফ্রি AI রিডার"}
              </span>
            </div>
            <p className="text-xs text-muted-foreground mt-0.5 font-sans">
              {isPlaying
                ? lang === "en"
                  ? `Reading section ${currentIndex + 1} of ${chunks.length}`
                  : `পড়া হচ্ছে: অনুচ্ছেদ ${currentIndex + 1} / ${chunks.length}`
                : isPaused
                ? lang === "en"
                  ? "Paused"
                  : "বিরতিতে রয়েছে"
                : lang === "en"
                ? "Click play to listen aloud with browser voice"
                : "পড়তে না চাইলে প্লে বাটন চাপুন, AI পড়ে শোনাবে"}
            </p>
          </div>
        </div>

        {/* Right: Controls Bar */}
        <div className="flex items-center gap-2 self-start sm:self-auto">
          {/* Previous sentence */}
          <Button
            type="button"
            variant="ghost"
            size="icon"
            onClick={handleSkipPrev}
            disabled={currentIndex === 0}
            className="size-8 rounded-lg hover:bg-primary/10 text-muted-foreground hover:text-foreground cursor-pointer disabled:opacity-40"
            title={lang === "en" ? "Previous Section" : "পূর্ববর্তী অনুচ্ছেদ"}
          >
            <Rewind className="size-4" />
          </Button>

          {/* Main Play / Pause Button */}
          <Button
            type="button"
            size="sm"
            onClick={handleTogglePlay}
            className={`h-9 px-4 rounded-xl font-medium text-xs gap-1.5 shadow-xs cursor-pointer transition-all active:scale-95 ${
              isPlaying
                ? "bg-amber-600 hover:bg-amber-700 text-white"
                : "bg-primary hover:bg-primary/90 text-primary-foreground"
            }`}
          >
            {isPlaying ? (
              <>
                <Pause className="size-3.5 fill-current" />
                <span>{lang === "en" ? "Pause" : "থামান"}</span>
              </>
            ) : isPaused ? (
              <>
                <Play className="size-3.5 fill-current" />
                <span>{lang === "en" ? "Resume" : "চালান"}</span>
              </>
            ) : (
              <>
                <Play className="size-3.5 fill-current" />
                <span>{lang === "en" ? "Play Audio" : "শুনুন"}</span>
              </>
            )}
          </Button>

          {/* Next sentence */}
          <Button
            type="button"
            variant="ghost"
            size="icon"
            onClick={handleSkipNext}
            disabled={currentIndex >= chunks.length - 1}
            className="size-8 rounded-lg hover:bg-primary/10 text-muted-foreground hover:text-foreground cursor-pointer disabled:opacity-40"
            title={lang === "en" ? "Next Section" : "পরবর্তী অনুচ্ছেদ"}
          >
            <FastForward className="size-4" />
          </Button>

          {/* Speed Toggle */}
          <Button
            type="button"
            variant="outline"
            size="sm"
            onClick={handleCycleRate}
            className="h-8 px-2.5 rounded-lg text-xs font-mono font-semibold border-border hover:bg-primary/10 hover:border-primary/40 text-foreground cursor-pointer"
            title={lang === "en" ? "Playback Speed" : "পড়ার গতি পরিবর্তন করুন"}
          >
            <Gauge className="size-3 mr-1 text-primary" />
            <span>{playbackRate}x</span>
          </Button>

          {/* Reset / Stop */}
          {(isPlaying || isPaused || currentIndex > 0) && (
            <Button
              type="button"
              variant="ghost"
              size="icon"
              onClick={handleReset}
              className="size-8 rounded-lg text-muted-foreground hover:text-destructive hover:bg-destructive/10 cursor-pointer"
              title={lang === "en" ? "Stop & Reset" : "থামিয়ে প্রথম থেকে শুরু করুন"}
            >
              <RotateCcw className="size-3.5" />
            </Button>
          )}
        </div>
      </div>

      {/* Progress Bar & Subtitle Snippet */}
      {(isPlaying || isPaused || currentIndex > 0) && (
        <div className="mt-3.5 pt-3 border-t border-border/50 space-y-2">
          {/* Linear Progress Indicator */}
          <div className="w-full bg-muted/60 rounded-full h-1.5 overflow-hidden">
            <div
              className="bg-primary h-full transition-all duration-300 rounded-full"
              style={{ width: `${progressPercent}%` }}
            />
          </div>

          {/* Real-time sentence display */}
          {currentSnippet && (
            <div className="text-xs text-foreground/80 font-serif line-clamp-2 italic bg-background/60 p-2 rounded-lg border border-border/40">
              <span className="text-primary font-bold mr-1.5">“</span>
              {currentSnippet}
              <span className="text-primary font-bold ml-1.5">”</span>
            </div>
          )}
        </div>
      )}
    </div>
  );
};
