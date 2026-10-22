// src/lib/wordMeaningHelper.ts
// Intelligent multi-mode word-by-word translation & dynamic lexicon engine

export type WordByWordMode = "conventional" | "modern" | "scientific";

export interface ResolvedWordMeaning {
  text: string;
  isCustom: boolean;
  mode: WordByWordMode;
  source: "word_direct" | "extracted_ayah" | "lexicon_map" | "root_map" | "conventional_cleaned" | "conventional_fallback";
}

export interface DynamicLexiconEntry {
  id: string;
  arabic: string;
  arabic_normalized: string;
  root?: string;
  term_bn: string;
  term_en?: string;
  surah: number;
  ayah: number;
  surah_name_bn?: string;
  mode: "scientific" | "modern";
  category?: string;
  context_snippet?: string;
}

// Normalize Arabic script for reliable matching across Uthmani, simple Arabic, and search forms
export function normalizeArabic(text?: string): string {
  if (!text) return "";
  return text
    // Remove Quranic recitation signs & annotations
    .replace(/[\u06D6-\u06ED\u08F0-\u08FE]/g, "")
    // Remove Tashkeel (harakat, tanween, sukun, shaddah, dagger alif, maddah)
    .replace(/[\u064B-\u065F\u0670\u0653]/g, "")
    // Normalize Alefs (أ, إ, آ, ٱ -> ا)
    .replace(/[أإآٱ]/g, "ا")
    // Normalize Yeh / Alef Maksura / Hamza on Yeh (ى, ي, ئ -> ي)
    .replace(/[يىئ]/g, "ي")
    // Normalize Waw with Hamza (ؤ -> و)
    .replace(/[ؤ]/g, "و")
    // Normalize Teh Marbuta (ة -> ه)
    .replace(/ة/g, "ه")
    // Remove standalone Hamza & tatweel/kashida
    .replace(/[ءـ]/g, "")
    // Collapse whitespaces
    .replace(/\s+/g, " ")
    .trim();
}

// Clean extracted Bengali/English terminology
function cleanExtractedTerm(raw: string): string {
  if (!raw) return "";
  let t = raw.trim();

  const clauseSplit = t.split(/[,।;!?\n\r]/);
  if (clauseSplit.length > 1) {
    t = clauseSplit[clauseSplit.length - 1].trim();
  }

  const postpositionSplit = t.split(
    /(?:-এর|এর\s+|দিয়ে\s+|দিয়ে\s+|দ্বারা\s+|হতে\s+|থেকে\s+|হিসেবে\s+|হিসাবে\s+|জন্য\s+|করে\s+|হয়ে\s+|হয়ে\s+|বলতে\s+|অর্থাৎ\s+|বা\s+|র\s+|–|-)/
  );
  if (postpositionSplit.length > 1) {
    t = postpositionSplit[postpositionSplit.length - 1].trim();
  }

  t = t.replace(
    /^(এবং|ও|আর|যে|তা|বা|যখন|যদি|আমি|তুমি|সে|তারা|এই|সেই|তার|তাদের|এর|ওপর|মধ্যে|উপর|প্রতি)\s+/i,
    ""
  );

  t = t.replace(/^[‘"'\s\[({<]+|[’"'\s\])}>]+$/g, "").trim();

  const words = t.split(/\s+/).filter(Boolean);
  if (words.length > 4) {
    t = words.slice(-4).join(" ");
  }

  return t;
}

// Clean conventional meaning by stripping bracketed modern commentary
function cleanConventionalMeaning(raw: string): string {
  if (!raw) return "";
  let t = raw.trim();

  // If text contains brackets with explanatory concepts, strip the bracketed part
  // e.g. "ইবলিস (বিচ্ছিন্ন ইগো ও এন্ট্রপিক শক্তি)" -> "ইবলিস"
  t = t.replace(/\s*\([^)]*\)/g, "").trim();
  t = t.replace(/\s*\[[^\]]*\]/g, "").trim();

  return t || raw.trim();
}

// -------------------------------------------------------------
// ROOT-BASED KNOWLEDGE BASE (100% Reliable across all word forms)
// -------------------------------------------------------------

