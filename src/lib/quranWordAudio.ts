import type { AyahTiming } from "@/lib/audioTimings";

/**
 * Client-side single-word Quran pronunciation URLs.
 * Strictly zero Cloudflare D1 SQLite queries — serves directly from public
 * CORS-enabled CDN mirrors or offline Ayah audio slices via `/data/quran/timings/*.json`.
 */
export function buildQuranWordAudioUrls(
  surah: number,
  ayah: number,
  wordPos: number
): string[] {
  const s3 = String(surah).padStart(3, "0");
  const a3 = String(ayah).padStart(3, "0");
  const w3 = String(wordPos).padStart(3, "0");
  const slug = `${s3}_${a3}_${w3}.mp3`;

  return [
    `https://verses.quran.com/wbw/${slug}`,
    `https://audio.qurancdn.com/wbw/${slug}`,
    `https://audios.quranwbw.com/words/${surah}/${slug}`,
  ];
}

export function buildEveryAyahFallbackUrl(surah: number, ayah: number): string {
  const s3 = String(surah).padStart(3, "0");
  const a3 = String(ayah).padStart(3, "0");
  return `https://everyayah.com/data/Alafasy_128kbps/${s3}${a3}.mp3`;
}

export interface PlayWordAudioOptions {
  surah: number;
  ayah: number;
  wordPos: number;
  ayahTiming?: AyahTiming;
  resolveOfflineAyahSrc?: (url: string) => Promise<string>;
  onStart?: () => void;
  onEnd?: () => void;
  onError?: (reason: string) => void;
}

/**
 * Single shared controller guaranteeing only one word clip plays at a time
 * and cleaning up object URLs / event handlers across rapid taps.
 */
export class QuranWordAudioPlayer {
  private audio: HTMLAudioElement | null = null;
  private clipMonitor: number | null = null;
  private clipTimeout: number | null = null;
  private requestSeq = 0;
  private cachedBlobUrls = new Map<string, string>();

  stop(): void {
    this.requestSeq += 1;
    this.clearTimers();

    if (this.audio) {
      this.audio.onended = null;
      this.audio.onerror = null;
      this.audio.ontimeupdate = null;
      this.audio.onplaying = null;
      this.audio.onloadedmetadata = null;
      try {
        this.audio.pause();
        this.audio.removeAttribute("src");
        this.audio.load();
      } catch {
        // Ignore teardown errors when switching sources quickly.
      }
      this.audio = null;
    }
  }

  private clearTimers(): void {
    if (typeof window !== "undefined") {
      if (this.clipMonitor !== null) {
        window.clearInterval(this.clipMonitor);
        this.clipMonitor = null;
      }
      if (this.clipTimeout !== null) {
        window.clearTimeout(this.clipTimeout);
        this.clipTimeout = null;
      }
    }
  }

  private warmBlobCache(cacheKey: string, url: string): void {
    if (typeof window === "undefined" || this.cachedBlobUrls.has(cacheKey)) return;
    // Limit in-memory object URL cache size to keep memory bounded on long reading sessions.
    if (this.cachedBlobUrls.size >= 160) {
      const oldestKey = this.cachedBlobUrls.keys().next().value;
      if (oldestKey) {
        const oldUrl = this.cachedBlobUrls.get(oldestKey);
        this.cachedBlobUrls.delete(oldestKey);
        if (oldUrl) URL.revokeObjectURL(oldUrl);
      }
    }

    fetch(url, { mode: "cors", cache: "force-cache" })
      .then((res) => (res.ok ? res.blob() : null))
      .then((blob) => {
        if (blob && blob.size > 0 && !this.cachedBlobUrls.has(cacheKey)) {
          this.cachedBlobUrls.set(cacheKey, URL.createObjectURL(blob));
        }
      })
      .catch(() => {});
  }

  async play(opts: PlayWordAudioOptions): Promise<void> {
    if (typeof window === "undefined") return;

    this.stop();
    const seq = this.requestSeq;
    const cacheKey = `${opts.surah}:${opts.ayah}:${opts.wordPos}`;
    const cdnUrls = buildQuranWordAudioUrls(opts.surah, opts.ayah, opts.wordPos);
    const cachedUrl = this.cachedBlobUrls.get(cacheKey);
    const sources = cachedUrl ? [cachedUrl, ...cdnUrls] : cdnUrls;

    const audio = new Audio();
    audio.preload = "auto";
    this.audio = audio;

    const isStale = () => seq !== this.requestSeq;

    const finishCleanly = () => {
      if (isStale()) return;
      this.clearTimers();
      opts.onEnd?.();
    };

    const tryAyahSegmentFallback = async () => {
      if (isStale()) return;
      const wordTiming = opts.ayahTiming?.words?.find((w) => w.pos === opts.wordPos);
      if (!opts.ayahTiming || !wordTiming) {
        finishCleanly();
        opts.onError?.("unavailable");
        return;
      }

      try {
        const baseUrl = buildEveryAyahFallbackUrl(opts.surah, opts.ayah);
        const ayahSrc = opts.resolveOfflineAyahSrc
          ? await opts.resolveOfflineAyahSrc(baseUrl)
          : baseUrl;
        if (isStale()) return;

        const startSec = Math.max(0, (wordTiming.start - opts.ayahTiming.start - 40) / 1000);
        const endSec = Math.max(startSec + 0.3, (wordTiming.end - opts.ayahTiming.start + 120) / 1000);
        const fallbackAudio = new Audio();
        fallbackAudio.preload = "auto";
        fallbackAudio.src = ayahSrc;
        this.audio = fallbackAudio;

        fallbackAudio.onended = finishCleanly;
        fallbackAudio.onerror = () => {
          finishCleanly();
          opts.onError?.("playback_failed");
        };

        const startClip = async () => {
          if (isStale()) return;
          fallbackAudio.currentTime = startSec;
          opts.onStart?.();
          this.clipMonitor = window.setInterval(() => {
            if (isStale()) {
              this.clearTimers();
              return;
            }
            if (fallbackAudio.currentTime >= endSec) {
              this.clearTimers();
              fallbackAudio.pause();
              finishCleanly();
            }
          }, 40);
          await fallbackAudio.play();
        };

        if (fallbackAudio.readyState >= 1) {
          await startClip();
        } else {
          fallbackAudio.onloadedmetadata = () => {
            startClip().catch(() => {
              finishCleanly();
              opts.onError?.("playback_failed");
            });
          };
          fallbackAudio.load();
        }
      } catch {
        finishCleanly();
        opts.onError?.("playback_failed");
      }
    };

    let candidateIndex = 0;
    const playFromSourceIndex = async (idx: number) => {
      if (isStale()) return;
      if (idx >= sources.length) {
        await tryAyahSegmentFallback();
        return;
      }

      const srcUrl = sources[idx];
      audio.src = srcUrl;

      audio.onplaying = () => {
        if (isStale()) return;
        if (srcUrl.startsWith("https://")) {
          this.warmBlobCache(cacheKey, srcUrl);
        }
      };

      audio.onended = finishCleanly;
      audio.onerror = () => {
        if (isStale()) return;
        candidateIndex = idx + 1;
        void playFromSourceIndex(candidateIndex);
      };

      try {
        await audio.play();
      } catch {
        if (isStale()) return;
        candidateIndex = idx + 1;
        await playFromSourceIndex(candidateIndex);
      }
    };

    opts.onStart?.();
    await playFromSourceIndex(0);
  }
}
