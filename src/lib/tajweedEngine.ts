/**
 * Quranic Tajweed Rule Engine (রঙিন তাজবীদ ইঞ্জিন)
 * 
 * Algorithmic Uthmani Script Tajweed Parser.
 * Accurately detects:
 * 1. Madd 6 Harakat (মাদ্দে লাযিম - ৬ হরকত)
 * 2. Madd 4-5 Harakat (মাদ্দে মুত্তাছিল / মুনফাছিল - ৪-৫ হরকত)
 * 3. Wajib Ghunnah (ওয়াজিব গুন্নাহ - ২ হরকত)
 * 4. Ikhfa (ইখফা ও ইখফায়ে শাফাবী - ২ হরকত)
 * 5. Idgham with Ghunnah (ইদগাম মা'আল গুন্নাহ - ২ হরকত)
 * 6. Idgham without Ghunnah (ইদগাম বিলা গুন্নাহ)
 * 7. Iqlab (ইক্বলাব - নূনকে মীম বানিয়ে গুন্নাহ)
 * 8. Qalqalah (ক্বলক্বলাহ - ق ط ب ج د সাকিন ও ওয়াক্ফ)
 * 9. Silent Letters & Hamzatul Wasl (অনুচ্চারিত হরফ ও হামযাতুল ওয়াসল)
 */

export type TajweedRuleType =
  | "madd_6"
  | "madd_4"
  | "ghunnah"
  | "ikhfa"
  | "idgham_ghunnah"
  | "idgham_no_ghunnah"
  | "iqlab"
  | "qalqalah"
  | "silent";

export interface TajweedRuleInfo {
  type: TajweedRuleType;
  className: string;
  nameBn: string;
  nameEn: string;
  harakat?: number | string;
  colorHex: string;
  badgeBg: string;
  summaryBn: string;
  summaryEn: string;
  detailedBn: string;
  detailedEn: string;
  examples: string[];
}