const ROOT_CLASSICAL_MAP: Record<string, string> = {
  ملك: "ফেরেশতাদেরকে",
  سجد: "সিজদা করো",
  كبر: "অহংকার করল",
  كفر: "কাফিরদের",
  نصر: "সাহায্য",
  فتح: "বিজয়",
  دخل: "প্রবেশ করে",
  دين: "দীন / ধর্ম",
  فوج: "দলে দলে",
  سبح: "পবিত্রতা ঘোষণা করো",
  حمد: "প্রশংসা সহকারে",
  غفر: "ক্ষমা প্রার্থনা করো",
  توب: "তাওবা কবুলকারী",
  فجر: "ভোরবেলা",
  عشر: "দশটি রাত",
  رتق: "একত্রিত পিণ্ড",
  علق: "রক্তপিণ্ড",
  حدد: "লোহা",
  مرج: "প্রবাহিত করেছেন",
  وسع: "সম্প্রসারণকারী",
  سمو: "আকাশমন্ডলী",
  ارض: "পৃথিবী / জমিন",
  عرش: "আরশ / সিংহাসন",
  كرس: "কুরসি",
  نور: "আলো / জ্যোতি",
  ظلم: "অন্ধকার",
  روح: "রুহ / আত্মা",
  جنن: "জিন জাতি",
  انس: "মানুষ",
  شمس: "সূর্য",
  قمر: "চাঁদ",
  نجم: "নক্ষত্র / তারা",
  جبل: "পাহাড়-পর্বত",
  بحر: "সমুদ্র",
  ريح: "বায়ু / বাতাস",
  سحب: "মেঘমালা",
  مطر: "বৃষ্টিপাত",
  ذرر: "অণু / ক্ষুদ্রতম কণা",
};

const ROOT_MODERN_MAP: Record<string, string> = {
  ملك: "কার্যকরী প্রাকৃতিক শক্তিকে",
  سجد: "জ্ঞান ও নেতৃত্বের আনুগত্য করো",
  كبر: "শ্রেষ্ঠত্বের বড়াই প্রদর্শন করল",
  كفر: "সত্য গোপনকারী অবাধ্যদের",
  نصر: "ঐশী সহায়তা ও সমর্থন",
  فتح: "মুক্ত বিজয় ও দ্বার উন্মোচন",
  دخل: "গণহারে শামিল হচ্ছে",
  دين: "পরম জীবনব্যবস্থায়",
  فوج: "দলে দলে / গণ-সংযুক্তি",
  سبح: "মহিমা ও গুণগান করো",
  حمد: "প্রশংসা জ্ঞাপনপূর্বক",
  غفر: "আত্মশুদ্ধি ও ক্ষমা চাও",
  توب: "প্রত্যাবর্তন কবুলকারী",
  فجر: "উজ্জ্বল নবজাগরণের আলো",
  عشر: "পবিত্র সংরক্ষিত দশটি রাত",
  رتق: "অবিভক্ত আদি সত্তা",
  علق: "জরায়ুতে সংলগ্ন ভ্রূণবিন্দু",
  حدد: "কঠিন শক্তি ও ধাতব ক্ষমতা",
  مرج: "দুই সমুদ্রের মিলন ও বৈচিত্র্য",
  وسع: "অফুরন্ত প্রশস্তকারী",
  سمو: "মহাজাগতিক পরিমণ্ডল",
  ارض: "পার্থিব জগত ও পরিবেশ",
  عرش: "সার্বভৌম কর্তৃত্বের কেন্দ্র",
  كرس: "সর্বব্যাপী জ্ঞান ও ক্ষমতা",
  نور: "চেতনা ও বোধের আলো",
  ظلم: "অজ্ঞতা ও মোহের অন্ধকার",
  روح: "ঐশী নির্দেশ ও প্রাণশক্তি",
  جنن: "অদৃশ্য প্রভাব ও শক্তি",
  انس: "মানবজাতি",
  شمس: "ভাস্বর সূর্য",
  قمر: "স্নিগ্ধ চন্দ্র",
  نجم: "দীপ্তিমান গ্রহ-নক্ষত্র",
  جبل: "দৃঢ় ভূ-প্রাকৃতিক স্তম্ভ",
  بحر: "বিশাল সাগর",
  ريح: "জীবনদায়ী হাওয়া",
  سحب: "বৃষ্টির বার্তা বহনকারী মেঘ",
  مطر: "কল্যাণময় বর্ষণ",
  ذرর: "সূক্ষ্মাতিসূক্ষ্ম বিন্দু",
};

