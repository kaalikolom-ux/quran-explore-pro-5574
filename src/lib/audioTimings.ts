import { get, set } from 'idb-keyval';

export type WordTiming = {
  pos: number;
  start: number;
  end: number;
};

export type AyahTiming = {
  ayah: number;
  start: number;
  end: number;
  words: WordTiming[];
};

export type SurahTimings = {
  surah: number;
  timestamps: AyahTiming[];
};

const MEMORY_CACHE = new Map<number, SurahTimings>();

/**
 * Loads audio synchronization timestamps for a surah.
 * Checks memory cache -> idb-keyval -> static asset (/data/quran/timings/${surahId}.json).
 */
export async function getSurahTimings(surahId: number): Promise<SurahTimings | null> {
  if (MEMORY_CACHE.has(surahId)) {
    return MEMORY_CACHE.get(surahId)!;
  }

  // 1. Check idb-keyval for instant offline loading
  try {
    const cached = await get<SurahTimings>(`quran_timings_${surahId}`);
    if (cached && Array.isArray(cached.timestamps)) {
      MEMORY_CACHE.set(surahId, cached);
      return cached;
    }
  } catch {}

  // 2. Fetch from local/packaged static assets
  try {
    const res = await fetch(`/data/quran/timings/${surahId}.json`);
    if (res.ok) {
      const data: SurahTimings = await res.json();
      if (data && Array.isArray(data.timestamps)) {
        MEMORY_CACHE.set(surahId, data);
        try {
          await set(`quran_timings_${surahId}`, data);
        } catch {}
        return data;
      }
    }
  } catch (err) {
    console.warn(`Failed to load audio timings for surah ${surahId}:`, err);
  }

  return null;
}

/**
 * Given full-surah audio current time in ms, finds the active Ayah and Word.
 */
export function findActiveAyahAndWord(
  timestamps: AyahTiming[],
  currentMs: number
): { ayah: number; wordPos: number | null } | null {
  if (!timestamps || timestamps.length === 0) return null;

  // 1. Find the ayah matching the current time window
  let matchedAyah: AyahTiming | null = null;
  for (let i = 0; i < timestamps.length; i++) {
    const t = timestamps[i];
    const nextT = timestamps[i + 1];
    // Ayah window extends slightly to next ayah to prevent gaps
    const windowEnd = nextT ? nextT.start : t.end + 500;
    if (currentMs >= t.start && currentMs < windowEnd) {
      matchedAyah = t;
      break;
    }
  }

  // If beyond last ayah or before first
  if (!matchedAyah) {
    if (currentMs >= timestamps[timestamps.length - 1].end) {
      matchedAyah = timestamps[timestamps.length - 1];
    } else {
      matchedAyah = timestamps[0];
    }
  }

  if (!matchedAyah) return null;

  // 2. Find the active word in the matched ayah
  let matchedWordPos: number | null = null;
  const words = matchedAyah.words || [];

  for (let j = 0; j < words.length; j++) {
    const w = words[j];
    const nextW = words[j + 1];
    // A slight lead-in and bridge to the next word ensures smooth visual highlight without flicker
    const wStart = Math.max(0, w.start - 80);
    const wEnd = nextW ? Math.max(w.end, nextW.start) : w.end + 250;

    if (currentMs >= wStart && currentMs < wEnd) {
      matchedWordPos = w.pos;
      break;
    }
  }

  return {
    ayah: matchedAyah.ayah,
    wordPos: matchedWordPos,
  };
}

/**
 * Given per-ayah audio current time in ms (where audio starts at 0ms),
 * finds the active Word position.
 */
export function findActiveWordForAyah(
  ayahTiming: AyahTiming | undefined,
  currentAyahMs: number,
  totalWordsInAyah?: number,
  ayahDurationMs?: number
): number | null {
  if (ayahTiming && ayahTiming.words && ayahTiming.words.length > 0) {
    const words = ayahTiming.words;
    const ayahBaseStart = ayahTiming.start;

    for (let j = 0; j < words.length; j++) {
      const w = words[j];
      const nextW = words[j + 1];
      const relStart = Math.max(0, w.start - ayahBaseStart - 80);
      const relEnd = nextW
        ? Math.max(w.end - ayahBaseStart, nextW.start - ayahBaseStart)
        : Math.max(relStart + 200, w.end - ayahBaseStart + 250);

      if (currentAyahMs >= relStart && currentAyahMs < relEnd) {
        return w.pos;
      }
    }
  }

  // Fallback: smooth interpolation if timing metadata is missing
  if (totalWordsInAyah && totalWordsInAyah > 0 && ayahDurationMs && ayahDurationMs > 0) {
    const progress = Math.min(1, Math.max(0, currentAyahMs / ayahDurationMs));
    return Math.min(totalWordsInAyah, Math.floor(progress * totalWordsInAyah) + 1);
  }

  return null;
}