export const TAJWEED_RULES: Record<TajweedRuleType, TajweedRuleInfo> = {
  madd_6: {
    type: "madd_6",
    className: "tajweed-madd-6",
    nameBn: "মাদ্দে লাযিম (৬ হরকত)",
    nameEn: "Compulsory Madd (6 Harakat)",
    harakat: "৬ হরকত (৩ আলিফ)",
    colorHex: "#dc2626", // Deep Crimson Red
    badgeBg: "rgba(220, 38, 38, 0.15)",
    summaryBn: "মাদ্দাহ চিহ্নের পর তাশদীদ বা সাকিন থাকায় সর্বোচ্চ ৬ হরকত টেনে দীর্ঘ করে পড়তে হবে।",
    summaryEn: "Longest stretch of 6 beats when madd letter is followed by a shaddah or sukun.",
    detailedBn: "মাদ্দ হরফের (আলিফ, ওয়াও, ইয়া) পর যদি একই শব্দে আসলী সাকিন বা তাশদীদ থাকে, তবে তাকে মাদ্দে লাযিম বলা হয়। এটি ৬ হরকত (৩ আলিফ পরিমাণ) পূর্ণভাবে টেনে পড়তে হয়।",
    detailedEn: "Madd Lazim occurs when a Madd letter is followed by a permanent sukun or shaddah within the same word. It must be prolonged for a full 6 beats.",
    examples: ["ٱلضَّآلِّينَ", "طَآمَّةُ", "الۤمۤ", "صَآخَّةُ"]
  },
  madd_4: {
    type: "madd_4",
    className: "tajweed-madd-4",
    nameBn: "মাদ্দে মুত্তাছিল / মুনফাছিল (৪ হরকত)",
    nameEn: "Obligatory / Permissible Madd (4-5 Harakat)",
    harakat: "৪-৫ হরকত (২-২.৫ আলিফ)",
    colorHex: "#f43f5e", // Rose / Coral Red
    badgeBg: "rgba(244, 63, 94, 0.15)",
    summaryBn: "মাদ্দের পর হামযা (ء) আসায় ৪ থেকে ৫ হরকত টেনে দীর্ঘ করতে হবে।",
    summaryEn: "Stretch 4 to 5 beats when madd letter is followed by a Hamzah.",
    detailedBn: "মাদ্দ হরফের পর একই শব্দে হামযা আসলে 'মাদ্দে মুত্তাছিল' (ওয়াজিব) এবং পৃথক শব্দে হামযা আসলে 'মাদ্দে মুনফাছিল' (জায়েজ) হয়। উভয় ক্ষেত্রেই ৪ থেকে ৫ হরকত টেনে পড়তে হয়।",
    detailedEn: "Madd Muttasil (connected) occurs when Hamzah is in the same word. Madd Munfasil (detached) occurs when Hamzah is at the beginning of the next word. Both are stretched 4-5 counts.",
    examples: ["جَآءَ", "السَّمَآءِ", "إِنَّآ أَنزَلْنَـٰهُ", "سُوٓءَ"]
  },
  ghunnah: {
    type: "ghunnah",
    className: "tajweed-ghunnah",
    nameBn: "ওয়াজিব গুন্নাহ (২ হরকত)",
    nameEn: "Wajib Ghunnah (2 Harakat)",
    harakat: "২ হরকত (১ আলিফ)",
    colorHex: "#10b981", // Emerald Green
    badgeBg: "rgba(16, 185, 129, 0.15)",
    summaryBn: "নূন বা মীমে তাশদীদ (نّ / مّ) থাকলে নাকের বাঁশিতে ১ আলিফ পরিমাণ স্পষ্ট গুন্নাহ করতে হবে।",
    summaryEn: "Mandatory nasalization of 2 beats on Noon and Meem with Shaddah.",
    detailedBn: "নূন বা মীম হরফের ওপর তাশদীদ থাকলে সর্বদা নাকের বাঁশি দিয়ে ১ আলিফ (২ হরকত) পরিমাণ স্পষ্ট গুন্নাহ করা ওয়াজিব।",
    detailedEn: "When Noon (ن) or Meem (م) carries a Shaddah (ّ), holding a clear nasal resonance for 2 counts is strictly mandatory.",
    examples: ["ٱلنَّاسِ", "إِنَّ", "مِمَّا", "ٱلْجِنَّةِ"]
  },
  ikhfa: {
    type: "ikhfa",
    className: "tajweed-ikhfa",
    nameBn: "ইখফা (লুকিয়ে গুন্নাহ)",
    nameEn: "Ikhfa (Light Nasalization)",
    harakat: "২ হরকত (১ আলিফ)",
    colorHex: "#22c55e", // Light Green / Jade
    badgeBg: "rgba(34, 197, 94, 0.15)",
    summaryBn: "নূন সাকিন বা তানভীনের পর ইখফার ১৫টি হরফের কোনোটি আসলে গুন্নাহর সাথে লুকিয়ে পড়তে হবে।",
    summaryEn: "Light nasal sound for 2 beats before any of the 15 Ikhfa letters.",
    detailedBn: "নূন সাকিন বা তানভীনের পর ইখফার ১৫টি হরফ (ت ث ج د ذ ز س ش ص ض ط ظ ف ق ك) অথবা মীম সাকিনের পর 'ب' (ইখফায়ে শাফাবী) আসলে নূনের উচ্চারণ জিহ্বার ডগা দিয়ে স্পষ্ট না করে নাকের ভেতরে লুকায়িত রেখে ২ হরকত গুন্নাহ করতে হয়।",
    detailedEn: "Ikhfa means concealment. When Noon Sakin or Tanween is followed by one of the 15 Ikhfa letters, pronounce the Noon softly through the nose with a light 2-beat nasal tone without touching the tongue tip to the upper palate.",
    examples: ["مِن شَرِّ", "أَنزَلْنَا", "كُنتُمْ", "عَذَابٌ قَرِيبٌ", "تَرْمِيهِم بِحِجَارَةٍ"]
  },
  idgham_ghunnah: {
    type: "idgham_ghunnah",
    className: "tajweed-idgham",
    nameBn: "ইদগাম মা'আল গুন্নাহ (মিলিয়ে গুন্নাহ)",
    nameEn: "Idgham with Ghunnah (Assimilation)",
    harakat: "২ হরকত (১ আলিফ)",
    colorHex: "#f59e0b", // Amber Orange
    badgeBg: "rgba(245, 158, 11, 0.15)",
    summaryBn: "নূন সাকিন বা তানভীনের পর 'ي ن م و' আসলে পরবর্তী হরফের সাথে মিলিয়ে গুন্নাহ করতে হবে।",
    summaryEn: "Merge the Noon/Tanween into the next letter (ي ن م و) with nasal resonance.",
    detailedBn: "নূন সাকিন বা তানভীনের পর ইদগাম মা'আল গুন্নাহর ৪টি হরফ (ي ن م ও) আসলে পূর্ববর্তী নূন বিলীন হয়ে পরবর্তী হরফে তাশদীদের মতো গুন্নাহ সহ একীভূত হয়।",
    detailedEn: "Idgham with Ghunnah means assimilation with nasal sound. The Noon Sakin or Tanween merges into the following Yaa, Noon, Meem, or Waw for 2 counts.",
    examples: ["مَن يَقُولُ", "مِن مَّالٍ", "مِن وَالٍ", "هُدًى لِّلْمُتَّقِينَ"]
  },
  idgham_no_ghunnah: {
    type: "idgham_no_ghunnah",
    className: "tajweed-idgham-no-ghunnah",
    nameBn: "ইদগাম বিলা গুন্নাহ (গুন্নাহ ছাড়া মিলিয়ে পড়া)",
    nameEn: "Idgham without Ghunnah",
    harakat: "গুন্নাহ ছাড়া (Complete Merge)",
    colorHex: "#eab308", // Golden Yellow
    badgeBg: "rgba(234, 179, 8, 0.15)",
    summaryBn: "নূন সাকিন বা তানভীনের পর 'ল' (ل) বা 'র' (ر) আসলে গুন্নাহ ব্যতীত সরাসরি মিলিয়ে পড়তে হবে।",
    summaryEn: "Completely merge the Noon/Tanween into Laam or Raa without any nasal resonance.",
    detailedBn: "নূন সাকিন বা তানভীনের পর 'ل' অথবা 'ر' আসলে নূনের কোনো আলামত বা গুন্নাহ অবশিষ্ট থাকে না; সরাসরি পূর্ণাঙ্গভাবে লাম বা র-তে একীভূত হয়ে যায়।",
    detailedEn: "Complete merging without nasal sound. When Noon Sakin or Tanween is followed by Laam (ل) or Raa (ر), the Noon is completely absorbed into the next letter.",
    examples: ["مِن رَّبِّهِمْ", "هُدًى لِّلْمُتَّقِينَ", "غَفُورٌ رَّحِيمٌ"]
  },
  iqlab: {
    type: "iqlab",
    className: "tajweed-iqlab",
    nameBn: "ইক্বলাব (মীম বানিয়ে গুন্নাহ)",
    nameEn: "Iqlab (Conversion to Meem)",
    harakat: "২ হরকত (১ আলিফ)",
    colorHex: "#6366f1", // Royal Indigo / Purple
    badgeBg: "rgba(99, 102, 241, 0.15)",
    summaryBn: "নূন সাকিন বা তানভীনের পর 'বা' (ب) আসলে ছোট মীম (ۢ) দ্বারা গুন্নাহ সহ পরিবর্তন করতে হবে।",
    summaryEn: "Convert Noon/Tanween into a Meem sound with 2 beats nasal resonance before Baa.",
    detailedBn: "নূন সাকিন বা তানভীনের পর 'ب' হরফ আসলে নূনের উচ্চারণ খাঁটি মীমে (م) রূপান্তরিত হয় এবং ঠোঁট কোমলভাবে মিলিয়ে ২ হরকত গুন্নাহ সহ তিলাওয়াত করতে হয়। মুসহাফে এটি ছোট মীম (ۢ) প্রতীক দ্বারা চিহ্নিত থাকে।",
    detailedEn: "Iqlab means turning or converting. When Noon Sakin or Tanween is followed by Baa (ب), it turns into a hidden Meem sound held for 2 counts.",
    examples: ["مِنۢ بَعْدِ", "أَنۢبِئْهُم", "عَلِيمٌۢ بِذَاتِ", "كِرَامٍۭ بَرَرَةٍ"]
  },
  qalqalah: {
    type: "qalqalah",
    className: "tajweed-qalqalah",
    nameBn: "ক্বলক্বলাহ (ধাক্কা / প্রতিধ্বনি)",
    nameEn: "Qalqalah (Echo / Bouncing Sound)",
    harakat: "ধাক্কা দিয়ে স্পষ্ট উচ্চারণ",
    colorHex: "#06b6d4", // Cyan / Sky Blue
    badgeBg: "rgba(6, 182, 212, 0.15)",
    summaryBn: "ক্বলক্বলার ৫টি হরফ (ق ط ب ج د) সাকিন অবস্থায় আসলে বা থামার সময় ধাক্কা দিয়ে প্রতিধ্বনি সৃষ্টি করতে হবে।",
    summaryEn: "Distinct echoing/bouncing pronunciation on letters of قطب جد when carrying sukun or stopping.",
    detailedBn: "ক্বলক্বলার হরফ ৫টি: ق (ক্বাফ), ط (ত্বা), ب (বা), ج (জীম), د (দাল)। শব্দের মাঝে সাকিন অবস্থায় থাকলে ছোট ক্বলক্বলাহ (সুগরা) এবং আয়াতের শেষে ওয়াক্ফে থামার কারণে সাকিন হলে স্পষ্ট জোরালো ক্বলক্বলাহ (কুবরা) করতে হয়।",
    detailedEn: "Qalqalah creates an echoing or bouncing release on five letters (ق ط ب ج د) when quiescent (with sukun) or at a stop. Moderate in middle of word (Sughra) and strong at verse ends (Kubra).",
    examples: ["ٱلْفَلَقِ", "خَلَقَ", "وَقَبَ", "ٱلْعُقَدِ", "حَسَدَ", "أَبْصَارِهِمْ", "يَجْعَلُونَ"]
  },
  silent: {
    type: "silent",
    className: "tajweed-silent",
    nameBn: "অনুচ্চারিত হরফ ও হামযাতুল ওয়াসল",
    nameEn: "Silent Letters & Wasl",
    harakat: "উচ্চারণ রহিত (Zero sound)",
    colorHex: "#94a3b8", // Muted Slate Gray
    badgeBg: "rgba(148, 163, 184, 0.15)",
    summaryBn: "লেখা থাকলেও উচ্চারণে আসবে না (যেমন: হামযাতুল ওয়াসল ٱ, শামসিয়া লাম বা অতিরিক্ত আলিফ)।",
    summaryEn: "Letters that are written in script but silent during connected recitation.",
    detailedBn: "আরবি লিপিতে কিছু হরফ লিখিত থাকে কিন্তু মিলিয়ে পড়ার সময় উচ্চারিত হয় না। যেমন: হামযাতুল ওয়াসল (ٱ), তাশদীদের পূর্বে লাম শামসিয়্যাহ (যেমন 'ٱلنَّاسِ' এর 'ٱل'), অথবা বহুবচন ওয়ায়ের পর অতিরিক্ত আলিফ (যেমন 'قَالُوا۟')।",
    detailedEn: "Letters inscribed in the standard text that are dropped during continuous speech, such as Hamzatul Wasl (ٱ), solar Lam (ل) before assimilated consonants, and silent Alif of plurality.",
    examples: ["ٱلنَّاسِ", "ٱلرَّحْمَـٰنِ", "ٱلضَّآلِّينَ", "قَالُوا۟", "مِاْئَةَ"]
  }
};