const ROOT_SCIENTIFIC_MAP: Record<string, string> = {
  ملك: "প্রাকৃতিক বল ও কার্যকরী শক্তিকে (Forces)",
  سجد: "কগনিটিভ ক্ষমতার অনুকূলে অ্যালাইন হও",
  كبر: "সিস্টেম সুপ্রিমেসি প্রদর্শন করল",
  كفر: "সিস্টেম রুল ব্রেকার ক্লাস্টার",
  نصر: "সিস্টেম সাপোর্ট / বুস্টিং ডেটা",
  فتح: "নেটওয়ার্ক আনলকিং ও ডিক্রিপশন",
  دخل: "ডাটা-প্যাকেট ইনজেকশন ও নোড রেজিস্ট্রি",
  دين: "লাইফ-অপারেটিং সিস্টেম",
  فوج: "মাস-ইন্টিগ্রেশন / ডাটা ক্লাস্টার",
  سبح: "সিগন্যাল ফ্রিকোয়েন্সি রিফাইন",
  حمد: "মেইন সার্ভারের রুট প্রশংসায়",
  غفر: "এরর ক্লিনিং রিকোয়েস্ট",
  توب: "সিস্টেম রিসেট ও রিস্টোরেশন প্রটোকল",
  فجر: "dawn transition cycle / ফোটন বিচ্ছুরণ",
  عشر: "low-noise temporal windows",
  رتق: "Cosmic Singularity (আদি একক অবস্থা)",
  علق: "Embryonic Implantation (ভ্রূণ সংলগ্নতা)",
  حدد: "সুপারনোভা জাত হেভি মেটাল (Iron)",
  مرج: "Oceanographic Density Barrier",
  وسع: "Continuous Cosmic Expansion",
  سمو: "স্পেস-টাইম মহাজাগতিক স্তর",
  ارض: "বায়োস্ফিয়ার ও ভূ-মণ্ডল",
  عرش: "মহাজাগতিক কন্ট্রোল সেন্টার",
  كرس: "সিস্টেম অথোরিটি ফিল্ড",
  نور: "ইলেক্ট্রোম্যাগনেটিক ফোটন / শক্তি",
  ظلم: "ডার্ক ম্যাটার ও ভ্যাকুয়াম",
  روح: "সেন্ট্রাল কমান্ড কোড / ইনফরমেশন",
  جنن: "থার্মোডাইনামিক প্লাজমা সত্ত্বা",
  انس: "হিউম্যান নোড / কগনিটিভ সত্ত্বা",
  شمس: "সৌর ফিউশন রিঅ্যাক্টর",
  قمر: "লুনার টাইডাল ও রিফ্লেক্টর",
  نجم: "নাক্ষত্রিক ফিউশন বডি",
  جبل: "আইসোস্ট্যাটিক ক্রাস্টাল পেগ",
  بحر: "হাইড্রোস্ফিয়ার ও ওশেনিক সিস্টেম",
  ريح: "বায়ুমণ্ডলীয় তাপ-সংবহন বল",
  سحب: "কনডেনসেশন ক্লাউড ম্যাট্রিক্স",
  مطر: "থার্মোডাইনামিক বৃষ্টিপাত চক্র",
  ذرর: "সাব-অ্যাটমিক কোয়ান্টাম পার্টিক্যাল",
};

// -------------------------------------------------------------
// ARABIC WORD-LEVEL MAPS (Exact Normalized Matches)
// -------------------------------------------------------------

const WORD_CLASSICAL_MAP: Record<string, string> = {
  للمليكه: "ফেরেশতাদেরকে",
  للملئكه: "ফেরেশতাদেরকে",
  للملايكه: "ফেরেশতাদেরকে",
  المليكه: "ফেরেশতাগণ",
  الملئكه: "ফেরেশতাগণ",
  الملايكه: "ফেরেশতাগণ",
  اسجدوا: "সিজদা করো",
  فسجدوا: "অতঃপর তারা সিজদা করল",
  سجدوا: "তারা সিজদা করল",
  ابليس: "ইবলিস",
  ابي: "সে অস্বীকার করল",
  واستكبر: "এবং অহংকার করল",
  استكبر: "অহংকার করল",
  الكافرين: "কাফিরদের",
  كافرين: "কাফিরগণ",
  نصر: "সাহায্য",
  والفتح: "ও বিজয়",
  الفتح: "বিজয়",
  يدخلون: "প্রবেশ করে",
  دين: "দীন / ধর্ম",
  افواجا: "দলে দলে",
  فسبح: "পবিত্রতা ঘোষণা করো",
  سبح: "পবিত্রতা বর্ণনা করো",
  بحمد: "প্রশংসা সহকারে",
  حمد: "প্রশংসা",
  واستغفره: "এবং তাঁর কাছে ক্ষমা চাও",
  استغفر: "ক্ষমা প্রার্থনা করো",
  توابا: "তাওবা কবুলকারী",
  والفجر: "ভোরের শপথ",
  الفجر: "ভোরবেলা",
};

const WORD_MODERN_MAP: Record<string, string> = {
  للمليكه: "কার্যকরী প্রাকৃতিক শক্তিকে",
  للملئكه: "কার্যকরী প্রাকৃতিক শক্তিকে",
  للملايكه: "কার্যকরী প্রাকৃতিক শক্তিকে",
  المليكه: "মহাজাগতিক কার্যকরী শক্তি",
  اسجدوا: "জ্ঞান ও নেতৃত্বের আনুগত্য করো",
  فسجدوا: "সকলেই আনুগত্য স্বীকার করল",
  سجدوا: "তারা আনুগত্য করল",
  ابليس: "ইবলিস (বিচ্ছিন্ন ইগো)",
  ابي: "অহংকারে প্রত্যাখ্যান করল",
  واستكبر: "শ্রেষ্ঠত্বের বড়াই প্রদর্শন করল",
  الكافرين: "সত্য গোপনকারী অবাধ্যদের দলে",
  نصر: "ঐশী সহায়তা ও সমর্থন",
  والفتح: "মুক্ত বিজয় ও দ্বার উন্মোচন",
  الفتح: "দ্বার উন্মোচন ও মুক্তি",
  يدخلون: "গণহারে শামিল হচ্ছে",
  دين: "পরম জীবনব্যবস্থায়",
  افواجا: "দলে দলে / গণ-সংযুক্তি",
  فسبح: "মহিমা ও গুণগান করো",
  بحمد: "প্রশংসা জ্ঞাপনপূর্বক",
  واستغفره: "আত্মশুদ্ধি ও ক্ষমা চাও",
  توابا: "প্রত্যাবর্তন কবুলকারী",
  والفجر: "উজ্জ্বল নবজাগরণের আলো",
};