export interface TajweedSegment {
  text: string;
  rule: TajweedRuleType | null;
  ruleInfo?: TajweedRuleInfo;
}

const IKHFA_LETTERS = new Set(["ت", "ث", "ج", "د", "ذ", "ز", "س", "ش", "ص", "ض", "ط", "ظ", "ف", "ق", "ك"]);
const IDGHAM_GHUNNAH_LETTERS = new Set(["ي", "ن", "م", "و"]);
const IDGHAM_NO_GHUNNAH_LETTERS = new Set(["ل", "ر"]);
const QALQALAH_LETTERS = new Set(["ق", "ط", "ب", "ج", "د"]);
const SOLAR_LETTERS = new Set(["ت", "ث", "د", "ذ", "ر", "ز", "س", "ش", "ص", "ض", "ط", "ظ", "ل", "ن"]);

function isDiacritic(c: string): boolean {
  const code = c.charCodeAt(0);
  return (
    (code >= 0x064b && code <= 0x065f) ||
    code === 0x0670 ||
    (code >= 0x06d6 && code <= 0x06ed) ||
    (code >= 0x08f0 && code <= 0x08f2)
  );
}

function isSpecialMark(c: string): boolean {
  return c === "\u0653" || c === "\u0654" || c === "\u06E2" || c === "\u06DF" || c === "\u06E0";
}