const WORD_SCIENTIFIC_MAP: Record<string, string> = {
  للمليكه: "প্রাকৃতিক বল ও কার্যকরী শক্তিকে (Forces)",
  للملئكه: "প্রাকৃতিক বল ও কার্যকরী শক্তিকে (Forces)",
  للملايكه: "প্রাকৃতিক বল ও কার্যকরী শক্তিকে (Forces)",
  المليكه: "প্রাকৃতিক শক্তি ও বলসমূহ",
  اسجدوا: "কগনিটিভ ক্ষমতার অনুকূলে অ্যালাইন হও",
  فسجدوا: "সমস্ত সিস্টেম শক্তি বাধ্য ও কনফিগার হলো",
  سجدوا: "সিস্টেমে অ্যালাইন হলো",
  ابليس: "এন্ট্রপিক শক্তি ও বিচ্ছিন্ন ইগো নোড",
  ابي: "সিঙ্ক হতে অস্বীকার করল",
  واستكبر: "এবং সিস্টেম সুপ্রিমেসি প্রদর্শন করল",
  الكافرিন: "সিস্টেম রুল ব্রেকার ক্লাস্টারে",
  نصر: "সিস্টেম সাপোর্ট / বুস্টিং ডেটা",
  والفتح: "নেটওয়ার্ক আনলকিং ও ডিক্রিপশন",
  الفتح: "ফায়ারওয়াল ডিক্রিপশন",
  يدخلون: "ডাটা-প্যাকেট ইনজেকশন ও নোড রেজিস্ট্রি",
  دين: "লাইফ-অপারেটিং সিস্টেম",
  افواجا: "মাস-ইন্টিগ্রেশন / ডাটা ক্লাস্টার",
  فسبح: "সিগন্যাল ফ্রিকোয়েন্সি রিফাইন",
  بحمد: "মেইন সার্ভারের রুট প্রশংসায়",
  واستغفره: "এরর ক্লিনিং রিকোয়েস্ট",
  توابا: "সিস্টেম রিসেট ও রিস্টোরেশন প্রটোকল",
  والفجر: "dawn transition cycle / ফোটন বিচ্ছুরণ",
  الفجر: "ফোটন বিচ্ছুরণ চক্র",
  رتقا: "Cosmic Singularity (আদি একক অবস্থা)",
  علق: "Embryonic Implantation (ভ্রূণ সংলগ্নতা)",
  الحديد: "সুপারনোভা জাত হেভি মেটাল (Iron)",
};

// Cache for extracted translation maps to ensure sub-millisecond lookups
const TRANSLATION_MAP_CACHE = new Map<string, Map<string, string>>();

/**
 * Extracts mapped vocabulary from an ayah's scientific or modern translation text.
 * Pattern: `... পরিভাষা (عربي) ...`
 */
export function extractMappedTerms(translationText?: string): Map<string, string> {
  if (!translationText || typeof translationText !== "string") {
    return new Map();
  }

  const cached = TRANSLATION_MAP_CACHE.get(translationText);
  if (cached) return cached;

  const map = new Map<string, string>();
  const regex = /([\u0980-\u09FFa-zA-Z0-9\s\-_/,]+)\s*\(([\u0600-\u06FF\s\u0670-\u06D3\u064B-\u065F]+)\)/gu;
  let match: RegExpExecArray | null;

  while ((match = regex.exec(translationText)) !== null) {
    const rawTerm = match[1];
    const rawAr = match[2];
    const cleaned = cleanExtractedTerm(rawTerm);
    const normalizedAr = normalizeArabic(rawAr);

    if (cleaned && normalizedAr) {
      map.set(normalizedAr, cleaned);
    }
  }

  if (TRANSLATION_MAP_CACHE.size > 2000) {
    TRANSLATION_MAP_CACHE.clear();
  }
  TRANSLATION_MAP_CACHE.set(translationText, map);
  return map;
}

/**
 * Resolves the display meaning for a word based on the chosen Word-by-Word Mode.
 * Accurately differentiates between Conventional, Qur'an Explorer Modern, and Scientific.
 */