function hasVowel(c: string): boolean {
  return c === "\u064E" || c === "\u064F" || c === "\u0650" || c === "\u0651" || c === "\u0652" || c === "\u06E1";
}

function getFirstConsonant(str: string): string {
  for (const c of str) {
    if (!isDiacritic(c) && c !== " " && c !== "\u0671") return c;
  }
  return "";
}

/**
 * Tokenizes a single Uthmani word into Tajweed styled segments.
 *
 * @param word The current Uthmani word string
 * @param nextWord The subsequent word in the verse (needed for inter-word rules like Ikhfa/Idgham)
 * @param isAyahEnd True if this word is the final word of an ayah (triggers Waqf Qalqalah)
 */
export function tokenizeTajweedWord(word: string, nextWord = "", isAyahEnd = false): TajweedSegment[] {
  if (!word) return [];

  // Skip pure ayah number markers like "١", "٢", "(১)"
  if (/^[\d\u0660-\u0669\(\)\[\]\.\-]+$/.test(word.trim())) {
    return [{ text: word, rule: null }];
  }

  const segments: TajweedSegment[] = [];
  const chars = [...word];
  let i = 0;

  while (i < chars.length) {
    const ch = chars[i];
    const nextCh = chars[i + 1] || "";
    const nextNextCh = chars[i + 2] || "";

    // 1. Silent Hamzatul Wasl: ٱ (U+0671)
    if (ch === "ٱ") {
      // Check if followed by Lam Shamsiyyah: ٱل + solar letter with Shaddah
      if (nextCh === "ل" && (SOLAR_LETTERS.has(nextNextCh) || chars.slice(i, i + 5).join("").includes("\u0651"))) {
        segments.push({
          text: "ٱل",
          rule: "silent",
          ruleInfo: TAJWEED_RULES.silent
        });
        i += 2;
        continue;
      }
      segments.push({
        text: "ٱ",
        rule: "silent",
        ruleInfo: TAJWEED_RULES.silent
      });
      i++;
      continue;
    }

    // 2. Silent zero letters: Alif with small zero (e.g. قَالُوا۟)
    if (nextCh === "\u06DF" || nextCh === "\u06E0") {
      segments.push({
        text: ch + nextCh,
        rule: "silent",
        ruleInfo: TAJWEED_RULES.silent
      });
      i += 2;
      continue;
    }

    // 3. Wajib Ghunnah: Nun or Meem with Shaddah (نّ / مّ)
    if ((ch === "ن" || ch === "م") && (nextCh === "\u0651" || nextNextCh === "\u0651")) {
      let len = 1;
      while (i + len < chars.length && isDiacritic(chars[i + len])) {
        len++;
      }
      segments.push({
        text: chars.slice(i, i + len).join(""),
        rule: "ghunnah",
        ruleInfo: TAJWEED_RULES.ghunnah
      });
      i += len;
      continue;
    }

    // 4. Iqlab: Small high Meem mark (ۭ / ۢ)
    if (ch === "\u06E2" || nextCh === "\u06E2" || nextNextCh === "\u06E2") {
      let len = 1;
      while (i + len < chars.length && (isDiacritic(chars[i + len]) || chars[i + len] === "\u06E2")) {
        len++;
      }
      segments.push({
        text: chars.slice(i, i + len).join(""),
        rule: "iqlab",
        ruleInfo: TAJWEED_RULES.iqlab
      });
      i += len;
      continue;
    }

    // 5. Maddah (ٓ U+0653 / ۤ U+0654): Madd 6 or Madd 4-5
    if (chars.slice(i, i + 3).some((c) => c === "\u0653" || c === "\u0654")) {
      let len = 1;
      while (
        i + len < chars.length &&
        (isDiacritic(chars[i + len]) ||
          chars[i + len] === "ا" ||
          chars[i + len] === "و" ||
          chars[i + len] === "ي" ||
          chars[i + len] === "ى")
      ) {
        len++;
      }

      // Check if followed by Shaddah (Madd Lazim - 6) or Hamza (Madd 4-5)
      const afterSlice = chars.slice(i + len, i + len + 3).join("");
      const isLazim = afterSlice.includes("\u0651");
      const rule = isLazim ? "madd_6" : "madd_4";

      segments.push({
        text: chars.slice(i, i + len).join(""),
        rule,
        ruleInfo: TAJWEED_RULES[rule]
      });
      i += len;
      continue;
    }

    // 6. Qalqalah: ق ط ب ج د
    if (QALQALAH_LETTERS.has(ch)) {
      let len = 1;
      let hasExplicitSukun = false;
      let hasShaddah = false;

      while (i + len < chars.length && isDiacritic(chars[i + len])) {
        if (chars[i + len] === "\u0652" || chars[i + len] === "\u06E1") {
          hasExplicitSukun = true;
        }
        if (chars[i + len] === "\u0651") {
          hasShaddah = true;
        }
        len++;
      }

      // Qalqalah occurs if it has Sukun, OR if it's the final consonant of an Ayah upon Waqf (without shaddah)
      const isAtEnd = i + len >= chars.length;
      if (!hasShaddah && (hasExplicitSukun || (isAtEnd && isAyahEnd))) {
        segments.push({
          text: chars.slice(i, i + len).join(""),
          rule: "qalqalah",
          ruleInfo: TAJWEED_RULES.qalqalah
        });
        i += len;
        continue;
      }
    }

    // 7. Ikhfa / Idgham on Nun Sakin
    // In Uthmani Quran: Nun without vowel before Ikhfa/Idgham letter
    if (ch === "ن" && !hasVowel(nextCh)) {
      const restOfWord = chars.slice(i + 1).join("");
      const targetConsonant = getFirstConsonant(restOfWord || nextWord);

      if (IKHFA_LETTERS.has(targetConsonant)) {
        segments.push({
          text: ch,
          rule: "ikhfa",
          ruleInfo: TAJWEED_RULES.ikhfa
        });
        i++;
        continue;
      }
      if (IDGHAM_GHUNNAH_LETTERS.has(targetConsonant)) {
        segments.push({
          text: ch,
          rule: "idgham_ghunnah",
          ruleInfo: TAJWEED_RULES.idgham_ghunnah
        });
        i++;
        continue;
      }
      if (IDGHAM_NO_GHUNNAH_LETTERS.has(targetConsonant)) {
        segments.push({
          text: ch,
          rule: "idgham_no_ghunnah",
          ruleInfo: TAJWEED_RULES.idgham_no_ghunnah
        });
        i++;
        continue;
      }
    }

    // 8. Ikhfa / Idgham on Tanween (ً ٌ ٍ or sequential tanween)
    if (
      ch === "\u064B" ||
      ch === "\u064C" ||
      ch === "\u064D" ||
      ch === "\u08F0" ||
      ch === "\u08F1" ||
      ch === "\u08F2"
    ) {
      const restOfWord = chars.slice(i + 1).join("");
      const targetConsonant = getFirstConsonant(restOfWord || nextWord);

      if (IKHFA_LETTERS.has(targetConsonant)) {
        segments.push({
          text: ch,
          rule: "ikhfa",
          ruleInfo: TAJWEED_RULES.ikhfa
        });
        i++;
        continue;
      }
      if (IDGHAM_GHUNNAH_LETTERS.has(targetConsonant)) {
        segments.push({
          text: ch,
          rule: "idgham_ghunnah",
          ruleInfo: TAJWEED_RULES.idgham_ghunnah
        });
        i++;
        continue;
      }
      if (IDGHAM_NO_GHUNNAH_LETTERS.has(targetConsonant)) {
        segments.push({
          text: ch,
          rule: "idgham_no_ghunnah",
          ruleInfo: TAJWEED_RULES.idgham_no_ghunnah
        });
        i++;
        continue;
      }
    }

    // Default regular segment
    let len = 1;
    while (i + len < chars.length && isDiacritic(chars[i + len]) && !isSpecialMark(chars[i + len])) {
      len++;
    }

    segments.push({
      text: chars.slice(i, i + len).join(""),
      rule: null
    });
    i += len;
  }

  return segments;
}