export function resolveWordMeaning(
  word: any,
  ayah?: any,
  mode: WordByWordMode = "conventional",
  lang: "bn" | "en" = "bn"
): ResolvedWordMeaning {
  const normAr = normalizeArabic(word.text_uthmani || word.arabic || word.text);
  const root = (word.root || "").trim();

  // -----------------------------------------------------------------
  // 1. CONVENTIONAL / CLASSICAL LITERAL MODE (প্রচলিত আক্ষরিক শব্দার্থ)
  // -----------------------------------------------------------------
  if (mode === "conventional") {
    // 1.A Direct conventional field (from Cloudflare D1 or JSON)
    if (lang === "en" && word.conventional_en && String(word.conventional_en).trim()) {
      return {
        text: String(word.conventional_en).trim(),
        isCustom: false,
        mode: "conventional",
        source: "word_direct",
      };
    }
    if (word.conventional_bn && String(word.conventional_bn).trim()) {
      return {
        text: String(word.conventional_bn).trim(),
        isCustom: false,
        mode: "conventional",
        source: "word_direct",
      };
    }

    // 1.B Word-level classical dictionary lookup
    if (lang === "bn" && normAr && WORD_CLASSICAL_MAP[normAr]) {
      return {
        text: WORD_CLASSICAL_MAP[normAr],
        isCustom: false,
        mode: "conventional",
        source: "lexicon_map",
      };
    }

    // 1.C Root-level classical lookup
    if (lang === "bn" && root && ROOT_CLASSICAL_MAP[root]) {
      return {
        text: ROOT_CLASSICAL_MAP[root],
        isCustom: false,
        mode: "conventional",
        source: "root_map",
      };
    }

    // 1.D Clean bracketed commentary from default translation_bn
    const baseText = lang === "en"
      ? (word.translation_en || word.translation_bn || "").trim()
      : (word.translation_bn || word.translation_en || "").trim();

    const cleanedText = cleanConventionalMeaning(baseText);
    return {
      text: cleanedText || baseText,
      isCustom: false,
      mode: "conventional",
      source: "conventional_cleaned",
    };
  }

  // -----------------------------------------------------------------
  // 2. SCIENTIFIC MODE (বিজ্ঞানভিত্তিক ও মহাজাগতিক শব্দার্থ)
  // -----------------------------------------------------------------
  if (mode === "scientific") {
    // 2.A Direct scientific field (from Cloudflare D1 or JSON)
    if (lang === "en" && word.scientific_en && String(word.scientific_en).trim()) {
      return {
        text: String(word.scientific_en).trim(),
        isCustom: true,
        mode: "scientific",
        source: "word_direct",
      };
    }
    if (word.scientific_bn && String(word.scientific_bn).trim()) {
      return {
        text: String(word.scientific_bn).trim(),
        isCustom: true,
        mode: "scientific",
        source: "word_direct",
      };
    }

    // 2.B Dynamic extraction from ayah's scientific translation text
    if (ayah) {
      const translationText = lang === "en"
        ? (ayah.scientific_translation_en || ayah.scientific_translation_bn)
        : ayah.scientific_translation_bn;

      if (translationText && typeof translationText === "string") {
        const termMap = extractMappedTerms(translationText);
        if (normAr && termMap.has(normAr)) {
          return {
            text: termMap.get(normAr)!,
            isCustom: true,
            mode: "scientific",
            source: "extracted_ayah",
          };
        }
        for (const [arPhrase, term] of termMap.entries()) {
          const phraseWords = arPhrase.split(" ");
          if (phraseWords.includes(normAr) || arPhrase.includes(normAr)) {
            return {
              text: term,
              isCustom: true,
              mode: "scientific",
              source: "extracted_ayah",
            };
          }
        }
      }
    }

    // 2.C Word-level scientific map
    if (lang === "bn" && normAr && WORD_SCIENTIFIC_MAP[normAr]) {
      return {
        text: WORD_SCIENTIFIC_MAP[normAr],
        isCustom: true,
        mode: "scientific",
        source: "lexicon_map",
      };
    }

    // 2.D Root-level scientific map
    if (lang === "bn" && root && ROOT_SCIENTIFIC_MAP[root]) {
      return {
        text: ROOT_SCIENTIFIC_MAP[root],
        isCustom: true,
        mode: "scientific",
        source: "root_map",
      };
    }

    // Fallback if no scientific mapping exists
    const defaultText = lang === "en"
      ? (word.translation_en || word.translation_bn || "").trim()
      : (word.translation_bn || word.translation_en || "").trim();

    return {
      text: defaultText,
      isCustom: false,
      mode: "conventional",
      source: "conventional_fallback",
    };
  }

  // -----------------------------------------------------------------
  // 3. QURAN EXPLORER MODERN MODE (কুরআন অন্বেষা আধুনিক অর্থ)
  // -----------------------------------------------------------------
  if (mode === "modern") {
    // 3.A Direct modern field (from Cloudflare D1 or JSON)
    if (lang === "en" && word.modern_en && String(word.modern_en).trim()) {
      return {
        text: String(word.modern_en).trim(),
        isCustom: true,
        mode: "modern",
        source: "word_direct",
      };
    }
    if (word.modern_bn && String(word.modern_bn).trim()) {
      return {
        text: String(word.modern_bn).trim(),
        isCustom: true,
        mode: "modern",
        source: "word_direct",
      };
    }

    // 3.B Dynamic extraction from ayah's modern translation text
    if (ayah) {
      const translationText = lang === "en"
        ? (ayah.modern_translation_en || ayah.modern_translation_bn)
        : ayah.modern_translation_bn;

      if (translationText && typeof translationText === "string") {
        const termMap = extractMappedTerms(translationText);
        if (normAr && termMap.has(normAr)) {
          return {
            text: termMap.get(normAr)!,
            isCustom: true,
            mode: "modern",
            source: "extracted_ayah",
          };
        }
      }
    }

    // 3.C Word-level modern map
    if (lang === "bn" && normAr && WORD_MODERN_MAP[normAr]) {
      return {
        text: WORD_MODERN_MAP[normAr],
        isCustom: true,
        mode: "modern",
        source: "lexicon_map",
      };
    }

    // 3.D Root-level modern map
    if (lang === "bn" && root && ROOT_MODERN_MAP[root]) {
      return {
        text: ROOT_MODERN_MAP[root],
        isCustom: true,
        mode: "modern",
        source: "root_map",
      };
    }

    // 3.E Use word.translation_bn which frequently carries thoughtful interpretations
    const defaultText = lang === "en"
      ? (word.translation_en || word.translation_bn || "").trim()
      : (word.translation_bn || word.translation_en || "").trim();

    return {
      text: defaultText,
      isCustom: false,
      mode: "modern",
      source: "conventional_fallback",
    };
  }

  // Default fallback
  const fallbackText = lang === "en"
    ? (word.translation_en || word.translation_bn || "").trim()
    : (word.translation_bn || word.translation_en || "").trim();

  return {
    text: fallbackText,
    isCustom: false,
    mode: "conventional",
    source: "conventional_fallback",
  };
}

/**
 * Dynamically harvests Lexicon Glossary entries from all ayahs of a surah.
 * This feeds https://quraan.bd/lexicon with real-time updates.
 */
export function extractLexiconEntriesFromSurah(
  surahData: any,
  surahMeta?: { id: number; name_bn?: string; name_en?: string }
): DynamicLexiconEntry[] {
  if (!surahData?.ayahs || !Array.isArray(surahData.ayahs)) return [];

  const results: DynamicLexiconEntry[] = [];
  const seen = new Set<string>();
  const surahId = surahMeta?.id || surahData.id || 1;
  const surahNameBn = surahMeta?.name_bn || "";

  for (const ayah of surahData.ayahs) {
    const ayahNum = ayah.ayah;

    // A. Scientific translation entries
    if (ayah.scientific_translation_bn) {
      const sciMap = extractMappedTerms(ayah.scientific_translation_bn);
      for (const [arNorm, term] of sciMap.entries()) {
        const key = `sci-${surahId}-${arNorm}`;
        if (!seen.has(key)) {
          seen.add(key);
          results.push({
            id: key,
            arabic: arNorm,
            arabic_normalized: arNorm,
            term_bn: term,
            surah: surahId,
            ayah: ayahNum,
            surah_name_bn: surahNameBn,
            mode: "scientific",
            category: "বিজ্ঞানভিত্তিক",
            context_snippet: ayah.scientific_translation_bn.slice(0, 100) + "...",
          });
        }
      }
    }

    // B. Modern explorer translation entries
    if (ayah.modern_translation_bn) {
      const modMap = extractMappedTerms(ayah.modern_translation_bn);
      for (const [arNorm, term] of modMap.entries()) {
        const key = `mod-${surahId}-${arNorm}`;
        if (!seen.has(key)) {
          seen.add(key);
          results.push({
            id: key,
            arabic: arNorm,
            arabic_normalized: arNorm,
            term_bn: term,
            surah: surahId,
            ayah: ayahNum,
            surah_name_bn: surahNameBn,
            mode: "modern",
            category: "কুরআন অন্বেষা",
            context_snippet: ayah.modern_translation_bn.slice(0, 100) + "...",
          });
        }
      }
    }
  }

  return results;
}
