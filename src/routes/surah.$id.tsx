import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import React, { useState, useEffect, useRef, useMemo, useCallback } from "react";
import { toast } from "sonner";
import {
  ChevronLeft,
  ChevronRight,
  BookOpen,
  Sparkles,
  Edit3,
  Check,
  X,
  BookMarked,
  Languages,
  Layers,
  FileText,
  Volume2,
  BookmarkCheck,
  Search,
  Navigation,
  Loader2,
  ExternalLink,
  Play,
  Pause,
  Bookmark,
  Copy,
  Share2,
  Code2,
  StickyNote,
  Trash2,
  Download,
  CheckCircle2,
  FileAudio,
  Repeat,
  Cpu,
  Scale,
  Compass,
  Headphones,
  Mic,
  ChevronDown,
  Lock,
  ShieldCheck,
  Microscope,
  RefreshCw,
  Eye,
  EyeOff,
  Minus,
  Plus,
  FoldVertical,
  UnfoldVertical,
} from "lucide-react";
import { usePrefs, type AudioPlaybackMode, type DisplayLayers, type TranslationAudioTrack } from "@/lib/prefs";
import { resolveWordMeaning, type WordByWordMode } from "@/lib/wordMeaningHelper";
import { cleanArabicForDisplay, extractAuthenticRoot } from "@/lib/arabicTokenizer";
import { QuranConcordanceDialog, type ConcordanceTarget } from "@/components/QuranConcordanceDialog";
import { useBookmarks, type BookmarkTarget } from "@/lib/bookmarks";
import { useIsAdmin, getStoredAuthToken } from "@/lib/auth";
import { getSurahMeaning, saveCustomSurahMeaning, type SurahMeaningItem } from "@/lib/surahMeaningsData";
import { getSurahConsistency, saveCustomSurahConsistency, type SurahConsistencyItem } from "@/lib/surahConsistencyData";
import { 
  resolveAudioSrc, 
  downloadSurahAudio, 
  isAudioSavedOffline, 
  saveAudioOffline, 
  deleteAudioOffline, 
  saveSurahOffline, 
  getSurahOffline,
  getOrFetchTranslationAudio,
  prefetchTranslationAudio,
  getFullSurahRemoteUrl,
  isFullSurahAudioSaved,
  saveFullSurahAudioOffline,
  resolveFullSurahAudioSrc,
} from "@/lib/offline";
import {
  getSurahTimings,
  findActiveAyahAndWord,
  findActiveWordForAyah,
  type SurahTimings,
} from "@/lib/audioTimings";
import { QuranWordAudioPlayer } from "@/lib/quranWordAudio";
import { supabase } from "@/integrations/supabase/client";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { FormattedTranslation } from "@/components/FormattedTranslation";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { EmbedAyahDialog } from "@/components/EmbedAyahDialog";
import { ShareAyahDialog } from "@/components/ShareAyahDialog";
import { AyahPhotoCardDialog } from "@/components/AyahPhotoCardDialog";
import { ALL_SURAHS_DATABASE, normalizeQuranQuery, searchQuranSurahs } from "@/lib/quranSearchEngine";
import { PageHeroBackground } from "@/components/PageHeroBackground";

type SurahSearchParams = {
  ayah?: number;
};

const SURAH_META_MAP: Record<number, { name_bn: string; name_ar: string; type: string; total: number }> = {
  1: { name_bn: "আল-ফাতিহা", name_ar: "الفاتحة", type: "মাক্কী", total: 7 },
  2: { name_bn: "আল-বাকারাহ", name_ar: "البقرة", type: "মাদানী", total: 286 },
  3: { name_bn: "আলে ইমরান", name_ar: "آل عمران", type: "মাদানী", total: 200 },
  4: { name_bn: "আন-নিসা", name_ar: "النساء", type: "মাদানী", total: 176 },
  5: { name_bn: "আল-মায়িদাহ", name_ar: "المائدة", type: "মাদানী", total: 120 },
  6: { name_bn: "আল-আনআম", name_ar: "الأنعام", type: "মাক্কী", total: 165 },
  7: { name_bn: "আল-আরাফ", name_ar: "الأعراف", type: "মাক্কী", total: 206 },
  8: { name_bn: "আল-আনফাল", name_ar: "الأنفال", type: "মাদানী", total: 75 },
  9: { name_bn: "আত-তাওবাহ", name_ar: "التوبة", type: "মাদানী", total: 129 },
  10: { name_bn: "ইউনুস", name_ar: "يونس", type: "মাক্কী", total: 109 },
  11: { name_bn: "হুদ", name_ar: "هود", type: "মাক্কী", total: 123 },
  12: { name_bn: "ইউসুফ", name_ar: "يوسف", type: "মাক্কী", total: 111 },
  13: { name_bn: "আর-রাদ", name_ar: "الرعد", type: "মাদানী", total: 43 },
  14: { name_bn: "ইবরাহিম", name_ar: "إبراهيم", type: "মাক্কী", total: 52 },
  15: { name_bn: "আল-হিজর", name_ar: "الحجر", type: "মাক্কী", total: 99 },
  16: { name_bn: "আন-নাহল", name_ar: "النحل", type: "মাক্কী", total: 128 },
  17: { name_bn: "আল-ইসরা", name_ar: "الإسراء", type: "মাক্কী", total: 111 },
  18: { name_bn: "আল-কাহফ", name_ar: "الكهف", type: "মাক্কী", total: 110 },
  19: { name_bn: "মারিয়াম", name_ar: "مريم", type: "মাক্কী", total: 98 },
  20: { name_bn: "ত্বা-হা", name_ar: "طه", type: "মাক্কী", total: 135 },
  21: { name_bn: "আল-আম্বিয়া", name_ar: "الأنبياء", type: "মাক্কী", total: 112 },
  22: { name_bn: "আল-হাজ্জ", name_ar: "الحج", type: "মাদানী", total: 78 },
  23: { name_bn: "আল-মুমিনুন", name_ar: "المؤمنون", type: "মাক্কী", total: 118 },
  24: { name_bn: "আন-নুর", name_ar: "النور", type: "মাদানী", total: 64 },
  25: { name_bn: "আল-ফুরকান", name_ar: "الفرقان", type: "মাক্কী", total: 77 },
  26: { name_bn: "আশ-শুয়ারা", name_ar: "الشعراء", type: "মাক্কী", total: 227 },
  27: { name_bn: "আন-নামল", name_ar: "النمل", type: "মাক্কী", total: 93 },
  28: { name_bn: "আল-কাসাস", name_ar: "القصص", type: "মাক্কী", total: 88 },
  29: { name_bn: "আল-আনকাবুত", name_ar: "العنكبوت", type: "মাক্কী", total: 69 },
  30: { name_bn: "আর-রুম", name_ar: "الروم", type: "মাক্কী", total: 60 },
  31: { name_bn: "লুকমান", name_ar: "لقمان", type: "মাক্কী", total: 34 },
  32: { name_bn: "আস-সাজদাহ", name_ar: "السجدة", type: "মাক্কী", total: 30 },
  33: { name_bn: "আল-আহযাব", name_ar: "الأحزاب", type: "মাদানী", total: 73 },
  34: { name_bn: "সাবা", name_ar: "سبإ", type: "মাক্কী", total: 54 },
  35: { name_bn: "ফাতির", name_ar: "فاطر", type: "মাক্কী", total: 45 },
  36: { name_bn: "ইয়াসিন", name_ar: "يس", type: "মাক্কী", total: 83 },
  37: { name_bn: "আস-সাফফাত", name_ar: "الصافات", type: "মাক্কী", total: 182 },
  38: { name_bn: "সোয়াদ", name_ar: "ص", type: "মাক্কী", total: 88 },
  39: { name_bn: "আজ-জুমার", name_ar: "الزمر", type: "মাক্কী", total: 75 },
  40: { name_bn: "গাফির", name_ar: "غافر", type: "মাক্কী", total: 85 },
  41: { name_bn: "ফুসসিলাত", name_ar: "فصلت", type: "মাক্কী", total: 54 },
  42: { name_bn: "আশ-শুরা", name_ar: "الشورى", type: "মাক্কী", total: 53 },
  43: { name_bn: "আজ-জুখরূফ", name_ar: "الزخرف", type: "মাক্কী", total: 89 },
  44: { name_bn: "আদ-দুখান", name_ar: "الدخان", type: "মাক্কী", total: 59 },
  45: { name_bn: "আল-জাসিয়াহ", name_ar: "الجاثية", type: "মাক্কী", total: 37 },
  46: { name_bn: "আল-আহকাফ", name_ar: "الأحقاف", type: "মাক্কী", total: 35 },
  47: { name_bn: "মুহাম্মদ", name_ar: "محمد", type: "মাদানী", total: 38 },
  48: { name_bn: "আল-ফাতহ", name_ar: "الفتح", type: "মাদানী", total: 29 },
  49: { name_bn: "আল-হুজুরাত", name_ar: "الحجرات", type: "মাদানী", total: 18 },
  50: { name_bn: "কাফ", name_ar: "ق", type: "মাক্কী", total: 45 },
  51: { name_bn: "আজ-যারিয়াত", name_ar: "الذاريات", type: "মাক্কী", total: 60 },
  52: { name_bn: "আত-তুর", name_ar: "الطور", type: "মাক্কী", total: 49 },
  53: { name_bn: "আন-নাজম", name_ar: "النجم", type: "মাক্কী", total: 62 },
  54: { name_bn: "আল-কামার", name_ar: "القمر", type: "মাক্কী", total: 55 },
  55: { name_bn: "আর-রাহমান", name_ar: "الرحمن", type: "মাদানী", total: 78 },
  56: { name_bn: "আল-ওয়াকিয়াহ", name_ar: "الواقعة", type: "মাক্কী", total: 96 },
  57: { name_bn: "আল-হাদিদ", name_ar: "الحديد", type: "মাদানী", total: 29 },
  58: { name_bn: "আল-মুজাদালাহ", name_ar: "المجادلة", type: "মাদানী", total: 22 },
  59: { name_bn: "আল-হাশর", name_ar: "الحشر", type: "মাদানী", total: 24 },
  60: { name_bn: "আল-মুমতাহানাহ", name_ar: "الممتحنة", type: "মাদানী", total: 13 },
  61: { name_bn: "আস-সফ", name_ar: "الصف", type: "মাদানী", total: 14 },
  62: { name_bn: "আল-জুমুআহ", name_ar: "الجمعة", type: "মাদানী", total: 11 },
  63: { name_bn: "আল-মুনাফিকুন", name_ar: "المنافقون", type: "মাদানী", total: 11 },
  64: { name_bn: "আত-তাগাবুন", name_ar: "التغابن", type: "মাদানী", total: 18 },
  65: { name_bn: "আত-ত্বালাক", name_ar: "الطلاق", type: "মাদানী", total: 12 },
  66: { name_bn: "আত-তাহরিম", name_ar: "التحريم", type: "মাদানী", total: 12 },
  67: { name_bn: "আল-মুলক", name_ar: "الملك", type: "মাক্কী", total: 30 },
  68: { name_bn: "আল-কলম", name_ar: "القلم", type: "মাক্কী", total: 52 },
  69: { name_bn: "আল-হাক্কাহ", name_ar: "الحاقة", type: "মাক্কী", total: 52 },
  70: { name_bn: "আল-মাআরিজ", name_ar: "المعارج", type: "মাক্কী", total: 44 },
  71: { name_bn: "নুহ", name_ar: "نوح", type: "মাক্কী", total: 28 },
  72: { name_bn: "আল-জ্বিন", name_ar: "الجن", type: "মাক্কী", total: 28 },
  73: { name_bn: "আল-মুযযাম্মিল", name_ar: "المزمل", type: "মাক্কী", total: 20 },
  74: { name_bn: "আল-মুদ্দাসসির", name_ar: "المدثر", type: "মাক্কী", total: 56 },
  75: { name_bn: "আল-কিয়ামাহ", name_ar: "القيامة", type: "মাক্কী", total: 40 },
  76: { name_bn: "আল-ইনসান", name_ar: "الإنسان", type: "মাদানী", total: 31 },
  77: { name_bn: "আল-মুরসালাত", name_ar: "المرسلات", type: "মাক্কী", total: 50 },
  78: { name_bn: "আন-নাবা", name_ar: "النبإ", type: "মাক্কী", total: 40 },
  79: { name_bn: "আন-নাযিয়াত", name_ar: "النازعات", type: "মাক্কী", total: 46 },
  80: { name_bn: "আবাসা", name_ar: "عبس", type: "মাক্কী", total: 42 },
  81: { name_bn: "আত-তাকভীর", name_ar: "التکویر", type: "মাক্কী", total: 29 },
  82: { name_bn: "আল-ইনফিতার", name_ar: "الانفطار", type: "মাক্কী", total: 19 },
  83: { name_bn: "আল-মুতাফফিফিন", name_ar: "المطففين", type: "মাক্কী", total: 36 },
  84: { name_bn: "আল-ইনশিকাক", name_ar: "الانشقاق", type: "মাক্কী", total: 25 },
  85: { name_bn: "আল-বুরূজ", name_ar: "البروج", type: "মাক্কী", total: 22 },
  86: { name_bn: "আত-তারিক", name_ar: "الطارق", type: "মাক্কী", total: 17 },
  87: { name_bn: "আল-আলা", name_ar: "الأعلى", type: "মাক্কী", total: 19 },
  88: { name_bn: "আল-গাশিয়াহ", name_ar: "الغاشية", type: "মাক্কী", total: 26 },
  89: { name_bn: "আল-ফাজর", name_ar: "الفجر", type: "মাক্কী", total: 30 },
  90: { name_bn: "আল-বালাদ", name_ar: "البلد", type: "মাক্কী", total: 20 },
  91: { name_bn: "আশ-শামস", name_ar: "الشمس", type: "মাক্কী", total: 15 },
  92: { name_bn: "আল-লাইল", name_ar: "الليل", type: "মাক্কী", total: 21 },
  93: { name_bn: "আদ-দুহা", name_ar: "الضحى", type: "মাক্কী", total: 11 },
  94: { name_bn: "আশ-শারহ", name_ar: "الشرح", type: "মাক্কী", total: 8 },
  95: { name_bn: "আত-তীন", name_ar: "التين", type: "মাক্কী", total: 8 },
  96: { name_bn: "আল-আলাক", name_ar: "العلق", type: "মাক্কী", total: 19 },
  97: { name_bn: "আল-কদর", name_ar: "القدر", type: "মাক্কী", total: 5 },
  98: { name_bn: "আল-বাইয়িনাহ", name_ar: "البينة", type: "মাদানী", total: 8 },
  99: { name_bn: "আল-যিলযাল", name_ar: "الزلزلة", type: "মাদানী", total: 8 },
  100: { name_bn: "আল-আদিয়াত", name_ar: "العاديات", type: "মাক্কী", total: 11 },
  101: { name_bn: "আল-কারিয়াহ", name_ar: "القارعة", type: "মাক্কী", total: 11 },
  102: { name_bn: "আত-তাকাসুর", name_ar: "التكاثر", type: "মাক্কী", total: 8 },
  103: { name_bn: "আল-আসর", name_ar: "العصر", type: "মাক্কী", total: 3 },
  104: { name_bn: "আল-হুমাযাহ", name_ar: "الهمزة", type: "মাক্কী", total: 9 },
  105: { name_bn: "আল-ফীল", name_ar: "الفيل", type: "মাক্কী", total: 5 },
  106: { name_bn: "কুরাইশ", name_ar: "قريش", type: "মাক্কী", total: 4 },
  107: { name_bn: "আল-মাউন", name_ar: "الماعون", type: "মাক্কী", total: 7 },
  108: { name_bn: "আল-কাউসার", name_ar: "الکوثر", type: "মাক্কী", total: 3 },
  109: { name_bn: "আল-কাফিরুন", name_ar: "الكافرون", type: "মাক্কী", total: 6 },
  110: { name_bn: "আন-নাসর", name_ar: "النصر", type: "মাদানী", total: 3 },
  111: { name_bn: "আল-লাহাব", name_ar: "المسد", type: "মাক্কী", total: 5 },
  112: { name_bn: "আল-ইখলাস", name_ar: "الإخلاص", type: "মাক্কী", total: 4 },
  113: { name_bn: "আল-ফালাক", name_ar: "الفلق", type: "মাক্কী", total: 5 },
  114: { name_bn: "আন-নাস", name_ar: "الناس", type: "মাক্কী", total: 6 },
};

export const Route = createFileRoute("/surah/$id")({
  validateSearch: (search: Record<string, unknown>): SurahSearchParams => {
    return {
      ayah: search.ayah ? Number(search.ayah) : undefined,
    };
  },
  head: ({ params, match }) => {
    const sId = Number(params.id) || 1;
    const rawAyah = Number((match as any)?.search?.ayah || 0);
    const metaObj = SURAH_META_MAP[sId] || { name_bn: `সুরা ${sId}`, name_ar: "", type: "কুরআন", total: 0 };
    const surahDb = ALL_SURAHS_DATABASE.find((s) => s.id === sId);
    const nameEn = surahDb?.name_en || "";
    const isValidAyah = rawAyah >= 1 && (metaObj.total === 0 || rawAyah <= metaObj.total);
    const bnDigits = ["০", "১", "২", "৩", "৪", "৫", "৬", "৭", "৮", "৯"];
    const toBn = (n: number) => String(n).replace(/\d/g, (d) => bnDigits[Number(d)]);
    const sIdBn = toBn(sId);
    const ayahBn = isValidAyah ? toBn(rawAyah) : "";

    const ogHref = isValidAyah
      ? `https://www.quraan.bd/surah/${sId}?ayah=${rawAyah}`
      : `https://www.quraan.bd/surah/${sId}`;
    const canonicalHref = `https://www.quraan.bd/surah/${sId}`;

    const pageTitle = isValidAyah
      ? `সূরা ${metaObj.name_bn} আয়াত ${ayahBn} (${sIdBn}:${ayahBn}, ${sId}:${rawAyah}) — কুরআন অন্বেষা ও বৈজ্ঞানিক অনুবাদ | Surah ${nameEn} — Qur'an Explorer & Scientific Translation`
      : `সূরা ${metaObj.name_bn} (${metaObj.name_ar}) — কুরআন অন্বেষা ও বৈজ্ঞানিক অনুবাদ | Surah ${nameEn} (Surah ${sId}) — Qur'an Explorer & Scientific Translation`;

    const pageDesc = isValidAyah
      ? `পবিত্র কুরআনের সূরা ${metaObj.name_bn} আয়াত ${ayahBn} (${sIdBn}:${ayahBn} / ${sId}:${rawAyah}) — কুরআন অন্বেষা (বাংলা ভাবানুবাদ), বৈজ্ঞানিক অনুবাদ (মহাজাগতিক ও বিজ্ঞানভিত্তিক অনুবাদ), Qur'an Explorer (Modern Translation), Scientific Translation ও শব্দে শব্দে অর্থ পড়ুন — কুরআন অন্বেষা (Quran Explorer)।`
      : `পবিত্র কুরআনের সূরা ${metaObj.name_bn} (Surah ${nameEn}, সুরা নং ${sIdBn} / ${sId}, ${metaObj.name_ar}, ${metaObj.type}, মোট আয়াত ${metaObj.total}) — কুরআন অন্বেষা (বাংলা ভাবানুবাদ), বৈজ্ঞানিক অনুবাদ (মহাজাগতিক ও বিজ্ঞানভিত্তিক অনুবাদ), Qur'an Explorer (Modern Translation), Scientific Translation ও শব্দে শব্দে অর্থ পড়ুন — কুরআন অন্বেষা (Quran Explorer)।`;

    const pageKeywords = isValidAyah
      ? `সূরা ${metaObj.name_bn} আয়াত ${ayahBn}, ${sIdBn}:${ayahBn}, ${sId}:${rawAyah}, সুরা ${sIdBn} আয়াত ${ayahBn}, Surah ${nameEn} ${sId}:${rawAyah}, কুরআন অন্বেষা, Qur'an Explorer, Quran Explorer, বৈজ্ঞানিক অনুবাদ, Scientific Translation, কুরআনের বৈজ্ঞানিক অনুবাদ, Quran Scientific Translation, সূরা ${metaObj.name_bn} বৈজ্ঞানিক অনুবাদ, Surah ${nameEn} Scientific Translation, শব্দে শব্দে কুরআন`
      : `সূরা ${metaObj.name_bn}, Surah ${nameEn}, সুরা ${sIdBn}, Surah ${sId}, কুরআন অন্বেষা, Qur'an Explorer, Quran Explorer, বৈজ্ঞানিক অনুবাদ, Scientific Translation, কুরআনের বৈজ্ঞানিক অনুবাদ, Quran Scientific Translation, সূরা ${metaObj.name_bn} বৈজ্ঞানিক অনুবাদ, Surah ${nameEn} Scientific Translation, শব্দে শব্দে কুরআন, তাদাব্বুর`;

    const breadcrumbItems: Array<Record<string, unknown>> = [
      {
        "@type": "ListItem",
        position: 1,
        name: "হোম",
        item: "https://www.quraan.bd",
      },
      {
        "@type": "ListItem",
        position: 2,
        name: "কুরআন",
        item: "https://www.quraan.bd/#surahs",
      },
      {
        "@type": "ListItem",
        position: 3,
        name: `সুরা ${metaObj.name_bn} (সুরা ${sIdBn} / Surah ${sId})`,
        item: `https://www.quraan.bd/surah/${sId}`,
      },
    ];

    if (isValidAyah) {
      breadcrumbItems.push({
        "@type": "ListItem",
        position: 4,
        name: `আয়াত ${ayahBn} (${sIdBn}:${ayahBn} / ${sId}:${rawAyah})`,
        item: canonicalHref,
      });
    }

    const jsonLdItems: Array<Record<string, unknown>> = [
      {
        "@context": "https://schema.org",
        "@type": "BreadcrumbList",
        itemListElement: breadcrumbItems,
      },
      {
        "@context": "https://schema.org",
        "@type": "WebPage",
        "@id": `${canonicalHref}#webpage`,
        url: canonicalHref,
        name: pageTitle,
        description: pageDesc,
        alternateName: isValidAyah
          ? [
              `${sIdBn}:${ayahBn}`,
              `${sIdBn}/${ayahBn}`,
              `${sIdBn}ঃ${ayahBn}`,
              `${sId}:${rawAyah}`,
              `${sId}/${rawAyah}`,
              `সুরা ${sIdBn} আয়াত ${ayahBn}`,
              `সূরা ${metaObj.name_bn} আয়াত ${ayahBn}`,
              `Surah ${nameEn} ${sId}:${rawAyah}`,
              `Surah ${sId}:${rawAyah}`,
              "কুরআন অন্বেষা",
              "Qur'an Explorer",
              "Quran Explorer",
              "বৈজ্ঞানিক অনুবাদ",
              "Scientific Translation",
              "কুরআনের বৈজ্ঞানিক অনুবাদ",
              "Quran Scientific Translation",
              `সূরা ${metaObj.name_bn} বৈজ্ঞানিক অনুবাদ`,
              `Surah ${nameEn} Scientific Translation`
            ]
          : [
              `সুরা ${sIdBn}`,
              `সূরা ${sIdBn}`,
              `Surah ${sId}`,
              `Surah ${nameEn}`,
              metaObj.name_bn,
              `সূরা ${metaObj.name_bn}`,
              "কুরআন অন্বেষা",
              "Qur'an Explorer",
              "Quran Explorer",
              "বৈজ্ঞানিক অনুবাদ",
              "Scientific Translation",
              "কুরআনের বৈজ্ঞানিক অনুবাদ",
              "Quran Scientific Translation",
              `সূরা ${metaObj.name_bn} বৈজ্ঞানিক অনুবাদ`,
              `Surah ${nameEn} Scientific Translation`
            ],
        about: [
          "কুরআন অন্বেষা",
          "Qur'an Explorer",
          "বৈজ্ঞানিক অনুবাদ",
          "Scientific Translation"
        ],
        isPartOf: {
          "@type": "WebSite",
          "@id": "https://www.quraan.bd/#website",
          name: "কুরআন অন্বেষা — Quran Explorer",
        },
        inLanguage: ["bn", "ar", "en"],
      },
    ];

    return {
      meta: [
        { title: pageTitle },
        { name: "description", content: pageDesc },
        { name: "keywords", content: pageKeywords },
        { property: "og:type", content: "article" },
        { property: "og:url", content: ogHref },
        { property: "og:site_name", content: "কুরআন অন্বেষা — Quran Explorer" },
        { property: "og:title", content: pageTitle },
        { property: "og:description", content: pageDesc },
        { property: "og:image", content: "https://www.quraan.bd/og-preview-v3.jpg" },
        { property: "og:image:secure_url", content: "https://www.quraan.bd/og-preview-v3.jpg" },
        { property: "og:image:type", content: "image/jpeg" },
        { property: "og:image:width", content: "1200" },
        { property: "og:image:height", content: "630" },
        { property: "og:image:alt", content: pageTitle },
        { name: "twitter:card", content: "summary_large_image" },
        { name: "twitter:title", content: pageTitle },
        { name: "twitter:description", content: pageDesc },
        { name: "twitter:image", content: "https://www.quraan.bd/og-preview-v3.jpg" },
      ],
      links: [
        { rel: "canonical", href: canonicalHref },
      ],
      scripts: [
        {
          type: "application/ld+json",
          children: JSON.stringify(jsonLdItems),
        },
      ],
    };
  },
  component: SurahDetailPage,
});

export type QuranWord = {
  id?: number;
  position: number;
  text_uthmani: string;
  transliteration?: string;
  translation_bn?: string;
  translation_en?: string;
  root?: string;
  lemma?: string;
  grammar_bn?: string;
};

export type EnglishTranslations = {
  sahih_international?: string;
  pickthall?: string;
  yusuf_ali?: string;
  shakir?: string;
  muhammad_sarwar?: string;
  mohsin_khan?: string;
  arberry?: string;
};

export type QuranAyah = {
  surah: number;
  ayah: number;
  text_uthmani?: string;
  transliteration?: string;
  conventional_bn?: string;
  conventional_en?: string;
  translation_bn?: string;
  translation_en?: string;
  modern_translation_bn?: string;
  modern_translation_en?: string;
  scientific_translation_bn?: string;
  scientific_translation_en?: string;
  lexicon_modern_notes?: string;
  meta_bn?: string;
  meta_en?: string;
  saved_at?: number;
  english_translations?: EnglishTranslations;
  words: QuranWord[];
};

export type SurahData = {
  surah: number;
  ayahs: QuranAyah[];
};

export function getAyahTranslationText(ayah: QuranAyah, track: TranslationAudioTrack): string {
  const pickValid = (...vals: Array<string | undefined | null>) =>
    vals.find((v) => typeof v === "string" && v.trim().length > 0 && v.trim() !== "—") || "";

  let text = "";
  switch (track) {
    case "conventional_bn":
      text = pickValid(
        ayah.conventional_bn,
        ayah.translation_bn,
        ayah.modern_translation_bn,
        ayah.scientific_translation_bn
      );
      break;
    case "modern_bn":
      text = pickValid(
        ayah.modern_translation_bn,
        ayah.scientific_translation_bn,
        ayah.conventional_bn,
        ayah.translation_bn
      );
      break;
    case "conventional_en":
      text = pickValid(
        ayah.conventional_en,
        ayah.translation_en,
        ayah.scientific_translation_en
      );
      break;
    case "modern_en":
      text = pickValid(
        ayah.modern_translation_en,
        ayah.scientific_translation_en,
        ayah.conventional_en,
        ayah.translation_en
      );
      break;
  }
  return text
    .replace(/<[^>]*>/g, " ")
    .replace(/\[\d+\]/g, "")
    .replace(/[\{\}\[\]\<\>]/g, "")
    .replace(/\s+/g, " ")
    .trim();
}

export function getVoiceForTrack(track: TranslationAudioTrack): string {
  if (track.endsWith("_bn")) {
    return "bn-BD-PradeepNeural"; // Syed Ismat Toha Recitation Voice Persona
  }
  return "en-US-GuyNeural"; // Natural American Male Human Voice
}

function toEnglishNumber(str: string): string {
  const bnToEn: Record<string, string> = {
    "০": "0", "১": "1", "২": "2", "৩": "3", "৪": "4",
    "৫": "5", "৬": "6", "৭": "7", "৮": "8", "৯": "9",
  };
  return str.replace(/[০-৯]/g, (d) => bnToEn[d] || d);
}

function formatNumber(num: number | string, lang: string) {
  if (lang !== "bn") return String(num);
  const bnDigits = ["০", "১", "২", "৩", "৪", "৫", "৬", "৭", "৮", "৯"];
  return String(num).replace(/\d/g, (d) => bnDigits[Number(d)]);
}

function extractIntelligentRoot(wordObj: QuranWord): string {
  return extractAuthenticRoot(wordObj);
}

export const hasBengaliScript = (text?: string | null): boolean => {
  if (!text) return false;
  return /[\u0980-\u09FF]/.test(text);
};

// Core English-to-Bengali metadata translation mappings
export const METADATA_TRANSLATION_MAP: Record<string, string> = {
  "root directory authentication": "মহাজাগতিক সোর্স কোড ও সার্বজনীন অনুগ্রহ",
  "cosmic source code & universal boundless grace": "মহাজাগতিক সোর্স কোড ও সার্বজনীন অনুগ্রহ",
  "universal harmonic order & cosmic system architect": "মহাজাগতিক সামঞ্জস্য ও সিস্টেম আর্কিটেকচার",
  "boundless universal providence & dynamic homeostasis": "সর্বব্যাপী মহাজাগতিক রহমত ও হোমিওস্ট্যাসিস",
  "ultimate causal accountability & cosmological audit": "চূড়ান্ত ফলাফল ও মহাজাগতিক অডিট ফেজ",
  "cognitive synchronization & central resource invocation": "চেতনার পূর্ণ সমর্পণ ও সেন্ট্রাল রিসোর্স কোয়েরি",
  "optimal trajectory & upright cognitive guidance": "সর্বোত্তম গতিপথ ও সত্যে অবিচলতার আবেদন",
  "enlightened trajectory vs. intentional distortion and cognitive drift": "অনুগ্রহপ্রাপ্তদের গতিপথ ও অবক্ষয়-বিভ্রান্তি ফিল্টারিং",
  "data-blessing stream allocation": "অনুগ্রহপ্রাপ্তদের গতিপথ ও অবক্ষয়-বিভ্রান্তি ফিল্টারিং",
  "data-blessing stream allocation & error filtering": "অনুগ্রহপ্রাপ্তদের গতিপথ ও অবক্ষয়-বিভ্রান্তি ফিল্টারিং",
  "the pedagogical protocol: elevating the unlettered via revelatory transmission": "ঐশী ট্রান্সমিশনের মাধ্যমে নিরক্ষর জাতিকে উন্নত করার শিক্ষামূলক পদ্ধতি",
  "functional submission protocol & plasma entity (iblis) deviation": "ফাংশনাল সাবমিশন প্রটোকল ও প্লাজমা সত্তার (ইবলিস) বিচ্যুতি",
};

export const getAyahMetadataDisplay = (
  ayah: { meta_bn?: string | null; meta_en?: string | null },
  lang: string
): string => {
  if (lang === "bn") {
    // 1. If meta_bn contains genuine Bengali characters, prioritize it
    if (ayah.meta_bn && hasBengaliScript(ayah.meta_bn)) {
      return ayah.meta_bn.trim();
    }
    // 2. Check if meta_bn matches known English phrase in dictionary
    const keyBn = (ayah.meta_bn || "").toLowerCase().trim();
    if (keyBn && METADATA_TRANSLATION_MAP[keyBn]) {
      return METADATA_TRANSLATION_MAP[keyBn];
    }
    // 3. Check if meta_en matches known dictionary phrases
    const keyEn = (ayah.meta_en || "").toLowerCase().trim();
    if (keyEn && METADATA_TRANSLATION_MAP[keyEn]) {
      return METADATA_TRANSLATION_MAP[keyEn];
    }
    // 4. Fallback to existing meta_bn or meta_en
    if (ayah.meta_bn && ayah.meta_bn.trim().length > 0) {
      return ayah.meta_bn.trim();
    }
    return ayah.meta_en?.trim() || "";
  }
  // English mode
  const enVal = (ayah.meta_en || "").trim();
  if (enVal && !enVal.includes("Root Directory Authentication")) {
    return enVal;
  }
  return enVal || ayah.meta_bn?.trim() || "";
};

export const sanitizeSurahData = (data: SurahData, sId: number): SurahData => {
  if (!data?.ayahs) return data;
  data.ayahs.forEach((a) => {
    // If Bengali metadata is polluted with English placeholder, heal it
    if (a.meta_bn && !hasBengaliScript(a.meta_bn)) {
      const mapped = METADATA_TRANSLATION_MAP[a.meta_bn.toLowerCase().trim()];
      if (mapped) {
        a.meta_bn = mapped;
      }
    }
    // Fix Ayah 1:1 if generic placeholder
    if (sId === 1 && a.ayah === 1) {
      if (!a.meta_bn || !hasBengaliScript(a.meta_bn)) {
        a.meta_bn = "মহাজাগতিক সোর্স কোড ও সার্বজনীন অনুগ্রহ";
      }
      if (!a.meta_en || a.meta_en.trim() === "Root Directory Authentication") {
        a.meta_en = "Cosmic Source Code & Universal Boundless Grace";
      }
    }
    // Fix Ayah 1:7 if generic placeholder
    if (sId === 1 && a.ayah === 7) {
      if (!a.meta_bn || !hasBengaliScript(a.meta_bn)) {
        a.meta_bn = "অনুগ্রহপ্রাপ্তদের গতিপথ ও অবক্ষয়-বিভ্রান্তি ফিল্টারিং";
      }
      if (!a.meta_en || a.meta_en.includes("Data-blessing")) {
        a.meta_en = "Enlightened Trajectory vs. Intentional Distortion and Cognitive Drift";
      }
    }
  });
  return data;
};

const applyLocalMetaOverrides = (sId: number, data: SurahData) => {
  if (typeof window !== "undefined" && data?.ayahs) {
    data.ayahs.forEach((a) => {
      try {
        const saved = localStorage.getItem(`quran_ayah_meta_${sId}_${a.ayah}`);
        if (saved) {
          const parsed = JSON.parse(saved);
          if (parsed.meta_bn && typeof parsed.meta_bn === "string" && parsed.meta_bn.trim().length > 0 && !/Surah\s+\d+\s+Ayah\s+\d+\s+Theme/i.test(parsed.meta_bn)) {
            const savedHasBn = hasBengaliScript(parsed.meta_bn);
            const localHasBn = a.meta_bn && hasBengaliScript(a.meta_bn);
            // Only accept saved meta_bn if it has Bengali script, or if the base JSON has no Bengali text
            if (savedHasBn || !localHasBn) {
              a.meta_bn = parsed.meta_bn.trim();
            }
          }
          if (parsed.meta_en && typeof parsed.meta_en === "string" && parsed.meta_en.trim().length > 0 && !/Surah\s+\d+\s+Ayah\s+\d+\s+Theme/i.test(parsed.meta_en)) {
            if (!parsed.meta_en.includes("Root Directory Authentication") || !a.meta_en) {
              a.meta_en = parsed.meta_en.trim();
            }
          }
          if (parsed.modern_translation_bn && typeof parsed.modern_translation_bn === "string" && parsed.modern_translation_bn.trim().length > 0 && parsed.modern_translation_bn.trim() !== "—") {
            a.modern_translation_bn = parsed.modern_translation_bn.trim();
            if (parsed.saved_at) (a as any).saved_at = parsed.saved_at;
          }
          if (parsed.modern_translation_en && typeof parsed.modern_translation_en === "string" && parsed.modern_translation_en.trim().length > 0 && parsed.modern_translation_en.trim() !== "—") {
            a.modern_translation_en = parsed.modern_translation_en.trim();
            if (parsed.saved_at) (a as any).saved_at = parsed.saved_at;
          }
          if (parsed.scientific_translation_bn && typeof parsed.scientific_translation_bn === "string" && parsed.scientific_translation_bn.trim().length > 0) {
            a.scientific_translation_bn = parsed.scientific_translation_bn.trim();
          }
          if (parsed.scientific_translation_en && typeof parsed.scientific_translation_en === "string" && parsed.scientific_translation_en.trim().length > 0) {
            a.scientific_translation_en = parsed.scientific_translation_en.trim();
          }
          if (parsed.lexicon_modern_notes && typeof parsed.lexicon_modern_notes === "string" && parsed.lexicon_modern_notes.trim().length > 0) {
            a.lexicon_modern_notes = parsed.lexicon_modern_notes.trim();
          }
          if (parsed.conventional_bn && typeof parsed.conventional_bn === "string" && parsed.conventional_bn.trim().length > 0) {
            a.conventional_bn = parsed.conventional_bn.trim();
            (a as any).translation_bn = parsed.conventional_bn.trim();
            (a as any).bn_text = parsed.conventional_bn.trim();
          }
          if (parsed.conventional_en && typeof parsed.conventional_en === "string" && parsed.conventional_en.trim().length > 0) {
            a.conventional_en = parsed.conventional_en.trim();
            (a as any).translation_en = parsed.conventional_en.trim();
            (a as any).en_text = parsed.conventional_en.trim();
          }
        }
      } catch {}
    });
  }
  return sanitizeSurahData(data, sId);
};

const applyCloudOverrides = async (sId: number, data: SurahData): Promise<SurahData> => {
  try {
    // Parallel fetch Edge D1 and Supabase overrides
    const [d1Result, metaResult, verseResult, transResult, englishResult] = await Promise.all([
      fetch(`/api/public/verse-translations?surah=${sId}`)
        .then((r) => (r.ok ? r.json() : null))
        .catch(() => null),
      (supabase as any).from("ayah_metadata").select("ayah, meta_bn, meta_en").eq("surah", sId),
      (supabase as any)
        .from("quran_verses")
        .select("ayah, conventional_bn, conventional_en, modern_translation_bn, modern_translation_en, lexicon_modern_notes, meta_bn, meta_en, updated_at")
        .eq("surah", sId),
      (supabase as any).from("verse_translations").select("ayah, lang, text, note, updated_at").eq("surah", sId),
      (supabase as any).from("quran_english_translations").select("*").eq("surah", sId),
    ]);

    const metaRows = metaResult?.data;
    const verseRows = verseResult?.data;
    const transRows = transResult?.data;
    const englishRows = englishResult?.data;

    // 0. Primary Edge D1 Overrides (sub-5ms Cloudflare D1 query)
    if (d1Result?.byAyah && data?.ayahs) {
      for (const a of data.ayahs) {
        const row = d1Result.byAyah[a.ayah];
        if (row) {
          if (row.modern_translation_bn && row.modern_translation_bn !== "—") {
            a.modern_translation_bn = row.modern_translation_bn;
            (a as any).saved_at = Date.now();
          }
          if (row.modern_translation_en && row.modern_translation_en !== "—") {
            a.modern_translation_en = row.modern_translation_en;
            (a as any).saved_at = Date.now();
          }
          if (row.scientific_translation_bn && row.scientific_translation_bn !== "—") {
            a.scientific_translation_bn = row.scientific_translation_bn;
          }
          if (row.scientific_translation_en && row.scientific_translation_en !== "—") {
            a.scientific_translation_en = row.scientific_translation_en;
          }
          if (row.conventional_bn) {
            a.conventional_bn = row.conventional_bn;
            (a as any).translation_bn = row.conventional_bn;
            (a as any).bn_text = row.conventional_bn;
          }
          if (row.conventional_en) {
            a.conventional_en = row.conventional_en;
            (a as any).translation_en = row.conventional_en;
            (a as any).en_text = row.conventional_en;
          }
          if (row.meta_bn && !/Surah\s+\d+\s+Ayah\s+\d+\s+Theme/i.test(row.meta_bn)) {
            a.meta_bn = row.meta_bn;
          }
          if (row.meta_en && !/Surah\s+\d+\s+Ayah\s+\d+\s+Theme/i.test(row.meta_en)) {
            a.meta_en = row.meta_en;
          }
          if (row.lexicon_modern_notes) {
            a.lexicon_modern_notes = row.lexicon_modern_notes;
          }
          if (row.words && Array.isArray(a.words)) {
            for (const w of a.words) {
              const wPos = w.position ?? w.word ?? w.id;
              const d1Word = row.words[wPos];
              if (d1Word) {
                if (d1Word.scientific_bn) (w as any).scientific_bn = d1Word.scientific_bn;
                if (d1Word.modern_bn) (w as any).modern_bn = d1Word.modern_bn;
                if (d1Word.conventional_bn) {
                  (w as any).conventional_bn = d1Word.conventional_bn;
                  (w as any).translation_bn = d1Word.conventional_bn;
                }
              }
            }
          }
        }
      }
    }

    // 1. Metadata overrides
    if (metaRows && metaRows.length > 0 && data?.ayahs) {
      const metaMap = new Map<number, { meta_bn?: string | null; meta_en?: string | null }>();
      for (const row of metaRows) {
        metaMap.set(row.ayah, row);
      }
      for (const a of data.ayahs) {
        const cloudMeta = metaMap.get(a.ayah);
        if (cloudMeta) {
          if (cloudMeta.meta_bn && typeof cloudMeta.meta_bn === "string" && cloudMeta.meta_bn.trim().length > 0 && !/Surah\s+\d+\s+Ayah\s+\d+\s+Theme/i.test(cloudMeta.meta_bn)) {
            const cloudHasBn = hasBengaliScript(cloudMeta.meta_bn);
            const localHasBn = a.meta_bn && hasBengaliScript(a.meta_bn);
            if (cloudHasBn || !localHasBn) {
              a.meta_bn = cloudMeta.meta_bn.trim();
            }
          }
          if (cloudMeta.meta_en && typeof cloudMeta.meta_en === "string" && cloudMeta.meta_en.trim().length > 0 && !/Surah\s+\d+\s+Ayah\s+\d+\s+Theme/i.test(cloudMeta.meta_en)) {
            if (!cloudMeta.meta_en.includes("Root Directory Authentication") || !a.meta_en) {
              a.meta_en = cloudMeta.meta_en.trim();
            }
          }
        }
      }
    }

    // 2. Verse overrides
    if (verseRows && verseRows.length > 0 && data?.ayahs) {
      const verseMap = new Map<number, any>();
      for (const row of verseRows) {
        verseMap.set(row.ayah, row);
      }
      for (const a of data.ayahs) {
        const cloudVerse = verseMap.get(a.ayah);
        if (cloudVerse) {
          if (cloudVerse.conventional_bn && typeof cloudVerse.conventional_bn === "string" && cloudVerse.conventional_bn.trim().length > 0) {
            a.conventional_bn = cloudVerse.conventional_bn.trim();
            (a as any).translation_bn = cloudVerse.conventional_bn.trim();
            (a as any).bn_text = cloudVerse.conventional_bn.trim();
          }
          if (cloudVerse.conventional_en && typeof cloudVerse.conventional_en === "string" && cloudVerse.conventional_en.trim().length > 0) {
            a.conventional_en = cloudVerse.conventional_en.trim();
            (a as any).translation_en = cloudVerse.conventional_en.trim();
            (a as any).en_text = cloudVerse.conventional_en.trim();
          }
          const cloudUpdatedAt = cloudVerse.updated_at ? new Date(cloudVerse.updated_at).getTime() : Date.now();
          if (cloudVerse.modern_translation_bn && typeof cloudVerse.modern_translation_bn === "string" && cloudVerse.modern_translation_bn.trim().length > 0 && cloudVerse.modern_translation_bn.trim() !== "—") {
            a.modern_translation_bn = cloudVerse.modern_translation_bn.trim();
            (a as any).saved_at = cloudUpdatedAt;
          }
          if (cloudVerse.modern_translation_en && typeof cloudVerse.modern_translation_en === "string" && cloudVerse.modern_translation_en.trim().length > 0 && cloudVerse.modern_translation_en.trim() !== "—") {
            a.modern_translation_en = cloudVerse.modern_translation_en.trim();
            (a as any).saved_at = cloudUpdatedAt;
          }
          if (cloudVerse.scientific_translation_bn && typeof cloudVerse.scientific_translation_bn === "string" && cloudVerse.scientific_translation_bn.trim().length > 0 && cloudVerse.scientific_translation_bn.trim() !== "—") {
            a.scientific_translation_bn = cloudVerse.scientific_translation_bn.trim();
          }
          if (cloudVerse.scientific_translation_en && typeof cloudVerse.scientific_translation_en === "string" && cloudVerse.scientific_translation_en.trim().length > 0 && cloudVerse.scientific_translation_en.trim() !== "—") {
            a.scientific_translation_en = cloudVerse.scientific_translation_en.trim();
          }
          if (cloudVerse.lexicon_modern_notes && typeof cloudVerse.lexicon_modern_notes === "string" && cloudVerse.lexicon_modern_notes.trim().length > 0) {
            a.lexicon_modern_notes = cloudVerse.lexicon_modern_notes.trim();
          }
          if (cloudVerse.meta_bn && typeof cloudVerse.meta_bn === "string" && cloudVerse.meta_bn.trim().length > 0 && !/Surah\s+\d+\s+Ayah\s+\d+\s+Theme/i.test(cloudVerse.meta_bn)) {
            const cloudHasBn = hasBengaliScript(cloudVerse.meta_bn);
            const localHasBn = a.meta_bn && hasBengaliScript(a.meta_bn);
            if (cloudHasBn || !localHasBn) {
              a.meta_bn = cloudVerse.meta_bn.trim();
            }
          }
          if (cloudVerse.meta_en && typeof cloudVerse.meta_en === "string" && cloudVerse.meta_en.trim().length > 0 && !/Surah\s+\d+\s+Ayah\s+\d+\s+Theme/i.test(cloudVerse.meta_en)) {
            if (!cloudVerse.meta_en.includes("Root Directory Authentication") || !a.meta_en) {
              a.meta_en = cloudVerse.meta_en.trim();
            }
          }
        }
      }
    }

    // 3. Translation overrides
    if (transRows && transRows.length > 0 && data?.ayahs) {
      for (const row of transRows) {
        const a = data.ayahs.find((item) => item.ayah === row.ayah);
        if (a && row.text && typeof row.text === "string" && row.text.trim().length > 0) {
          const tTrim = row.text.trim();
          const rowUpdatedAt = row.updated_at ? new Date(row.updated_at).getTime() : Date.now();
          if (row.lang === "bn_std" || row.lang === "conventional_bn") {
            a.conventional_bn = tTrim;
            (a as any).translation_bn = tTrim;
            (a as any).bn_text = tTrim;
          } else if (row.lang === "en_std" || row.lang === "conventional_en") {
            a.conventional_en = tTrim;
            (a as any).translation_en = tTrim;
            (a as any).en_text = tTrim;
          } else if (row.lang === "bn" || row.lang === "modern_bn" || row.lang === "modern_translation_bn") {
            if (tTrim.length > 0 && tTrim !== "—") {
              a.modern_translation_bn = tTrim;
              (a as any).saved_at = rowUpdatedAt;
            }
          } else if (row.lang === "en" || row.lang === "modern_en" || row.lang === "modern_translation_en") {
            if (tTrim.length > 0 && tTrim !== "—") {
              a.modern_translation_en = tTrim;
              (a as any).saved_at = rowUpdatedAt;
            }
          } else if (row.lang === "scientific_bn" || row.lang === "scientific_translation_bn") {
            if (tTrim.length > 0 && tTrim !== "—") {
              a.scientific_translation_bn = tTrim;
            }
          } else if (row.lang === "scientific_en" || row.lang === "scientific_translation_en") {
            if (tTrim.length > 0 && tTrim !== "—") {
              a.scientific_translation_en = tTrim;
            }
          }
        }
      }
    }

    // 4. Baseline 7 English Translations (embedded in surahs/*.json; fallback to english_translations/*.json if missing)
    if (data?.ayahs) {
      const needsLocalFetch = data.ayahs.some(
        (a) => !a.english_translations || !a.english_translations.pickthall
      );
      if (needsLocalFetch) {
        try {
          const engRes = await fetch(`/data/quran/english_translations/${sId}.json?v=${APP_DATA_VERSION}`);
          if (engRes.ok) {
            const localEnglishMap = await engRes.json();
            for (const a of data.ayahs) {
              const eng = localEnglishMap[String(a.ayah)] || localEnglishMap[a.ayah];
              if (eng) {
                a.english_translations = {
                  sahih_international: eng.sahih_international || a.english_translations?.sahih_international || "",
                  pickthall: eng.pickthall || a.english_translations?.pickthall || "",
                  yusuf_ali: eng.yusuf_ali || a.english_translations?.yusuf_ali || "",
                  shakir: eng.shakir || a.english_translations?.shakir || "",
                  muhammad_sarwar: eng.muhammad_sarwar || a.english_translations?.muhammad_sarwar || "",
                  mohsin_khan: eng.mohsin_khan || a.english_translations?.mohsin_khan || "",
                  arberry: eng.arberry || a.english_translations?.arberry || "",
                };
              }
            }
          }
        } catch (e) {
          console.warn("Failed to fetch fallback english translations for Surah", sId, e);
        }
      }
    }

    // 5. Cloud English Translations overrides from Supabase (quran_english_translations)
    if (englishRows && englishRows.length > 0 && data?.ayahs) {
      const engMap = new Map<number, any>();
      for (const row of englishRows) {
        engMap.set(row.ayah, row);
      }
      for (const a of data.ayahs) {
        const cloudEng = engMap.get(a.ayah);
        if (cloudEng) {
          a.english_translations = {
            sahih_international: cloudEng.sahih_international || a.english_translations?.sahih_international || "",
            pickthall: cloudEng.pickthall || a.english_translations?.pickthall || "",
            yusuf_ali: cloudEng.yusuf_ali || a.english_translations?.yusuf_ali || "",
            shakir: cloudEng.shakir || a.english_translations?.shakir || "",
            muhammad_sarwar: cloudEng.muhammad_sarwar || a.english_translations?.muhammad_sarwar || "",
            mohsin_khan: cloudEng.mohsin_khan || a.english_translations?.mohsin_khan || "",
            arberry: cloudEng.arberry || a.english_translations?.arberry || "",
          };
        }
      }
    }
  } catch (err) {
    console.warn("Failed to fetch Supabase cloud overrides for Surah", sId, err);
  }

  // Also apply local localStorage overrides on top (e.g. recent offline edits)
  applyLocalMetaOverrides(sId, data);
  return data;
};

const APP_DATA_VERSION = "20261025_v86_en_bn_full_consistency_match";

const isCapacitorPlatform = (): boolean => {
  if (typeof window === "undefined") return false;
  const origin = window.location.origin;
  return (
    origin.startsWith("capacitor://") ||
    origin.startsWith("ionic://") ||
    origin.startsWith("file:") ||
    (window as any).Capacitor !== undefined ||
    (window as any).QuranNative !== undefined ||
    window.location.hostname.includes("androidplatform.net")
  );
};

const getSurahJsonUrl = (sId: number, isInit = false): string => {
  const sub = isInit ? "init/" : "";
  return `/data/quran/surahs/${sub}${sId}.json?v=${APP_DATA_VERSION}`;
};

// In-memory RAM cache for instantaneous (0ms) surah verse loads across components
const inMemorySurahCache = new Map<number, SurahData>();
const inFlightSurahFetches = new Map<number, Promise<SurahData>>();

const isOfflineDataStale = (sId: number, data: any): boolean => {
  if (!data?.ayahs || !Array.isArray(data.ayahs)) return true;
  // If data does not have the current APP_DATA_VERSION, consider it stale!
  if ((data as any).__v !== APP_DATA_VERSION) return true;

  if (sId === 2 || sId === 3) {
    const targetAyah = sId === 2 ? 286 : 40;
    const aCheck = data.ayahs.find((a: any) => a.ayah === targetAyah);
    if (!aCheck?.scientific_translation_bn || !aCheck?.scientific_translation_en) {
      return true;
    }
  }
  if (sId === 70 || sId === 73 || sId === 89 || sId === 90 || sId === 110 || sId === 114) {
    const first = data.ayahs[0];
    if (!first?.scientific_translation_bn) {
      return true;
    }
  }
  return false;
};

const fetchSurahData = async (sId: number): Promise<SurahData> => {
  // 1. In-memory RAM Cache (Instant 0ms)
  if (inMemorySurahCache.has(sId)) {
    const memData = inMemorySurahCache.get(sId)!;
    if (!isOfflineDataStale(sId, memData)) {
      return memData;
    }
    inMemorySurahCache.delete(sId);
  }

  // 2. Offline / Persistent Cache (IndexedDB + Cache Storage - 10-20ms)
  try {
    const offlineData = await getSurahOffline(sId);
    if (offlineData?.ayahs && offlineData.ayahs.length > 5) {
      if (isOfflineDataStale(sId, offlineData)) {
        // Clear stale offline cache entry so it doesn't linger
        if (typeof window !== "undefined" && "caches" in window) {
          caches.open("quran_surah_text_cache_v2").then((c) => c.delete(`/data/quran/surahs/${sId}.json`)).catch(() => {});
        }
      } else {
        sanitizeSurahData(offlineData, sId);
        applyLocalMetaOverrides(sId, offlineData);
        inMemorySurahCache.set(sId, offlineData);

        // Non-blocking background sync if online
        if (typeof navigator === "undefined" || navigator.onLine) {
          fetch(getSurahJsonUrl(sId, false))
            .then((r) => (r.ok ? r.json() : null))
            .then(async (fresh) => {
              if (fresh?.ayahs && fresh.ayahs.length > 0) {
                (fresh as any).__v = APP_DATA_VERSION;
                sanitizeSurahData(fresh, sId);
                await applyCloudOverrides(sId, fresh);
                applyLocalMetaOverrides(sId, fresh);
                await saveSurahOffline(sId, fresh);
                inMemorySurahCache.set(sId, fresh);
                if (typeof window !== "undefined") {
                  window.dispatchEvent(
                    new CustomEvent("quran:verses-cloud-applied", {
                      detail: { surahId: sId, data: fresh },
                    })
                  );
                }
              }
            })
            .catch(() => {});
        }
        return offlineData;
      }
    }
  } catch {}

  // 3. Deduplicate in-flight fetch promise to prevent duplicate network round-trips
  if (inFlightSurahFetches.has(sId)) {
    return inFlightSurahFetches.get(sId)!;
  }

  const fetchPromise = (async () => {
    // 4. Fetch directly from static JSON (Cloudflare Edge CDN / Capacitor remote)
    const url = getSurahJsonUrl(sId, false);
    try {
      const res = await fetch(url);
      if (res.ok) {
        const freshData: SurahData = await res.json();
        (freshData as any).__v = APP_DATA_VERSION;
        sanitizeSurahData(freshData, sId);
        applyLocalMetaOverrides(sId, freshData);
        try {
          await applyCloudOverrides(sId, freshData);
          applyLocalMetaOverrides(sId, freshData);
        } catch (cloudErr) {
          console.warn(`Cloud overrides notice for Surah ${sId}:`, cloudErr);
        }
        inMemorySurahCache.set(sId, freshData);
        saveSurahOffline(sId, freshData).catch(() => {});
        return freshData;
      }
    } catch (err) {
      console.warn(`Static fetch failed for Surah ${sId}, checking offline storage...`, err);
    }

    // 5. Fallback to unversioned local static path (bundled in APK)
    try {
      const fallbackRes = await fetch(`/data/quran/surahs/${sId}.json`);
      if (fallbackRes.ok) {
        const freshData: SurahData = await fallbackRes.json();
        (freshData as any).__v = APP_DATA_VERSION;
        sanitizeSurahData(freshData, sId);
        applyLocalMetaOverrides(sId, freshData);
        try {
          await applyCloudOverrides(sId, freshData);
          applyLocalMetaOverrides(sId, freshData);
        } catch {}
        inMemorySurahCache.set(sId, freshData);
        saveSurahOffline(sId, freshData).catch(() => {});
        return freshData;
      }
    } catch {}

    throw new Error(`Failed to load Surah ${sId}`);
  })().finally(() => {
    inFlightSurahFetches.delete(sId);
  });

  inFlightSurahFetches.set(sId, fetchPromise);
  return fetchPromise;
};

const fetchSurahInitData = async (sId: number, targetAyah?: number): Promise<SurahData> => {
  // যদি টার্গেট আয়াত প্রথম ৫টি আয়াতের বাইরে হয়, মেমরি ও অফলাইন ক্যাশ দিয়ে অবিলম্বে রিটার্ন করা হবে
  if (targetAyah && targetAyah > 5) {
    if (inMemorySurahCache.has(sId)) {
      const memData = inMemorySurahCache.get(sId)!;
      if (!isOfflineDataStale(sId, memData)) {
        return memData;
      }
      inMemorySurahCache.delete(sId);
    }
    try {
      const offlineData = await getSurahOffline(sId);
      if (offlineData?.ayahs && offlineData.ayahs.length >= targetAyah && !isOfflineDataStale(sId, offlineData)) {
        sanitizeSurahData(offlineData, sId);
        applyLocalMetaOverrides(sId, offlineData);
        inMemorySurahCache.set(sId, offlineData);
        return offlineData;
      }
    } catch {}
    return fetchSurahData(sId);
  }

  // 1. In-memory check (0ms)
  if (inMemorySurahCache.has(sId)) {
    const memData = inMemorySurahCache.get(sId)!;
    if (!isOfflineDataStale(sId, memData)) {
      return memData;
    }
    inMemorySurahCache.delete(sId);
  }

  // 2. Offline fallback (IndexedDB) - if user has visited or downloaded before, instant!
  try {
    const offlineData = await getSurahOffline(sId);
    if (offlineData?.ayahs && offlineData.ayahs.length > 0 && !isOfflineDataStale(sId, offlineData)) {
      sanitizeSurahData(offlineData, sId);
      applyLocalMetaOverrides(sId, offlineData);
      inMemorySurahCache.set(sId, offlineData);
      // Non-blocking background sync: when online, fetch newest data from remote server and refresh cache
      if (typeof navigator === "undefined" || navigator.onLine) {
        fetch(getSurahJsonUrl(sId, false))
          .then((r) => (r.ok ? r.json() : null))
          .then(async (fresh) => {
            if (fresh?.ayahs && fresh.ayahs.length > 0) {
              (fresh as any).__v = APP_DATA_VERSION;
              sanitizeSurahData(fresh, sId);
              await applyCloudOverrides(sId, fresh);
              applyLocalMetaOverrides(sId, fresh);
              await saveSurahOffline(sId, fresh);
              inMemorySurahCache.set(sId, fresh);
              if (typeof window !== "undefined") {
                window.dispatchEvent(
                  new CustomEvent("quran:verses-cloud-applied", {
                    detail: { surahId: sId, data: fresh },
                  })
                );
              }
            }
          })
          .catch(() => {});
      }
      return offlineData;
    }
  } catch {}

  // In Capacitor APK, all full surahs are bundled locally in assets; load full surah directly
  if (isCapacitorPlatform()) {
    return fetchSurahData(sId);
  }

  // 3. Fetch lightweight init JSON (~15 KB, first 5 ayahs) - returns in 5-15ms!
  const initUrl = getSurahJsonUrl(sId, true);
  try {
    const res = await fetch(initUrl);
    if (res.ok) {
      const initData: SurahData = await res.json();
      sanitizeSurahData(initData, sId);
      applyLocalMetaOverrides(sId, initData);

      try {
        await Promise.race([
          applyCloudOverrides(sId, initData),
          new Promise((_, reject) => setTimeout(() => reject("timeout"), 400)),
        ]);
        applyLocalMetaOverrides(sId, initData);
      } catch {}

      inMemorySurahCache.set(sId, initData);
      saveSurahOffline(sId, initData).catch(() => {});

      applyCloudOverrides(sId, initData)
        .then((updated) => {
          applyLocalMetaOverrides(sId, updated);
          saveSurahOffline(sId, updated).catch(() => {});
          inMemorySurahCache.set(sId, updated);
          if (typeof window !== "undefined") {
            window.dispatchEvent(
              new CustomEvent("quran:verses-cloud-applied", {
                detail: { surahId: sId, data: updated },
              })
            );
          }
        })
        .catch(() => {});

      return initData;
    }
  } catch (err) {
    console.warn(`Init fetch failed for Surah ${sId}, falling back to full static...`, err);
  }

  // 4. Fallback to full static
  return fetchSurahData(sId);
};

function createMaleSpeechUtterance(text: string, isBn: boolean): SpeechSynthesisUtterance {
  const utterance = new SpeechSynthesisUtterance(text);
  utterance.lang = isBn ? "bn-BD" : "en-US";
  utterance.pitch = 0.72;
  utterance.rate = 0.92;
  const voices = window.speechSynthesis.getVoices();
  const matchedVoice =
    voices.find(
      (v) =>
        (isBn ? v.lang.toLowerCase().startsWith("bn") : v.lang.toLowerCase().startsWith("en")) &&
        /male|pradeep|bashkar|guy|david|andrew|mark/i.test(v.name)
    ) ||
    voices.find((v) => (isBn ? v.lang.toLowerCase().startsWith("bn") : v.lang.toLowerCase().startsWith("en")));
  if (matchedVoice) utterance.voice = matchedVoice;
  return utterance;
}

const AyahJumpSearchForm = React.memo(function AyahJumpSearchForm({
  surahId,
  totalAyahs,
  onNavigate,
  onScrollToAyah,
  variant = "compact",
  className = "",
}: {
  surahId: number;
  totalAyahs: number;
  onNavigate: (targetSurah: number, targetAyah?: number) => void;
  onScrollToAyah: (ayah: number) => void;
  variant?: "compact" | "hero";
  className?: string;
}) {
  const [text, setText] = useState("");

  const executeJump = (inputVal: string) => {
    const raw = inputVal.trim();
    if (!raw) return;

    // ১. সরাসরি ডেলিমিটার ম্যাচ: "২/২৫৫", "২ঃ২৫৫", "২:255", "2-255", "২-২৫৫", "২.২৫৫" ইত্যাদি
    const directDelimMatch = raw.match(/^(\d+|[০-৯]+)\s*[:ঃ：\/\.\-–—−_\\|,\s]+\s*(\d+|[০-৯]+)$/);
    if (directDelimMatch) {
      const s = Number(toEnglishNumber(directDelimMatch[1]));
      const a = Number(toEnglishNumber(directDelimMatch[2]));
      if (s >= 1 && s <= 114) {
        const targetMeta = SURAH_META_MAP[s];
        if (targetMeta && targetMeta.total > 0 && a > targetMeta.total) {
          toast.error(`সূরা ${targetMeta.name_bn}-এ মোট ${targetMeta.total}টি আয়াত রয়েছে।`);
          return;
        }
        if (s === surahId) {
          onScrollToAyah(a);
          onNavigate(s, a);
          toast.success(`আয়াত ${a}-এ নিয়ে যাওয়া হচ্ছে...`);
        } else {
          onNavigate(s, a);
          toast.success(`সূরা ${targetMeta?.name_bn || s}, আয়াত ${a}-এ নিয়ে যাওয়া হচ্ছে...`);
        }
        setText("");
        return;
      }
    }

    // ২. স্মার্ট কুয়েরি নরম্যালাইজেশন (যেমন: বাকারা ২৫৫, সুরা ২ আয়াত ২৫৫ ইত্যাদি)
    const { targetSurah, targetAyah } = normalizeQuranQuery(raw);

    if (targetSurah && targetAyah) {
      const targetMeta = SURAH_META_MAP[targetSurah];
      if (targetMeta && targetMeta.total > 0 && targetAyah > targetMeta.total) {
        toast.error(`সূরা ${targetMeta.name_bn}-এ মোট ${targetMeta.total}টি আয়াত রয়েছে।`);
        return;
      }
      if (targetSurah === surahId) {
        onScrollToAyah(targetAyah);
        onNavigate(targetSurah, targetAyah);
        toast.success(`আয়াত ${targetAyah}-এ নিয়ে যাওয়া হচ্ছে...`);
      } else {
        onNavigate(targetSurah, targetAyah);
        toast.success(`সূরা ${targetMeta?.name_bn || targetSurah}, আয়াত ${targetAyah}-এ নিয়ে যাওয়া হচ্ছে...`);
      }
      setText("");
      return;
    }

    if (targetSurah && !targetAyah) {
      onNavigate(targetSurah);
      const targetMeta = SURAH_META_MAP[targetSurah];
      toast.success(`সূরা ${targetMeta?.name_bn || targetSurah}-এ নিয়ে যাওয়া হচ্ছে...`);
      setText("");
      return;
    }

    // অতিরিক্ত ফলব্যাক: বানান ভুল বা ফোনেটিক নামের জন্য সরাসরি searchQuranSurahs চেক
    const surahSearchResult = searchQuranSurahs(raw);
    if (surahSearchResult.matches.length > 0 && surahSearchResult.matches[0].score >= 45) {
      const topSurah = surahSearchResult.matches[0];
      if (topSurah.targetAyah) {
        onNavigate(topSurah.id, topSurah.targetAyah);
        toast.success(`সূরা ${topSurah.name_bn}, আয়াত ${topSurah.targetAyah}-এ নিয়ে যাওয়া হচ্ছে...`);
      } else {
        onNavigate(topSurah.id);
        toast.success(`সূরা ${topSurah.name_bn}-এ নিয়ে যাওয়া হচ্ছে...`);
      }
      setText("");
      return;
    }

    if (!targetSurah && targetAyah) {
      if (targetAyah <= totalAyahs) {
        onScrollToAyah(targetAyah);
        onNavigate(surahId, targetAyah);
        toast.success(`আয়াত ${targetAyah}-এ নিয়ে যাওয়া হচ্ছে...`);
      } else {
        toast.error(`এই সুরার মোট আয়াত সংখ্যা ${totalAyahs}`);
      }
      setText("");
      return;
    }

    // ৩. সরাসরি সংখ্যা ইনপুট (যেমন: ৫০, ১৮৩, ২৫৫ - চলতি সুরার আয়াত)
    const normalized = toEnglishNumber(raw);
    const singleNum = Number(normalized);
    if (!isNaN(singleNum) && singleNum > 0) {
      if (singleNum <= totalAyahs) {
        onScrollToAyah(singleNum);
        onNavigate(surahId, singleNum);
        toast.success(`আয়াত ${singleNum}-এ নিয়ে যাওয়া হচ্ছে...`);
        setText("");
        return;
      }
      toast.error(`এই সুরার মোট আয়াত সংখ্যা ${totalAyahs}`);
      setText("");
      return;
    }

    toast.error("সঠিক সুরা বা আয়াত নম্বর লিখুন (যেমন: ২/২৫৫ বা ২৫৫)");
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    executeJump(text);
  };

  if (variant === "hero") {
    return (
      <div className="w-full max-w-sm sm:max-w-md mx-auto space-y-1 sm:space-y-1.5">
        <form
          onSubmit={handleSubmit}
          className={`flex items-center gap-2 bg-[#fbf7ee]/95 dark:bg-[#12171f]/90 border border-[#c4aa82] dark:border-primary/40 rounded-full px-3 py-1 sm:py-1.5 shadow-2xs focus-within:ring-2 focus-within:ring-[#a16e03]/30 dark:focus-within:ring-primary/40 focus-within:border-[#a16e03] dark:focus-within:border-primary transition-all backdrop-blur-md ${className}`}
        >
          <Search className="size-3.5 text-[#a16e03] dark:text-primary shrink-0" />
          <input
            type="text"
            value={text}
            onChange={(e) => setText(e.target.value)}
            placeholder="সুরার নাম বা আয়াত (যেমন: বাকারা, ফাতেহা, ২/২৫৫)..."
            className="bg-transparent border-none outline-none text-xs sm:text-[13px] w-full text-foreground placeholder:text-muted-foreground font-medium"
          />
          {text && (
            <button
              type="button"
              onClick={() => setText("")}
              className="text-muted-foreground hover:text-foreground p-0.5 text-xs rounded-full shrink-0 cursor-pointer"
              title="মুছে ফেলুন"
            >
              ✕
            </button>
          )}
          <button
            type="submit"
            className="rounded-full bg-[#a16e03] hover:bg-[#855b02] text-white dark:bg-primary dark:hover:bg-primary/90 dark:text-primary-foreground px-3 py-0.5 sm:py-1 text-xs font-semibold shadow-xs transition-colors shrink-0 cursor-pointer flex items-center gap-1"
          >
            <span>যান</span>
          </button>
        </form>

        <div className="flex flex-wrap items-center justify-center gap-1 sm:gap-1.5 text-[10px] sm:text-[11px] text-[#4b3c2e]/80 dark:text-muted-foreground">
          <span className="font-medium text-[#4b3c2e] dark:text-foreground/90">ফরম্যাট:</span>
          {[
            { label: "২/২৫৫", title: "স্ল্যাশ দিয়ে ২ নম্বর সুরার ২৫৫ আয়াত" },
            { label: "২ঃ২৫৫", title: "বিসর্গ দিয়ে ২ নম্বর সুরার ২৫৫ আয়াত" },
            { label: "২:255", title: "কোলন ও মিশ্র সংখ্যা দিয়ে ২ নম্বর সুরার ২৫৫ আয়াত" },
            { label: "2-255", title: "হাইফেন দিয়ে ২ নম্বর সুরার ২৫৫ আয়াত" },
          ].map((item) => (
            <button
              key={item.label}
              type="button"
              onClick={() => {
                setText(item.label);
                executeJump(item.label);
              }}
              className="inline-flex items-center px-1.5 py-0.2 rounded bg-[#c4aa82]/25 hover:bg-[#a16e03] hover:text-white dark:bg-muted/70 dark:hover:bg-primary dark:hover:text-primary-foreground text-foreground/90 font-mono text-[10px] sm:text-[11px] font-bold transition-all cursor-pointer border border-[#c4aa82]/40 dark:border-border/60 shadow-2xs active:scale-95"
              title={item.title}
            >
              {item.label}
            </button>
          ))}
          <span className="hidden sm:inline text-[10px] text-muted-foreground">বা শুধু আয়াত (যেমন: ২৫৫)</span>
        </div>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      className={`flex items-center gap-1 bg-muted/50 border border-border/70 rounded-lg px-2 py-1 focus-within:border-foreground/30 transition-all shrink-0 ${className}`}
    >
      <Search className="size-3 text-muted-foreground shrink-0" />
      <input
        type="text"
        value={text}
        onChange={(e) => setText(e.target.value)}
        placeholder="২/২৫৫..."
        className="bg-transparent border-none outline-none text-xs w-[68px] min-[420px]:w-24 sm:w-32 text-foreground placeholder:text-muted-foreground font-medium"
      />
      <button
        type="submit"
        className="rounded bg-primary/15 dark:bg-background px-1.5 py-0.5 text-[10px] font-semibold text-primary dark:text-foreground hover:bg-primary/25 dark:hover:bg-muted transition-colors border border-primary/25 dark:border-border/50 cursor-pointer shrink-0"
      >
        যান
      </button>
    </form>
  );
});

interface LexiconNotesCardProps {
  notes: string | any[] | any;
  lang: "bn" | "en";
  isCollapsed?: boolean;
  onToggleCollapse?: () => void;
}

const LexiconNotesCard = React.memo(({ notes, lang, isCollapsed, onToggleCollapse }: LexiconNotesCardProps) => {
  if (!notes) return null;

  let rawText = "";
  if (typeof notes === "string") {
    rawText = notes.trim();
  } else if (Array.isArray(notes)) {
    rawText = notes
      .map((n) =>
        typeof n === "string"
          ? n
          : `${n.word ? n.word + " — " : ""}${n.meaning ? n.meaning + ": " : ""}${n.scientific_note || ""}`
      )
      .join("; ");
  } else {
    rawText = String(notes).trim();
  }

  if (!rawText || rawText.length === 0) return null;
  if (rawText.includes("Precision root-based semantic alignment") && rawText.length < 90) return null;

  if (isCollapsed && onToggleCollapse) {
    return (
      <div
        onClick={onToggleCollapse}
        className="mt-3 rounded-xl border border-teal-500/20 bg-teal-500/[0.03] dark:bg-teal-500/[0.06] px-3.5 py-1.5 flex items-center justify-between cursor-pointer hover:bg-teal-500/[0.08] transition-all group shadow-2xs"
        title={lang === "bn" ? "পুরো সুরার জন্য লেক্সিকন নোট প্রসারিত করুন (+)" : "Expand Lexicon Notes for entire surah (+)"}
      >
        <div className="flex items-center gap-2 text-xs font-semibold text-teal-700 dark:text-teal-300">
          <Microscope className="size-3.5 text-teal-600 dark:text-teal-400 shrink-0" />
          <span>{lang === "bn" ? "শব্দমূল ও বিজ্ঞানভিত্তিক লেক্সিকন নোট" : "Root Analysis & Scientific Lexicon"}</span>
          <span className="text-[10px] text-muted-foreground/60 hidden sm:inline">({lang === "bn" ? "গুটিয়ে রাখা হয়েছে" : "Collapsed"})</span>
        </div>
        <button
          type="button"
          className="inline-flex items-center gap-1 text-[10px] font-bold text-teal-700 dark:text-teal-300 bg-teal-500/10 group-hover:bg-teal-500/20 px-2 py-0.5 rounded-md border border-teal-500/30 shadow-2xs transition-all"
        >
          <Plus className="size-2.5" />
          <span>{lang === "bn" ? "দেখান" : "Expand"}</span>
        </button>
      </div>
    );
  }

  const segments = rawText
    .split(/;\s*(?=[A-Za-z\u0600-\u06FF\u0980-\u09FF])|\n\n+/)
    .map((s) => s.trim())
    .filter(Boolean);

  return (
    <div className="mt-3 rounded-xl border border-teal-500/25 bg-teal-500/[0.04] dark:bg-teal-500/[0.07] p-3 sm:p-4 space-y-2.5 transition-all">
      <div className="flex items-center justify-between gap-2 border-b border-teal-500/15 pb-2">
        <div className="flex items-center gap-1.5 text-xs font-bold text-teal-700 dark:text-teal-300">
          <Microscope className="size-4 text-teal-600 dark:text-teal-400 shrink-0" />
          <span>{lang === "bn" ? "শব্দমূল ও বিজ্ঞানভিত্তিক লেক্সিকন নোট" : "Root Analysis & Scientific Lexicon"}</span>
        </div>
        <div className="flex items-center gap-1.5">
          <Badge
            variant="outline"
            className="text-[10px] px-2 py-0.5 h-4.5 bg-teal-500/10 text-teal-700 dark:text-teal-300 border-teal-500/30 font-semibold tracking-wide"
          >
            {lang === "bn" ? "লেক্সিকন বিশ্লেষণ" : "Lexicon Note"}
          </Badge>
          {onToggleCollapse && (
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                onToggleCollapse();
              }}
              className="inline-flex items-center gap-1 text-[10px] font-medium text-teal-700 dark:text-teal-300 hover:bg-teal-500/15 px-1.5 py-0.5 rounded-md border border-teal-500/30 transition-all cursor-pointer shadow-2xs"
              title={lang === "bn" ? "পুরো সুরার জন্য লেক্সিকন নোট গুটিয়ে নিন (−)" : "Collapse Lexicon Notes for entire surah (−)"}
            >
              <Minus className="size-2.5" />
              <span className="hidden sm:inline">{lang === "bn" ? "গুটিয়ে নিন" : "Collapse"}</span>
            </button>
          )}
        </div>
      </div>

      <div className="space-y-2 text-xs leading-relaxed text-foreground/95">
        {segments.map((seg, idx) => {
          const dashIdx = seg.indexOf(" — ");
          if (dashIdx !== -1) {
            const wordPart = seg.slice(0, dashIdx).trim();
            const notePart = seg.slice(dashIdx + 3).trim();
            return (
              <div key={idx} className="flex items-start gap-2 pt-0.5">
                <span className="inline-flex items-center justify-center size-1.5 rounded-full bg-teal-500 shrink-0 mt-1.5" />
                <div className="space-y-0.5">
                  <span className="font-bold text-teal-900 dark:text-teal-200">{wordPart}</span>
                  <span className="text-muted-foreground font-light mx-1">—</span>
                  <span className="text-foreground/90">{notePart}</span>
                </div>
              </div>
            );
          }
          return (
            <div key={idx} className="flex items-start gap-2 pt-0.5">
              <span className="inline-flex items-center justify-center size-1.5 rounded-full bg-teal-500 shrink-0 mt-1.5" />
              <span className="text-foreground/90">{seg}</span>
            </div>
          );
        })}
      </div>
    </div>
  );
});
LexiconNotesCard.displayName = "LexiconNotesCard";

interface AyahCardProps {
  ayah: QuranAyah;
  surahId: number;
  isPlaying: boolean;
  isBookmarked: boolean;
  isAyahAudioSaved: boolean;
  isThisAyahDownloading: boolean;
  hasNote: boolean;
  noteContent?: string;
  isEditing: boolean;
  isSaving?: boolean;
  isAdmin: boolean;
  lang: "bn" | "en";
  showArabic: boolean;
  showWordByWord: boolean;
  wordByWordMode?: WordByWordMode;
  showTransliteration: boolean;
  showConventionalBn: boolean;
  showConventionalEn: boolean;
  showSahih: boolean;
  showPickthall: boolean;
  showYusufAli: boolean;
  showShakir: boolean;
  showSarwar: boolean;
  showMohsinKhan: boolean;
  showArberry: boolean;
  showModernBn: boolean;
  showModernEn: boolean;
  showScientificBn: boolean;
  showScientificEn: boolean;
  showLexicon: boolean;
  showLexiconModern?: boolean;
  showLexiconScientific: boolean;
  showMetaData: boolean;
  arabicFontSize: number;
  translationFontSize: number;
  editForm: {
    conventional_bn: string;
    conventional_en: string;
    modern_translation_bn: string;
    modern_translation_en: string;
    scientific_translation_bn: string;
    scientific_translation_en: string;
    lexicon_modern_notes: string;
    meta_bn: string;
    meta_en: string;
  };
  setEditForm: React.Dispatch<
    React.SetStateAction<{
      conventional_bn: string;
      conventional_en: string;
      modern_translation_bn: string;
      modern_translation_en: string;
      scientific_translation_bn: string;
      scientific_translation_en: string;
      lexicon_modern_notes: string;
      meta_bn: string;
      meta_en: string;
    }>
  >;
  onPlayAyah: (ayahNum: number) => void;
  onToggleBookmark: (ayah: QuranAyah) => void;
  onToggleAyahAudioDownload: (ayahNum: number) => void;
  onCopyAyah: (ayah: QuranAyah) => void;
  onShareAyah: (ayahNum: number) => void;
  onOpenPhotocard?: (ayahNum: number) => void;
  onEmbedAyah?: (ayahNum: number) => void;
  onOpenNote: (ayahNum: number) => void;
  onDeleteNote: (ayahNum: number) => void;
  onStartEdit: (ayah: QuranAyah) => void;
  onSaveEdit: (ayahNum: number) => void;
  onCancelEdit: () => void;
  onSelectWord: (info: { surah: number; ayah: number; word: QuranWord }) => void;
  onPlayWord?: (ayahNum: number, wordPos: number) => void;
  playingPhase?: "arabic" | "translation" | null;
  isAudioRestrictedForVisitor?: boolean;
  isMetaDataPublic?: boolean;
  isSahihPublic?: boolean;
  activeWordPos?: number | null;
  speakingWordPos?: number | null;
  collapsedRows?: Record<string, boolean>;
  onToggleCollapseRow?: (rowKey: string) => void;
}

const AyahCard = React.memo(function AyahCard({
  ayah,
  surahId,
  isPlaying,
  playingPhase,
  isAudioRestrictedForVisitor,
  isMetaDataPublic = true,
  isSahihPublic = true,
  isBookmarked,
  isAyahAudioSaved,
  isThisAyahDownloading,
  hasNote,
  noteContent,
  isEditing,
  isSaving,
  isAdmin,
  lang,
  showArabic,
  showWordByWord,
  wordByWordMode = "conventional",
  showTransliteration,
  showConventionalBn,
  showConventionalEn,
  showSahih,
  showPickthall,
  showYusufAli,
  showShakir,
  showSarwar,
  showMohsinKhan,
  showArberry,
  showModernBn,
  showModernEn,
  showScientificBn,
  showScientificEn,
  showLexicon,
  showLexiconModern = true,
  showLexiconScientific,
  showMetaData,
  arabicFontSize,
  translationFontSize,
  editForm,
  setEditForm,
  onPlayAyah,
  onToggleBookmark,
  onToggleAyahAudioDownload,
  onCopyAyah,
  onShareAyah,
  onOpenPhotocard,
  onEmbedAyah,
  onOpenNote,
  onDeleteNote,
  onStartEdit,
  onSaveEdit,
  onCancelEdit,
  onSelectWord,
  onPlayWord,
  activeWordPos,
  speakingWordPos,
  collapsedRows = {},
  onToggleCollapseRow = () => {},
}: AyahCardProps) {
  const hasConventionalBnData = Boolean(
    ((ayah.conventional_bn || (ayah as any).translation_bn) ?? "").trim().length > 0
  );
  const hasConventionalEnData = Boolean(
    ((ayah.conventional_en || (ayah as any).translation_en) ?? "").trim().length > 0
  );
  const hasModernBnData = Boolean(
    ayah.modern_translation_bn &&
      typeof ayah.modern_translation_bn === "string" &&
      ayah.modern_translation_bn.trim().length > 0 &&
      ayah.modern_translation_bn.trim() !== "—" &&
      ayah.modern_translation_bn.trim() !== ayah.scientific_translation_bn?.trim()
  );
  const hasModernEnData = Boolean(
    ayah.modern_translation_en &&
      typeof ayah.modern_translation_en === "string" &&
      ayah.modern_translation_en.trim().length > 0 &&
      ayah.modern_translation_en.trim() !== "—" &&
      ayah.modern_translation_en.trim() !== ayah.scientific_translation_en?.trim()
  );
  const hasScientificBnData = Boolean(
    ayah.scientific_translation_bn &&
      typeof ayah.scientific_translation_bn === "string" &&
      ayah.scientific_translation_bn.trim().length > 0 &&
      ayah.scientific_translation_bn.trim() !== "—"
  );
  const hasScientificEnData = Boolean(
    ayah.scientific_translation_en &&
      typeof ayah.scientific_translation_en === "string" &&
      ayah.scientific_translation_en.trim().length > 0 &&
      ayah.scientific_translation_en.trim() !== "—"
  );
  const hasLexiconNotesData = Boolean(
    ayah.lexicon_modern_notes &&
      (typeof ayah.lexicon_modern_notes === "string"
        ? ayah.lexicon_modern_notes.trim().length > 0 && ayah.lexicon_modern_notes.trim() !== "—"
        : true)
  );

  const [lexiconTab, setLexiconTab] = useState<"all" | WordByWordMode>(wordByWordMode || "conventional");

  useEffect(() => {
    if (wordByWordMode) {
      setLexiconTab(wordByWordMode);
    }
  }, [wordByWordMode]);

  const isConvEnabled = showLexicon || isEditing || isAdmin;
  const isModEnabled = showLexiconModern || isEditing || isAdmin;
  const isSciEnabled = showLexiconScientific || isEditing || isAdmin;
  const isAnyLexiconVisible = isConvEnabled || isModEnabled || isSciEnabled;

  return (
    <div
      id={`ayah-${ayah.ayah}`}
      className={`ayah-card-container scroll-mt-36 rounded-2xl border bg-card p-4 sm:p-5 space-y-4 shadow-sm transition-all duration-300 [content-visibility:auto] [contain-intrinsic-size:auto_220px] ${
        isPlaying
          ? "border-primary/80 ring-2 ring-primary/20 bg-primary/[0.02] shadow-md"
          : hasNote
          ? "border-amber-400/50 shadow-amber-400/5 hover:border-border"
          : "border-border/70 hover:border-border"
      }`}
    >
      <div className="border-b border-border/40 pb-3 space-y-2.5">
        {/* [শীর্ষ সারি] আয়াতের নম্বর ও মেটা ডাটা (Meta Data) */}
        <div className="flex items-start sm:items-center gap-2.5 sm:gap-3">
          <div className="flex items-center gap-1.5 text-sm font-bold text-primary shrink-0 pt-0.5 sm:pt-0">
            <a
              href={`/surah/${surahId}?ayah=${ayah.ayah}`}
              className="hover:underline focus:underline"
              title={`সূরা ${SURAH_META_MAP[surahId]?.name_bn || surahId} আয়াত ${ayah.ayah} (${surahId}:${ayah.ayah})`}
            >
              {formatNumber(surahId, lang)}:{formatNumber(ayah.ayah, lang)}
              <span className="sr-only"> ({surahId}:{ayah.ayah}, {surahId}/{ayah.ayah}, {formatNumber(surahId, "bn")}/{formatNumber(ayah.ayah, "bn")})</span>
            </a>
          </div>

          {/* মেটা ডাটা / Metadata বক্স */}
          {showMetaData && (ayah.meta_bn || ayah.meta_en) && (
            <div className="flex-1 min-w-0 flex flex-col justify-center rounded-lg border border-emerald-500/30 bg-emerald-500/10 dark:bg-emerald-500/15 px-2.5 py-1 transition-all">
              <div className="flex items-center justify-between gap-1">
                <span className="text-[9px] font-bold uppercase tracking-widest text-emerald-600 dark:text-emerald-400 select-none leading-none">
                  {lang === "bn" ? "মেটা ডাটা" : "Metadata"}
                </span>
                {isAdmin && !isMetaDataPublic && (
                  <span className="text-[8px] font-bold text-amber-600 dark:text-amber-400 bg-amber-500/15 border border-amber-500/30 px-1.5 py-0.2 rounded inline-flex items-center gap-0.5 shrink-0" title="এই মেটাডাটা সাধারণ ভিজিটরদের জন্য বন্ধ">
                    <Lock className="size-2 text-amber-500" />
                    <span>{lang === "bn" ? "ভিজিটর বন্ধ" : "Locked"}</span>
                  </span>
                )}
              </div>
              <p className="text-[11px] sm:text-xs md:text-[13px] font-medium text-foreground/95 whitespace-normal break-words leading-relaxed mt-0.5">
                {getAyahMetadataDisplay(ayah, lang)}
              </p>
            </div>
          )}
        </div>

        {/* [নিচের সারি] অডিও/বুকমার্ক ও একশন বাটনসমূহ */}
        <div className="flex items-center justify-between gap-2">
          <div className="flex items-center gap-1 text-muted-foreground">
            <button
              type="button"
              onClick={() => onPlayAyah(ayah.ayah)}
              title={
                isAudioRestrictedForVisitor
                  ? "এই সুরার অডিও প্লেব্যাক বর্তমানে স্থগিত"
                  : isPlaying
                  ? "পজ করুন"
                  : "এই আয়াত থেকে শুনুন"
              }
              className={`p-1.5 rounded-lg transition-colors hover:bg-muted hover:text-foreground cursor-pointer ${
                isPlaying
                  ? "text-primary bg-primary/10"
                  : isAudioRestrictedForVisitor
                  ? "opacity-70 text-amber-600 dark:text-amber-400"
                  : ""
              }`}
            >
              {isAudioRestrictedForVisitor ? (
                <Lock className="size-4 text-amber-500" />
              ) : isPlaying ? (
                playingPhase === "translation" ? (
                  <Mic className="size-4 text-primary animate-pulse" />
                ) : (
                  <Pause className="size-4 fill-current" />
                )
              ) : (
                <Play className="size-4 fill-current" />
              )}
            </button>

            {isPlaying && (
              <span className="text-[10px] font-semibold text-primary bg-primary/15 border border-primary/30 px-1.5 py-0.5 rounded-md flex items-center gap-1 animate-pulse">
                {playingPhase === "translation" ? (
                  <>
                    <Mic className="size-2.5" />
                    <span>{lang === "bn" ? "অনুবাদ পাঠ" : "Translation"}</span>
                  </>
                ) : (
                  <>
                    <Volume2 className="size-2.5" />
                    <span>{lang === "bn" ? "তেলাওয়াত" : "Recitation"}</span>
                  </>
                )}
              </span>
            )}

            <button
              type="button"
              onClick={() => onToggleBookmark(ayah)}
              title={isBookmarked ? "বুকমার্ক সরান" : "বুকমার্ক করুন"}
              className={`p-1.5 rounded-lg transition-colors hover:bg-muted hover:text-foreground cursor-pointer ${
                isBookmarked ? "text-amber-500 fill-amber-500 bg-amber-500/10" : ""
              }`}
            >
              <Bookmark className={`size-4 ${isBookmarked ? "fill-current" : ""}`} />
            </button>

            <button
              type="button"
              disabled={isThisAyahDownloading}
              onClick={() => onToggleAyahAudioDownload(ayah.ayah)}
              title={isAyahAudioSaved ? "অফলাইন অডিও সংরক্ষিত আছে (মুছতে ক্লিক করুন)" : "এই আয়াতের অডিও অফলাইনে সংরক্ষণ করুন"}
              className={`p-1.5 rounded-lg transition-colors hover:bg-muted cursor-pointer ${
                isAyahAudioSaved
                  ? "text-emerald-500 bg-emerald-500/10"
                  : "text-muted-foreground hover:text-foreground"
              }`}
            >
              {isThisAyahDownloading ? (
                <Loader2 className="size-4 animate-spin text-primary" />
              ) : isAyahAudioSaved ? (
                <CheckCircle2 className="size-4" />
              ) : (
                <Download className="size-4" />
              )}
            </button>
          </div>

          <div className="flex items-center gap-1">
            <button
              type="button"
              onClick={() => onCopyAyah(ayah)}
              title="আয়াত কপি করুন"
              className="p-1.5 rounded-lg text-muted-foreground hover:text-foreground hover:bg-muted transition-colors cursor-pointer"
            >
              <Copy className="size-4" />
            </button>

            <button
              type="button"
              onClick={() => onShareAyah(ayah.ayah)}
              title="শেয়ার ও ফটোকার্ড তৈরি করুন"
              className="p-1.5 rounded-lg text-muted-foreground hover:text-foreground hover:bg-muted transition-colors cursor-pointer"
            >
              <Share2 className="size-4" />
            </button>

            {onEmbedAyah && (
              <button
                type="button"
                onClick={() => onEmbedAyah(ayah.ayah)}
                title="আয়াত এম্বেড উইজেট কোড"
                className="p-1.5 rounded-lg text-muted-foreground hover:text-foreground hover:bg-muted transition-colors cursor-pointer"
              >
                <Code2 className="size-4" />
              </button>
            )}

            <button
              type="button"
              onClick={() => onOpenNote(ayah.ayah)}
              title={hasNote ? "নোট দেখুন / এডিট করুন" : "ব্যক্তিগত নোট যুক্ত করুন"}
              className={`p-1.5 rounded-lg transition-all cursor-pointer ${
                hasNote
                  ? "text-amber-400 bg-amber-400/15 ring-1 ring-amber-400/40 shadow-xs"
                  : "text-muted-foreground hover:text-foreground hover:bg-muted"
              }`}
            >
              <StickyNote className={`size-4 ${hasNote ? "fill-amber-400/30" : ""}`} />
            </button>

            {isAdmin && (
              <div className="ml-2 border-l border-border/40 pl-2">
                {isEditing ? (
                  <div className="flex items-center gap-1">
                    <Button
                      size="sm"
                      variant="default"
                      className="h-7 px-2 text-xs"
                      disabled={isSaving}
                      onClick={() => onSaveEdit(ayah.ayah)}
                    >
                      {isSaving ? (
                        <>
                          <Loader2 className="size-3 mr-1 animate-spin" /> সংরক্ষণ...
                        </>
                      ) : (
                        <>
                          <Check className="size-3 mr-1" /> সংরক্ষণ
                        </>
                      )}
                    </Button>
                    <Button
                      size="sm"
                      variant="ghost"
                      className="h-7 px-2 text-xs"
                      disabled={isSaving}
                      onClick={onCancelEdit}
                    >
                      <X className="size-3.5" />
                    </Button>
                  </div>
                ) : (
                  <Button
                    size="sm"
                    variant="ghost"
                    className="h-7 px-2 text-xs text-muted-foreground hover:text-foreground hover:bg-muted/80 border border-border/40"
                    onClick={() => onStartEdit(ayah)}
                  >
                    <Edit3 className="size-3 mr-1" /> এডিট
                  </Button>
                )}
              </div>
            )}
          </div>
        </div>
      </div>

      {/* [১] শব্দে শব্দে আরবি টেক্সট */}
      <div style={{ display: showArabic ? "block" : "none" }}>
        {!isEditing && collapsedRows.arabic ? (
          <div
            onClick={() => onToggleCollapseRow("arabic")}
            className="rounded-xl border border-primary/20 bg-primary/[0.03] dark:bg-primary/[0.05] px-3.5 py-1.5 flex items-center justify-between cursor-pointer hover:bg-primary/[0.08] transition-all group shadow-2xs"
            title={lang === "bn" ? "পুরো সুরার জন্য আরবি পাঠ ও শব্দে শব্দে বিশ্লেষণ প্রসারিত করুন (+)" : "Expand Arabic text & word-by-word for entire surah (+)"}
          >
            <div className="flex items-center gap-2 text-xs font-semibold text-primary">
              <BookOpen className="size-3.5 text-primary shrink-0" />
              <span>{lang === "bn" ? "আরবি মূল পাঠ ও শব্দে শব্দে অনুবাদ" : "Arabic Text & Word-by-Word"}</span>
              <span className="text-[10px] text-muted-foreground/60 hidden sm:inline">({lang === "bn" ? "গুটিয়ে রাখা হয়েছে" : "Collapsed"})</span>
            </div>
            <button
              type="button"
              className="inline-flex items-center gap-1 text-[10px] font-bold text-primary bg-primary/10 group-hover:bg-primary/20 px-2 py-0.5 rounded-md border border-primary/30 shadow-2xs transition-all"
            >
              <Plus className="size-2.5" />
              <span>{lang === "bn" ? "দেখান" : "Expand"}</span>
            </button>
          </div>
        ) : (
          <div className="space-y-1.5">
            <div className="flex items-center justify-between text-xs font-semibold text-muted-foreground pt-0.5 pb-1 border-b border-border/20">
              <div className="flex items-center gap-2">
                <BookOpen className="size-3.5 text-primary" />
                <span className="text-foreground/90 font-bold">{lang === "bn" ? "আরবি পাঠ ও শব্দে শব্দে অনুবাদ" : "Arabic & Word-by-Word"}</span>
              </div>
              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    onToggleCollapseRow("word_by_word");
                  }}
                  className={`inline-flex items-center gap-1 text-[10px] font-medium px-2 py-0.5 rounded-md border transition-all cursor-pointer shadow-2xs ${
                    collapsedRows.word_by_word
                      ? "bg-amber-500/10 text-amber-700 dark:text-amber-300 border-amber-500/30"
                      : "text-muted-foreground hover:text-foreground hover:bg-muted/60 border-border/50"
                  }`}
                  title={
                    collapsedRows.word_by_word
                      ? (lang === "bn" ? "পুরো সুরার জন্য শব্দে শব্দে অর্থ ও উচ্চারণ দেখান (+)" : "Show word-by-word meanings (+)")
                      : (lang === "bn" ? "পুরো সুরার জন্য শুধু আরবি রেখে শব্দে শব্দে অর্থ ও উচ্চারণ গুটিয়ে নিন (−)" : "Hide word-by-word meanings (−)")
                  }
                >
                  {collapsedRows.word_by_word ? (
                    <>
                      <Plus className="size-2.5" />
                      <span>{lang === "bn" ? "শব্দার্থ দেখান" : "Show Meanings"}</span>
                    </>
                  ) : (
                    <>
                      <Minus className="size-2.5" />
                      <span>{lang === "bn" ? "শুধু আরবি" : "Arabic Only"}</span>
                    </>
                  )}
                </button>
                {!isEditing && (
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      onToggleCollapseRow("arabic");
                    }}
                    className="inline-flex items-center gap-1 text-[10px] font-medium text-muted-foreground hover:text-foreground hover:bg-muted/60 px-1.5 py-0.5 rounded-md border border-border/50 transition-all cursor-pointer shadow-2xs"
                    title={lang === "bn" ? "পুরো সুরার জন্য পুরো আরবি সারিটি গুটিয়ে নিন (−)" : "Collapse Arabic section for entire surah (−)"}
                  >
                    <Minus className="size-2.5" />
                    <span>{lang === "bn" ? "সংক্ষেপ" : "Collapse"}</span>
                  </button>
                )}
              </div>
            </div>

            <div
              dir="rtl"
              className="w-full flex-wrap items-center justify-start gap-x-3.5 sm:gap-x-4 gap-y-4 py-2 border-b border-border/40 select-text flex"
            >
              {ayah.words.map((word) => {
                const isMarker =
                  word.grammar_bn === "মার্কার" ||
                  word.char_type_name === "end" ||
                  /^[\u0660-\u0669\d]+$/.test((word.text_uthmani || "").trim());

                if (isMarker) {
                  return (
                    <div
                      key={word.position}
                      className="flex flex-col items-center justify-center p-1 self-center select-none"
                      title={lang === "bn" ? `আয়াত ${formatNumber(ayah.ayah, "bn")} সমাপ্তি` : `Ayah ${ayah.ayah} End Marker`}
                    >
                      <span
                        className="inline-flex items-center justify-center min-w-8 h-8 px-1.5 rounded-full border border-primary/50 bg-primary/10 text-primary font-bold shadow-2xs font-arabic"
                        style={{ fontSize: `${Math.max(13, arabicFontSize - 8)}px` }}
                      >
                        ۝{word.text_uthmani}
                      </span>
                      <span
                        style={{ display: showWordByWord && !collapsedRows.word_by_word ? "block" : "none" }}
                        className="text-[10px] text-muted-foreground/80 mt-0.5 font-medium tracking-tight"
                      >
                        {lang === "bn" ? `আয়াত ${formatNumber(ayah.ayah, "bn")}` : `Ayah ${ayah.ayah}`}
                      </span>
                    </div>
                  );
                }

                const isWbwVisible = Boolean(showWordByWord && !collapsedRows.word_by_word);
                const isActiveWord = isPlaying && activeWordPos === word.position;
                const isSpeakingThisWord = speakingWordPos === word.position;
                const isHighlighted = isActiveWord || isSpeakingThisWord;

                return (
                  <div
                    key={word.position}
                    data-ayah-word={`${ayah.ayah}:${word.position}`}
                    onClick={() =>
                      onSelectWord({
                        surah: surahId,
                        ayah: ayah.ayah,
                        word,
                      })
                    }
                    title={lang === "bn" ? "ক্লিক করে শব্দটি ও এর রূট কুরআনে খুঁজুন" : "Click to search this word & its root across the Quran"}
                    className={`group relative flex flex-col items-center cursor-pointer rounded-xl ${
                      isWbwVisible ? "min-w-[76px] px-3.5 pt-5 pb-2 quran-word-card" : "p-1.5 transition-colors duration-200"
                    } ${
                      isHighlighted
                        ? "quran-word-active"
                        : isWbwVisible
                        ? "bg-[#fffdf9]/55 dark:bg-background/20 hover:bg-primary/[0.06]"
                        : "hover:bg-primary/10 hover:ring-1 hover:ring-primary/25"
                    }`}
                  >
                    {isWbwVisible && (
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          onPlayWord?.(ayah.ayah, word.position);
                        }}
                        title={
                          lang === "bn"
                            ? `"${word.transliteration || word.text_uthmani}" শব্দের উচ্চারণ শুনুন`
                            : `Play pronunciation of ${word.transliteration || word.text_uthmani}`
                        }
                        aria-label={
                          lang === "bn"
                            ? `${word.text_uthmani} শব্দের উচ্চারণ শুনুন`
                            : `Play word ${word.position} pronunciation`
                        }
                        data-word-speaker={`${surahId}:${ayah.ayah}:${word.position}`}
                        className={`absolute top-1 right-1 z-10 inline-flex size-[22px] items-center justify-center rounded-full transition-colors duration-150 cursor-pointer ${
                          isSpeakingThisWord
                            ? "bg-blue-600/15 text-[#1d4ed8] ring-[1.5px] ring-[#1d4ed8] dark:bg-sky-400/20 dark:text-[#93c5fd] dark:ring-[#93c5fd]"
                            : "text-[#0f5c4d]/80 hover:text-[#0f5c4d] hover:bg-[#0f5c4d]/10 dark:text-emerald-400/80 dark:hover:text-emerald-300 dark:hover:bg-emerald-400/15"
                        }`}
                      >
                        <Volume2 className={`size-3.5 ${isSpeakingThisWord ? "animate-pulse" : ""}`} />
                      </button>
                    )}
                    <span
                      className={`arabic transition-colors duration-200 leading-loose ${
                        isHighlighted
                          ? "text-[#1d4ed8] dark:text-[#93c5fd]"
                          : "text-foreground group-hover:text-primary"
                      }`}
                      style={{ fontSize: `${arabicFontSize}px` }}
                    >
                      {word.text_uthmani}
                    </span>
                    <span
                      style={{
                        display: showWordByWord && !collapsedRows.word_by_word && word.transliteration ? "block" : "none",
                        fontSize: `${Math.max(10, translationFontSize - 4)}px`,
                      }}
                      className={`font-mono italic mt-0.5 tracking-wide transition-colors duration-200 ${
                        isHighlighted
                          ? "text-[#2563eb] dark:text-[#7dd3fc]"
                          : "text-[#946300] dark:text-[#ecd599] group-hover:text-[#b47a00] dark:group-hover:text-[#fde68a]"
                      }`}
                    >
                      {word.transliteration}
                    </span>
                    {(() => {
                      const resolvedMeaning = resolveWordMeaning(word, ayah, wordByWordMode || "conventional", lang);
                      return (
                        <span
                          style={{
                            display: showWordByWord && !collapsedRows.word_by_word && !!resolvedMeaning.text ? "block" : "none",
                            fontSize: `${Math.max(11, translationFontSize - 3)}px`,
                          }}
                          className={`font-medium transition-colors duration-200 mt-0.5 text-center ${
                            isHighlighted
                              ? "text-[#1e40af] dark:text-[#bfdbfe]"
                              : resolvedMeaning.isCustom
                              ? resolvedMeaning.mode === "scientific"
                                ? "text-teal-600 dark:text-teal-300 font-semibold"
                                : "text-amber-600 dark:text-amber-400 font-semibold"
                              : "text-foreground/85 dark:text-foreground/90 group-hover:text-foreground"
                          }`}
                        >
                          {resolvedMeaning.text}
                        </span>
                      );
                    })()}
                  </div>
                );
              })}
            </div>
          </div>
        )}
      </div>

      {/* [২] পুরো আয়াতের উচ্চারণ */}
      {ayah.transliteration && (
        <div style={{ display: showTransliteration ? "block" : "none" }}>
          {!isEditing && collapsedRows.transliteration ? (
            <div
              onClick={() => onToggleCollapseRow("transliteration")}
              className="rounded-xl border border-[#c4aa82]/40 dark:border-[#b88e58]/30 bg-muted/20 px-3.5 py-1.5 flex items-center justify-between cursor-pointer hover:bg-muted/40 transition-all group shadow-2xs"
              title={lang === "bn" ? "পুরো সুরার জন্য উচ্চারণ প্রসারিত করুন (+)" : "Expand pronunciation for entire surah (+)"}
            >
              <div className="flex items-center gap-2 text-xs font-semibold text-[#946300] dark:text-[#ecd599]">
                <Volume2 className="size-3.5 text-[#946300] dark:text-[#ecd599] shrink-0" />
                <span>{lang === "bn" ? "উচ্চারণ (Transliteration)" : "Pronunciation (Transliteration)"}</span>
                <span className="text-[10px] text-muted-foreground/60 hidden sm:inline">({lang === "bn" ? "গুটিয়ে রাখা হয়েছে" : "Collapsed"})</span>
              </div>
              <button
                type="button"
                className="inline-flex items-center gap-1 text-[10px] font-bold text-[#946300] dark:text-[#ecd599] bg-background/80 group-hover:bg-background px-2 py-0.5 rounded-md border border-[#c4aa82]/40 dark:border-[#b88e58]/40 shadow-2xs transition-all"
              >
                <Plus className="size-2.5" />
                <span>{lang === "bn" ? "দেখান" : "Expand"}</span>
              </button>
            </div>
          ) : (
            <div
              className="rounded-xl border border-[#c4aa82]/40 dark:border-[#b88e58]/30 bg-muted/20 p-4 space-y-1.5 transition-colors hover:border-[#b88e58]/60"
            >
              <div className="flex items-center justify-between text-xs font-semibold text-[#946300] dark:text-[#ecd599]">
                <div className="flex items-center gap-2">
                  <Volume2 className="size-3.5 text-[#946300] dark:text-[#ecd599]" />
                  <span>{lang === "bn" ? "উচ্চারণ (Transliteration)" : "Pronunciation (Transliteration)"}</span>
                </div>
                {!isEditing && (
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      onToggleCollapseRow("transliteration");
                    }}
                    className="inline-flex items-center gap-1 text-[10px] font-medium text-[#946300] dark:text-[#ecd599] hover:bg-muted/60 px-1.5 py-0.5 rounded-md border border-[#c4aa82]/40 dark:border-[#b88e58]/40 transition-all cursor-pointer shadow-2xs"
                    title={lang === "bn" ? "পুরো সুরার জন্য উচ্চারণ গুটিয়ে নিন (−)" : "Collapse pronunciation for entire surah (−)"}
                  >
                    <Minus className="size-2.5" />
                    <span>{lang === "bn" ? "সংক্ষেপ" : "Collapse"}</span>
                  </button>
                )}
              </div>
              <p
                className="text-xs sm:text-sm italic font-serif leading-relaxed pl-5.5 text-[#946300] dark:text-[#ecd599] font-medium tracking-wide"
                style={{ fontSize: `${Math.max(12, translationFontSize - 2)}px` }}
              >
                {ayah.transliteration}
              </p>
            </div>
          )}
        </div>
      )}

      {/* [৩] অনুবাদের ৪টি পৃথক সারি */}
      <div className="space-y-3 pt-0.5">
        {/* [এডমিন মোড] মেটা ডাটা (Meta Data) সম্পাদনা */}
        {isEditing && (
          <div className="rounded-xl border border-emerald-500/40 bg-emerald-500/5 dark:bg-emerald-500/10 p-3.5 space-y-2.5">
            <div className="flex items-center gap-2 text-xs font-bold text-emerald-700 dark:text-emerald-300">
              <Sparkles className="size-3.5" />
              <span>আয়াতের মেটা ডাটা / Meta Data (নম্বরের পাশে দৃশ্যমান হবে)</span>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              <div className="space-y-1">
                <Label className="text-[11px] font-medium text-muted-foreground">মেটা ডাটা (বাংলা)</Label>
                <Input
                  value={editForm.meta_bn}
                  onChange={(e) => setEditForm({ ...editForm, meta_bn: e.target.value })}
                  placeholder="যেমন: মহাজাগতিক সোর্স কোড ও সার্বজনীন অনুগ্রহ"
                  className="h-8 text-xs bg-background"
                />
              </div>
              <div className="space-y-1">
                <Label className="text-[11px] font-medium text-muted-foreground">Meta Data (English)</Label>
                <Input
                  value={editForm.meta_en}
                  onChange={(e) => setEditForm({ ...editForm, meta_en: e.target.value })}
                  placeholder="e.g. Cosmic Source Code & Universal Boundless Grace"
                  className="h-8 text-xs bg-background"
                />
              </div>
            </div>
          </div>
        )}

        {/* কুরআন অন্বেষা */}
        <div
          style={{ display: isEditing || isAdmin || (showModernBn && hasModernBnData) ? "block" : "none" }}
          className={
            !isEditing && collapsedRows.modern_bn
              ? "rounded-xl border border-border/50 bg-muted/20 px-3.5 py-1.5 flex items-center justify-between cursor-pointer hover:bg-muted/40 transition-all group shadow-2xs"
              : "rounded-xl border border-border/60 bg-muted/20 p-4 space-y-1.5 transition-colors hover:border-border/80"
          }
          onClick={
            !isEditing && collapsedRows.modern_bn
              ? () => onToggleCollapseRow("modern_bn")
              : undefined
          }
          title={
            !isEditing && collapsedRows.modern_bn
              ? (lang === "bn" ? "পুরো সুরার জন্য কুরআন অন্বেষা প্রসারিত করুন (+)" : "Expand Qur'an Explorer for entire surah (+)")
              : undefined
          }
        >
          {!isEditing && collapsedRows.modern_bn ? (
            <>
              <div className="flex items-center gap-2 text-xs font-semibold text-muted-foreground group-hover:text-foreground">
                <BookMarked className="size-3.5 text-primary shrink-0" />
                <span>{lang === "bn" ? "কুরআন অন্বেষা" : "Qur'an Explorer"}</span>
                <span className="text-[10px] text-muted-foreground/60 hidden sm:inline">({lang === "bn" ? "গুটিয়ে রাখা হয়েছে" : "Collapsed"})</span>
              </div>
              <button
                type="button"
                className="inline-flex items-center gap-1 text-[10px] font-bold text-foreground/80 bg-background/80 group-hover:bg-background px-2 py-0.5 rounded-md border border-border/60 shadow-2xs transition-all"
              >
                <Plus className="size-2.5" />
                <span>{lang === "bn" ? "দেখান" : "Expand"}</span>
              </button>
            </>
          ) : (
            <>
              <div className="flex items-center justify-between text-xs font-semibold text-muted-foreground">
                <div className="flex items-center gap-2">
                  <BookMarked className="size-3.5 text-primary" />
                  <span>{lang === "bn" ? "কুরআন অন্বেষা" : "Qur'an Explorer"}</span>
                </div>
                <div className="flex items-center gap-1.5">
                  {!isEditing && isAdmin && !hasModernBnData && (
                    <button
                      type="button"
                      onClick={() => onStartEdit(ayah)}
                      className="inline-flex items-center gap-1 text-[11px] font-semibold text-primary hover:text-primary/80 bg-primary/10 hover:bg-primary/15 px-2 py-0.5 rounded cursor-pointer transition-colors shadow-2xs"
                      title="এই আয়াতের কুরআন অন্বেষা অনুবাদ লিখুন"
                    >
                      <Edit3 className="size-2.5" />
                      <span>লিখুন</span>
                    </button>
                  )}
                  {!isEditing && (
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        onToggleCollapseRow("modern_bn");
                      }}
                      className="inline-flex items-center gap-1 text-[10px] font-medium text-muted-foreground hover:text-foreground hover:bg-muted/60 px-1.5 py-0.5 rounded-md border border-border/50 transition-all cursor-pointer shadow-2xs"
                      title={lang === "bn" ? "পুরো সুরার জন্য কুরআন অন্বেষা গুটিয়ে নিন (−)" : "Collapse Qur'an Explorer for entire surah (−)"}
                    >
                      <Minus className="size-2.5" />
                      <span>{lang === "bn" ? "সংক্ষেপ" : "Collapse"}</span>
                    </button>
                  )}
                </div>
              </div>
              {isEditing ? (
                <Textarea
                  value={editForm.modern_translation_bn}
                  onChange={(e) =>
                    setEditForm({ ...editForm, modern_translation_bn: e.target.value })
                  }
                  className="mt-1 bg-background font-normal text-muted-foreground italic"
                  style={{ fontSize: `${translationFontSize}px` }}
                  placeholder="আমাদের কুরআন অন্বেষা বাংলা অনুবাদ ইনপুট দিন..."
                />
              ) : hasModernBnData ? (
                <p
                  className="text-xs sm:text-sm font-normal italic text-muted-foreground leading-relaxed pl-5.5"
                  style={{ fontSize: `${translationFontSize}px`, fontWeight: 400 }}
                >
                  <FormattedTranslation text={ayah.modern_translation_bn} />
                </p>
              ) : (
                <p className="text-xs text-muted-foreground/70 italic leading-relaxed pl-5.5">
                  {lang === "bn"
                    ? "এই আয়াতের কুরআন অন্বেষা অনুবাদ প্রস্তুত হচ্ছে..."
                    : "Qur'an Explorer translation in progress..."}
                </p>
              )}
            </>
          )}
        </div>

        {/* Qur'an Explorer */}
        <div
          style={{ display: isEditing || isAdmin || (showModernEn && hasModernEnData) ? "block" : "none" }}
          className={
            !isEditing && collapsedRows.modern_en
              ? "rounded-xl border border-border/50 bg-muted/20 px-3.5 py-1.5 flex items-center justify-between cursor-pointer hover:bg-muted/40 transition-all group shadow-2xs"
              : "rounded-xl border border-border/60 bg-muted/20 p-4 space-y-1.5 transition-colors hover:border-border/80"
          }
          onClick={
            !isEditing && collapsedRows.modern_en
              ? () => onToggleCollapseRow("modern_en")
              : undefined
          }
          title={
            !isEditing && collapsedRows.modern_en
              ? (lang === "bn" ? "পুরো সুরার জন্য প্রসারিত করুন (+)" : "Expand Qur'an Explorer English (+)")
              : undefined
          }
        >
          {!isEditing && collapsedRows.modern_en ? (
            <>
              <div className="flex items-center gap-2 text-xs font-semibold text-muted-foreground group-hover:text-foreground">
                <BookmarkCheck className="size-3.5 text-primary shrink-0" />
                <span>Qur'an Explorer (English)</span>
                <span className="text-[10px] text-muted-foreground/60 hidden sm:inline">({lang === "bn" ? "গুটিয়ে রাখা হয়েছে" : "Collapsed"})</span>
              </div>
              <button
                type="button"
                className="inline-flex items-center gap-1 text-[10px] font-bold text-foreground/80 bg-background/80 group-hover:bg-background px-2 py-0.5 rounded-md border border-border/60 shadow-2xs transition-all"
              >
                <Plus className="size-2.5" />
                <span>{lang === "bn" ? "দেখান" : "Expand"}</span>
              </button>
            </>
          ) : (
            <>
              <div className="flex items-center justify-between text-xs font-semibold text-muted-foreground">
                <div className="flex items-center gap-2">
                  <BookmarkCheck className="size-3.5 text-primary" />
                  <span>Qur'an Explorer</span>
                </div>
                <div className="flex items-center gap-1.5">
                  {!isEditing && isAdmin && !hasModernEnData && (
                    <button
                      type="button"
                      onClick={() => onStartEdit(ayah)}
                      className="inline-flex items-center gap-1 text-[11px] font-semibold text-primary hover:text-primary/80 bg-primary/10 hover:bg-primary/15 px-2 py-0.5 rounded cursor-pointer transition-colors shadow-2xs"
                      title="Edit Qur'an Explorer English translation"
                    >
                      <Edit3 className="size-2.5" />
                      <span>{lang === "bn" ? "লিখুন" : "Write"}</span>
                    </button>
                  )}
                  {!isEditing && (
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        onToggleCollapseRow("modern_en");
                      }}
                      className="inline-flex items-center gap-1 text-[10px] font-medium text-muted-foreground hover:text-foreground hover:bg-muted/60 px-1.5 py-0.5 rounded-md border border-border/50 transition-all cursor-pointer shadow-2xs"
                      title={lang === "bn" ? "পুরো সুরার জন্য গুটিয়ে নিন (−)" : "Collapse for entire surah (−)"}
                    >
                      <Minus className="size-2.5" />
                      <span>{lang === "bn" ? "সংক্ষেপ" : "Collapse"}</span>
                    </button>
                  )}
                </div>
              </div>
              {isEditing ? (
                <Textarea
                  value={editForm.modern_translation_en}
                  onChange={(e) =>
                    setEditForm({ ...editForm, modern_translation_en: e.target.value })
                  }
                  className="font-serif italic mt-1 bg-background font-normal text-muted-foreground"
                  style={{ fontSize: `${translationFontSize}px` }}
                  placeholder="Qur'an Explorer English translation..."
                />
              ) : hasModernEnData ? (
                <p
                  className="text-xs sm:text-sm font-normal text-muted-foreground font-serif italic leading-relaxed pl-5.5"
                  style={{ fontSize: `${Math.max(12, translationFontSize - 1)}px`, fontWeight: 400 }}
                >
                  <FormattedTranslation text={ayah.modern_translation_en} />
                </p>
              ) : (
                <p className="text-xs text-muted-foreground/70 font-serif italic leading-relaxed pl-5.5">
                  Qur'an Explorer translation in progress...
                </p>
              )}
            </>
          )}
        </div>

        {/* বৈজ্ঞানিক অনুবাদ (বাংলা) */}
        <div
          style={{ display: isEditing || isAdmin || (showScientificBn && hasScientificBnData) ? "block" : "none" }}
          className={
            !isEditing && collapsedRows.scientific_bn
              ? "rounded-xl border border-teal-500/20 bg-teal-500/[0.03] dark:bg-teal-500/[0.06] px-3.5 py-1.5 flex items-center justify-between cursor-pointer hover:bg-teal-500/[0.08] transition-all group shadow-2xs"
              : "rounded-xl border border-teal-500/20 bg-teal-500/[0.03] dark:bg-teal-500/[0.05] p-4 space-y-1.5 transition-colors hover:border-teal-500/40"
          }
          onClick={
            !isEditing && collapsedRows.scientific_bn
              ? () => onToggleCollapseRow("scientific_bn")
              : undefined
          }
          title={
            !isEditing && collapsedRows.scientific_bn
              ? (lang === "bn" ? "পুরো সুরার জন্য বৈজ্ঞানিক অনুবাদ প্রসারিত করুন (+)" : "Expand Scientific Translation (BN) (+)")
              : undefined
          }
        >
          {!isEditing && collapsedRows.scientific_bn ? (
            <>
              <div className="flex items-center gap-2 text-xs font-semibold text-teal-700 dark:text-teal-300 group-hover:text-teal-800 dark:group-hover:text-teal-200">
                <Microscope className="size-3.5 text-teal-600 dark:text-teal-400 shrink-0" />
                <span className="font-bold">{lang === "bn" ? "বৈজ্ঞানিক অনুবাদ" : "Scientific Translation (Bengali)"}</span>
                <span className="text-[10px] text-muted-foreground/60 hidden sm:inline">({lang === "bn" ? "গুটিয়ে রাখা হয়েছে" : "Collapsed"})</span>
              </div>
              <button
                type="button"
                className="inline-flex items-center gap-1 text-[10px] font-bold text-teal-700 dark:text-teal-300 bg-teal-500/10 group-hover:bg-teal-500/20 px-2 py-0.5 rounded-md border border-teal-500/30 shadow-2xs transition-all"
              >
                <Plus className="size-2.5" />
                <span>{lang === "bn" ? "দেখান" : "Expand"}</span>
              </button>
            </>
          ) : (
            <>
              <div className="flex items-center justify-between text-xs font-semibold text-muted-foreground">
                <div className="flex items-center gap-2">
                  <Microscope className="size-3.5 text-teal-600 dark:text-teal-400" />
                  <span className="text-teal-700 dark:text-teal-300 font-bold">{lang === "bn" ? "বৈজ্ঞানিক অনুবাদ" : "Scientific Translation (Bengali)"}</span>
                  <span className="text-[10px] text-muted-foreground/70 font-normal">({lang === "bn" ? "বিজ্ঞান ও মহাবিশ্ব বিষয়ক তাৎপর্য" : "Cosmic & Scientific Context"})</span>
                </div>
                <div className="flex items-center gap-1.5">
                  {!isEditing && isAdmin && !hasScientificBnData && (
                    <button
                      type="button"
                      onClick={() => onStartEdit(ayah)}
                      className="inline-flex items-center gap-1 text-[11px] font-semibold text-teal-600 dark:text-teal-400 hover:text-teal-700 bg-teal-500/10 hover:bg-teal-500/15 px-2 py-0.5 rounded cursor-pointer transition-colors shadow-2xs"
                      title="বৈজ্ঞানিক বাংলা অনুবাদ যোগ করুন"
                    >
                      <Edit3 className="size-2.5" />
                      <span>{lang === "bn" ? "লিখুন" : "Write"}</span>
                    </button>
                  )}
                  {!isEditing && (
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        onToggleCollapseRow("scientific_bn");
                      }}
                      className="inline-flex items-center gap-1 text-[10px] font-medium text-teal-700 dark:text-teal-300 hover:bg-teal-500/15 px-1.5 py-0.5 rounded-md border border-teal-500/30 transition-all cursor-pointer shadow-2xs"
                      title={lang === "bn" ? "পুরো সুরার জন্য বৈজ্ঞানিক অনুবাদ গুটিয়ে নিন (−)" : "Collapse Scientific Translation (BN) (−)"}
                    >
                      <Minus className="size-2.5" />
                      <span>{lang === "bn" ? "সংক্ষেপ" : "Collapse"}</span>
                    </button>
                  )}
                </div>
              </div>
              {isEditing ? (
                <Textarea
                  value={editForm.scientific_translation_bn}
                  onChange={(e) =>
                    setEditForm({ ...editForm, scientific_translation_bn: e.target.value })
                  }
                  className="mt-1 bg-background font-normal text-muted-foreground italic border-teal-500/30 focus-visible:ring-teal-500"
                  style={{ fontSize: `${translationFontSize}px` }}
                  placeholder="বৈজ্ঞানিক বাংলা অনুবাদ ইনপুট দিন..."
                />
              ) : hasScientificBnData ? (
                <p
                  className="text-xs sm:text-sm font-normal italic text-foreground/90 leading-relaxed pl-5.5"
                  style={{ fontSize: `${translationFontSize}px`, fontWeight: 400 }}
                >
                  <FormattedTranslation text={ayah.scientific_translation_bn} />
                </p>
              ) : (
                <p className="text-xs text-muted-foreground/70 italic leading-relaxed pl-5.5">
                  {lang === "bn"
                    ? "এই আয়াতের বৈজ্ঞানিক অনুবাদ প্রস্তুত হচ্ছে..."
                    : "Scientific translation in progress..."}
                </p>
              )}
            </>
          )}
        </div>

        {/* Scientific Translation (English) */}
        <div
          style={{ display: isEditing || isAdmin || (showScientificEn && hasScientificEnData) ? "block" : "none" }}
          className={
            !isEditing && collapsedRows.scientific_en
              ? "rounded-xl border border-teal-500/20 bg-teal-500/[0.03] dark:bg-teal-500/[0.06] px-3.5 py-1.5 flex items-center justify-between cursor-pointer hover:bg-teal-500/[0.08] transition-all group shadow-2xs"
              : "rounded-xl border border-teal-500/20 bg-teal-500/[0.03] dark:bg-teal-500/[0.05] p-4 space-y-1.5 transition-colors hover:border-teal-500/40"
          }
          onClick={
            !isEditing && collapsedRows.scientific_en
              ? () => onToggleCollapseRow("scientific_en")
              : undefined
          }
          title={
            !isEditing && collapsedRows.scientific_en
              ? (lang === "bn" ? "পুরো সুরার জন্য Scientific Translation প্রসারিত করুন (+)" : "Expand Scientific Translation (EN) (+)")
              : undefined
          }
        >
          {!isEditing && collapsedRows.scientific_en ? (
            <>
              <div className="flex items-center gap-2 text-xs font-semibold text-teal-700 dark:text-teal-300 group-hover:text-teal-800 dark:group-hover:text-teal-200">
                <Microscope className="size-3.5 text-teal-600 dark:text-teal-400 shrink-0" />
                <span className="font-bold">Scientific Translation (English)</span>
                <span className="text-[10px] text-muted-foreground/60 hidden sm:inline">({lang === "bn" ? "গুটিয়ে রাখা হয়েছে" : "Collapsed"})</span>
              </div>
              <button
                type="button"
                className="inline-flex items-center gap-1 text-[10px] font-bold text-teal-700 dark:text-teal-300 bg-teal-500/10 group-hover:bg-teal-500/20 px-2 py-0.5 rounded-md border border-teal-500/30 shadow-2xs transition-all"
              >
                <Plus className="size-2.5" />
                <span>{lang === "bn" ? "দেখান" : "Expand"}</span>
              </button>
            </>
          ) : (
            <>
              <div className="flex items-center justify-between text-xs font-semibold text-muted-foreground">
                <div className="flex items-center gap-2">
                  <Microscope className="size-3.5 text-teal-600 dark:text-teal-400" />
                  <span className="text-teal-700 dark:text-teal-300 font-bold">Scientific Translation</span>
                  <span className="text-[10px] text-muted-foreground/70 font-normal hidden sm:inline">(English)</span>
                </div>
                <div className="flex items-center gap-1.5">
                  {!isEditing && isAdmin && !hasScientificEnData && (
                    <button
                      type="button"
                      onClick={() => onStartEdit(ayah)}
                      className="inline-flex items-center gap-1 text-[11px] font-semibold text-teal-600 dark:text-teal-400 hover:text-teal-700 bg-teal-500/10 hover:bg-teal-500/15 px-2 py-0.5 rounded cursor-pointer transition-colors shadow-2xs"
                      title="Edit Scientific English translation"
                    >
                      <Edit3 className="size-2.5" />
                      <span>{lang === "bn" ? "লিখুন" : "Write"}</span>
                    </button>
                  )}
                  {!isEditing && (
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        onToggleCollapseRow("scientific_en");
                      }}
                      className="inline-flex items-center gap-1 text-[10px] font-medium text-teal-700 dark:text-teal-300 hover:bg-teal-500/15 px-1.5 py-0.5 rounded-md border border-teal-500/30 transition-all cursor-pointer shadow-2xs"
                      title={lang === "bn" ? "পুরো সুরার জন্য Scientific Translation গুটিয়ে নিন (−)" : "Collapse Scientific Translation (EN) (−)"}
                    >
                      <Minus className="size-2.5" />
                      <span>{lang === "bn" ? "সংক্ষেপ" : "Collapse"}</span>
                    </button>
                  )}
                </div>
              </div>
              {isEditing ? (
                <Textarea
                  value={editForm.scientific_translation_en}
                  onChange={(e) =>
                    setEditForm({ ...editForm, scientific_translation_en: e.target.value })
                  }
                  className="font-serif italic mt-1 bg-background font-normal text-muted-foreground border-teal-500/30 focus-visible:ring-teal-500"
                  style={{ fontSize: `${translationFontSize}px` }}
                  placeholder="Scientific English translation..."
                />
              ) : hasScientificEnData ? (
                <p
                  className="text-xs sm:text-sm font-normal text-muted-foreground font-serif italic leading-relaxed pl-5.5"
                  style={{ fontSize: `${Math.max(12, translationFontSize - 1)}px`, fontWeight: 400 }}
                >
                  <FormattedTranslation text={ayah.scientific_translation_en} />
                </p>
              ) : (
                <p className="text-xs text-muted-foreground/70 font-serif italic leading-relaxed pl-5.5">
                  Scientific translation in progress...
                </p>
              )}
            </>
          )}
        </div>

        {/* আক্ষরিক অনুবাদ */}
        <div
          style={{ display: isEditing || (showConventionalBn && (hasConventionalBnData || isAdmin)) ? "block" : "none" }}
          className={
            !isEditing && collapsedRows.conventional_bn
              ? "rounded-xl border border-border/50 bg-muted/20 px-3.5 py-1.5 flex items-center justify-between cursor-pointer hover:bg-muted/40 transition-all group shadow-2xs"
              : "rounded-xl border border-border/60 bg-muted/20 p-4 space-y-1 transition-colors hover:border-border/80"
          }
          onClick={
            !isEditing && collapsedRows.conventional_bn
              ? () => onToggleCollapseRow("conventional_bn")
              : undefined
          }
          title={
            !isEditing && collapsedRows.conventional_bn
              ? (lang === "bn" ? "পুরো সুরার জন্য আক্ষরিক অনুবাদ প্রসারিত করুন (+)" : "Expand Conventional Translation (+)")
              : undefined
          }
        >
          {!isEditing && collapsedRows.conventional_bn ? (
            <>
              <div className="flex items-center gap-2 text-xs font-semibold text-muted-foreground group-hover:text-foreground">
                <FileText className="size-3.5 text-muted-foreground/80 shrink-0" />
                <span>{lang === "bn" ? "আক্ষরিক অনুবাদ" : "Literal Translation"}</span>
                <span className="text-[10px] text-muted-foreground/60 hidden sm:inline">({lang === "bn" ? "গুটিয়ে রাখা হয়েছে" : "Collapsed"})</span>
              </div>
              <button
                type="button"
                className="inline-flex items-center gap-1 text-[10px] font-bold text-foreground/80 bg-background/80 group-hover:bg-background px-2 py-0.5 rounded-md border border-border/60 shadow-2xs transition-all"
              >
                <Plus className="size-2.5" />
                <span>{lang === "bn" ? "দেখান" : "Expand"}</span>
              </button>
            </>
          ) : (
            <>
              <div className="flex items-center justify-between text-xs font-medium text-muted-foreground">
                <div className="flex items-center gap-2">
                  <FileText className="size-3.5 text-muted-foreground/80" />
                  <span>{lang === "bn" ? "আক্ষরিক অনুবাদ" : "Literal Translation"}</span>
                </div>
                {!isEditing && (
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      onToggleCollapseRow("conventional_bn");
                    }}
                    className="inline-flex items-center gap-1 text-[10px] font-medium text-muted-foreground hover:text-foreground hover:bg-muted/60 px-1.5 py-0.5 rounded-md border border-border/50 transition-all cursor-pointer shadow-2xs"
                    title={lang === "bn" ? "পুরো সুরার জন্য আক্ষরিক অনুবাদ গুটিয়ে নিন (−)" : "Collapse Literal Translation (−)"}
                  >
                    <Minus className="size-2.5" />
                    <span>{lang === "bn" ? "সংক্ষেপ" : "Collapse"}</span>
                  </button>
                )}
              </div>
              {isEditing ? (
                <Textarea
                  value={editForm.conventional_bn}
                  onChange={(e) =>
                    setEditForm({ ...editForm, conventional_bn: e.target.value })
                  }
                  className="mt-1 bg-background font-normal"
                  style={{ fontSize: `${translationFontSize}px` }}
                  placeholder="আক্ষরিক বাংলা অনুবাদ লিখুন বা সম্পাদনা করুন..."
                />
              ) : (
                <p
                  className="text-sm font-normal text-foreground/90 leading-relaxed pl-5.5"
                  style={{ fontSize: `${translationFontSize}px`, fontWeight: 400 }}
                >
                  <FormattedTranslation text={ayah.conventional_bn || (ayah as any).translation_bn || "আক্ষরিক বাংলা অনুবাদ লোড হচ্ছে..."} />
                </p>
              )}
            </>
          )}
        </div>

        {/* ৭টি প্রামাণ্য ইংরেজি অনুবাদ (Corpus Quran Standards) */}
        {isEditing && (
          <div className="rounded-xl border border-border/60 bg-muted/20 p-4 space-y-1">
            <div className="flex items-center gap-2 text-xs font-medium text-muted-foreground">
              <Languages className="size-3.5 text-muted-foreground/80" />
              <span>{lang === "bn" ? "স্ট্যান্ডার্ড ইংরেজি অনুবাদ (এডিট)" : "Standard English Translation (Edit)"}</span>
            </div>
            <Textarea
              value={editForm.conventional_en}
              onChange={(e) =>
                setEditForm({ ...editForm, conventional_en: e.target.value })
              }
              className="mt-1 bg-background font-normal"
              style={{ fontSize: `${translationFontSize}px` }}
              placeholder="Surface English translation..."
            />
          </div>
        )}

        {!isEditing && (
          <>
            {/* ৭.১ Sahih International */}
            {showSahih && (
              collapsedRows.en_sahih ? (
                <div
                  onClick={() => onToggleCollapseRow("en_sahih")}
                  className="rounded-xl border border-border/50 bg-muted/20 px-3.5 py-1.5 flex items-center justify-between cursor-pointer hover:bg-muted/40 transition-all group shadow-2xs"
                  title={lang === "bn" ? "পুরো সুরার জন্য সহীহ ইন্টারন্যাশনাল প্রসারিত করুন (+)" : "Expand Sahih International (+)"}
                >
                  <div className="flex items-center gap-2 text-xs font-semibold text-muted-foreground group-hover:text-foreground">
                    <Languages className="size-3.5 text-emerald-500 shrink-0" />
                    <span className="font-bold text-foreground/90">Sahih International</span>
                    <span className="text-[10px] text-muted-foreground/60 hidden sm:inline">({lang === "bn" ? "গুটিয়ে রাখা হয়েছে" : "Collapsed"})</span>
                  </div>
                  <button
                    type="button"
                    className="inline-flex items-center gap-1 text-[10px] font-bold text-foreground/80 bg-background/80 group-hover:bg-background px-2 py-0.5 rounded-md border border-border/60 shadow-2xs transition-all"
                  >
                    <Plus className="size-2.5" />
                    <span>{lang === "bn" ? "দেখান" : "Expand"}</span>
                  </button>
                </div>
              ) : (
                <div className="rounded-xl border border-border/60 bg-muted/20 p-3.5 sm:p-4 space-y-1.5 transition-colors hover:border-border/80">
                  <div className="flex items-center justify-between text-xs font-semibold text-muted-foreground">
                    <div className="flex items-center gap-2 flex-wrap">
                      <Languages className="size-3.5 text-emerald-500" />
                      <span className="text-foreground/90 font-bold">Sahih International</span>
                      <span className="text-[11px] text-muted-foreground hidden sm:inline">({lang === "bn" ? "সহীহ ইন্টারন্যাশনাল" : "Saheeh International"})</span>
                      {isAdmin && !isSahihPublic && (
                        <span className="text-[8px] font-bold text-amber-600 dark:text-amber-400 bg-amber-500/15 border border-amber-500/30 px-1 py-0.2 rounded inline-flex items-center gap-0.5 shrink-0" title="এই অনুবাদটি সাধারণ ভিজিটরদের জন্য বন্ধ">
                          <Lock className="size-2 text-amber-500" />
                          <span>{lang === "bn" ? "ভিজিটর বন্ধ" : "Locked"}</span>
                        </span>
                      )}
                    </div>
                    <div className="flex items-center gap-1.5">
                      <span className="text-[10px] font-semibold px-2 py-0.5 rounded-full border bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border-emerald-500/20">
                        {lang === "bn" ? "জনপ্রিয়" : "Most Popular"}
                      </span>
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          onToggleCollapseRow("en_sahih");
                        }}
                        className="inline-flex items-center gap-1 text-[10px] font-medium text-muted-foreground hover:text-foreground hover:bg-muted/60 px-1.5 py-0.5 rounded-md border border-border/50 transition-all cursor-pointer shadow-2xs"
                        title={lang === "bn" ? "পুরো সুরার জন্য গুটিয়ে নিন (−)" : "Collapse Sahih International (−)"}
                      >
                        <Minus className="size-2.5" />
                        <span>{lang === "bn" ? "সংক্ষেপ" : "Collapse"}</span>
                      </button>
                    </div>
                  </div>
                  <p
                    className="text-sm font-normal text-foreground/90 leading-relaxed pl-5.5"
                    style={{ fontSize: `${translationFontSize}px`, fontWeight: 400 }}
                  >
                    <FormattedTranslation text={ayah.english_translations?.sahih_international || ayah.conventional_en || (ayah as any).translation_en || (lang === "bn" ? "সহীহ ইন্টারন্যাশনাল অনুবাদ লোড হচ্ছে..." : "Loading Sahih International translation...")} />
                  </p>
                </div>
              )
            )}

            {/* ৭.২ Pickthall */}
            {showPickthall && (
              collapsedRows.en_pickthall ? (
                <div
                  onClick={() => onToggleCollapseRow("en_pickthall")}
                  className="rounded-xl border border-border/50 bg-muted/20 px-3.5 py-1.5 flex items-center justify-between cursor-pointer hover:bg-muted/40 transition-all group shadow-2xs"
                  title={lang === "bn" ? "পুরো সুরার জন্য পিকথল অনুবাদ প্রসারিত করুন (+)" : "Expand Pickthall translation (+)"}
                >
                  <div className="flex items-center gap-2 text-xs font-semibold text-muted-foreground group-hover:text-foreground">
                    <Languages className="size-3.5 text-sky-500 shrink-0" />
                    <span className="font-bold text-foreground/90">Pickthall</span>
                    <span className="text-[10px] text-muted-foreground/60 hidden sm:inline">({lang === "bn" ? "গুটিয়ে রাখা হয়েছে" : "Collapsed"})</span>
                  </div>
                  <button
                    type="button"
                    className="inline-flex items-center gap-1 text-[10px] font-bold text-foreground/80 bg-background/80 group-hover:bg-background px-2 py-0.5 rounded-md border border-border/60 shadow-2xs transition-all"
                  >
                    <Plus className="size-2.5" />
                    <span>{lang === "bn" ? "দেখান" : "Expand"}</span>
                  </button>
                </div>
              ) : (
                <div className="rounded-xl border border-border/60 bg-muted/20 p-3.5 sm:p-4 space-y-1.5 transition-colors hover:border-border/80">
                  <div className="flex items-center justify-between text-xs font-semibold text-muted-foreground">
                    <div className="flex items-center gap-2">
                      <Languages className="size-3.5 text-sky-500" />
                      <span className="text-foreground/90 font-bold">Pickthall</span>
                      <span className="text-[11px] text-muted-foreground hidden sm:inline">({lang === "bn" ? "মারমাডিউক পিকথল" : "Marmaduke Pickthall"})</span>
                    </div>
                    <div className="flex items-center gap-1.5">
                      <span className="text-[10px] font-semibold px-2 py-0.5 rounded-full border bg-sky-500/10 text-sky-600 dark:text-sky-400 border-sky-500/20">
                        {lang === "bn" ? "ধ্রুপদী ব্রিটিশ" : "Classic British"}
                      </span>
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          onToggleCollapseRow("en_pickthall");
                        }}
                        className="inline-flex items-center gap-1 text-[10px] font-medium text-muted-foreground hover:text-foreground hover:bg-muted/60 px-1.5 py-0.5 rounded-md border border-border/50 transition-all cursor-pointer shadow-2xs"
                        title={lang === "bn" ? "পুরো সুরার জন্য গুটিয়ে নিন (−)" : "Collapse Pickthall (−)"}
                      >
                        <Minus className="size-2.5" />
                        <span>{lang === "bn" ? "সংক্ষেপ" : "Collapse"}</span>
                      </button>
                    </div>
                  </div>
                  <p
                    className="text-sm font-normal text-foreground/90 leading-relaxed pl-5.5"
                    style={{ fontSize: `${translationFontSize}px`, fontWeight: 400 }}
                  >
                    <FormattedTranslation text={ayah.english_translations?.pickthall || (lang === "bn" ? "পিকথল অনুবাদ লোড হচ্ছে..." : "Loading Pickthall translation...")} />
                  </p>
                </div>
              )
            )}

            {/* ৭.৩ Yusuf Ali */}
            {showYusufAli && (
              collapsedRows.en_yusuf_ali ? (
                <div
                  onClick={() => onToggleCollapseRow("en_yusuf_ali")}
                  className="rounded-xl border border-border/50 bg-muted/20 px-3.5 py-1.5 flex items-center justify-between cursor-pointer hover:bg-muted/40 transition-all group shadow-2xs"
                  title={lang === "bn" ? "পুরো সুরার জন্য ইউসুফ আলী অনুবাদ প্রসারিত করুন (+)" : "Expand Yusuf Ali translation (+)"}
                >
                  <div className="flex items-center gap-2 text-xs font-semibold text-muted-foreground group-hover:text-foreground">
                    <Languages className="size-3.5 text-amber-500 shrink-0" />
                    <span className="font-bold text-foreground/90">Yusuf Ali</span>
                    <span className="text-[10px] text-muted-foreground/60 hidden sm:inline">({lang === "bn" ? "গুটিয়ে রাখা হয়েছে" : "Collapsed"})</span>
                  </div>
                  <button
                    type="button"
                    className="inline-flex items-center gap-1 text-[10px] font-bold text-foreground/80 bg-background/80 group-hover:bg-background px-2 py-0.5 rounded-md border border-border/60 shadow-2xs transition-all"
                  >
                    <Plus className="size-2.5" />
                    <span>{lang === "bn" ? "দেখান" : "Expand"}</span>
                  </button>
                </div>
              ) : (
                <div className="rounded-xl border border-border/60 bg-muted/20 p-3.5 sm:p-4 space-y-1.5 transition-colors hover:border-border/80">
                  <div className="flex items-center justify-between text-xs font-semibold text-muted-foreground">
                    <div className="flex items-center gap-2">
                      <Languages className="size-3.5 text-amber-500" />
                      <span className="text-foreground/90 font-bold">Yusuf Ali</span>
                      <span className="text-[11px] text-muted-foreground hidden sm:inline">({lang === "bn" ? "আব্দুল্লাহ ইউসুফ আলী" : "Abdullah Yusuf Ali"})</span>
                    </div>
                    <div className="flex items-center gap-1.5">
                      <span className="text-[10px] font-semibold px-2 py-0.5 rounded-full border bg-amber-500/10 text-amber-600 dark:text-amber-400 border-amber-500/20">
                        {lang === "bn" ? "কাব্যিক সাহিত্যমান" : "Classic Poetic"}
                      </span>
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          onToggleCollapseRow("en_yusuf_ali");
                        }}
                        className="inline-flex items-center gap-1 text-[10px] font-medium text-muted-foreground hover:text-foreground hover:bg-muted/60 px-1.5 py-0.5 rounded-md border border-border/50 transition-all cursor-pointer shadow-2xs"
                        title={lang === "bn" ? "পুরো সুরার জন্য গুটিয়ে নিন (−)" : "Collapse Yusuf Ali (−)"}
                      >
                        <Minus className="size-2.5" />
                        <span>{lang === "bn" ? "সংক্ষেপ" : "Collapse"}</span>
                      </button>
                    </div>
                  </div>
                  <p
                    className="text-sm font-normal text-foreground/90 leading-relaxed pl-5.5"
                    style={{ fontSize: `${translationFontSize}px`, fontWeight: 400 }}
                  >
                    <FormattedTranslation text={ayah.english_translations?.yusuf_ali || (lang === "bn" ? "ইউসুফ আলী অনুবাদ লোড হচ্ছে..." : "Loading Yusuf Ali translation...")} />
                  </p>
                </div>
              )
            )}

            {/* ৭.৪ Shakir */}
            {showShakir && (
              collapsedRows.en_shakir ? (
                <div
                  onClick={() => onToggleCollapseRow("en_shakir")}
                  className="rounded-xl border border-border/50 bg-muted/20 px-3.5 py-1.5 flex items-center justify-between cursor-pointer hover:bg-muted/40 transition-all group shadow-2xs"
                  title={lang === "bn" ? "পুরো সুরার জন্য শাকির অনুবাদ প্রসারিত করুন (+)" : "Expand Shakir translation (+)"}
                >
                  <div className="flex items-center gap-2 text-xs font-semibold text-muted-foreground group-hover:text-foreground">
                    <Languages className="size-3.5 text-purple-500 shrink-0" />
                    <span className="font-bold text-foreground/90">Shakir</span>
                    <span className="text-[10px] text-muted-foreground/60 hidden sm:inline">({lang === "bn" ? "গুটিয়ে রাখা হয়েছে" : "Collapsed"})</span>
                  </div>
                  <button
                    type="button"
                    className="inline-flex items-center gap-1 text-[10px] font-bold text-foreground/80 bg-background/80 group-hover:bg-background px-2 py-0.5 rounded-md border border-border/60 shadow-2xs transition-all"
                  >
                    <Plus className="size-2.5" />
                    <span>{lang === "bn" ? "দেখান" : "Expand"}</span>
                  </button>
                </div>
              ) : (
                <div className="rounded-xl border border-border/60 bg-muted/20 p-3.5 sm:p-4 space-y-1.5 transition-colors hover:border-border/80">
                  <div className="flex items-center justify-between text-xs font-semibold text-muted-foreground">
                    <div className="flex items-center gap-2">
                      <Languages className="size-3.5 text-purple-500" />
                      <span className="text-foreground/90 font-bold">Shakir</span>
                      <span className="text-[11px] text-muted-foreground hidden sm:inline">({lang === "bn" ? "এম. এইচ. শাকির" : "M. H. Shakir"})</span>
                    </div>
                    <div className="flex items-center gap-1.5">
                      <span className="text-[10px] font-semibold px-2 py-0.5 rounded-full border bg-purple-500/10 text-purple-600 dark:text-purple-400 border-purple-500/20">
                        {lang === "bn" ? "প্রাঞ্জল ও স্পষ্ট" : "Lucid"}
                      </span>
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          onToggleCollapseRow("en_shakir");
                        }}
                        className="inline-flex items-center gap-1 text-[10px] font-medium text-muted-foreground hover:text-foreground hover:bg-muted/60 px-1.5 py-0.5 rounded-md border border-border/50 transition-all cursor-pointer shadow-2xs"
                        title={lang === "bn" ? "পুরো সুরার জন্য গুটিয়ে নিন (−)" : "Collapse Shakir (−)"}
                      >
                        <Minus className="size-2.5" />
                        <span>{lang === "bn" ? "সংক্ষেপ" : "Collapse"}</span>
                      </button>
                    </div>
                  </div>
                  <p
                    className="text-sm font-normal text-foreground/90 leading-relaxed pl-5.5"
                    style={{ fontSize: `${translationFontSize}px`, fontWeight: 400 }}
                  >
                    <FormattedTranslation text={ayah.english_translations?.shakir || (lang === "bn" ? "শাকির অনুবাদ লোড হচ্ছে..." : "Loading Shakir translation...")} />
                  </p>
                </div>
              )
            )}

            {/* ৭.৫ Muhammad Sarwar */}
            {showSarwar && (
              collapsedRows.en_sarwar ? (
                <div
                  onClick={() => onToggleCollapseRow("en_sarwar")}
                  className="rounded-xl border border-border/50 bg-muted/20 px-3.5 py-1.5 flex items-center justify-between cursor-pointer hover:bg-muted/40 transition-all group shadow-2xs"
                  title={lang === "bn" ? "পুরো সুরার জন্য মুহাম্মদ সারওয়ার অনুবাদ প্রসারিত করুন (+)" : "Expand Sarwar translation (+)"}
                >
                  <div className="flex items-center gap-2 text-xs font-semibold text-muted-foreground group-hover:text-foreground">
                    <Languages className="size-3.5 text-teal-500 shrink-0" />
                    <span className="font-bold text-foreground/90">Muhammad Sarwar</span>
                    <span className="text-[10px] text-muted-foreground/60 hidden sm:inline">({lang === "bn" ? "গুটিয়ে রাখা হয়েছে" : "Collapsed"})</span>
                  </div>
                  <button
                    type="button"
                    className="inline-flex items-center gap-1 text-[10px] font-bold text-foreground/80 bg-background/80 group-hover:bg-background px-2 py-0.5 rounded-md border border-border/60 shadow-2xs transition-all"
                  >
                    <Plus className="size-2.5" />
                    <span>{lang === "bn" ? "দেখান" : "Expand"}</span>
                  </button>
                </div>
              ) : (
                <div className="rounded-xl border border-border/60 bg-muted/20 p-3.5 sm:p-4 space-y-1.5 transition-colors hover:border-border/80">
                  <div className="flex items-center justify-between text-xs font-semibold text-muted-foreground">
                    <div className="flex items-center gap-2">
                      <Languages className="size-3.5 text-teal-500" />
                      <span className="text-foreground/90 font-bold">Muhammad Sarwar</span>
                      <span className="text-[11px] text-muted-foreground hidden sm:inline">({lang === "bn" ? "মুহাম্মদ সারওয়ার" : "Sheikh Muhammad Sarwar"})</span>
                    </div>
                    <div className="flex items-center gap-1.5">
                      <span className="text-[10px] font-semibold px-2 py-0.5 rounded-full border bg-teal-500/10 text-teal-600 dark:text-teal-400 border-teal-500/20">
                        {lang === "bn" ? "ব্যাখ্যামূলক" : "Explanatory"}
                      </span>
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          onToggleCollapseRow("en_sarwar");
                        }}
                        className="inline-flex items-center gap-1 text-[10px] font-medium text-muted-foreground hover:text-foreground hover:bg-muted/60 px-1.5 py-0.5 rounded-md border border-border/50 transition-all cursor-pointer shadow-2xs"
                        title={lang === "bn" ? "পুরো সুরার জন্য গুটিয়ে নিন (−)" : "Collapse Sarwar (−)"}
                      >
                        <Minus className="size-2.5" />
                        <span>{lang === "bn" ? "সংক্ষেপ" : "Collapse"}</span>
                      </button>
                    </div>
                  </div>
                  <p
                    className="text-sm font-normal text-foreground/90 leading-relaxed pl-5.5"
                    style={{ fontSize: `${translationFontSize}px`, fontWeight: 400 }}
                  >
                    <FormattedTranslation text={ayah.english_translations?.muhammad_sarwar || (lang === "bn" ? "সারওয়ার অনুবাদ লোড হচ্ছে..." : "Loading Sarwar translation...")} />
                  </p>
                </div>
              )
            )}

            {/* ৭.৬ Mohsin Khan */}
            {showMohsinKhan && (
              collapsedRows.en_mohsin_khan ? (
                <div
                  onClick={() => onToggleCollapseRow("en_mohsin_khan")}
                  className="rounded-xl border border-border/50 bg-muted/20 px-3.5 py-1.5 flex items-center justify-between cursor-pointer hover:bg-muted/40 transition-all group shadow-2xs"
                  title={lang === "bn" ? "পুরো সুরার জন্য মোহসিন খান অনুবাদ প্রসারিত করুন (+)" : "Expand Mohsin Khan translation (+)"}
                >
                  <div className="flex items-center gap-2 text-xs font-semibold text-muted-foreground group-hover:text-foreground">
                    <Languages className="size-3.5 text-indigo-500 shrink-0" />
                    <span className="font-bold text-foreground/90">Mohsin Khan</span>
                    <span className="text-[10px] text-muted-foreground/60 hidden sm:inline">({lang === "bn" ? "গুটিয়ে রাখা হয়েছে" : "Collapsed"})</span>
                  </div>
                  <button
                    type="button"
                    className="inline-flex items-center gap-1 text-[10px] font-bold text-foreground/80 bg-background/80 group-hover:bg-background px-2 py-0.5 rounded-md border border-border/60 shadow-2xs transition-all"
                  >
                    <Plus className="size-2.5" />
                    <span>{lang === "bn" ? "দেখান" : "Expand"}</span>
                  </button>
                </div>
              ) : (
                <div className="rounded-xl border border-border/60 bg-muted/20 p-3.5 sm:p-4 space-y-1.5 transition-colors hover:border-border/80">
                  <div className="flex items-center justify-between text-xs font-semibold text-muted-foreground">
                    <div className="flex items-center gap-2">
                      <Languages className="size-3.5 text-indigo-500" />
                      <span className="text-foreground/90 font-bold">Mohsin Khan</span>
                      <span className="text-[11px] text-muted-foreground hidden sm:inline">({lang === "bn" ? "হিলালী ও মুহসিন খান" : "Al-Hilali & Muhsin Khan"})</span>
                    </div>
                    <div className="flex items-center gap-1.5">
                      <span className="text-[10px] font-semibold px-2 py-0.5 rounded-full border bg-indigo-500/10 text-indigo-600 dark:text-indigo-400 border-indigo-500/20">
                        {lang === "bn" ? "মদিনা স্ট্যান্ডার্ড" : "Madinah Standard"}
                      </span>
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          onToggleCollapseRow("en_mohsin_khan");
                        }}
                        className="inline-flex items-center gap-1 text-[10px] font-medium text-muted-foreground hover:text-foreground hover:bg-muted/60 px-1.5 py-0.5 rounded-md border border-border/50 transition-all cursor-pointer shadow-2xs"
                        title={lang === "bn" ? "পুরো সুরার জন্য গুটিয়ে নিন (−)" : "Collapse Mohsin Khan (−)"}
                      >
                        <Minus className="size-2.5" />
                        <span>{lang === "bn" ? "সংক্ষেপ" : "Collapse"}</span>
                      </button>
                    </div>
                  </div>
                  <p
                    className="text-sm font-normal text-foreground/90 leading-relaxed pl-5.5"
                    style={{ fontSize: `${translationFontSize}px`, fontWeight: 400 }}
                  >
                    <FormattedTranslation text={ayah.english_translations?.mohsin_khan || (lang === "bn" ? "মোহসিন খান অনুবাদ লোড হচ্ছে..." : "Loading Mohsin Khan translation...")} />
                  </p>
                </div>
              )
            )}

            {/* ৭.৭ Arberry */}
            {showArberry && (
              collapsedRows.en_arberry ? (
                <div
                  onClick={() => onToggleCollapseRow("en_arberry")}
                  className="rounded-xl border border-border/50 bg-muted/20 px-3.5 py-1.5 flex items-center justify-between cursor-pointer hover:bg-muted/40 transition-all group shadow-2xs"
                  title={lang === "bn" ? "পুরো সুরার জন্য আর্বেরি অনুবাদ প্রসারিত করুন (+)" : "Expand Arberry translation (+)"}
                >
                  <div className="flex items-center gap-2 text-xs font-semibold text-muted-foreground group-hover:text-foreground">
                    <Languages className="size-3.5 text-rose-500 shrink-0" />
                    <span className="font-bold text-foreground/90">Arberry</span>
                    <span className="text-[10px] text-muted-foreground/60 hidden sm:inline">({lang === "bn" ? "গুটিয়ে রাখা হয়েছে" : "Collapsed"})</span>
                  </div>
                  <button
                    type="button"
                    className="inline-flex items-center gap-1 text-[10px] font-bold text-foreground/80 bg-background/80 group-hover:bg-background px-2 py-0.5 rounded-md border border-border/60 shadow-2xs transition-all"
                  >
                    <Plus className="size-2.5" />
                    <span>{lang === "bn" ? "দেখান" : "Expand"}</span>
                  </button>
                </div>
              ) : (
                <div className="rounded-xl border border-border/60 bg-muted/20 p-3.5 sm:p-4 space-y-1.5 transition-colors hover:border-border/80">
                  <div className="flex items-center justify-between text-xs font-semibold text-muted-foreground">
                    <div className="flex items-center gap-2">
                      <Languages className="size-3.5 text-rose-500" />
                      <span className="text-foreground/90 font-bold">Arberry</span>
                      <span className="text-[11px] text-muted-foreground hidden sm:inline">({lang === "bn" ? "আর্থার জন আর্বেরি" : "A. J. Arberry"})</span>
                    </div>
                    <div className="flex items-center gap-1.5">
                      <span className="text-[10px] font-semibold px-2 py-0.5 rounded-full border bg-rose-500/10 text-rose-600 dark:text-rose-400 border-rose-500/20">
                        {lang === "bn" ? "একাডেমিক ছন্দময়" : "Literary Academic"}
                      </span>
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          onToggleCollapseRow("en_arberry");
                        }}
                        className="inline-flex items-center gap-1 text-[10px] font-medium text-muted-foreground hover:text-foreground hover:bg-muted/60 px-1.5 py-0.5 rounded-md border border-border/50 transition-all cursor-pointer shadow-2xs"
                        title={lang === "bn" ? "পুরো সুরার জন্য গুটিয়ে নিন (−)" : "Collapse Arberry (−)"}
                      >
                        <Minus className="size-2.5" />
                        <span>{lang === "bn" ? "সংক্ষেপ" : "Collapse"}</span>
                      </button>
                    </div>
                  </div>
                  <p
                    className="text-sm font-normal text-foreground/90 leading-relaxed pl-5.5"
                    style={{ fontSize: `${translationFontSize}px`, fontWeight: 400 }}
                  >
                    <FormattedTranslation text={ayah.english_translations?.arberry || (lang === "bn" ? "আর্বেরি অনুবাদ লোড হচ্ছে..." : "Loading Arberry translation...")} />
                  </p>
                </div>
              )
            )}
          </>
        )}
      </div>

      {/* [৪] অভিধান ও পরিভাষা বিভক্তি / Ayah Lexicon Division */}
      <div
        style={{ display: isAnyLexiconVisible ? "block" : "none" }}
        className={
          collapsedRows.lexicon_division
            ? "rounded-xl border border-border/50 bg-muted/20 px-3.5 py-1.5 flex items-center justify-between cursor-pointer hover:bg-muted/40 transition-all group shadow-2xs"
            : "rounded-xl border border-border/60 bg-muted/20 p-3.5 sm:p-4 space-y-3 transition-colors hover:border-border/80"
        }
        onClick={
          collapsedRows.lexicon_division
            ? () => onToggleCollapseRow("lexicon_division")
            : undefined
        }
        title={
          collapsedRows.lexicon_division
            ? (lang === "bn" ? "পুরো সুরার জন্য শব্দার্থ ও বিভক্তি প্রসারিত করুন (+)" : "Expand Lexicon Division (+)")
            : undefined
        }
      >
        {collapsedRows.lexicon_division ? (
          <>
            <div className="flex items-center gap-2 text-xs font-bold text-foreground group-hover:text-primary">
              <Layers className="size-4 text-primary shrink-0" />
              <span>{lang === "bn" ? "আয়াতের শব্দার্থ ও লেক্সিকন বিভক্তি" : "Ayah Lexicon Division"}</span>
              <span className="text-[10px] text-muted-foreground/60 hidden sm:inline font-normal">({lang === "bn" ? "গুটিয়ে রাখা হয়েছে" : "Collapsed"})</span>
            </div>
            <button
              type="button"
              className="inline-flex items-center gap-1 text-[10px] font-bold text-foreground/80 bg-background/80 group-hover:bg-background px-2 py-0.5 rounded-md border border-border/60 shadow-2xs transition-all"
            >
              <Plus className="size-2.5" />
              <span>{lang === "bn" ? "দেখান" : "Expand"}</span>
            </button>
          </>
        ) : (
          <>
            <div className="flex flex-wrap items-center justify-between gap-2 pb-2 border-b border-border/50">
              <div className="flex items-center gap-2 text-xs font-bold text-foreground">
                <Layers className="size-4 text-primary" />
                <span>{lang === "bn" ? "আয়াতের শব্দার্থ ও লেক্সিকন বিভক্তি" : "Ayah Lexicon Division"}</span>
              </div>

              <div className="flex items-center gap-1.5">
                <div className="flex items-center gap-1 bg-background/80 p-0.5 rounded-lg border border-border/60 text-[11px] overflow-x-auto max-w-full">
            {isConvEnabled && (
              <button
                type="button"
                onClick={() => setLexiconTab("conventional")}
                className={`px-2 py-0.5 rounded-md font-semibold transition-colors cursor-pointer shrink-0 ${
                  lexiconTab === "conventional"
                    ? "bg-amber-500/15 text-amber-700 dark:text-amber-300 border border-amber-500/30"
                    : "text-muted-foreground hover:text-foreground"
                }`}
              >
                📜 {lang === "bn" ? "প্রচলিত" : "Conventional"}
              </button>
            )}
            {isModEnabled && (
              <button
                type="button"
                onClick={() => setLexiconTab("modern")}
                className={`px-2 py-0.5 rounded-md font-semibold transition-colors cursor-pointer shrink-0 ${
                  lexiconTab === "modern"
                    ? "bg-emerald-500/15 text-emerald-700 dark:text-emerald-300 border border-emerald-500/30"
                    : "text-muted-foreground hover:text-foreground"
                }`}
              >
                🔍 {lang === "bn" ? "কুরআন অন্বেষা" : "Explorer"}
              </button>
            )}
            {isSciEnabled && (
              <button
                type="button"
                onClick={() => setLexiconTab("scientific")}
                className={`px-2 py-0.5 rounded-md font-semibold transition-colors cursor-pointer shrink-0 ${
                  lexiconTab === "scientific"
                    ? "bg-purple-500/15 text-purple-700 dark:text-purple-300 border border-purple-500/30"
                    : "text-muted-foreground hover:text-foreground"
                }`}
              >
                ⚛️ {lang === "bn" ? "বিজ্ঞানভিত্তিক" : "Scientific"}
              </button>
            )}
            <button
              type="button"
              onClick={() => setLexiconTab("all")}
              className={`px-2 py-0.5 rounded-md font-semibold transition-colors cursor-pointer shrink-0 ${
                lexiconTab === "all"
                  ? "bg-primary/15 text-primary border border-primary/30"
                  : "text-muted-foreground hover:text-foreground"
              }`}
            >
              📑 {lang === "bn" ? "সকল বিভক্তি" : "All Views"}
            </button>
          </div>
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              onToggleCollapseRow("lexicon_division");
            }}
            className="inline-flex items-center gap-1 text-[10px] font-medium text-muted-foreground hover:text-foreground hover:bg-muted/60 px-1.5 py-0.5 rounded-md border border-border/50 transition-all cursor-pointer shadow-2xs shrink-0"
            title={lang === "bn" ? "পুরো সুরার জন্য লেক্সিকন বিভক্তি গুটিয়ে নিন (−)" : "Collapse Lexicon Division for entire surah (−)"}
          >
            <Minus className="size-2.5" />
            <span>{lang === "bn" ? "সংক্ষেপ" : "Collapse"}</span>
          </button>
        </div>
      </div>

        {/* Render Divided Modes */}
        <div className="space-y-3">
          {/* Mode 1: Conventional */}
          {(lexiconTab === "all" || lexiconTab === "conventional") && isConvEnabled && (
            <div className="space-y-1.5 p-2.5 rounded-lg bg-amber-500/[0.03] border border-amber-500/20">
              <div className="flex items-center gap-1.5 text-[11px] font-bold text-amber-800 dark:text-amber-300">
                <BookOpen className="size-3 text-amber-600 dark:text-amber-400" />
                <span>{lang === "bn" ? "১. প্রচলিত আক্ষরিক শব্দার্থ (Conventional Lexicon)" : "1. Conventional Literal Lexicon"}</span>
              </div>
              <div className="flex flex-wrap gap-1.5">
                {ayah.words
                  .filter((w) => w.text_uthmani)
                  .map((w, idx) => {
                    const wordRoot = extractIntelligentRoot(w);
                    const res = resolveWordMeaning(w, ayah, "conventional", lang);
                    return (
                      <button
                        type="button"
                        key={`conv-${idx}`}
                        onClick={() => onSelectWord({ surah: surahId, ayah: ayah.ayah, word: w })}
                        title={lang === "bn" ? `শব্দকোষে "${wordRoot || w.text_uthmani}" এর বিশ্লেষণ দেখুন` : `Click to view root "${wordRoot || w.text_uthmani}" in dictionary`}
                        className="inline-flex items-center gap-1 rounded-lg border border-border/60 bg-background/70 hover:border-amber-500/40 hover:bg-background px-2.5 py-1 font-mono text-[11px] cursor-pointer transition-all hover:scale-[1.01] shadow-2xs"
                      >
                        <span className="arabic font-bold text-foreground text-sm">{w.text_uthmani}</span>
                        {wordRoot && (
                          <span className="text-muted-foreground font-semibold text-[10px]">({wordRoot})</span>
                        )}
                        <span className="text-muted-foreground/90 font-sans text-[11px]">· {res.text}</span>
                      </button>
                    );
                  })}
              </div>
            </div>
          )}

          {/* Mode 2: Modern (কুরআন অন্বেষা) */}
          {(lexiconTab === "all" || lexiconTab === "modern") && isModEnabled && (
            <div className="space-y-1.5 p-2.5 rounded-lg bg-emerald-500/[0.04] border border-emerald-500/20">
              <div className="flex items-center gap-1.5 text-[11px] font-bold text-emerald-800 dark:text-emerald-300">
                <Sparkles className="size-3 text-emerald-600 dark:text-emerald-400" />
                <span>{lang === "bn" ? "২. কুরআন অন্বেষা আধুনিক পারিভাষিক শব্দার্থ (Explorer Modern Lexicon)" : "2. Qur'an Explorer Modern Lexicon"}</span>
              </div>
              <div className="flex flex-wrap gap-1.5">
                {ayah.words
                  .filter((w) => w.text_uthmani)
                  .map((w, idx) => {
                    const wordRoot = extractIntelligentRoot(w);
                    const res = resolveWordMeaning(w, ayah, "modern", lang);
                    return (
                      <button
                        type="button"
                        key={`mod-${idx}`}
                        onClick={() => onSelectWord({ surah: surahId, ayah: ayah.ayah, word: w })}
                        title={lang === "bn" ? `শব্দকোষে "${wordRoot || w.text_uthmani}" এর বিশ্লেষণ দেখুন` : `Click to view root "${wordRoot || w.text_uthmani}" in dictionary`}
                        className="inline-flex items-center gap-1 rounded-lg border border-emerald-500/30 bg-emerald-500/[0.06] hover:border-emerald-500/50 hover:bg-emerald-500/10 px-2.5 py-1 font-mono text-[11px] cursor-pointer transition-all hover:scale-[1.01] shadow-2xs"
                      >
                        <span className="arabic font-bold text-emerald-950 dark:text-emerald-200 text-sm">{w.text_uthmani}</span>
                        {wordRoot && (
                          <span className="text-emerald-700/80 dark:text-emerald-400/80 font-semibold text-[10px]">({wordRoot})</span>
                        )}
                        <span className="text-emerald-950 dark:text-emerald-100 font-sans font-medium text-[11px]">· {res.text}</span>
                        {res.isCustom && (
                          <span className="size-1.5 rounded-full bg-emerald-500 shrink-0" title="কুরআন অন্বেষা পরিভাষা" />
                        )}
                      </button>
                    );
                  })}
              </div>
            </div>
          )}

          {/* Mode 3: Scientific (বিজ্ঞানভিত্তিক) */}
          {(lexiconTab === "all" || lexiconTab === "scientific") && isSciEnabled && (
            <div className="space-y-1.5 p-2.5 rounded-lg bg-purple-500/[0.04] border border-purple-500/20">
              <div className="flex items-center gap-1.5 text-[11px] font-bold text-purple-800 dark:text-purple-300">
                <Microscope className="size-3 text-purple-600 dark:text-purple-400" />
                <span>{lang === "bn" ? "৩. বিজ্ঞানভিত্তিক কসমোলজিক্যাল শব্দার্থ (Scientific Lexicon)" : "3. Scientific & Cosmic Context Lexicon"}</span>
              </div>
              <div className="flex flex-wrap gap-1.5">
                {ayah.words
                  .filter((w) => w.text_uthmani)
                  .map((w, idx) => {
                    const wordRoot = extractIntelligentRoot(w);
                    const res = resolveWordMeaning(w, ayah, "scientific", lang);
                    return (
                      <button
                        type="button"
                        key={`sci-${idx}`}
                        onClick={() => onSelectWord({ surah: surahId, ayah: ayah.ayah, word: w })}
                        title={lang === "bn" ? `শব্দকোষে "${wordRoot || w.text_uthmani}" এর বিশ্লেষণ দেখুন` : `Click to view root "${wordRoot || w.text_uthmani}" in dictionary`}
                        className="inline-flex items-center gap-1 rounded-lg border border-purple-500/30 bg-purple-500/[0.06] hover:border-purple-500/50 hover:bg-purple-500/10 px-2.5 py-1 font-mono text-[11px] cursor-pointer transition-all hover:scale-[1.01] shadow-2xs"
                      >
                        <span className="arabic font-bold text-purple-950 dark:text-purple-200 text-sm">{w.text_uthmani}</span>
                        {wordRoot && (
                          <span className="text-purple-700/80 dark:text-purple-400/80 font-semibold text-[10px]">({wordRoot})</span>
                        )}
                        <span className="text-purple-950 dark:text-purple-100 font-sans font-medium text-[11px]">· {res.text}</span>
                        {res.isCustom && (
                          <span className="size-1.5 rounded-full bg-purple-500 shrink-0" title="বিজ্ঞানভিত্তিক পরিভাষা" />
                        )}
                      </button>
                    );
                  })}
              </div>
            </div>
          )}
        </div>
          </>
        )}
      </div>

      {/* [৪.১] লেক্সিকন নোট ও গভীর গবেষণা (Lexicon Notes) */}
      <div
        style={{
          display:
            isEditing || (showLexiconScientific && (hasLexiconNotesData || isAdmin))
              ? "block"
              : "none",
        }}
      >
        {isEditing ? (
          <div className="rounded-xl border border-border/60 bg-muted/20 p-4 space-y-2.5">
            <label className="text-[11px] font-medium text-muted-foreground block mb-1">
              {lang === "bn" ? "আধুনিক অভিধান / Lexicon নোট:" : "Lexicon / Linguistic Notes:"}
            </label>
            <Textarea
              value={editForm.lexicon_modern_notes}
              onChange={(e) =>
                setEditForm({ ...editForm, lexicon_modern_notes: e.target.value })
              }
              className="text-sm bg-background"
              placeholder="শব্দের আধুনিক অর্থ, ব্যুৎপত্তি বা ব্যাকরণগত নোট..."
            />
          </div>
        ) : (
          hasLexiconNotesData && (
            <LexiconNotesCard
              notes={ayah.lexicon_modern_notes}
              lang={lang}
              isCollapsed={Boolean(collapsedRows.lexicon_notes)}
              onToggleCollapse={() => onToggleCollapseRow("lexicon_notes")}
            />
          )
        )}
      </div>

      {/* [৫] ব্যক্তিগত নোট কার্ড */}
      {hasNote && (
        <div className="rounded-xl border border-amber-400/40 bg-amber-400/[0.04] p-4 space-y-2 transition-all">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2 text-xs font-semibold text-amber-400">
              <StickyNote className="size-3.5" />
              <span>আমার ব্যক্তিগত নোট / তাদাব্বুর</span>
            </div>

            <div className="flex items-center gap-1">
              <button
                type="button"
                onClick={() => onOpenNote(ayah.ayah)}
                className="p-1 rounded-md text-xs text-muted-foreground hover:text-foreground hover:bg-muted transition-colors cursor-pointer"
                title="নোট এডিট করুন"
              >
                <Edit3 className="size-3.5" />
              </button>
              <button
                type="button"
                onClick={() => onDeleteNote(ayah.ayah)}
                className="p-1 rounded-md text-xs text-destructive/80 hover:text-destructive hover:bg-destructive/10 transition-colors cursor-pointer"
                title="নোট মুছে ফেলুন"
              >
                <Trash2 className="size-3.5" />
              </button>
            </div>
          </div>

          <p className="text-sm text-foreground/95 leading-relaxed pl-5.5 whitespace-pre-wrap">
            {noteContent}
          </p>
        </div>
      )}
    </div>
  );
});

type HeroLayerGroup = "primary" | "context" | "lexicon" | "corpus_en";

type HeroLayerOption = {
  key: Exclude<keyof DisplayLayers, "showAudioPlayback">;
  group: HeroLayerGroup;
  bn: string;
  en: string;
};

const SURAH_HERO_LAYER_OPTIONS: HeroLayerOption[] = [
  { key: "showArabic", group: "primary", bn: "আরবি পাঠ", en: "Arabic" },
  { key: "showWordByWord", group: "primary", bn: "শব্দে শব্দে", en: "Word-by-Word" },
  { key: "showTransliteration", group: "primary", bn: "উচ্চারণ", en: "Translit." },
  { key: "showModernBn", group: "primary", bn: "কুরআন অন্বেষা (বাং)", en: "Modern (BN)" },
  { key: "showScientificBn", group: "primary", bn: "বিজ্ঞানভিত্তিক (বাং)", en: "Scientific (BN)" },
  { key: "showConventionalBn", group: "primary", bn: "আক্ষরিক বাংলা", en: "Literal (BN)" },
  { key: "showLexicon", group: "primary", bn: "অভিধান", en: "Lexicon" },
  { key: "showMetaData", group: "context", bn: "আয়াত মেটাডাটা", en: "Metadata" },
  { key: "showSurahScientificMeaning", group: "context", bn: "সুরার নামের অর্থ", en: "Surah Meaning" },
  { key: "showModernEn", group: "context", bn: "কুরআন অন্বেষা (En)", en: "Modern (EN)" },
  { key: "showScientificEn", group: "context", bn: "বিজ্ঞানভিত্তিক (En)", en: "Scientific (EN)" },
  { key: "showConventionalEn", group: "context", bn: "আক্ষরিক ইংরেজি", en: "Literal (EN)" },
  { key: "showLogicalConsistency", group: "context", bn: "সামঞ্জস্য (৪:৮২)", en: "4:82 Logic" },
  { key: "showLexiconModern", group: "lexicon", bn: "আধুনিক অভিধান", en: "Modern Lexicon" },
  { key: "showLexiconScientific", group: "lexicon", bn: "বিজ্ঞান অভিধান", en: "Scientific Lexicon" },
  { key: "showSahih", group: "corpus_en", bn: "Sahih Int.", en: "Sahih Int." },
  { key: "showPickthall", group: "corpus_en", bn: "Pickthall", en: "Pickthall" },
  { key: "showYusufAli", group: "corpus_en", bn: "Yusuf Ali", en: "Yusuf Ali" },
  { key: "showShakir", group: "corpus_en", bn: "Shakir", en: "Shakir" },
  { key: "showSarwar", group: "corpus_en", bn: "Sarwar", en: "Sarwar" },
  { key: "showMohsinKhan", group: "corpus_en", bn: "Mohsin Khan", en: "Mohsin Khan" },
  { key: "showArberry", group: "corpus_en", bn: "Arberry", en: "Arberry" },
];

const HERO_EXTRA_GROUPS: { id: Exclude<HeroLayerGroup, "primary">; bn: string; en: string }[] = [
  { id: "context", bn: "প্রসঙ্গ ও অতিরিক্ত অনুবাদ", en: "Context & Core Translations" },
  { id: "lexicon", bn: "অভিধান স্তর", en: "Lexicon Layers" },
  { id: "corpus_en", bn: "আন্তর্জাতিক ইংরেজি অনুবাদ", en: "International English Translations" },
];

const CLEAN_READ_LAYER_KEYS = new Set<HeroLayerOption["key"]>([
  "showArabic",
  "showModernBn",
  "showConventionalBn",
]);

function HeroLayerCheckbox({
  label,
  checked,
  onToggle,
}: {
  label: string;
  checked: boolean;
  onToggle: () => void;
}) {
  return (
    <label
      className={`group inline-flex items-center gap-1.5 rounded-full border px-2 py-0.5 text-[11px] sm:text-xs font-medium cursor-pointer select-none transition-all focus-within:ring-2 focus-within:ring-primary/40 ${
        checked
          ? "border-[#0f5c4d]/35 bg-[#0f5c4d]/10 text-[#0f5c4d] dark:border-primary/40 dark:bg-primary/15 dark:text-foreground shadow-2xs"
          : "border-[#c4aa82]/40 bg-background/60 text-muted-foreground hover:border-[#c4aa82]/70 hover:text-foreground dark:border-border/50 dark:bg-background/30"
      }`}
    >
      <input
        type="checkbox"
        checked={checked}
        onChange={onToggle}
        className="sr-only"
      />
      <span
        aria-hidden="true"
        className={`inline-flex size-3.5 shrink-0 items-center justify-center rounded-[4px] border transition-colors ${
          checked
            ? "border-[#0f5c4d] bg-[#0f5c4d] text-white dark:border-primary dark:bg-primary dark:text-primary-foreground"
            : "border-[#b5996f]/70 bg-transparent dark:border-muted-foreground/50"
        }`}
      >
        {checked && <Check className="size-2.5 stroke-[3]" />}
      </span>
      <span className="leading-none">{label}</span>
    </label>
  );
}

function SurahDetailPage() {
  const { id } = Route.useParams();
  const search = Route.useSearch();
  const surahId = Number(id) || 1;
  const {
    prefs,
    publicPermissions,
    userPermissions,
    isLayerAllowed,
    isSurahAudioAllowed,
    isTranslationAudioAllowed,
    lang,
    updatePref,
    updatePrefs,
  } = usePrefs();
  const { toggle: toggleBm, isBookmarked: checkBookmarked } = useBookmarks();
  const { isAdmin } = useIsAdmin();
  const [adminVisitorPreviewMode, setAdminVisitorPreviewMode] = useState(false);
  const [showAllHeroLayers, setShowAllHeroLayers] = useState(false);
  const effectiveIsAdmin = isAdmin && !adminVisitorPreviewMode;
  const isAudioAllowedForThisSurah = isSurahAudioAllowed(surahId, effectiveIsAdmin);
  const isAudioRestrictedForVisitor = !effectiveIsAdmin && !isAudioAllowedForThisSurah;
  const navigate = useNavigate();
  const queryClient = useQueryClient();

  // Auto-heal stale/English cloud metadata for Surah 1 when authenticated admin visits
  useEffect(() => {
    if (!isAdmin) return;
    const healStaleMetadata = async () => {
      try {
        if (surahId === 1) {
          const { data } = await (supabase as any)
            .from("ayah_metadata")
            .select("ayah, meta_bn, meta_en")
            .eq("surah", 1);
          if (data) {
            const row1 = data.find((r: any) => r.ayah === 1);
            if (row1 && (!hasBengaliScript(row1.meta_bn) || row1.meta_bn === "Root Directory Authentication")) {
              await (supabase as any).from("ayah_metadata").upsert({
                surah: 1,
                ayah: 1,
                meta_bn: "মহাজাগতিক সোর্স কোড ও সার্বজনীন অনুগ্রহ",
                meta_en: "Cosmic Source Code & Universal Boundless Grace",
                updated_at: new Date().toISOString(),
              }, { onConflict: "surah,ayah" });
            }
            const row7 = data.find((r: any) => r.ayah === 7);
            if (row7 && (!hasBengaliScript(row7.meta_bn) || row7.meta_bn.includes("Data-blessing"))) {
              await (supabase as any).from("ayah_metadata").upsert({
                surah: 1,
                ayah: 7,
                meta_bn: "অনুগ্রহপ্রাপ্তদের গতিপথ ও অবক্ষয়-বিভ্রান্তি ফিল্টারিং",
                meta_en: "Enlightened Trajectory vs. Intentional Distortion and Cognitive Drift",
                updated_at: new Date().toISOString(),
              }, { onConflict: "surah,ayah" });
            }
          }
        }
      } catch {}
    };
    healStaleMetadata();
  }, [isAdmin, surahId]);

  const [playingAyah, setPlayingAyah] = useState<number | null>(null);
  const [playingPhase, setPlayingPhase] = useState<"arabic" | "translation" | null>(null);
  const [isLoopingSurah, setIsLoopingSurah] = useState(false);
  const [audioSettingsOpen, setAudioSettingsOpen] = useState(false);
  const [toolbarActionsHidden, setToolbarActionsHidden] = useState(false);
  const stickyToolbarRef = useRef<HTMLDivElement | null>(null);
  const lastToolbarScrollYRef = useRef<number>(0);
  const toolbarScrollDeltaRef = useRef<number>(0);
  const toolbarTransitionCooldownUntilRef = useRef<number>(0);
  const [isPlayingVoiceSample, setIsPlayingVoiceSample] = useState(false);
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const sampleAudioRef = useRef<HTMLAudioElement | null>(null);
  const mp3DownloadTimeoutRef = useRef<any>(null);

  const [isAudioDownloaded, setIsAudioDownloaded] = useState(false);
  const [downloadingSurahAudio, setDownloadingSurahAudio] = useState(false);
  const [audioProgress, setAudioProgress] = useState<number | null>(null);
  const [downloadingFullMp3, setDownloadingFullMp3] = useState(false);
  const [isFullSurahMp3Saved, setIsFullSurahMp3Saved] = useState(false);
  const [isPlayingFullSurah, setIsPlayingFullSurah] = useState(false);

  // অডিও এবং শব্দে শব্দে ৩ডি সিনক্রোনাইজেশন টাইমিং
  const [surahTimings, setSurahTimings] = useState<SurahTimings | null>(null);
  const surahTimingsRef = useRef<SurahTimings | null>(null);
  const [activeWordPos, setActiveWordPos] = useState<number | null>(null);
  const activeWordPosRef = useRef<number | null>(null);
  const playingAyahRef = useRef<number | null>(null);
  const playbackSessionIdRef = useRef<number>(0);
  const currentSurahDataRef = useRef<SurahData | undefined>(undefined);
  const prefsRef = useRef(prefs);
  const isLoopingSurahRef = useRef(isLoopingSurah);
  const surahQueryLoadingRef = useRef<boolean>(true);
  const playAyahSequentiallyRef = useRef<((ayahNum: number, targetPhase?: "arabic" | "translation") => Promise<void>) | null>(null);
  const wordAudioPlayerRef = useRef<QuranWordAudioPlayer | null>(null);
  const [speakingWord, setSpeakingWord] = useState<{ ayah: number; pos: number } | null>(null);
  const speakingWordRef = useRef<{ ayah: number; pos: number } | null>(null);

  prefsRef.current = prefs;
  isLoopingSurahRef.current = isLoopingSurah;

  const audioUnlockedRef = useRef(false);

  const getOrCreatePlayerAudio = useCallback((): HTMLAudioElement => {
    if (!audioRef.current) {
      audioRef.current = new Audio();
    }
    const audio = audioRef.current;
    audio.onended = null;
    audio.onerror = null;
    audio.ontimeupdate = null;
    audio.onplay = null;
    return audio;
  }, []);

  const unlockPlayerAudio = useCallback(() => {
    const audio = getOrCreatePlayerAudio();
    if (!audioUnlockedRef.current) {
      audioUnlockedRef.current = true;
      try {
        audio.src = "data:audio/wav;base64,UklGRigAAABXQVZFZm10IBIAAAABAAEARKwAAIhYAQACABAAAABkYXRhAgAAAAEA";
        const p = audio.play();
        if (p && typeof p.catch === "function") p.catch(() => {});
      } catch {}
    }
    return audio;
  }, [getOrCreatePlayerAudio]);

  useEffect(() => {
    speakingWordRef.current = speakingWord;
  }, [speakingWord]);

  const stopWordAudio = useCallback(() => {
    wordAudioPlayerRef.current?.stop();
    setSpeakingWord(null);
    speakingWordRef.current = null;
  }, []);

  useEffect(() => {
    playingAyahRef.current = playingAyah;
  }, [playingAyah]);

  useEffect(() => {
    activeWordPosRef.current = activeWordPos;
  }, [activeWordPos]);

  useEffect(() => {
    if (typeof window === "undefined") return;
    lastToolbarScrollYRef.current = Math.max(0, window.scrollY);
    toolbarScrollDeltaRef.current = 0;

    const handleToolbarScroll = () => {
      const currentY = Math.max(0, window.scrollY);
      const now = Date.now();
      const stickyEl = stickyToolbarRef.current;
      const stickyTopOffset = window.innerWidth < 1024 ? 102 : 64;
      const isPinned = stickyEl
        ? stickyEl.getBoundingClientRect().top <= stickyTopOffset + 12
        : currentY >= 480;

      if (!isPinned || currentY < 450) {
        toolbarScrollDeltaRef.current = 0;
        lastToolbarScrollYRef.current = currentY;
        setToolbarActionsHidden(false);
        return;
      }

      if (now < toolbarTransitionCooldownUntilRef.current) {
        lastToolbarScrollYRef.current = currentY;
        return;
      }

      if (
        audioSettingsOpen ||
        (stickyEl && stickyEl.contains(document.activeElement))
      ) {
        lastToolbarScrollYRef.current = currentY;
        return;
      }

      const delta = currentY - lastToolbarScrollYRef.current;
      lastToolbarScrollYRef.current = currentY;
      if (Math.abs(delta) < 1) return;

      if (
        toolbarScrollDeltaRef.current !== 0 &&
        Math.sign(delta) !== Math.sign(toolbarScrollDeltaRef.current)
      ) {
        toolbarScrollDeltaRef.current = 0;
      }
      toolbarScrollDeltaRef.current += delta;

      if (toolbarScrollDeltaRef.current >= 28) {
        toolbarScrollDeltaRef.current = 0;
        setToolbarActionsHidden((prev) => {
          if (!prev) {
            toolbarTransitionCooldownUntilRef.current = now + 360;
            return true;
          }
          return prev;
        });
      } else if (toolbarScrollDeltaRef.current <= -20) {
        toolbarScrollDeltaRef.current = 0;
        setToolbarActionsHidden((prev) => {
          if (prev) {
            toolbarTransitionCooldownUntilRef.current = now + 360;
            return false;
          }
          return prev;
        });
      }
    };

    window.addEventListener("scroll", handleToolbarScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleToolbarScroll);
  }, [surahId, audioSettingsOpen]);

  const ayahScrollSettlingUntilRef = useRef<number>(0);
  const manualScrollPauseUntilRef = useRef<number>(0);
  const lastAutoScrollTargetYRef = useRef<number>(-1);

  useEffect(() => {
    if (typeof window === "undefined" || playingAyah === null) return;
    const pauseAutoFollow = () => {
      manualScrollPauseUntilRef.current = Date.now() + 3000;
    };
    window.addEventListener("wheel", pauseAutoFollow, { passive: true });
    window.addEventListener("touchmove", pauseAutoFollow, { passive: true });
    return () => {
      window.removeEventListener("wheel", pauseAutoFollow);
      window.removeEventListener("touchmove", pauseAutoFollow);
    };
  }, [playingAyah]);

  useEffect(() => {
    if (
      typeof window === "undefined" ||
      playingAyah === null ||
      activeWordPos === null ||
      playingPhase === "translation"
    ) {
      return;
    }

    let timerId: number | null = null;

    const followActiveWord = () => {
      if (Date.now() < manualScrollPauseUntilRef.current) return;

      const remainingAyahSettleMs = ayahScrollSettlingUntilRef.current - Date.now();
      if (remainingAyahSettleMs > 0) {
        timerId = window.setTimeout(followActiveWord, remainingAyahSettleMs + 20);
        return;
      }

      const activeWordEl = document.querySelector<HTMLElement>(
        `[data-ayah-word="${playingAyah}:${activeWordPos}"]`
      );
      if (!activeWordEl) return;

      const rect = activeWordEl.getBoundingClientRect();
      if (rect.width === 0 && rect.height === 0) return;

      const stickyToolbar = document.getElementById("surah-sticky-toolbar");
      const toolbarBottom = stickyToolbar
        ? stickyToolbar.getBoundingClientRect().bottom
        : window.innerWidth < 1024
        ? 195
        : 120;
      const safeTop = Math.max(toolbarBottom, 64) + 16;
      const bottomReserve = window.innerWidth < 1024 ? 92 : 40;
      const safeBottom = window.innerHeight - bottomReserve;

      if (safeBottom <= safeTop + 40) return;

      const isAboveViewport = rect.top < safeTop;
      const isNearOrBelowBottom = rect.bottom > safeBottom - 16;

      if (!isAboveViewport && !isNearOrBelowBottom) return;

      // Position active word row near upper ~22% of clear viewport so 75%+ remains visible ahead
      const preferredTop = Math.min(
        safeTop + 28,
        safeTop + Math.max(12, (safeBottom - safeTop) * 0.22)
      );
      let delta = rect.top - preferredTop;
      if (rect.height > safeBottom - preferredTop) {
        delta = Math.max(delta, rect.bottom - safeBottom + 16);
      }
      if (Math.abs(delta) < 12) return;

      const maxScroll = Math.max(0, document.documentElement.scrollHeight - window.innerHeight);
      const nextScrollY = Math.max(0, Math.min(maxScroll, Math.round(window.scrollY + delta)));
      if (Math.abs(nextScrollY - lastAutoScrollTargetYRef.current) < 20) return;

      lastAutoScrollTargetYRef.current = nextScrollY;
      window.scrollTo({ top: nextScrollY, behavior: "smooth" });
    };

    followActiveWord();

    return () => {
      if (timerId !== null) window.clearTimeout(timerId);
    };
  }, [playingAyah, activeWordPos, playingPhase]);

  useEffect(() => {
    surahTimingsRef.current = surahTimings;
  }, [surahTimings]);

  useEffect(() => {
    let isCancelled = false;
    getSurahTimings(surahId).then((data) => {
      if (!isCancelled && data) {
        setSurahTimings(data);
        surahTimingsRef.current = data;
      }
    });
    return () => {
      isCancelled = true;
    };
  }, [surahId]);

  useEffect(() => {
    return () => {
      playbackSessionIdRef.current++;
      if (audioRef.current) {
        audioRef.current.onended = null;
        audioRef.current.onerror = null;
        audioRef.current.pause();
      }
      if (typeof window !== "undefined" && "speechSynthesis" in window) {
        window.speechSynthesis.cancel();
      }
      if (sampleAudioRef.current) {
        sampleAudioRef.current.pause();
      }
      stopWordAudio();
      setIsPlayingFullSurah(false);
      setPlayingAyah(null);
      playingAyahRef.current = null;
      setActiveWordPos(null);
      activeWordPosRef.current = null;
    };
  }, [surahId, stopWordAudio]);

  useEffect(() => {
    if (!search.ayah) {
      window.scrollTo({ top: 0, behavior: "instant" });
    }
  }, [surahId, search.ayah]);

  // লাইভ সারি কলাপ্স স্টেট (LocalStorage পারসিস্টেন্স সহ পুরো সুরার জন্য প্রযোজ্য)
  const [collapsedRows, setCollapsedRows] = useState<Record<string, boolean>>(() => {
    if (typeof window === "undefined") return {};
    try {
      const saved = localStorage.getItem("quran_explorer_collapsed_rows_v1");
      return saved ? JSON.parse(saved) : {};
    } catch {
      return {};
    }
  });

  const handleToggleCollapseRow = useCallback((rowKey: string) => {
    setCollapsedRows((prev) => {
      const next = { ...prev, [rowKey]: !prev[rowKey] };
      try {
        localStorage.setItem("quran_explorer_collapsed_rows_v1", JSON.stringify(next));
      } catch {}
      return next;
    });
  }, []);

  const handleCollapseAllRows = useCallback(() => {
    const allCollapsed: Record<string, boolean> = {
      transliteration: true,
      modern_bn: true,
      modern_en: true,
      scientific_bn: true,
      scientific_en: true,
      conventional_bn: true,
      en_sahih: true,
      en_pickthall: true,
      en_yusuf_ali: true,
      en_shakir: true,
      en_sarwar: true,
      en_mohsin_khan: true,
      en_arberry: true,
      lexicon_division: true,
      lexicon_notes: true,
    };
    setCollapsedRows(allCollapsed);
    try {
      localStorage.setItem("quran_explorer_collapsed_rows_v1", JSON.stringify(allCollapsed));
    } catch {}
    toast.info(lang === "bn" ? "সুরার সকল সারি গুটিয়ে রাখা হয়েছে" : "All rows collapsed for this surah");
  }, [lang]);

  const handleExpandAllRows = useCallback(() => {
    const allExpanded: Record<string, boolean> = {};
    setCollapsedRows(allExpanded);
    try {
      localStorage.setItem("quran_explorer_collapsed_rows_v1", JSON.stringify(allExpanded));
    } catch {}
    toast.success(lang === "bn" ? "সুরার সকল সারি প্রসারিত করা হয়েছে" : "All rows expanded for this surah");
  }, [lang]);

  const isAnyRowCollapsed = useMemo(() => {
    return Object.values(collapsedRows).some(Boolean);
  }, [collapsedRows]);

  const [cachedAyahs, setCachedAyahs] = useState<Set<number>>(new Set());
  const [downloadingAyahsMap, setDownloadingAyahsMap] = useState<Record<number, boolean>>({});

  const [activeNoteAyah, setActiveNoteAyah] = useState<number | null>(null);
  const [ayahNotes, setAyahNotes] = useState<Record<string, string>>({});
  const [currentNoteText, setCurrentNoteText] = useState("");

  const [surahMeaning, setSurahMeaning] = useState<SurahMeaningItem | null>(() => getSurahMeaning(surahId));
  const [meaningEditDialogOpen, setMeaningEditDialogOpen] = useState(false);
  const [editMeaningConventionalBn, setEditMeaningConventionalBn] = useState("");
  const [editMeaningScientificBn, setEditMeaningScientificBn] = useState("");
  const [editMeaningConventionalEn, setEditMeaningConventionalEn] = useState("");
  const [editMeaningScientificEn, setEditMeaningScientificEn] = useState("");

  const [surahConsistency, setSurahConsistency] = useState<SurahConsistencyItem | null>(() => getSurahConsistency(surahId));
  const [consistencyEditDialogOpen, setConsistencyEditDialogOpen] = useState(false);
  const [editConsistencyBn, setEditConsistencyBn] = useState("");
  const [editConsistencyEn, setEditConsistencyEn] = useState("");
  const [editConsistencyTitleBn, setEditConsistencyTitleBn] = useState("");

  const [concludingEditDialogOpen, setConcludingEditDialogOpen] = useState(false);
  const [editConcludingBn, setEditConcludingBn] = useState("");
  const [editConcludingEn, setEditConcludingEn] = useState("");
  const [editConcludingTitleBn, setEditConcludingTitleBn] = useState("");

  useEffect(() => {
    setSurahConsistency(getSurahConsistency(surahId));
    const handleConsistencyUpdate = () => setSurahConsistency(getSurahConsistency(surahId));
    window.addEventListener("surah-consistency-updated", handleConsistencyUpdate);
    return () => window.removeEventListener("surah-consistency-updated", handleConsistencyUpdate);
  }, [surahId]);

  const handleSaveSurahConsistency = () => {
    saveCustomSurahConsistency(
      surahId,
      editConsistencyBn,
      editConsistencyEn,
      editConsistencyTitleBn,
      undefined,
      surahConsistency?.concluding_statement_bn,
      surahConsistency?.concluding_statement_en,
      surahConsistency?.concluding_title_bn,
      surahConsistency?.concluding_title_en
    );
    setSurahConsistency(getSurahConsistency(surahId));
    setConsistencyEditDialogOpen(false);
    toast.success(lang === "bn" ? "লজিক্যাল কনসিস্টেন্সি ডাটা সংরক্ষিত হয়েছে" : "Logical consistency updated successfully");
  };

  const handleSaveSurahConcluding = () => {
    saveCustomSurahConsistency(
      surahId,
      surahConsistency?.content_bn || "",
      surahConsistency?.content_en || "",
      surahConsistency?.title_bn || "",
      surahConsistency?.title_en || "",
      editConcludingBn,
      editConcludingEn,
      editConcludingTitleBn,
      surahConsistency?.concluding_title_en
    );
    setSurahConsistency(getSurahConsistency(surahId));
    setConcludingEditDialogOpen(false);
    toast.success(lang === "bn" ? "বিজ্ঞানভিত্তিক সমাপনী বক্তব্য সংরক্ষিত হয়েছে" : "Scientific concluding statement updated successfully");
  };

  useEffect(() => {
    setSurahMeaning(getSurahMeaning(surahId));
    const handleUpdate = () => setSurahMeaning(getSurahMeaning(surahId));
    window.addEventListener("surah-meanings-updated", handleUpdate);
    return () => window.removeEventListener("surah-meanings-updated", handleUpdate);
  }, [surahId]);

  const handleSaveSurahMeaning = () => {
    saveCustomSurahMeaning(
      surahId,
      editMeaningConventionalBn,
      editMeaningScientificBn,
      editMeaningConventionalEn,
      editMeaningScientificEn
    );
    setSurahMeaning(getSurahMeaning(surahId));
    setMeaningEditDialogOpen(false);
    toast.success(lang === "bn" ? "সুরার প্রচলিত ও বিজ্ঞানভিত্তিক অর্থ সংরক্ষিত হয়েছে" : "Surah meanings updated successfully");
  };

  useEffect(() => {
    try {
      const savedNotes = localStorage.getItem(`notes_surah_${surahId}`);
      if (savedNotes) setAyahNotes(JSON.parse(savedNotes));
    } catch (e) {
      console.error(e);
    }
  }, [surahId]);

  const [selectedWordInfo, setSelectedWordInfo] = useState<{
    surah: number;
    ayah: number;
    word: QuranWord;
  } | null>(null);

  const [editingAyah, setEditingAyah] = useState<number | null>(null);
  const [isSavingAyah, setIsSavingAyah] = useState(false);
  const [editForm, setEditForm] = useState({
    conventional_bn: "",
    conventional_en: "",
    modern_translation_bn: "",
    modern_translation_en: "",
    scientific_translation_bn: "",
    scientific_translation_en: "",
    lexicon_modern_notes: "",
    meta_bn: "",
    meta_en: "",
  });

  const meta = SURAH_META_MAP[surahId] || SURAH_META_MAP[1];
  const surahNameEn = ALL_SURAHS_DATABASE.find((s) => s.id === surahId)?.name_en || "";

  const targetAyahFromSearch = search.ayah ? Number(search.ayah) : undefined;

  // ১. প্রাথমিক ইনস্ট্যান্ট লোড (যদি টার্গেট আয়াত ৫ এর বেশি হয়, তবে সাথে সাথে পূর্ণাঙ্গ সুরা লোড হবে)
  const initQuery = useQuery<SurahData>({
    queryKey: ["local-surah-init", surahId, targetAyahFromSearch && targetAyahFromSearch > 5 ? "full" : "init"],
    queryFn: () => fetchSurahInitData(surahId, targetAyahFromSearch),
    staleTime: 1000 * 60 * 5, // ৫ মিনিট পর স্বয়ংক্রিয় রিভ্যালিডেট
  });

  // ২. ব্যাকগ্রাউন্ডে সম্পূর্ণ সুরার ডাটাবেজ ফেচ (ফুল ডাটা ক্লাউড ওভাররাইডসহ ব্যাকগ্রাউন্ডে লোড হবে)
  const surahQuery = useQuery<SurahData>({
    queryKey: ["local-surah-cache", surahId],
    queryFn: () => fetchSurahData(surahId),
    staleTime: 1000 * 60 * 5, // ৫ মিনিট পর ক্লাউড পরিবর্তন রিভ্যালিডেট
    gcTime: 1000 * 60 * 60 * 24,
  });

  // ৩. লাইভ লিসেনার: সিঙ্ক আইকন ক্লিক বা ব্যাকগ্রাউন্ড সিঙ্কে অনুবাদ আপডেট হলে তাৎক্ষণিক রিফ্রেশ
  useEffect(() => {
    const handleVersesSynced = (e: any) => {
      const affected = e?.detail?.surahs as number[] | undefined;
      if (!affected || affected.includes(surahId)) {
        inMemorySurahCache.delete(surahId);
        surahQuery.refetch();
        initQuery.refetch();
      }
    };
    const handleCloudApplied = (e: any) => {
      if (e?.detail?.surahId === surahId && e?.detail?.data) {
        const incoming = e.detail.data;
        queryClient.setQueriesData<SurahData>(
          { queryKey: ["local-surah-cache", surahId] },
          (old) => {
            if (incoming?.is_partial && old?.ayahs && old.ayahs.length > incoming.ayahs.length) {
              const merged = [...old.ayahs];
              for (const na of incoming.ayahs) {
                const idx = merged.findIndex((a) => a.ayah === na.ayah);
                if (idx !== -1) merged[idx] = { ...merged[idx], ...na };
              }
              return { ...old, ayahs: merged };
            }
            return incoming;
          }
        );
        queryClient.setQueriesData<SurahData>(
          { queryKey: ["local-surah-init", surahId] },
          () => incoming
        );
      }
    };
    window.addEventListener("quran:verses-synced", handleVersesSynced);
    window.addEventListener("quran:verses-cloud-applied", handleCloudApplied);
    return () => {
      window.removeEventListener("quran:verses-synced", handleVersesSynced);
      window.removeEventListener("quran:verses-cloud-applied", handleCloudApplied);
    };
  }, [surahId, surahQuery, initQuery, queryClient]);

  // একটিভ ডাটা: ফুল ডাটা লোড হলে সেটি, অন্যথায় দ্রুতগতির ইনিশিয়াল ডাটা
  const currentSurahData = surahQuery.data || initQuery.data;
  const isFullDataLoaded = Boolean(surahQuery.data?.ayahs && surahQuery.data.ayahs.length > 5);

  currentSurahDataRef.current = currentSurahData;
  surahQueryLoadingRef.current = surahQuery.isLoading || surahQuery.isFetching;

  const prefetchUpcomingTranslations = useCallback(
    (startAyah: number, count = 2) => {
      const track = prefsRef.current.translationAudioTrack;
      if (!isAdmin && !isTranslationAudioAllowed(track, false)) return;
      const ayahs = currentSurahDataRef.current?.ayahs || [];
      if (ayahs.length === 0) return;
      const voice = getVoiceForTrack(track);
      for (let i = 0; i < count; i++) {
        const targetNum = startAyah + i;
        if (targetNum > meta.total) break;
        const targetObj = ayahs.find((a) => a.ayah === targetNum);
        if (!targetObj) continue;
        const txt = getAyahTranslationText(targetObj, track);
        if (txt) {
          prefetchTranslationAudio(surahId, targetNum, track, txt, voice);
        }
      }
    },
    [surahId, meta.total, isAdmin, isTranslationAudioAllowed]
  );

  // Pre-warm first 2 ayahs when translation mode is enabled so initial Play starts cleanly & quickly
  useEffect(() => {
    if (prefs.audioPlaybackMode === "arabic_only") return;
    if (!isAdmin && !isSurahAudioAllowed(surahId, false)) return;
    prefetchUpcomingTranslations(1, 2);
  }, [surahId, prefs.audioPlaybackMode, prefs.translationAudioTrack, currentSurahData?.ayahs?.length, isAdmin, isSurahAudioAllowed, prefetchUpcomingTranslations]);

  // প্রগ্রেসিভ ভার্চুয়ালাইজড স্ক্রল রেন্ডারিং (যদি সার্চে নির্দিষ্ট আয়াত চাওয়া হয়, শুরুতেই দৃশ্যমান কাউন্ট সেই পর্যন্ত সেট থাকবে)
  const INITIAL_BATCH_SIZE = 5;
  const BATCH_INCREMENT = 10;
  const [visibleCount, setVisibleCount] = useState<number>(() => {
    if (targetAyahFromSearch && targetAyahFromSearch > 0) {
      return Math.max(INITIAL_BATCH_SIZE, targetAyahFromSearch + 10);
    }
    return INITIAL_BATCH_SIZE;
  });
  const sentinelRef = useRef<HTMLDivElement>(null);

  // সুরা পরিবর্তন বা সার্চ প্যারামে আয়াত স্পেসিফাই করা হলে রেন্ডার কাউন্ট অ্যাডজাস্ট
  useEffect(() => {
    if (search.ayah) {
      setVisibleCount(Math.max(INITIAL_BATCH_SIZE, Number(search.ayah) + 10));
    } else {
      setVisibleCount(INITIAL_BATCH_SIZE);
    }
  }, [surahId, search.ayah]);

  // ফুল ডাটা ব্যাকগ্রাউন্ডে আসার পর যদি সার্চের আয়াত থাকে তবে দৃশ্যমান কাউন্ট বাড়ানো
  useEffect(() => {
    if (search.ayah && surahQuery.data?.ayahs) {
      setVisibleCount((prev) => Math.max(prev, Number(search.ayah) + 10));
    }
  }, [search.ayah, surahQuery.data]);

  // প্রগ্রেসিভ স্ক্রল ইন্টারসেকশন অবজারভার (ভিজিটর নিচে নামার ৬০০ পিক্সেল আগেই পরবর্তী ব্যাচ রেন্ডার করে)
  useEffect(() => {
    const sentinel = sentinelRef.current;
    if (!sentinel) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (entry.isIntersecting) {
          setVisibleCount((prev) => {
            const maxAvailable = currentSurahData?.ayahs?.length || meta.total;
            if (prev < maxAvailable) {
              return Math.min(prev + BATCH_INCREMENT, maxAvailable);
            }
            return prev;
          });
        }
      },
      { rootMargin: "600px 0px" }
    );

    observer.observe(sentinel);
    return () => observer.disconnect();
  }, [currentSurahData?.ayahs?.length, meta.total]);

  // ডিসপ্লে করা আয়াতসমূহ (শুধুমাত্র দৃশ্যমান ব্যাচ রেন্ডার হবে)
  const displayedAyahs = useMemo(() => {
    if (!currentSurahData?.ayahs) return [];
    return currentSurahData.ayahs.slice(0, visibleCount);
  }, [currentSurahData?.ayahs, visibleCount]);

  const surahAudioUrls = useMemo(() => {
    const sStr = String(surahId).padStart(3, "0");
    const total = meta.total;
    const urls: string[] = [];
    for (let i = 1; i <= total; i++) {
      const aStr = String(i).padStart(3, "0");
      urls.push(`https://everyayah.com/data/Alafasy_128kbps/${sStr}${aStr}.mp3`);
    }
    return urls;
  }, [surahId, meta.total]);

  const checkIndividualAyahCaches = async () => {
    try {
      const sStr = String(surahId).padStart(3, "0");
      const found = new Set<number>();
      for (let i = 1; i <= meta.total; i++) {
        const aStr = String(i).padStart(3, "0");
        const url = `https://everyayah.com/data/Alafasy_128kbps/${sStr}${aStr}.mp3`;
        const isSaved = await isAudioSavedOffline(url);
        if (isSaved) found.add(i);
      }
      setCachedAyahs(found);
      if (found.size === meta.total && meta.total > 0) {
        setIsAudioDownloaded(true);
      } else {
        setIsAudioDownloaded(false);
      }
      const fullSaved = await isFullSurahAudioSaved(surahId);
      setIsFullSurahMp3Saved(fullSaved);
    } catch (e) {
      // Ignore cache query errors
    }
  };

  useEffect(() => {
    if (initQuery.isSuccess || surahQuery.isSuccess) {
      checkIndividualAyahCaches();
    }
    isFullSurahAudioSaved(surahId).then(setIsFullSurahMp3Saved).catch(() => {});
  }, [initQuery.isSuccess, surahQuery.isSuccess, surahId]);

  const handleDownloadThisSurahAudio = async () => {
    if (surahAudioUrls.length === 0) return;
    setDownloadingSurahAudio(true);
    setAudioProgress(0);
    try {
      await downloadSurahAudio(surahAudioUrls, (done, total) => {
        setAudioProgress(Math.round((done / total) * 100));
      });
      setIsAudioDownloaded(true);
      await checkIndividualAyahCaches();
      toast.success(lang === "bn" ? `সুরা ${meta.name_bn}-এর সম্পূর্ণ অডিও অফলাইনে সংরক্ষিত হয়েছে!` : `Audio of Surah ${meta.name_bn} downloaded!`);
    } catch (err) {
      toast.error(lang === "bn" ? "অডিও ডাউনলোডে সমস্যা হয়েছে, ইন্টারনেট চেক করুন" : "Audio download failed, check connection");
    } finally {
      setDownloadingSurahAudio(false);
      setTimeout(() => setAudioProgress(null), 3000);
    }
  };

  const handleDownloadFullSurahMp3ToDevice = async () => {
    setDownloadingFullMp3(true);
    const sStr = String(surahId).padStart(3, "0");
    const fullSurahUrl = getFullSurahRemoteUrl(surahId);

    // Safety timeout: Never keep the button spinning for more than 15 seconds
    if (mp3DownloadTimeoutRef.current) clearTimeout(mp3DownloadTimeoutRef.current);
    mp3DownloadTimeoutRef.current = setTimeout(() => {
      setDownloadingFullMp3(false);
    }, 15000);

    // 1. If running inside Android app with native QuranNative bridge:
    if (typeof window !== "undefined" && (window as any).QuranNative?.downloadSurahAudio) {
      toast.info(
        lang === "bn"
          ? `সুরা ${meta.name_bn}-এর MP3 ব্যাকগ্রাউন্ডে সংরক্ষণ হচ্ছে...`
          : `Saving Surah ${meta.name_bn} MP3 in background...`
      );

      (window as any).onSurahAudioDownloaded = (id: number, success: boolean) => {
        if (mp3DownloadTimeoutRef.current) clearTimeout(mp3DownloadTimeoutRef.current);
        setDownloadingFullMp3(false);
        if (id === surahId) {
          if (success) {
            setIsFullSurahMp3Saved(true);
            toast.success(
              lang === "bn"
                ? `সুরা ${meta.name_bn}-এর MP3 সফলভাবে quran ফোল্ডারে সংরক্ষিত হয়েছে! এখন ইন্টারনেট ছাড়াও সরাসরি চলবে।`
                : `Surah ${meta.name_bn} MP3 saved to quran folder! Available offline.`
            );
          } else {
            toast.error(
              lang === "bn"
                ? `সুরা ${meta.name_bn} MP3 সংরক্ষণ করা যায়নি। অনুগ্রহ করে ইন্টারনেট সংযোগ চেক করুন।`
                : `Failed to download Surah ${meta.name_bn} MP3.`
            );
          }
        }
      };

      try {
        (window as any).QuranNative.downloadSurahAudio(surahId, fullSurahUrl);
      } catch (nativeErr) {
        console.error("Native bridge audio download failed:", nativeErr);
        if (mp3DownloadTimeoutRef.current) clearTimeout(mp3DownloadTimeoutRef.current);
        setDownloadingFullMp3(false);
      }
      return;
    }

    // 2. Web browser / PWA fallback: fetch with 15s timeout and store in IndexedDB
    try {
      toast.info(
        lang === "bn"
          ? `সুরা ${meta.name_bn}-এর MP3 সংরক্ষণ শুরু হয়েছে...`
          : `Downloading and saving Surah ${meta.name_bn} MP3...`
      );
      const controller = new AbortController();
      const fetchTimer = setTimeout(() => controller.abort(), 15000);
      const response = await fetch(fullSurahUrl, { signal: controller.signal });
      clearTimeout(fetchTimer);

      if (!response.ok) throw new Error("File download failed");
      const blob = await response.blob();

      // অ্যাপের 'quran' অফলাইন স্টোরেজে সেভ করা (ইন্টারনেট ছাড়া চালানোর জন্য)
      await saveFullSurahAudioOffline(surahId, blob);
      setIsFullSurahMp3Saved(true);

      toast.success(
        lang === "bn" 
          ? `সুরা ${meta.name_bn}-এর MP3 সংরক্ষিত হয়েছে! এখন ইন্টারনেট ছাড়াও অ্যাপে সরাসরি শুনতে পারবেন।` 
          : `Surah ${meta.name_bn} MP3 saved! Available offline.`
      );
    } catch (err) {
      console.warn("Full MP3 fetch/save error:", err);
      toast.error(
        lang === "bn"
          ? `সুরা ${meta.name_bn} MP3 সংরক্ষণ করা যায়নি। অনুগ্রহ করে ইন্টারনেট সংযোগ চেক করুন।`
          : `Failed to save Surah ${meta.name_bn} MP3. Check internet connection.`
      );
    } finally {
      if (mp3DownloadTimeoutRef.current) clearTimeout(mp3DownloadTimeoutRef.current);
      setDownloadingFullMp3(false);
    }
  };

  const [isSyncingCloud, setIsSyncingCloud] = useState(false);

  const handleSyncFromCloud = async () => {
    if (typeof navigator !== "undefined" && !navigator.onLine) {
      toast.error(
        lang === "bn"
          ? "ইন্টারনেট সংযোগ নেই! বর্তমানে অফলাইন মোডে সংরক্ষিত ডাটা দেখানো হচ্ছে।"
          : "No internet connection! Displaying cached offline data."
      );
      return;
    }

    setIsSyncingCloud(true);
    toast.info(
      lang === "bn"
        ? `সুরা ${meta.name_bn}-এর ক্লাউড অনুবাদ সিঙ্ক হচ্ছে...`
        : `Syncing latest translations for Surah ${meta.name_bn}...`
    );

    try {
      // 1. Fetch fresh JSON from live Cloudflare Edge (supporting Capacitor mobile app)
      const isCap = isCapacitorPlatform();
      const baseUrl = isCap ? "https://www.quraan.bd" : "";
      const res = await fetch(`${baseUrl}/data/quran/surahs/${surahId}.json?v=${Date.now()}`, {
        cache: "no-store",
      });
      let baseData: SurahData;
      if (res.ok) {
        baseData = await res.json();
      } else {
        baseData = currentSurahData || await fetchSurahData(surahId);
      }

      // 2. Fetch and apply all Supabase cloud overrides
      const updated = await applyCloudOverrides(surahId, baseData);
      applyLocalMetaOverrides(surahId, updated);

      // 3. Save to offline storage (IndexedDB + Cache Storage)
      await saveSurahOffline(surahId, updated);

      // 4. Update TanStack Query cache directly and trigger immediate re-render!
      queryClient.setQueryData(["local-surah-cache", surahId], updated);
      queryClient.setQueryData(["local-surah-init", surahId], updated);
      await queryClient.invalidateQueries({ queryKey: ["local-surah-cache", surahId] });

      toast.success(
        lang === "bn"
          ? `সুরা ${meta.name_bn}-এর সর্বশেষ অনুবাদ সফলভাবে সিঙ্ক ও অফলাইনে সেভ হয়েছে!`
          : `Surah ${meta.name_bn} synced successfully from cloud!`
      );
    } catch (err) {
      console.error("Manual cloud sync error:", err);
      toast.error(
        lang === "bn"
          ? "ক্লাউড সিঙ্ক করতে সমস্যা হয়েছে। অনুগ্রহ করে ইন্টারনেট চেক করুন।"
          : "Failed to sync from cloud. Check internet connection."
      );
    } finally {
      setIsSyncingCloud(false);
    }
  };

  const handleToggleAyahAudioDownload = async (ayahNum: number) => {
    const sStr = String(surahId).padStart(3, "0");
    const aStr = String(ayahNum).padStart(3, "0");
    const audioUrl = `https://everyayah.com/data/Alafasy_128kbps/${sStr}${aStr}.mp3`;

    setDownloadingAyahsMap((prev) => ({ ...prev, [ayahNum]: true }));
    try {
      const exists = await isAudioSavedOffline(audioUrl);

      if (exists) {
        await deleteAudioOffline(audioUrl);
        setCachedAyahs((prev) => {
          const next = new Set(prev);
          next.delete(ayahNum);
          return next;
        });
        setIsAudioDownloaded(false);
        toast.info(`আয়াত ${ayahNum}-এর অডিও অফলাইন থেকে সরানো হয়েছে`);
      } else {
        const res = await fetch(audioUrl, { mode: "cors" });
        if (!res.ok) throw new Error("Audio download failed");
        const blob = await res.blob();
        await saveAudioOffline(audioUrl, blob);
        setCachedAyahs((prev) => new Set(prev).add(ayahNum));
        toast.success(`আয়াত ${ayahNum}-এর অডিও অফলাইনে সংরক্ষিত হয়েছে`);
      }
    } catch (err) {
      toast.error("আয়াত অডিও সংরক্ষণ ব্যর্থ হয়েছে, ইন্টারনেট চেক করুন");
    } finally {
      setDownloadingAyahsMap((prev) => ({ ...prev, [ayahNum]: false }));
    }
  };

  useEffect(() => {
    if (surahId < 114) {
      queryClient.prefetchQuery({
        queryKey: ["local-surah-cache", surahId + 1],
        queryFn: () => fetchSurahData(surahId + 1),
        staleTime: Infinity,
      });
    }
    if (surahId > 1) {
      queryClient.prefetchQuery({
        queryKey: ["local-surah-cache", surahId - 1],
        queryFn: () => fetchSurahData(surahId - 1),
        staleTime: Infinity,
      });
    }
  }, [surahId, queryClient]);

  const scrollIntervalRef = useRef<any>(null);

  const scrollToAyah = useCallback((ayahNum: number) => {
    // নিশ্চিত করা যেন স্ক্রলের টার্গেট আয়াতটি DOM-এ মাউন্ট করা থাকে
    setVisibleCount((prev) => Math.max(prev, ayahNum + 10));
    ayahScrollSettlingUntilRef.current = Date.now() + 450;
    lastAutoScrollTargetYRef.current = -1;

    if (scrollIntervalRef.current) {
      clearInterval(scrollIntervalRef.current);
    }

    let attempts = 0;
    scrollIntervalRef.current = setInterval(() => {
      const el = document.getElementById(`ayah-${ayahNum}`);
      if (el) {
        // Native scrollIntoView with scroll-margin-top (scroll-mt-36 on AyahCard is 144px)
        const rect = el.getBoundingClientRect();
        const isFar = Math.abs(rect.top) > 1200;
        el.scrollIntoView({ behavior: isFar ? "auto" : "smooth", block: "start" });

        el.classList.add("ring-2", "ring-[#b88e58]", "bg-[#b88e58]/10");
        setTimeout(() => {
          el.classList.remove("ring-2", "ring-[#b88e58]", "bg-[#b88e58]/10");
        }, 3000);

        // সেকেন্ডারি অ্যালাইনমেন্ট চেক (ডাইনামিক ফন্ট ও ওয়ার্ড লেআউট লোড হওয়ার পর)
        setTimeout(() => {
          const updatedRect = el.getBoundingClientRect();
          if (updatedRect.top < 60 || updatedRect.top > 220) {
            el.scrollIntoView({ behavior: "auto", block: "start" });
          }
        }, 300);

        clearInterval(scrollIntervalRef.current);
        scrollIntervalRef.current = null;
      }
      attempts++;
      if (attempts > 100) {
        clearInterval(scrollIntervalRef.current);
        scrollIntervalRef.current = null;
      }
    }, 40);
  }, []);

  useEffect(() => {
    if (!search.ayah) return;
    const target = Number(search.ayah);
    if (!target || target < 1) return;

    // নিশ্চিত হওয়া যেন টার্গেট আয়াতটি লোড হওয়া ডাটাতে বিদ্যমান
    const hasTarget = currentSurahData?.ayahs?.some((a) => a.ayah === target);
    if (hasTarget) {
      scrollToAyah(target);
    }
  }, [search.ayah, currentSurahData, surahId, scrollToAyah]);

  const playFullSurahOfflineAudio = useCallback(async () => {
    if (!isAdmin && !isSurahAudioAllowed(surahId, false)) {
      toast.error(
        lang === "bn"
          ? "এই সুরার অডিও প্লেব্যাক বর্তমানে অ্যাডমিন কর্তৃক সাময়িকভাবে স্থগিত রাখা হয়েছে।"
          : "Audio playback for this surah is currently restricted by administration."
      );
      return;
    }

    stopWordAudio();
    if (audioRef.current) {
      audioRef.current.pause();
    }

    try {
      const audioUrl = await resolveFullSurahAudioSrc(surahId);
      const audio = new Audio();
      audio.src = audioUrl;
      audio.preload = "auto";
      audioRef.current = audio;
      audio.loop = isLoopingSurah;

      audio.onplay = () => {
        manualScrollPauseUntilRef.current = 0;
        lastAutoScrollTargetYRef.current = -1;
        setIsPlayingFullSurah(true);
        setPlayingAyah(1);
        playingAyahRef.current = 1;
        setPlayingPhase("arabic");
      };

      audio.ontimeupdate = () => {
        const currentMs = audio.currentTime * 1000;
        const timings = surahTimingsRef.current?.timestamps;
        if (!timings || timings.length === 0) return;

        const match = findActiveAyahAndWord(timings, currentMs);
        if (match) {
          if (match.ayah !== playingAyahRef.current) {
            setPlayingAyah(match.ayah);
            playingAyahRef.current = match.ayah;
            setVisibleCount((prev) => Math.max(prev, match.ayah + 5));
            scrollToAyah(match.ayah);
          }
          if (match.wordPos !== activeWordPosRef.current) {
            setActiveWordPos(match.wordPos);
            activeWordPosRef.current = match.wordPos;
          }
        }
      };

      audio.onended = () => {
        if (isLoopingSurah) {
          audio.currentTime = 0;
          audio.play().catch(() => {});
        } else {
          setIsPlayingFullSurah(false);
          setPlayingAyah(null);
          playingAyahRef.current = null;
          setActiveWordPos(null);
          activeWordPosRef.current = null;
          setPlayingPhase(null);
          toast.success(
            lang === "bn"
              ? `সুরা ${meta.name_bn} MP3 সম্পন্ন হয়েছে`
              : `Completed recitation of Surah ${meta.name_bn}`
          );
        }
      };

      audio.onerror = (e) => {
        console.warn("Audio element error on full surah playback:", e);
        setIsPlayingFullSurah(false);
        setPlayingAyah(null);
        playingAyahRef.current = null;
        setActiveWordPos(null);
        activeWordPosRef.current = null;
        setPlayingPhase(null);
        toast.error(
          lang === "bn"
            ? `সুরা ${meta.name_bn}-এর MP3 প্লে করা যায়নি। ফাইলটি পুনরায় নির্বাচন করুন।`
            : `Failed to play saved MP3 for Surah ${meta.name_bn}`
        );
      };

      audio.load();
      await audio.play();
      setIsPlayingFullSurah(true);
      toast.info(
        lang === "bn"
          ? `সুরা ${meta.name_bn} (MP3 তেলাওয়াত) বাজানো হচ্ছে...`
          : `Playing Surah ${meta.name_bn} (Offline MP3)...`
      );
    } catch (e) {
      console.error("Full surah offline playback error:", e);
      setIsPlayingFullSurah(false);
      setPlayingAyah(null);
      playingAyahRef.current = null;
      setActiveWordPos(null);
      activeWordPosRef.current = null;
      setPlayingPhase(null);
      toast.error(
        lang === "bn"
          ? "সংরক্ষিত MP3 প্লে করতে সমস্যা হয়েছে। অনুগ্রহ করে ফাইলটি চেক করুন বা ডিভাইসের ফোল্ডার থেকে নির্বাচন করুন।"
          : "Failed to play saved MP3"
      );
    }
  }, [surahId, isLoopingSurah, lang, meta.name_bn, isAdmin, isSurahAudioAllowed, scrollToAyah]);

  const playAyahSequentially = useCallback(
    async (ayahNum: number, targetPhase?: "arabic" | "translation") => {
      if (!isAdmin && !isSurahAudioAllowed(surahId, false)) {
        toast.error(
          lang === "bn"
            ? "এই সুরার অডিও প্লেব্যাক বর্তমানে অ্যাডমিন কর্তৃক সাময়িকভাবে স্থগিত রাখা হয়েছে।"
            : "Audio playback for this surah is currently restricted by administration."
        );
        return;
      }

      const sessionId = ++playbackSessionIdRef.current;

      stopWordAudio();
      if (audioRef.current) {
        audioRef.current.onended = null;
        audioRef.current.onerror = null;
        audioRef.current.ontimeupdate = null;
        audioRef.current.pause();
      }
      if (typeof window !== "undefined" && "speechSynthesis" in window) {
        window.speechSynthesis.cancel();
      }

      const activePrefs = prefsRef.current;
      const mode = activePrefs.audioPlaybackMode;
      const totalAyahs = meta.total;

      if (ayahNum > totalAyahs) {
        if (isLoopingSurahRef.current) {
          const startPhase = mode === "translation_only" ? "translation" : "arabic";
          playAyahSequentiallyRef.current?.(1, startPhase);
        } else {
          setPlayingAyah(null);
          playingAyahRef.current = null;
          setPlayingPhase(null);
          toast.success(
            lang === "bn"
              ? `সুরা ${meta.name_bn} তেলাওয়াত ও পাঠ সম্পন্ন হয়েছে`
              : `Completed recitation and playback of Surah ${meta.name_bn}`
          );
        }
        return;
      }

      // নিশ্চিত করা যেন অডিও চলার সময় চলতি আয়াতটি দৃশ্যমান থাকে
      setVisibleCount((prev) => Math.max(prev, ayahNum + 5));
      scrollToAyah(ayahNum);

      const phase: "arabic" | "translation" =
        targetPhase || (mode === "translation_only" ? "translation" : "arabic");

      setPlayingAyah(ayahNum);
      playingAyahRef.current = ayahNum;
      setPlayingPhase(phase);

      if (phase === "arabic") {
        if (mode === "arabic_and_translation") {
          prefetchUpcomingTranslations(ayahNum, 2);
        }

        // ১. আরবী তেলাওয়াত প্লেব্যাক
        const sStr = String(surahId).padStart(3, "0");
        const aStr = String(ayahNum).padStart(3, "0");
        const rawAudioUrl = `https://everyayah.com/data/Alafasy_128kbps/${sStr}${aStr}.mp3`;

        try {
          const audioUrl = await resolveAudioSrc(rawAudioUrl);
          if (playbackSessionIdRef.current !== sessionId) return;

          const audio = getOrCreatePlayerAudio();
          audio.src = audioUrl;

          audio.ontimeupdate = () => {
            const currentAyahMs = audio.currentTime * 1000;
            const timings = surahTimingsRef.current?.timestamps;
            const ayahTiming = timings?.find((t) => t.ayah === ayahNum);
            const currentAyahObj = (currentSurahDataRef.current?.ayahs || []).find((a) => a.ayah === ayahNum);
            const totalWords = currentAyahObj?.words?.length || 0;
            const durationMs = audio.duration ? audio.duration * 1000 : 0;

            const matchedWordPos = findActiveWordForAyah(ayahTiming, currentAyahMs, totalWords, durationMs);
            if (matchedWordPos !== activeWordPosRef.current) {
              setActiveWordPos(matchedWordPos);
              activeWordPosRef.current = matchedWordPos;
            }
          };

          audio.onended = () => {
            if (playbackSessionIdRef.current !== sessionId) return;
            setActiveWordPos(null);
            activeWordPosRef.current = null;
            const latestMode = prefsRef.current.audioPlaybackMode;
            if (latestMode === "arabic_and_translation") {
              playAyahSequentiallyRef.current?.(ayahNum, "translation");
            } else {
              playAyahSequentiallyRef.current?.(ayahNum + 1, "arabic");
            }
          };

          audio.play().catch(() => {
            if (playbackSessionIdRef.current !== sessionId) return;
            setActiveWordPos(null);
            activeWordPosRef.current = null;
            if (ayahNum === 1 && isFullSurahMp3Saved) {
              playFullSurahOfflineAudio();
              return;
            }
            toast.error(
              lang === "bn"
                ? `আয়াত ${ayahNum} এর আরবী অডিও প্লে করা যায়নি`
                : `Failed to play Arabic audio for ayah ${ayahNum}`
            );
            const latestMode = prefsRef.current.audioPlaybackMode;
            if (latestMode === "arabic_and_translation") {
              playAyahSequentiallyRef.current?.(ayahNum, "translation");
            } else {
              setPlayingAyah(null);
              playingAyahRef.current = null;
              setPlayingPhase(null);
            }
          });
        } catch (err) {
          if (playbackSessionIdRef.current !== sessionId) return;
          console.error("Arabic playback error:", err);
          setActiveWordPos(null);
          activeWordPosRef.current = null;
          if (ayahNum === 1 && isFullSurahMp3Saved) {
            playFullSurahOfflineAudio();
            return;
          }
          const latestMode = prefsRef.current.audioPlaybackMode;
          if (latestMode === "arabic_and_translation") {
            playAyahSequentiallyRef.current?.(ayahNum, "translation");
          } else {
            playAyahSequentiallyRef.current?.(ayahNum + 1, "arabic");
          }
        }
      } else {
        setActiveWordPos(null);
        activeWordPosRef.current = null;
        const activeTrack = activePrefs.translationAudioTrack;
        // ২. ন্যাচারাল পুরুষ AI কণ্ঠে অনুবাদের অডিও প্লেব্যাক
        if (!isAdmin && !isTranslationAudioAllowed(activeTrack, false)) {
          if (mode === "translation_only") {
            toast.error(
              lang === "bn"
                ? "নির্বাচিত অনুবাদের অডিও প্লেব্যাক সাধারণ ভিজিটরদের জন্য সাময়িকভাবে স্থগিত রাখা হয়েছে।"
                : "Audio playback for this translation is temporarily restricted."
            );
            setPlayingAyah(null);
            playingAyahRef.current = null;
            setPlayingPhase(null);
            return;
          } else {
            playAyahSequentiallyRef.current?.(ayahNum + 1, "arabic");
            return;
          }
        }

        // Wait briefly if full surah data is still hydrating beyond initial 5 ayahs
        let ayahObj = (currentSurahDataRef.current?.ayahs || []).find((a) => a.ayah === ayahNum);
        let waitTries = 0;
        while (!ayahObj && surahQueryLoadingRef.current && waitTries < 12) {
          await new Promise((r) => setTimeout(r, 250));
          if (playbackSessionIdRef.current !== sessionId) return;
          ayahObj = (currentSurahDataRef.current?.ayahs || []).find((a) => a.ayah === ayahNum);
          waitTries++;
        }

        const text = ayahObj ? getAyahTranslationText(ayahObj, activeTrack) : "";
        const nextPhase = mode === "translation_only" ? "translation" : "arabic";

        if (!text) {
          playAyahSequentiallyRef.current?.(ayahNum + 1, nextPhase);
          return;
        }

        // Prefetch next 2 ayahs immediately so subsequent verses start with 0ms gap
        prefetchUpcomingTranslations(ayahNum + 1, 2);

        const voice = getVoiceForTrack(activeTrack);
        const isBnTrack = activeTrack.endsWith("_bn");

        const advanceToNext = () => {
          if (playbackSessionIdRef.current !== sessionId) return;
          const latestMode = prefsRef.current.audioPlaybackMode;
          const targetNextPhase = latestMode === "translation_only" ? "translation" : "arabic";
          playAyahSequentiallyRef.current?.(ayahNum + 1, targetNextPhase);
        };

        const playSpeechSynthesisFallback = (onFailure: () => void) => {
          if (playbackSessionIdRef.current !== sessionId) return;
          if (typeof window === "undefined" || !("speechSynthesis" in window)) {
            onFailure();
            return;
          }
          try {
            window.speechSynthesis.cancel();
            const cleanSpeech = text.replace(/<[^>]*>/g, " ").replace(/\[\d+\]/g, "").replace(/\s+/g, " ").trim();
            if (!cleanSpeech) {
              advanceToNext();
              return;
            }
            const utterance = createMaleSpeechUtterance(cleanSpeech, isBnTrack);
            utterance.onend = advanceToNext;
            utterance.onerror = () => onFailure();
            window.speechSynthesis.speak(utterance);
          } catch {
            onFailure();
          }
        };

        try {
          const audioUrl = await getOrFetchTranslationAudio(
            surahId,
            ayahNum,
            activeTrack,
            text,
            voice
          );
          if (playbackSessionIdRef.current !== sessionId) return;

          const audio = getOrCreatePlayerAudio();
          audio.src = audioUrl;

          const handlePlaybackFailure = () => {
            if (playbackSessionIdRef.current !== sessionId) return;
            playSpeechSynthesisFallback(() => {
              if (playbackSessionIdRef.current !== sessionId) return;
              toast.error(
                lang === "bn"
                  ? `আয়াত ${ayahNum} এর অনুবাদ অডিও প্লে করা যায়নি`
                  : `Failed to play translation audio for ayah ${ayahNum}`
              );
              advanceToNext();
            });
          };

          audio.onerror = handlePlaybackFailure;
          audio.onended = advanceToNext;

          audio.play().catch(handlePlaybackFailure);
        } catch (err) {
          if (playbackSessionIdRef.current !== sessionId) return;
          console.error("Translation audio error:", err);
          playSpeechSynthesisFallback(() => {
            if (playbackSessionIdRef.current !== sessionId) return;
            toast.error(
              lang === "bn"
                ? `আয়াত ${ayahNum} এর অনুবাদ অডিও ফেচ করা যায়নি`
                : `Could not fetch translation audio for ayah ${ayahNum}`
            );
            advanceToNext();
          });
        }
      }
    },
    [
      surahId,
      meta.total,
      meta.name_bn,
      lang,
      isAdmin,
      isSurahAudioAllowed,
      isTranslationAudioAllowed,
      isFullSurahMp3Saved,
      playFullSurahOfflineAudio,
      scrollToAyah,
      stopWordAudio,
      getOrCreatePlayerAudio,
      unlockPlayerAudio,
      prefetchUpcomingTranslations,
    ]
  );

  playAyahSequentiallyRef.current = playAyahSequentially;

  const handleNavigate = useCallback(
    (targetSurah: number, targetAyah?: number) => {
      navigate({
        to: "/surah/$id",
        params: { id: String(targetSurah) },
        search: targetAyah ? { ayah: targetAyah } : undefined,
      });
    },
    [navigate]
  );

  const handleToggleSurahPlay = useCallback(async () => {
    if (!isAdmin && !isSurahAudioAllowed(surahId, false)) {
      toast.error(
        lang === "bn"
          ? "এই সুরার অডিও প্লেব্যাক বর্তমানে অ্যাডমিন কর্তৃক সাময়িকভাবে স্থগিত রাখা হয়েছে।"
          : "Audio playback for this surah is currently restricted by administration."
      );
      return;
    }

    if (!isAdmin && prefs.audioPlaybackMode === "translation_only" && !isTranslationAudioAllowed(prefs.translationAudioTrack, false)) {
      toast.error(
        lang === "bn"
          ? "নির্বাচিত অনুবাদের অডিও প্লেব্যাক সাধারণ ভিজিটরদের জন্য স্থগিত রাখা হয়েছে। অনুগ্রহ করে অন্য অনুবাদ নির্বাচন করুন বা শুধু আরবী তেলাওয়াত শুনুন।"
          : "Audio playback for this translation is restricted. Please select another translation or Arabic only."
      );
      return;
    }

    if (isPlayingFullSurah) {
      stopWordAudio();
      if (audioRef.current) {
        audioRef.current.pause();
      }
      if (typeof window !== "undefined" && "speechSynthesis" in window) {
        window.speechSynthesis.cancel();
      }
      setIsPlayingFullSurah(false);
      setPlayingAyah(null);
      playingAyahRef.current = null;
      setActiveWordPos(null);
      activeWordPosRef.current = null;
      setPlayingPhase(null);
      return;
    }

    if (playingAyah !== null) {
      playbackSessionIdRef.current++;
      stopWordAudio();
      if (audioRef.current) {
        audioRef.current.onended = null;
        audioRef.current.onerror = null;
        audioRef.current.pause();
      }
      if (typeof window !== "undefined" && "speechSynthesis" in window) {
        window.speechSynthesis.cancel();
      }
      setPlayingAyah(null);
      playingAyahRef.current = null;
      setActiveWordPos(null);
      activeWordPosRef.current = null;
      setPlayingPhase(null);
    } else {
      // Unlock audio element synchronously during tap gesture (iOS Safari / Android Chrome support)
      unlockPlayerAudio();
      const isDeviceOffline = typeof navigator !== "undefined" && !navigator.onLine;
      const hasAyahsCached = cachedAyahs.size === meta.total && meta.total > 0;
      const fullSaved = isFullSurahMp3Saved || (await isFullSurahAudioSaved(surahId));

      // যদি ডিভাইস অফলাইন থাকে বা আয়াতের অডিও ক্যাশ না থাকে, কিন্তু ফুল সুরা MP3 সেভ করা থাকে:
      if (fullSaved && (isDeviceOffline || !hasAyahsCached) && prefs.audioPlaybackMode !== "translation_only") {
        playFullSurahOfflineAudio();
        return;
      }

      // যদি ডিভাইস অফলাইন থাকে এবং কোনো ক্যাশ বা MP3 না থাকে
      if (isDeviceOffline && !hasAyahsCached && !fullSaved) {
        toast.error(
          lang === "bn"
            ? "ইন্টারনেট নেই এবং এই সুরার কোনো অফলাইন অডিও সংরক্ষিত নেই। উপরে [🎧 MP3] বাটনে ক্লিক করে ফাইলটি সংরক্ষণ বা নির্বাচন করুন।"
            : "No internet connection and no offline audio found. Click [🎧 MP3] to save or select a file."
        );
        return;
      }

      const initialPhase =
        prefs.audioPlaybackMode === "translation_only" ? "translation" : "arabic";
      manualScrollPauseUntilRef.current = 0;
      lastAutoScrollTargetYRef.current = -1;
      playAyahSequentially(1, initialPhase);
    }
  }, [
    isPlayingFullSurah,
    playingAyah,
    isFullSurahMp3Saved,
    playFullSurahOfflineAudio,
    cachedAyahs.size,
    meta.total,
    playAyahSequentially,
    prefs.audioPlaybackMode,
    prefs.translationAudioTrack,
    isAdmin,
    isSurahAudioAllowed,
    isTranslationAudioAllowed,
    surahId,
    lang
  ]);

  const handlePlayAyah = useCallback(
    (ayahNum: number) => {
      if (!isAdmin && !isSurahAudioAllowed(surahId, false)) {
        toast.error(
          lang === "bn"
            ? "এই সুরার অডিও প্লেব্যাক বর্তমানে অ্যাডমিন কর্তৃক সাময়িকভাবে স্থগিত রাখা হয়েছে।"
            : "Audio playback for this surah is currently restricted by administration."
        );
        return;
      }

      if (!isAdmin && prefs.audioPlaybackMode === "translation_only" && !isTranslationAudioAllowed(prefs.translationAudioTrack, false)) {
        toast.error(
          lang === "bn"
            ? "নির্বাচিত অনুবাদের অডিও প্লেব্যাক সাধারণ ভিজিটরদের জন্য স্থগিত রাখা হয়েছে। অনুগ্রহ করে অন্য অনুবাদ নির্বাচন করুন বা শুধু আরবী তেলাওয়াত শুনুন।"
            : "Audio playback for this translation is restricted. Please select another translation or Arabic only."
        );
        return;
      }

      stopWordAudio();
      if (isPlayingFullSurah && audioRef.current) {
        if (playingAyah === ayahNum) {
          audioRef.current.pause();
          setIsPlayingFullSurah(false);
          setPlayingAyah(null);
          playingAyahRef.current = null;
          setActiveWordPos(null);
          activeWordPosRef.current = null;
          setPlayingPhase(null);
          return;
        }
        const timings = surahTimingsRef.current?.timestamps;
        const targetTiming = timings?.find((t) => t.ayah === ayahNum);
        if (targetTiming) {
          manualScrollPauseUntilRef.current = 0;
          lastAutoScrollTargetYRef.current = -1;
          audioRef.current.currentTime = targetTiming.start / 1000;
          setPlayingAyah(ayahNum);
          playingAyahRef.current = ayahNum;
          scrollToAyah(ayahNum);
          return;
        }
      }

      if (playingAyah === ayahNum) {
        playbackSessionIdRef.current++;
        if (audioRef.current) {
          audioRef.current.onended = null;
          audioRef.current.onerror = null;
          audioRef.current.pause();
        }
        if (typeof window !== "undefined" && "speechSynthesis" in window) {
          window.speechSynthesis.cancel();
        }
        setPlayingAyah(null);
        playingAyahRef.current = null;
        setActiveWordPos(null);
        activeWordPosRef.current = null;
        setPlayingPhase(null);
      } else {
        unlockPlayerAudio();
        const initialPhase =
          prefs.audioPlaybackMode === "translation_only" ? "translation" : "arabic";
        manualScrollPauseUntilRef.current = 0;
        lastAutoScrollTargetYRef.current = -1;
        playAyahSequentially(ayahNum, initialPhase);
      }
    },
    [playingAyah, isPlayingFullSurah, playAyahSequentially, prefs.audioPlaybackMode, prefs.translationAudioTrack, isAdmin, isSurahAudioAllowed, isTranslationAudioAllowed, surahId, lang, scrollToAyah, stopWordAudio]
  );

  // ওয়ার্ড-টু-ওয়ার্ড স্পিকার বাটনে ক্লিক করলে শুধু ওই শব্দটির উচ্চারণ শোনাবে (০ D1 কুয়েরি)
  const handlePlayWord = useCallback(
    (ayahNum: number, wordPos: number) => {
      if (!isAdmin && !isSurahAudioAllowed(surahId, false)) {
        toast.error(
          lang === "bn"
            ? "এই সুরার অডিও প্লেব্যাক বর্তমানে অ্যাডমিন কর্তৃক সাময়িকভাবে স্থগিত রাখা হয়েছে।"
            : "Audio playback for this surah is currently restricted by administration."
        );
        return;
      }

      const current = speakingWordRef.current;
      if (current && current.ayah === ayahNum && current.pos === wordPos) {
        stopWordAudio();
        return;
      }

      playbackSessionIdRef.current++;
      if (audioRef.current) {
        audioRef.current.onended = null;
        audioRef.current.onerror = null;
        audioRef.current.pause();
        audioRef.current = null;
      }
      if (sampleAudioRef.current) {
        sampleAudioRef.current.pause();
        sampleAudioRef.current = null;
      }
      if (typeof window !== "undefined" && "speechSynthesis" in window) {
        window.speechSynthesis.cancel();
      }
      setIsPlayingFullSurah(false);
      setPlayingAyah(null);
      playingAyahRef.current = null;
      setActiveWordPos(null);
      activeWordPosRef.current = null;
      setPlayingPhase(null);

      if (!wordAudioPlayerRef.current) {
        wordAudioPlayerRef.current = new QuranWordAudioPlayer();
      }

      const ayahTiming = surahTimingsRef.current?.timestamps?.find((t) => t.ayah === ayahNum);
      void wordAudioPlayerRef.current.play({
        surah: surahId,
        ayah: ayahNum,
        wordPos,
        ayahTiming,
        resolveOfflineAyahSrc: resolveAudioSrc,
        onStart: () => {
          const next = { ayah: ayahNum, pos: wordPos };
          setSpeakingWord(next);
          speakingWordRef.current = next;
        },
        onEnd: () => {
          setSpeakingWord((prev) =>
            prev && prev.ayah === ayahNum && prev.pos === wordPos ? null : prev
          );
          if (
            speakingWordRef.current?.ayah === ayahNum &&
            speakingWordRef.current?.pos === wordPos
          ) {
            speakingWordRef.current = null;
          }
        },
        onError: () => {
          toast.error(
            lang === "bn"
              ? "শব্দটির অডিও উচ্চারণ চালানো যায়নি। অনুগ্রহ করে ইন্টারনেট সংযোগ পরীক্ষা করুন।"
              : "Could not play word pronunciation audio. Please check your connection."
          );
        },
      });
    },
    [surahId, isAdmin, isSurahAudioAllowed, lang, stopWordAudio]
  );

  const handlePlayVoiceSample = async (track: TranslationAudioTrack) => {
    stopWordAudio();
    if (sampleAudioRef.current) {
      sampleAudioRef.current.pause();
      sampleAudioRef.current = null;
    }
    if (typeof window !== "undefined" && "speechSynthesis" in window) {
      window.speechSynthesis.cancel();
    }
    if (isPlayingVoiceSample) {
      setIsPlayingVoiceSample(false);
      return;
    }

    if (!isAdmin && !isTranslationAudioAllowed(track, false)) {
      toast.error(
        lang === "bn"
          ? "প্রশাসনিক নির্দেশনায় এই অনুবাদের ভয়েস প্রিভিউ সাধারণ ভিজিটরদের জন্য স্থগিত রয়েছে।"
          : "Voice preview for this translation is restricted by administration."
      );
      return;
    }

    setIsPlayingVoiceSample(true);
    const isBn = track.endsWith("_bn");
    const voice = getVoiceForTrack(track);
    const sampleText = isBn
      ? "পরম করুণাময় অতি দয়ালু আল্লাহর নামে শুরু করছি"
      : "In the name of Allah, the Entirely Merciful, the Especially Merciful";

    const fallbackSampleSpeech = () => {
      if (typeof window !== "undefined" && "speechSynthesis" in window) {
        try {
          window.speechSynthesis.cancel();
          const utterance = createMaleSpeechUtterance(sampleText, isBn);
          utterance.onend = () => setIsPlayingVoiceSample(false);
          utterance.onerror = () => {
            setIsPlayingVoiceSample(false);
            toast.error(lang === "bn" ? "ভয়েস প্রিভিউ লোড করা যায়নি" : "Failed to load voice preview");
          };
          window.speechSynthesis.speak(utterance);
          return;
        } catch {}
      }
      setIsPlayingVoiceSample(false);
      toast.error(lang === "bn" ? "ভয়েস প্রিভিউ লোড করা যায়নি" : "Failed to load voice preview");
    };

    try {
      const apiUrl = `/api/public/tts?text=${encodeURIComponent(sampleText)}&voice=${encodeURIComponent(voice)}&v=male4`;
      const res = await fetch(apiUrl);
      if (!res.ok) throw new Error(`TTS HTTP ${res.status}`);
      const buf = await res.arrayBuffer();
      if (buf.byteLength < 256) throw new Error("Empty sample audio");
      const sampleUrl = URL.createObjectURL(new Blob([buf], { type: "audio/mpeg" }));
      const audio = new Audio(sampleUrl);
      sampleAudioRef.current = audio;

      audio.onended = () => {
        URL.revokeObjectURL(sampleUrl);
        setIsPlayingVoiceSample(false);
      };
      audio.onerror = () => {
        URL.revokeObjectURL(sampleUrl);
        fallbackSampleSpeech();
      };

      await audio.play().catch(fallbackSampleSpeech);
    } catch {
      fallbackSampleSpeech();
    }
  };

  useEffect(() => {
    return () => {
      playbackSessionIdRef.current++;
      if (audioRef.current) {
        audioRef.current.onended = null;
        audioRef.current.onerror = null;
        audioRef.current.pause();
      }
      if (typeof window !== "undefined" && "speechSynthesis" in window) {
        window.speechSynthesis.cancel();
      }
      if (sampleAudioRef.current) {
        sampleAudioRef.current.pause();
      }
      setIsPlayingFullSurah(false);
    };
  }, [surahId]);

  const isAyahBookmarked = useCallback((ayahNum: number) => {
    return checkBookmarked({
      kind: "ayah",
      surah: surahId,
      ayah: ayahNum,
      label: "",
    });
  }, [checkBookmarked, surahId]);

  const handleToggleBookmark = useCallback((ayah: QuranAyah) => {
    const target: BookmarkTarget = {
      kind: "ayah",
      surah: surahId,
      ayah: ayah.ayah,
      label: `সুরা ${meta.name_bn} : আয়াত ${ayah.ayah}`,
    };

    const isNowBookmarked = toggleBm(target);

    if (isNowBookmarked) {
      toast.success(`আয়াত ${ayah.ayah} বুকমার্কে সংরক্ষণ করা হয়েছে`);
    } else {
      toast.info(`আয়াত ${ayah.ayah} বুকমার্ক থেকে সরানো হয়েছে`);
    }
  }, [surahId, meta.name_bn, toggleBm]);

  const handleCopyAyah = useCallback((ayah: QuranAyah) => {
    const arabicText = ayah.text_uthmani || ayah.words?.map((w) => w.text_uthmani).join(" ") || "";
    const translationText = ayah.conventional_bn || (ayah as any).translation_bn || ayah.words?.map((w) => w.translation_bn).filter(Boolean).join(" ") || "";
    const transliterationText = ayah.transliteration || ayah.words?.map((w) => w.transliteration).filter(Boolean).join(" ") || "";

    const fullCopyText = `${arabicText}

[উচ্চারণ]: ${transliterationText}
[অনুবাদ]: ${translationText}

— সুরা ${meta.name_bn} (${surahId}:${ayah.ayah})`;

    navigator.clipboard.writeText(fullCopyText);
    toast.success("আয়াত সম্পূর্ণ কপি করা হয়েছে");
  }, [meta.name_bn, surahId]);

  const [shareAyah, setShareAyah] = useState<number | null>(null);
  const [photoCardAyah, setPhotoCardAyah] = useState<number | null>(null);

  const handleShareAyah = useCallback((ayahNum: number) => {
    setShareAyah(ayahNum);
  }, []);

  const [embedAyah, setEmbedAyah] = useState<number | null>(null);

  const handleOpenEmbed = useCallback((ayahNum: number) => {
    setEmbedAyah(ayahNum);
  }, []);

  const handleOpenNote = useCallback((ayahNum: number) => {
    setActiveNoteAyah(ayahNum);
    setCurrentNoteText(ayahNotes[ayahNum] || "");
  }, [ayahNotes]);

  const handleSaveNote = () => {
    if (!activeNoteAyah) return;
    const cleanText = currentNoteText.trim();
    const updated = { ...ayahNotes };
    
    if (cleanText) {
      updated[activeNoteAyah] = cleanText;
      toast.success(`আয়াত ${activeNoteAyah} এর নোট সংরক্ষিত হয়েছে`);
    } else {
      delete updated[activeNoteAyah];
      toast.info(`আয়াত ${activeNoteAyah} এর নোট মুছে ফেলা হয়েছে`);
    }
    
    setAyahNotes(updated);
    localStorage.setItem(`notes_surah_${surahId}`, JSON.stringify(updated));
    setActiveNoteAyah(null);
  };

  const handleDeleteNote = useCallback((ayahNum: number) => {
    const updated = { ...ayahNotes };
    delete updated[ayahNum];
    setAyahNotes(updated);
    localStorage.setItem(`notes_surah_${surahId}`, JSON.stringify(updated));
    toast.info("নোট মুছে ফেলা হয়েছে");
  }, [ayahNotes, surahId]);

  const handleStartEdit = useCallback((ayah: QuranAyah) => {
    setEditingAyah(ayah.ayah);
    const initialMetaBn = (ayah.meta_bn && hasBengaliScript(ayah.meta_bn))
      ? ayah.meta_bn
      : getAyahMetadataDisplay(ayah, "bn");
    const initialMetaEn = (ayah.meta_en && !ayah.meta_en.includes("Root Directory Authentication"))
      ? ayah.meta_en
      : (surahId === 1 && ayah.ayah === 1 ? "Cosmic Source Code & Universal Boundless Grace" : (ayah.meta_en || ""));

    setEditForm({
      conventional_bn: ayah.conventional_bn || (ayah as any).translation_bn || "",
      conventional_en: ayah.conventional_en || (ayah as any).translation_en || "",
      modern_translation_bn: ayah.modern_translation_bn || "",
      modern_translation_en: ayah.modern_translation_en || "",
      scientific_translation_bn: ayah.scientific_translation_bn || "",
      scientific_translation_en: ayah.scientific_translation_en || "",
      lexicon_modern_notes: ayah.lexicon_modern_notes || "",
      meta_bn: initialMetaBn,
      meta_en: initialMetaEn,
    });
  }, [surahId]);

  const handleCancelEdit = useCallback(() => {
    setEditingAyah(null);
  }, []);

  const handleSaveEdit = async (ayahNumber: number) => {
    setIsSavingAyah(true);
    try {
      const currentData = queryClient.getQueryData<SurahData>(["local-surah-cache", surahId]) 
        || queryClient.getQueryData<SurahData>(["local-surah-init", surahId]) 
        || surahQuery.data 
        || initQuery.data;

      const target = currentData?.ayahs?.find((a) => a.ayah === ayahNumber);

      const updatedFields = {
        conventional_bn: editForm.conventional_bn.trim(),
        conventional_en: editForm.conventional_en.trim(),
        modern_translation_bn: editForm.modern_translation_bn.trim(),
        modern_translation_en: editForm.modern_translation_en.trim(),
        scientific_translation_bn: editForm.scientific_translation_bn.trim(),
        scientific_translation_en: editForm.scientific_translation_en.trim(),
        lexicon_modern_notes: editForm.lexicon_modern_notes.trim(),
        meta_bn: editForm.meta_bn.trim(),
        meta_en: editForm.meta_en.trim(),
        saved_at: Date.now(),
      };

      // 1. Local storage override (synchronous & immediate)
      try {
        localStorage.setItem(`quran_ayah_meta_${surahId}_${ayahNumber}`, JSON.stringify(updatedFields));
      } catch (lsErr) {
        console.warn("Failed to write to localStorage:", lsErr);
      }

      // 2. React Query Cache & in-memory cache update (immutably update caches so UI re-renders instantly)
      const updateSurahImmutably = (old: SurahData | undefined): SurahData | undefined => {
        if (!old?.ayahs) return old;
        const exists = old.ayahs.some(a => a.ayah === ayahNumber);
        if (!exists) return old;
        return {
          ...old,
          ayahs: old.ayahs.map(a => {
            if (a.ayah !== ayahNumber) return a;
            return {
              ...a,
              ...updatedFields,
              translation_bn: updatedFields.conventional_bn,
              bn_text: updatedFields.conventional_bn,
              translation_en: updatedFields.conventional_en,
              en_text: updatedFields.conventional_en,
            };
          }),
        };
      };

      // Crucial: Update inMemorySurahCache so subsequent reads or navigations retain this translation
      const memObj = inMemorySurahCache.get(surahId) || currentSurahData;
      if (memObj) {
        const updatedMem = updateSurahImmutably(memObj);
        if (updatedMem) inMemorySurahCache.set(surahId, updatedMem);
      }

      queryClient.setQueriesData<SurahData>({ queryKey: ["local-surah-cache", surahId] }, updateSurahImmutably);
      queryClient.setQueriesData<SurahData>({ queryKey: ["local-surah-init", surahId] }, updateSurahImmutably);

      // 3. Persist to IndexedDB offline storage
      try {
        const fullCached = inMemorySurahCache.get(surahId) || queryClient.getQueryData<SurahData>(["local-surah-cache", surahId]);
        if (fullCached) {
          await saveSurahOffline(surahId, fullCached);
        }
      } catch (idbErr) {
        console.warn("Offline IndexedDB save error:", idbErr);
      }

      // 4. Cloud sync to Edge D1 and Supabase
      const cloudSyncTask = async () => {
        let edgeOk = false;
        try {
          const token = getStoredAuthToken();
          const res = await fetch("/api/public/verse-translations", {
            method: "POST",
            headers: {
              "Content-Type": "application/json",
              ...(token ? { Authorization: `Bearer ${token}` } : {}),
            },
            body: JSON.stringify({
              surah: surahId,
              ayah: ayahNumber,
              conventional_bn: updatedFields.conventional_bn,
              conventional_en: updatedFields.conventional_en,
              modern_translation_bn: updatedFields.modern_translation_bn,
              modern_translation_en: updatedFields.modern_translation_en,
              scientific_translation_bn: updatedFields.scientific_translation_bn,
              scientific_translation_en: updatedFields.scientific_translation_en,
              lexicon_modern_notes: updatedFields.lexicon_modern_notes,
              meta_bn: updatedFields.meta_bn,
              meta_en: updatedFields.meta_en,
            }),
          });
          if (res.ok) {
            const data = await res.json();
            edgeOk = Boolean(data?.ok);
          }
        } catch (edgeErr) {
          console.warn("Edge verse translations error:", edgeErr);
        }

        // Supabase background sync (safe try/catch)
        try {
          await Promise.allSettled([
            (supabase as any).from("quran_verses").upsert({
              surah: surahId,
              ayah: ayahNumber,
              text_uthmani: target?.text_uthmani || target?.words?.map(w => w.text_uthmani).join(" ") || "",
              words: target?.words || [],
              transliteration: target?.transliteration || "",
              conventional_bn: updatedFields.conventional_bn,
              conventional_en: updatedFields.conventional_en,
              bn_text: updatedFields.conventional_bn,
              en_text: updatedFields.conventional_en,
              modern_translation_bn: updatedFields.modern_translation_bn || null,
              modern_translation_en: updatedFields.modern_translation_en || null,
              meta_bn: updatedFields.meta_bn || null,
              meta_en: updatedFields.meta_en || null,
              lexicon_modern_notes: updatedFields.lexicon_modern_notes || null,
              updated_at: new Date().toISOString(),
            }, { onConflict: "surah,ayah" }),
            (supabase as any).from("ayah_metadata").upsert({
              surah: surahId,
              ayah: ayahNumber,
              meta_bn: updatedFields.meta_bn || null,
              meta_en: updatedFields.meta_en || null,
            }, { onConflict: "surah,ayah" }),
          ]);
        } catch {}

        return edgeOk;
      };

      const syncSuccess = await Promise.race([
        cloudSyncTask(),
        new Promise<boolean>(res => setTimeout(() => res(false), 4000))
      ]);

      if (syncSuccess) {
        toast.success(lang === "bn" ? "আয়াতের মেটা ডাটা ও অনুবাদ ক্লাউড ডাটাবেজ এবং লোকাল ক্যাশে সফলভাবে সংরক্ষিত হয়েছে" : "Ayah metadata and translations saved successfully to cloud and local cache");
      } else {
        toast.info(lang === "bn" ? "অনুবাদ লোকাল ডিভাইসে সংরক্ষিত হয়েছে। ক্লাউডে যুক্ত করতে এডমিন লগইন নিশ্চিত করুন।" : "Saved locally. Please ensure you are logged in as admin for cloud sync.");
      }

      if (typeof window !== "undefined") {
        window.dispatchEvent(
          new CustomEvent("quran:verses-synced", {
            detail: { surahs: [surahId] },
          })
        );
      }
    } catch (err) {
      console.error("Error saving ayah edit:", err);
      toast.error(lang === "bn" ? "সংরক্ষণে কিছু সমস্যা হয়েছে, তবে লোকাল ক্যাশে রাখা হয়েছে" : "Error saving to cloud, saved locally");
    } finally {
      setIsSavingAyah(false);
      setEditingAyah(null);
    }
  };

  const showArabic = isLayerAllowed("showArabic", effectiveIsAdmin) && prefs.showArabic;
  const showWordByWord = isLayerAllowed("showWordByWord", effectiveIsAdmin) && prefs.showWordByWord;
  const showTransliteration = isLayerAllowed("showTransliteration", effectiveIsAdmin) && prefs.showTransliteration;
  const showConventionalBn = isLayerAllowed("showConventionalBn", effectiveIsAdmin) && prefs.showConventionalBn;
  const showConventionalEn = isLayerAllowed("showConventionalEn", effectiveIsAdmin) && prefs.showConventionalEn;
  const showSahih = isLayerAllowed("showSahih", effectiveIsAdmin) && prefs.showSahih;
  const showPickthall = isLayerAllowed("showPickthall", effectiveIsAdmin) && prefs.showPickthall;
  const showYusufAli = isLayerAllowed("showYusufAli", effectiveIsAdmin) && prefs.showYusufAli;
  const showShakir = isLayerAllowed("showShakir", effectiveIsAdmin) && prefs.showShakir;
  const showSarwar = isLayerAllowed("showSarwar", effectiveIsAdmin) && prefs.showSarwar;
  const showMohsinKhan = isLayerAllowed("showMohsinKhan", effectiveIsAdmin) && prefs.showMohsinKhan;
  const showArberry = isLayerAllowed("showArberry", effectiveIsAdmin) && prefs.showArberry;
  const showModernBn = isLayerAllowed("showModernBn", effectiveIsAdmin) && prefs.showModernBn;
  const showModernEn = isLayerAllowed("showModernEn", effectiveIsAdmin) && prefs.showModernEn;
  const showScientificBn = isLayerAllowed("showScientificBn", effectiveIsAdmin) && prefs.showScientificBn;
  const showScientificEn = isLayerAllowed("showScientificEn", effectiveIsAdmin) && prefs.showScientificEn;
  const showLexicon = isLayerAllowed("showLexicon", effectiveIsAdmin) && prefs.showLexicon;
  const showLexiconModern = isLayerAllowed("showLexiconModern", effectiveIsAdmin) && prefs.showLexiconModern;
  const showLexiconScientific = isLayerAllowed("showLexiconScientific", effectiveIsAdmin) && prefs.showLexiconScientific;
  const showMetaData = isLayerAllowed("showMetaData", effectiveIsAdmin) && prefs.showMetaData;
  const showLogicalConsistency = isLayerAllowed("showLogicalConsistency", effectiveIsAdmin) && prefs.showLogicalConsistency;

  const arabicFontSize = prefs.arabicFontSize || 22;
  const translationFontSize = prefs.translationFontSize || 12;

  const isSurahPlaying = playingAyah !== null || isPlayingFullSurah;

  return (
    <div className="mx-auto w-full max-w-4xl px-3 sm:px-4 py-2 sm:py-3 space-y-3.5 sm:space-y-4">
      
      {/* ১. সুরার মূল হিরো সেকশন */}
      <header className="relative overflow-hidden text-foreground rounded-2xl sm:rounded-3xl border border-border bg-card backdrop-blur-md px-4 py-3.5 sm:px-6 sm:py-5 text-center shadow-md contain-paint transition-colors duration-300">
        <PageHeroBackground alt={`সুরা ${meta.name_bn} (${meta.name_ar})`} fadeBottom />

        <div className="relative z-10 space-y-2 sm:space-y-2.5 max-w-3xl mx-auto">
          {/* ব্যাজসমূহ (সুরা নং, মাক্কী/মাদানী, আয়াত সংখ্যা) */}
          <div className="flex flex-wrap items-center justify-center gap-1.5 sm:gap-2 text-[11px] sm:text-xs">
            <span className="inline-flex items-center gap-1 rounded-full border border-[#0f5c4d]/25 bg-[#0f5c4d]/10 text-[#0f5c4d] dark:border-[#e0ceba]/25 dark:bg-white/10 dark:text-[#e0ceba] px-2.5 sm:px-3 py-0.5 font-semibold tracking-wide shadow-2xs backdrop-blur-md transition-colors">
              <BookOpen className="size-3 sm:size-3.5 text-[#0f5c4d] dark:text-[#e0ceba]" />
              <span>{lang === "bn" ? `সুরা নং ${formatNumber(surahId, lang)}` : `Surah ${formatNumber(surahId, lang)}`}</span>
            </span>

            <span className="inline-flex items-center gap-1 rounded-full border border-border bg-secondary/70 text-foreground px-2.5 sm:px-3 py-0.5 font-medium shadow-2xs backdrop-blur-md">
              <Compass className="size-3 text-primary" />
              <span>{meta.type}</span>
            </span>

            <span className="inline-flex items-center gap-1 rounded-full border border-border bg-secondary/70 text-foreground px-2.5 sm:px-3 py-0.5 font-medium shadow-2xs backdrop-blur-md">
              <Sparkles className="size-3 text-[#b58938] dark:text-[#e0ceba]" />
              <span>{lang === "bn" ? `মোট আয়াত: ${formatNumber(meta.total, lang)}` : `Ayahs: ${formatNumber(meta.total, lang)}`}</span>
            </span>
          </div>

          {/* সুরার নাম (আরবি ক্যালিগ্রাফি ও বাংলা) */}
          <div className="space-y-0.5">
            <h1 className="arabic text-2xl sm:text-3.5xl md:text-4xl font-bold tracking-normal text-foreground font-serif leading-snug drop-shadow-xs">
              سُورَةُ {meta.name_ar}
              <span className="sr-only"> — সুরা {formatNumber(surahId, lang)} ({surahNameEn}) | বৈজ্ঞানিক ও সহজ বাংলা অনুবাদ (Scientific Translation) | কুরআন অন্বেষা (Quran Explorer)</span>
            </h1>
            <p className="text-lg sm:text-xl md:text-2xl font-bold font-serif text-[#0f5c4d] dark:text-[#e0ceba] tracking-tight">
              {meta.name_bn}
              {surahNameEn ? (
                <span className="ml-1.5 text-xs sm:text-sm font-normal text-muted-foreground font-sans">
                  ({surahNameEn})
                </span>
              ) : null}
            </p>
          </div>

          {/* সুরার নামের প্রচলিত ও বিজ্ঞানভিত্তিক অর্থ ব্যানার (Responsive & Glassmorphism) */}
          {isLayerAllowed("showSurahScientificMeaning", effectiveIsAdmin) && prefs.showSurahScientificMeaning && surahMeaning && (
            <div className="mt-2 pt-2 border-t border-border text-left space-y-1.5">
              <div className="flex items-center justify-between gap-2">
                <span className="inline-flex items-center gap-1.5 text-[11px] sm:text-xs font-bold text-foreground">
                  <Sparkles className="size-3 text-primary" />
                  {lang === "bn" ? `সুরা ${meta.name_bn}-এর নামের অর্থ ও বিজ্ঞানভিত্তিক তাৎপর্য` : `Meanings of Surah ${surahNameEn || meta.name_bn}`}
                </span>
                {isAdmin && (
                  <Button
                    size="sm"
                    variant="ghost"
                    onClick={() => {
                      setEditMeaningConventionalBn(surahMeaning.conventional_bn || "");
                      setEditMeaningScientificBn(surahMeaning.scientific_bn || "");
                      setEditMeaningConventionalEn(surahMeaning.conventional_en || "");
                      setEditMeaningScientificEn(surahMeaning.scientific_en || "");
                      setMeaningEditDialogOpen(true);
                    }}
                    className="h-5 px-1.5 text-[9px] font-bold text-emerald-600 dark:text-emerald-400 bg-emerald-500/10 hover:bg-emerald-500/20 border border-emerald-500/30 rounded cursor-pointer shrink-0"
                  >
                    <Edit3 className="size-2.5 mr-1" />
                    <span>{lang === "bn" ? "অর্থ এডিট" : "Edit Meanings"}</span>
                  </Button>
                )}
              </div>

              <div className="grid grid-cols-1 md:grid-cols-12 gap-2 sm:gap-2.5 items-stretch">
                <div className="md:col-span-4 flex flex-col justify-between rounded-xl border border-[#c4aa82]/40 bg-card/85 dark:bg-card/70 p-2 sm:p-2.5 space-y-1 backdrop-blur-xs">
                  <div className="flex items-center gap-1.5 text-[#a16e03] dark:text-amber-400">
                    <BookOpen className="size-3 shrink-0" />
                    <span className="text-[10px] font-semibold uppercase tracking-wider">
                      {lang === "bn" ? "প্রচলিত অর্থ" : "Popular Meaning"}
                    </span>
                  </div>
                  <p className="text-xs sm:text-[13px] font-normal text-foreground/90 leading-snug">
                    {lang === "bn"
                      ? (surahMeaning.conventional_bn || surahMeaning.conventional_en)
                      : (surahMeaning.conventional_en || surahMeaning.conventional_bn)}
                  </p>
                </div>

                <div className="md:col-span-8 flex flex-col justify-between rounded-xl border border-[#c4aa82]/40 dark:border-primary/30 bg-primary/5 dark:bg-card/70 p-2 sm:p-2.5 space-y-1 backdrop-blur-xs">
                  <div className="flex items-center gap-1.5 text-primary">
                    <Cpu className="size-3 shrink-0" />
                    <span className="text-[10px] font-semibold uppercase tracking-wider">
                      {lang === "bn" ? "বিজ্ঞানভিত্তিক গবেষণা ও গভীর অর্থ" : "Science-Based Deep Meaning"}
                    </span>
                  </div>
                  <p className="text-xs sm:text-[13px] font-normal text-foreground/90 leading-snug">
                    {lang === "bn"
                      ? (surahMeaning.scientific_bn || surahMeaning.scientific_en)
                      : (surahMeaning.scientific_en || surahMeaning.scientific_bn)}
                  </p>
                </div>
              </div>
            </div>
          )}

          {/* বিসমিল্লাহ (সুরার মূল হিরোতে ক্যালিগ্রাফিক প্রদর্শন) */}
          {surahId !== 9 && surahId !== 1 && (
            <div className="mt-2 pt-2 border-t border-[#c4aa82]/25 dark:border-border/50 text-center" style={{ display: showArabic ? "block" : "none" }}>
              <p className="arabic text-foreground/95 font-medium tracking-wide drop-shadow-xs" style={{ fontSize: `${Math.max(arabicFontSize - 2, 21)}px` }}>
                بِسْمِ ٱللَّهِ ٱلرَّحْمَٰنِ ٱلرَّحِيمِ
              </p>
              <p className="mt-0.5 text-[11px] sm:text-xs text-[#4b3c2e]/75 dark:text-muted-foreground font-serif">
                {lang === "bn" ? "পরম করুণাময়, অসীম দয়ালু আল্লাহর নামে" : "In the name of Allah, the Entirely Merciful, the Especially Merciful"}
              </p>
            </div>
          )}

          {/* হিরো সেকশনে আয়াত সার্চ ও জাম্প অপশন (বিসমিল্লাহির রাহমানির রাহিম-এর ঠিক নীচে) */}
          <div className="mt-2 pt-1.5 border-t border-[#c4aa82]/20 dark:border-border/30 flex justify-center">
            <AyahJumpSearchForm
              surahId={surahId}
              totalAyahs={meta.total}
              onNavigate={handleNavigate}
              onScrollToAyah={scrollToAyah}
              variant="hero"
            />
          </div>

          {/* তাৎক্ষণিক তথ্য প্রদর্শন ফিল্টার (Check / Uncheck Display Layers in Hero) */}
          {(() => {
            const allowedHeroLayers = SURAH_HERO_LAYER_OPTIONS.filter((opt) =>
              isLayerAllowed(opt.key, effectiveIsAdmin)
            );
            if (allowedHeroLayers.length === 0) return null;

            const primaryHeroLayers = allowedHeroLayers.filter((opt) => opt.group === "primary");
            const extraHeroLayers = allowedHeroLayers.filter((opt) => opt.group !== "primary");
            const showInlineOnly = extraHeroLayers.length <= 2;
            const inlineHeroLayers = showInlineOnly ? allowedHeroLayers : primaryHeroLayers;
            const drawerHeroLayers = showInlineOnly ? [] : extraHeroLayers;
            const activeExtraCount = drawerHeroLayers.filter((opt) => prefs[opt.key]).length;
            const activeTotalCount = allowedHeroLayers.filter((opt) => prefs[opt.key]).length;
            const allAllowedChecked = activeTotalCount === allowedHeroLayers.length;

            const applyHeroPreset = (mode: "all" | "clean") => {
              const patch: Partial<DisplayLayers> = {};
              allowedHeroLayers.forEach((opt) => {
                patch[opt.key] = mode === "all" ? true : CLEAN_READ_LAYER_KEYS.has(opt.key);
              });
              updatePrefs(patch);
            };

            return (
              <div className="mt-1.5 pt-2 border-t border-[#c4aa82]/20 dark:border-border/30 space-y-2">
                <div className="flex flex-wrap items-center justify-center gap-1.5">
                  <span className="inline-flex items-center gap-1 text-[10px] sm:text-[11px] font-semibold text-muted-foreground mr-0.5 select-none">
                    <Layers className="size-3 text-primary" />
                    <span>{lang === "bn" ? "তথ্য দেখুন:" : "Layers:"}</span>
                  </span>

                  {inlineHeroLayers.map((opt) => (
                    <HeroLayerCheckbox
                      key={opt.key}
                      label={lang === "bn" ? opt.bn : opt.en}
                      checked={Boolean(prefs[opt.key])}
                      onToggle={() => updatePref(opt.key, !prefs[opt.key])}
                    />
                  ))}

                  {showInlineOnly ? (
                    <>
                      <button
                        type="button"
                        onClick={() => applyHeroPreset(allAllowedChecked ? "clean" : "all")}
                        className="inline-flex items-center gap-1 rounded-full border border-[#c4aa82]/45 bg-secondary/75 hover:border-primary/40 hover:text-foreground text-foreground/80 dark:border-border/60 dark:bg-secondary/50 px-2.5 py-0.5 text-[11px] font-semibold cursor-pointer transition-all"
                        title={
                          allAllowedChecked
                            ? (lang === "bn" ? "শুধু আরবি ও মূল বাংলা অনুবাদ দেখুন" : "Show only Arabic & core translation")
                            : (lang === "bn" ? "অনুমোদিত সব তথ্য একসাথে চালু করুন" : "Check all allowed layers")
                        }
                      >
                        <span>
                          {allAllowedChecked
                            ? (lang === "bn" ? "শুধু মূল পাঠ" : "Clean Read")
                            : (lang === "bn" ? "সব চালু" : "Check All")}
                        </span>
                      </button>
                      <Link
                        to="/settings"
                        className="inline-flex items-center gap-1 rounded-full border border-border/60 bg-background/70 hover:border-primary/40 px-2 py-0.5 text-[11px] font-medium text-muted-foreground hover:text-primary transition-colors"
                        title={lang === "bn" ? "বিস্তারিত ডিসপ্লে সেটিংস" : "Full display settings"}
                      >
                        <span>{lang === "bn" ? "সেটিংস" : "Settings"}</span>
                        <ExternalLink className="size-2.5" />
                      </Link>
                    </>
                  ) : (
                    <button
                      type="button"
                      onClick={() => setShowAllHeroLayers((prev) => !prev)}
                      aria-expanded={showAllHeroLayers}
                      className={`inline-flex items-center gap-1 rounded-full border px-2.5 py-0.5 text-[11px] sm:text-xs font-semibold cursor-pointer transition-all ${
                        showAllHeroLayers
                          ? "border-primary/50 bg-primary/15 text-primary shadow-2xs"
                          : "border-[#c4aa82]/45 bg-secondary/75 text-foreground/85 hover:border-primary/40 hover:text-foreground dark:border-border/60 dark:bg-secondary/50"
                      }`}
                    >
                      <span>
                        {lang === "bn"
                          ? `আরো (${formatNumber(activeExtraCount, lang)}/${formatNumber(drawerHeroLayers.length, lang)})`
                          : `More (${activeExtraCount}/${drawerHeroLayers.length})`}
                      </span>
                      <ChevronDown
                        className={`size-3 transition-transform duration-200 ${
                          showAllHeroLayers ? "rotate-180" : ""
                        }`}
                      />
                    </button>
                  )}
                </div>

                {!showInlineOnly && showAllHeroLayers && drawerHeroLayers.length > 0 && (
                  <div className="rounded-xl border border-[#c4aa82]/35 dark:border-border/60 bg-background/70 dark:bg-background/40 backdrop-blur-xs p-2.5 sm:p-3 text-left space-y-2.5">
                    <div className="flex flex-wrap items-center justify-between gap-2 pb-1.5 border-b border-[#c4aa82]/25 dark:border-border/40">
                      <span className="text-[11px] font-medium text-muted-foreground">
                        {lang === "bn"
                          ? `সক্রিয় তথ্য: ${formatNumber(activeTotalCount, lang)} / ${formatNumber(allowedHeroLayers.length, lang)} টি`
                          : `Showing ${activeTotalCount} of ${allowedHeroLayers.length} layers`}
                      </span>

                      <div className="flex flex-wrap items-center gap-1.5">
                        <button
                          type="button"
                          onClick={() => applyHeroPreset("all")}
                          className="rounded-md border border-[#0f5c4d]/30 bg-[#0f5c4d]/10 hover:bg-[#0f5c4d]/20 text-[#0f5c4d] dark:border-primary/35 dark:bg-primary/15 dark:text-primary px-2 py-0.5 text-[10px] sm:text-[11px] font-semibold cursor-pointer transition-colors"
                        >
                          {lang === "bn" ? "সব চালু" : "Check All"}
                        </button>
                        <button
                          type="button"
                          onClick={() => applyHeroPreset("clean")}
                          className="rounded-md border border-[#c4aa82]/45 bg-secondary/70 hover:bg-secondary text-foreground/85 dark:border-border/60 px-2 py-0.5 text-[10px] sm:text-[11px] font-medium cursor-pointer transition-colors"
                        >
                          {lang === "bn" ? "শুধু মূল পাঠ" : "Clean Read"}
                        </button>
                        <Link
                          to="/settings"
                          className="inline-flex items-center gap-1 rounded-md border border-border/60 bg-background/80 hover:border-primary/40 px-2 py-0.5 text-[10px] sm:text-[11px] font-medium text-muted-foreground hover:text-primary transition-colors"
                        >
                          <span>{lang === "bn" ? "সেটিংস" : "Settings"}</span>
                          <ExternalLink className="size-2.5" />
                        </Link>
                      </div>
                    </div>

                    {HERO_EXTRA_GROUPS.map((group) => {
                      const items = drawerHeroLayers.filter((opt) => opt.group === group.id);
                      if (items.length === 0) return null;
                      return (
                        <div key={group.id} className="space-y-1.5">
                          <div className="text-[10px] font-bold uppercase tracking-wider text-muted-foreground/85">
                            {lang === "bn" ? group.bn : group.en}
                          </div>
                          <div className="flex flex-wrap gap-1.5">
                            {items.map((opt) => (
                              <HeroLayerCheckbox
                                key={opt.key}
                                label={lang === "bn" ? opt.bn : opt.en}
                                checked={Boolean(prefs[opt.key])}
                                onToggle={() => updatePref(opt.key, !prefs[opt.key])}
                              />
                            ))}
                          </div>
                        </div>
                      );
                    })}
                  </div>
                )}
              </div>
            );
          })()}
        </div>
      </header>

      {/* ২. পূর্ববর্তী ও পরবর্তী সূরা নেভিগেশন কার্ড (Header Surah Indicator Box) */}
      <nav
        aria-label={lang === "bn" ? "সূরা নেভিগেশন" : "Surah Navigation"}
        className="grid grid-cols-1 sm:grid-cols-2 gap-3"
      >
        {surahId > 1 ? (
          <Link
            to="/surah/$id"
            params={{ id: String(surahId - 1) }}
            className="group flex items-center justify-start gap-3 p-3.5 rounded-2xl border border-[#c4aa82]/40 dark:border-border/80 bg-card/90 hover:bg-card hover:border-primary/50 text-left transition-all shadow-2xs cursor-pointer backdrop-blur-xs"
          >
            <div className="size-8 rounded-xl bg-primary/10 flex items-center justify-center shrink-0 group-hover:bg-primary/20 transition-colors">
              <ChevronLeft className="size-5 text-primary transition-transform group-hover:-translate-x-0.5" />
            </div>
            <div className="min-w-0">
              <p className="text-[11px] text-muted-foreground font-medium">
                {lang === "bn" ? "পূর্ববর্তী সূরা" : "Previous Surah"}
              </p>
              <h3 className="text-sm font-bold text-foreground group-hover:text-primary transition-colors truncate font-serif">
                {formatNumber(surahId - 1, lang)}. {lang === "bn" ? (SURAH_META_MAP[surahId - 1]?.name_bn || `সূরা ${surahId - 1}`) : (SURAH_META_MAP[surahId - 1]?.name_ar || `Surah ${surahId - 1}`)}
              </h3>
            </div>
          </Link>
        ) : (
          <div className="hidden sm:block" />
        )}

        {surahId < 114 ? (
          <Link
            to="/surah/$id"
            params={{ id: String(surahId + 1) }}
            className="group flex items-center justify-end gap-3 p-3.5 rounded-2xl border border-[#c4aa82]/40 dark:border-border/80 bg-card/90 hover:bg-card hover:border-primary/50 text-right transition-all shadow-2xs cursor-pointer backdrop-blur-xs"
          >
            <div className="min-w-0 text-right">
              <p className="text-[11px] text-muted-foreground font-medium">
                {lang === "bn" ? "পরবর্তী সূরা" : "Next Surah"}
              </p>
              <h3 className="text-sm font-bold text-foreground group-hover:text-primary transition-colors truncate font-serif">
                {formatNumber(surahId + 1, lang)}. {lang === "bn" ? (SURAH_META_MAP[surahId + 1]?.name_bn || `সূরা ${surahId + 1}`) : (SURAH_META_MAP[surahId + 1]?.name_ar || `Surah ${surahId + 1}`)}
              </h3>
            </div>
            <div className="size-8 rounded-xl bg-primary/10 flex items-center justify-center shrink-0 group-hover:bg-primary/20 transition-colors">
              <ChevronRight className="size-5 text-primary transition-transform group-hover:translate-x-0.5" />
            </div>
          </Link>
        ) : (
          <div className="hidden sm:block" />
        )}
      </nav>

      {/* ৩. ফ্লোটিং স্টিকি হেডার (হেডারের নিচে মোবাইল ও ডেস্কটপ উভয় ভিউতে স্টিকি) */}
      <div
        id="surah-sticky-toolbar"
        ref={stickyToolbarRef}
        className="sticky top-[102px] lg:top-16 z-40 bg-card/95 backdrop-blur-md border border-[#c4aa82]/40 dark:border-border/80 rounded-2xl p-2 sm:px-4 sm:py-2.5 shadow-md transition-all overflow-hidden"
      >
        <div className="flex flex-col">
          
          {/* হেডারের শীর্ষ অংশ (সুরা পরিচিতি + আয়াত জাম্প সার্চ + নেভিগেশন) */}
          <div className="flex flex-wrap items-center justify-between gap-2 min-w-0">
            <div className="flex items-center gap-2 min-w-0 flex-1">
              <span className="inline-flex items-center justify-center min-w-6 h-6 px-1.5 rounded-md bg-muted font-bold text-xs text-foreground shrink-0">
                {formatNumber(surahId, lang)}
              </span>
              <div className="leading-tight min-w-0">
                <h1 className="text-sm font-semibold text-foreground flex items-center gap-1 truncate">
                  <span className="truncate">{meta.name_bn}</span>
                  <span className="arabic text-xs text-muted-foreground font-normal hidden sm:inline shrink-0">
                    ({meta.name_ar})
                  </span>
                </h1>
                <p className="text-[10px] text-muted-foreground truncate">
                  {meta.type} · আয়াত {formatNumber(meta.total, lang)}
                </p>
              </div>
            </div>

            <div className="flex items-center gap-1 shrink-0 ml-auto">
              <AyahJumpSearchForm
                surahId={surahId}
                totalAyahs={meta.total}
                onNavigate={handleNavigate}
                onScrollToAyah={scrollToAyah}
              />

              {/* পূর্ববর্তী ও পরবর্তী সূরা টগল বাটন (মোবাইল ও ডেস্কটপ উভয় ভিউতে সর্বদা দৃশ্যমান) */}
              <div className="flex items-center gap-0.5 sm:gap-1 shrink-0">
                <Button
                  asChild={surahId > 1}
                  variant="outline"
                  size="sm"
                  disabled={surahId <= 1}
                  className={`h-7 w-7 p-0 text-xs transition-colors shrink-0 ${
                    surahId <= 1 ? "opacity-30 pointer-events-none" : "hover:bg-muted cursor-pointer"
                  }`}
                  title={
                    surahId > 1
                      ? lang === "bn"
                        ? `পূর্ববর্তী সূরা: ${SURAH_META_MAP[surahId - 1]?.name_bn || surahId - 1}`
                        : `Previous Surah: ${SURAH_META_MAP[surahId - 1]?.name_ar || surahId - 1}`
                      : lang === "bn" ? "এটি প্রথম সূরা" : "First Surah"
                  }
                >
                  {surahId > 1 ? (
                    <Link to="/surah/$id" params={{ id: String(surahId - 1) }}>
                      <ChevronLeft className="size-3.5" />
                    </Link>
                  ) : (
                    <span><ChevronLeft className="size-3.5" /></span>
                  )}
                </Button>

                <Button
                  asChild={surahId < 114}
                  variant="outline"
                  size="sm"
                  disabled={surahId >= 114}
                  className={`h-7 w-7 p-0 text-xs transition-colors shrink-0 ${
                    surahId >= 114 ? "opacity-30 pointer-events-none" : "hover:bg-muted cursor-pointer"
                  }`}
                  title={
                    surahId < 114
                      ? lang === "bn"
                        ? `পরবর্তী সূরা: ${SURAH_META_MAP[surahId + 1]?.name_bn || surahId + 1}`
                        : `Next Surah: ${SURAH_META_MAP[surahId + 1]?.name_ar || surahId + 1}`
                      : lang === "bn" ? "এটি শেষ সূরা" : "Last Surah"
                  }
                >
                  {surahId < 114 ? (
                    <Link to="/surah/$id" params={{ id: String(surahId + 1) }}>
                      <ChevronRight className="size-3.5" />
                    </Link>
                  ) : (
                    <span><ChevronRight className="size-3.5" /></span>
                  )}
                </Button>
              </div>
            </div>
          </div>

          {/* বাটনের অংশ (পড়ার সময় নিচে নামলে স্মুথলি হাইড হয়, ওপরে উঠলে পুনরায় দৃশ্যমান হয়) */}
          <div
            id="surah-sticky-actions"
            aria-hidden={toolbarActionsHidden}
            className={`grid transition-[grid-template-rows,opacity] duration-250 ease-out ${
              toolbarActionsHidden
                ? "grid-rows-[0fr] opacity-0 pointer-events-none"
                : "grid-rows-[1fr] opacity-100"
            }`}
          >
            <div className="overflow-hidden min-h-0">
              <div className="flex flex-wrap items-center gap-1 sm:gap-1.5 mt-2 pt-2 border-t border-border/30">
            {isAudioRestrictedForVisitor ? (
              <div
                onClick={() => {
                  toast.info(
                    lang === "bn"
                      ? "এই সুরার অডিও প্লেব্যাক বর্তমানে অ্যাডমিন কর্তৃক সাময়িকভাবে স্থগিত রাখা হয়েছে।"
                      : "Audio playback for this surah is currently restricted by administration."
                  );
                }}
                className="inline-flex items-center gap-1.5 text-[11px] font-semibold text-amber-600 dark:text-amber-400 bg-amber-500/10 border border-amber-500/30 px-2.5 py-1 rounded-lg shrink-0 cursor-pointer shadow-2xs select-none"
                title="এই সুরার অডিও প্লেব্যাক বর্তমানে স্থগিত"
              >
                <Lock className="size-3 text-amber-500 shrink-0" />
                <span>{lang === "bn" ? "অডিও স্থগিত" : "Audio Restricted"}</span>
              </div>
            ) : (
              <>
                {/* শব্দার্থ মোড সিলেক্টর (Word-by-Word Mode Dropdown) */}
                {showWordByWord && (
                  <div className="relative inline-flex items-center shrink-0">
                    <select
                      value={prefs.wordByWordMode || "conventional"}
                      onChange={(e) => updatePref("wordByWordMode", e.target.value as any)}
                      className="h-7 max-w-[126px] sm:max-w-none px-1.5 sm:px-2 rounded-lg border border-border/70 bg-background text-[10.5px] sm:text-[11px] font-semibold text-foreground focus:outline-none focus:ring-1 focus:ring-primary cursor-pointer shadow-2xs truncate"
                      title={lang === "bn" ? "শব্দে শব্দে অর্থ প্রদর্শনের মোড (প্রচলিত / কুরআন অন্বেষা / বিজ্ঞানভিত্তিক)" : "Word-by-Word Mode (Conventional / Qur'an Explorer / Scientific)"}
                    >
                      <option value="conventional">📜 শব্দার্থ: প্রচলিত</option>
                      <option value="modern">🔍 শব্দার্থ: কুরআন অন্বেষা</option>
                      <option value="scientific">⚛️ শব্দার্থ: বিজ্ঞানভিত্তিক</option>
                    </select>
                  </div>
                )}

                {/* অডিও সেটিংস ও মোড সিলেক্টর বাটন */}
                <Button
                  size="sm"
                  variant="outline"
                  onClick={() => setAudioSettingsOpen(true)}
                  className={`h-7 px-1.5 sm:px-2 text-[10.5px] sm:text-[11px] font-medium transition-all shrink-0 flex items-center gap-1 cursor-pointer ${
                    prefs.audioPlaybackMode !== "arabic_only"
                      ? "bg-primary/15 text-primary border-primary/50 shadow-2xs font-semibold"
                      : "text-muted-foreground hover:text-foreground"
                  }`}
                  title="অডিও প্লেব্যাক মোড ও অনুবাদের ভয়েস সেটিংস"
                >
                  <Headphones className="size-3 sm:size-3.5 text-primary shrink-0" />
                  <span>
                    {prefs.audioPlaybackMode === "arabic_only"
                      ? "শুধু আরবী"
                      : prefs.audioPlaybackMode === "arabic_and_translation"
                      ? "আরবী + অনুবাদ"
                      : "অনুবাদ শুধু"}
                  </span>
                  <ChevronDown className="size-3 text-muted-foreground opacity-70 shrink-0" />
                </Button>

                {/* অ্যাডমিন মোড নোটিশ ব্যাজ (যখন ভিজিটরদের জন্য অডিও বন্ধ কিন্তু এডমিন শুনতে পাচ্ছেন) */}
                {isAdmin && !isSurahAudioAllowed(surahId, false) && (
                  <span
                    className="hidden lg:inline-flex items-center gap-1 text-[10px] font-bold text-amber-600 dark:text-amber-400 bg-amber-500/10 border border-amber-500/30 px-2 py-0.5 rounded-full shrink-0 select-none"
                    title="ভিজিটরদের জন্য এই সুরার অডিও বন্ধ রয়েছে, তবে এডমিন হিসেবে আপনি শুনতে পারছেন"
                  >
                    <ShieldCheck className="size-3 text-amber-500" />
                    <span>{lang === "bn" ? "এডমিন প্রিভিউ (ভিজিটরদের অডিও বন্ধ)" : "Admin Preview (Audio Hidden)"}</span>
                  </span>
                )}

                {/* অ্যাক্টিভ ফেজ ব্যাজ (যখন অডিও চলমান থাকে) */}
                {isSurahPlaying && (
                  <span className="hidden md:inline-flex items-center gap-1 text-[10px] font-semibold text-primary bg-primary/10 border border-primary/20 px-2 py-0.5 rounded-full animate-pulse shrink-0 select-none">
                    {isPlayingFullSurah ? (
                      <>
                        <Volume2 className="size-2.5" />
                        <span>MP3 (আয়াত {formatNumber(playingAyah || 1, lang)})...</span>
                      </>
                    ) : playingPhase === "translation" ? (
                      <>
                        <Mic className="size-2.5" />
                        <span>অনুবাদ পাঠ...</span>
                      </>
                    ) : (
                      <>
                        <Volume2 className="size-2.5" />
                        <span>আরবী তিলাওয়াত...</span>
                      </>
                    )}
                  </span>
                )}

                <Button
                  size="sm"
                  variant={isSurahPlaying ? "default" : "outline"}
                  onClick={handleToggleSurahPlay}
                  className={`h-7 px-1.5 sm:px-2.5 text-[10.5px] sm:text-[11px] font-medium transition-all shrink-0 ${
                    isSurahPlaying ? "bg-primary text-primary-foreground shadow-xs animate-pulse" : ""
                  }`}
                  title={isSurahPlaying ? "তেলাওয়াত বন্ধ করুন" : "সম্পূর্ণ সুরা একনাগাড়ে শুনুন"}
                >
                  {isSurahPlaying ? (
                    <>
                      <Pause className="size-3 sm:size-3.5 mr-1 fill-current shrink-0" />
                      <span>{`আয়াত ${formatNumber(playingAyah || 1, lang)}`}</span>
                    </>
                  ) : (
                    <>
                      <Play className="size-3 sm:size-3.5 mr-1 fill-current text-primary shrink-0" />
                      <span>শুনুন</span>
                    </>
                  )}
                </Button>
              </>
            )}

            <Button
              size="sm"
              variant="outline"
              onClick={() => {
                const nextState = !isLoopingSurah;
                setIsLoopingSurah(nextState);
                if (nextState) {
                  toast.success(lang === "bn" ? "লুপ মোড চালু হয়েছে (সুরা বারবার বাজবে)" : "Loop mode enabled");
                } else {
                  toast.info(lang === "bn" ? "লুপ মোড বন্ধ করা হয়েছে" : "Loop mode disabled");
                }
              }}
              className={`h-7 w-7 sm:w-auto px-0 sm:px-2 text-[11px] font-medium transition-all shrink-0 ${
                isLoopingSurah
                  ? "bg-primary/15 text-primary border-primary/50 shadow-2xs font-semibold"
                  : "text-muted-foreground hover:text-foreground"
              }`}
              title={isLoopingSurah ? "লুপ বন্ধ করুন" : "সুরাটি শেষ হলে আবার শুরু থেকে বাজান (লুপ)"}
            >
              <Repeat className={`size-3.5 ${isLoopingSurah ? "text-primary stroke-[2.5]" : ""}`} />
            </Button>

            {/* ১-ক্লিক ক্লাউড সিঙ্ক (Sync Now) বাটন */}
            <Button
              size="sm"
              variant="outline"
              disabled={isSyncingCloud}
              onClick={handleSyncFromCloud}
              className="h-7 px-1.5 sm:px-2 text-[10.5px] sm:text-[11px] font-medium transition-all shrink-0 cursor-pointer text-muted-foreground hover:text-foreground hover:border-primary/40"
              title={lang === "bn" ? "ক্লাউড থেকে এই সুরার সর্বশেষ অনুবাদ ও মেটাডাটা রিফ্রেশ করুন" : "Sync latest translations for this surah from cloud"}
            >
              <RefreshCw className={`size-3 sm:size-3.5 ${isSyncingCloud ? "animate-spin text-primary" : "text-primary"}`} />
              <span className="ml-1 font-medium">{lang === "bn" ? "সিঙ্ক" : "Sync"}</span>
            </Button>

            {/* লাইভ সারি কলাপ্স / এক্সপ্যান্ড বাটন */}
            <Button
              size="sm"
              variant="outline"
              onClick={isAnyRowCollapsed ? handleExpandAllRows : handleCollapseAllRows}
              className={`h-7 px-1.5 sm:px-2 text-[10.5px] sm:text-[11px] font-medium transition-all shrink-0 cursor-pointer flex items-center gap-1 ${
                isAnyRowCollapsed
                  ? "bg-primary/10 text-primary border-primary/40 font-semibold"
                  : "text-muted-foreground hover:text-foreground hover:border-primary/40"
              }`}
              title={
                isAnyRowCollapsed
                  ? (lang === "bn" ? "সুরার সকল গুটিয়ে রাখা সারি এক ক্লিকে খুলুন" : "Expand all collapsed rows")
                  : (lang === "bn" ? "স্ক্রল কমাতে সুরার সকল সারি এক ক্লিকে গুটিয়ে নিন" : "Collapse all rows to minimize scrolling")
              }
            >
              {isAnyRowCollapsed ? (
                <>
                  <UnfoldVertical className="size-3 sm:size-3.5 text-primary" />
                  <span className="sm:hidden">{lang === "bn" ? "খুলুন" : "Expand"}</span>
                  <span className="hidden sm:inline">{lang === "bn" ? "সব খুলুন" : "Expand All"}</span>
                </>
              ) : (
                <>
                  <FoldVertical className="size-3 sm:size-3.5" />
                  <span className="sm:hidden">{lang === "bn" ? "গুটিয়ে" : "Collapse"}</span>
                  <span className="hidden sm:inline">{lang === "bn" ? "সব গুটিয়ে নিন" : "Collapse All"}</span>
                </>
              )}
            </Button>

            {/* সুরা / আয়াত শেয়ার বাটন */}
            <Button
              size="sm"
              variant="outline"
              onClick={() => handleShareAyah(1)}
              className="h-7 px-1.5 sm:px-2 text-[10.5px] sm:text-[11px] font-medium transition-all shrink-0 cursor-pointer text-muted-foreground hover:text-foreground hover:border-primary/40 flex items-center gap-1"
              title={lang === "bn" ? "আয়াত বা সম্পূর্ণ সুরা শেয়ার করুন" : "Share Ayahs or Surah"}
            >
              <Share2 className="size-3 sm:size-3.5 text-primary" />
              <span>{lang === "bn" ? "শেয়ার" : "Share"}</span>
            </Button>

            <Button
              size="sm"
              variant="outline"
              disabled={downloadingSurahAudio || isAudioDownloaded}
              onClick={handleDownloadThisSurahAudio}
              className="h-7 px-1.5 sm:px-2 text-[10.5px] sm:text-[11px] font-medium inline-flex items-center shrink-0"
              title={isAudioDownloaded ? "এই সুরার অডিও অফলাইনে সংরক্ষিত আছে" : "ওয়েব প্লেয়ারের জন্য সম্পূর্ণ সুরার অডিও ক্যাশ করুন"}
            >
              {downloadingSurahAudio ? (
                <>
                  <Loader2 className="size-3 mr-1 animate-spin text-primary" />
                  <span>{audioProgress}%</span>
                </>
              ) : isAudioDownloaded ? (
                <>
                  <Check className="size-3 mr-1 text-emerald-500" />
                  <span>ক্যাশড</span>
                </>
              ) : (
                <>
                  <CheckCircle2 className="size-3 mr-1 text-primary" />
                  <span>ক্যাশ</span>
                </>
              )}
            </Button>

            <Button
              size="sm"
              variant={isPlayingFullSurah ? "default" : "outline"}
              onClick={(e) => {
                if (isPlayingFullSurah) {
                  if (audioRef.current) audioRef.current.pause();
                  setIsPlayingFullSurah(false);
                  setPlayingAyah(null);
                  setPlayingPhase(null);
                } else if (isFullSurahMp3Saved && !e.shiftKey && !e.altKey) {
                  playFullSurahOfflineAudio();
                } else {
                  playFullSurahOfflineAudio();
                  handleDownloadFullSurahMp3ToDevice();
                }
              }}
              className={`h-7 px-1.5 sm:px-2 text-[10.5px] sm:text-[11px] font-medium shrink-0 transition-all cursor-pointer ${
                isPlayingFullSurah
                  ? "bg-primary text-primary-foreground animate-pulse shadow-xs"
                  : isFullSurahMp3Saved
                  ? "bg-emerald-500/10 hover:bg-emerald-500/20 text-emerald-600 dark:text-emerald-400 border-emerald-500/30 font-semibold"
                  : "bg-primary/5 hover:bg-primary/15 text-primary border-primary/30"
              }`}
              title={
                isPlayingFullSurah
                  ? "MP3 বন্ধ করুন"
                  : isFullSurahMp3Saved
                  ? `সুরা ${meta.name_bn}-এর সংরক্ষিত অফলাইন MP3 শুনুন`
                  : `সুরা ${meta.name_bn}-এর MP3 শুনুন এবং অফলাইনে সেভ করুন`
              }
            >
              {isPlayingFullSurah ? (
                <Pause className="size-3 mr-1 fill-current shrink-0" />
              ) : downloadingFullMp3 ? (
                <Loader2 className="size-3 mr-1 animate-spin text-primary" />
              ) : isFullSurahMp3Saved ? (
                <Check className="size-3 mr-1 text-emerald-500" />
              ) : (
                <FileAudio className="size-3 mr-1" />
              )}
              <span>{isPlayingFullSurah ? "থামান" : "MP3"}</span>
            </Button>

            {isAdmin && (
              <Button
                size="sm"
                variant="outline"
                onClick={() => {
                  const next = !adminVisitorPreviewMode;
                  setAdminVisitorPreviewMode(next);
                  toast.info(
                    next
                      ? (lang === "bn" ? "ভিজিটর প্রিভিউ মোড চালু: সাধারণ ভিজিটররা যেভাবে সাইট দেখে তা প্রদর্শিত হচ্ছে।" : "Visitor Preview Mode: Viewing page exactly as public visitors see it.")
                      : (lang === "bn" ? "এডমিন ভিউ চালু: আপনার সম্পূর্ণ ব্যক্তিগত পড়ার ভিউ ও কন্ট্রোল ফিরে এসেছে।" : "Admin View: Full admin controls and personal view restored.")
                  );
                }}
                className={`h-7 px-2 text-[11px] font-semibold shrink-0 rounded-lg border transition-all cursor-pointer ${
                  adminVisitorPreviewMode
                    ? "bg-amber-500/15 text-amber-600 dark:text-amber-400 border-amber-500/40 shadow-xs"
                    : "bg-muted/60 text-muted-foreground hover:text-foreground border-border/60"
                }`}
                title={lang === "bn" ? "ভিজিটররা কীভাবে পেজটি দেখছে তা পরীক্ষা করতে ক্লিক করুন" : "Toggle visitor preview mode"}
              >
                {adminVisitorPreviewMode ? (
                  <>
                    <EyeOff className="size-3.5 mr-1 text-amber-500 shrink-0" />
                    <span>{lang === "bn" ? "ভিজিটর ভিউ" : "Visitor Mode"}</span>
                  </>
                ) : (
                  <>
                    <Eye className="size-3.5 mr-1 text-primary shrink-0" />
                    <span>{lang === "bn" ? "ভিজিটরদের মতো দেখুন" : "View as Visitor"}</span>
                  </>
                )}
              </Button>
            )}
              </div>
            </div>
          </div>
        </div>
      </div>



      {/* ইনস্ট্যান্ট ফার্স্ট ভিউপোর্ট (৬-৭ ইঞ্চি) আয়াত স্কেলিটন - ডাটা ফেচিংয়ের ২০-৩০ms সময়েও কোনো লেআউট জাম্প ছাড়া তাৎক্ষণিক প্রদর্শন */}
      {!currentSurahData && (initQuery.isLoading || surahQuery.isLoading) && (
        <div className="space-y-6 animate-pulse">
          {[1, 2, 3].map((num) => (
            <div
              key={num}
              className="rounded-2xl border border-border/60 bg-card p-4 sm:p-5 space-y-4 shadow-sm"
            >
              <div className="flex items-center justify-between border-b border-border/40 pb-3">
                <div className="h-6 w-14 bg-muted/60 rounded-md" />
                <div className="flex gap-2">
                  <div className="size-7 bg-muted/40 rounded-lg" />
                  <div className="size-7 bg-muted/40 rounded-lg" />
                </div>
              </div>
              <div className="flex justify-end py-2">
                <div className="h-8 w-3/4 sm:w-2/3 bg-muted/70 rounded-xl" />
              </div>
              <div className="space-y-2 pt-1">
                <div className="h-4 w-full bg-muted/50 rounded" />
                <div className="h-4 w-4/5 bg-muted/40 rounded" />
              </div>
            </div>
          ))}
        </div>
      )}

      {/* আয়াতসমূহ (প্রগ্রেসিভ ব্যাচ রেন্ডারিং) */}
      <div className="space-y-6">
        {displayedAyahs.map((ayah) => {
          const isEditing = editingAyah === ayah.ayah;
          const isBookmarked = isAyahBookmarked(ayah.ayah);
          const isPlaying = playingAyah === ayah.ayah;
          const isAyahAudioSaved = cachedAyahs.has(ayah.ayah);
          const isThisAyahDownloading = Boolean(downloadingAyahsMap[ayah.ayah]);
          const noteContent = ayahNotes[ayah.ayah];
          const hasNote = Boolean(noteContent && noteContent.trim().length > 0);

          return (
            <AyahCard
              key={ayah.ayah}
              ayah={ayah}
              surahId={surahId}
              isPlaying={isPlaying}
              playingPhase={playingPhase}
              isAudioRestrictedForVisitor={isAudioRestrictedForVisitor}
              isMetaDataPublic={isLayerAllowed("showMetaData", false)}
              isSahihPublic={isLayerAllowed("showSahih", false)}
              isBookmarked={isBookmarked}
              isAyahAudioSaved={isAyahAudioSaved}
              isThisAyahDownloading={isThisAyahDownloading}
              hasNote={hasNote}
              noteContent={noteContent}
              isEditing={isEditing}
              isSaving={isSavingAyah && editingAyah === ayah.ayah}
              isAdmin={isAdmin}
              lang={lang}
              showArabic={showArabic}
              showWordByWord={showWordByWord}
              wordByWordMode={prefs.wordByWordMode}
              showTransliteration={showTransliteration}
              showConventionalBn={showConventionalBn}
              showConventionalEn={showConventionalEn}
              showSahih={showSahih}
              showPickthall={showPickthall}
              showYusufAli={showYusufAli}
              showShakir={showShakir}
              showSarwar={showSarwar}
              showMohsinKhan={showMohsinKhan}
              showArberry={showArberry}
              showModernBn={showModernBn}
              showModernEn={showModernEn}
              showScientificBn={showScientificBn}
              showScientificEn={showScientificEn}
              showLexicon={showLexicon}
              showLexiconModern={showLexiconModern}
              showLexiconScientific={showLexiconScientific}
              showMetaData={showMetaData}
              arabicFontSize={arabicFontSize}
              translationFontSize={translationFontSize}
              editForm={editForm}
              setEditForm={setEditForm}
              onPlayAyah={handlePlayAyah}
              onToggleBookmark={handleToggleBookmark}
              onToggleAyahAudioDownload={handleToggleAyahAudioDownload}
              onCopyAyah={handleCopyAyah}
              onShareAyah={handleShareAyah}
              onOpenPhotocard={setPhotoCardAyah}
              onEmbedAyah={handleOpenEmbed}
              onOpenNote={handleOpenNote}
              onDeleteNote={handleDeleteNote}
              onStartEdit={handleStartEdit}
              onSaveEdit={handleSaveEdit}
              onCancelEdit={handleCancelEdit}
              onSelectWord={setSelectedWordInfo}
              onPlayWord={handlePlayWord}
              activeWordPos={isPlaying ? activeWordPos : null}
              speakingWordPos={speakingWord && speakingWord.ayah === ayah.ayah ? speakingWord.pos : null}
              collapsedRows={collapsedRows}
              onToggleCollapseRow={handleToggleCollapseRow}
            />
          );
        })}
      </div>

      {/* স্ক্রল সেনটিনেল (স্ক্রল ডাউন করার সাথে সাথে পরবর্তী ব্যাচ স্বয়ংক্রিয়ভাবে আনফোল্ড করার জন্য) */}
      <div ref={sentinelRef} className="h-4 w-full pointer-events-none" />

      {/* ব্যাকগ্রাউন্ড ফুল ডাটা লোডিং প্রোগ্রেস / ইনফরমেশন */}
      {currentSurahData && displayedAyahs.length < meta.total && (
        <div className="py-6 flex flex-col items-center justify-center gap-2 text-center text-sm text-muted-foreground">
          {!isFullDataLoaded && surahQuery.isLoading ? (
            <div className="flex items-center gap-2 text-primary/80 animate-pulse text-xs sm:text-sm">
              <Loader2 className="size-4 animate-spin" />
              <span>{lang === "bn" ? "পরবর্তী আয়াতসমূহ প্রস্তুত হচ্ছে..." : "Preparing next verses..."}</span>
            </div>
          ) : displayedAyahs.length < (currentSurahData?.ayahs?.length || meta.total) ? (
            <Button
              variant="outline"
              size="sm"
              onClick={() => setVisibleCount((prev) => Math.min(prev + 20, meta.total))}
              className="rounded-full text-xs"
            >
              {lang === "bn" ? "আরো আয়াত দেখুন" : "Load more verses"}
            </Button>
          ) : null}
        </div>
      )}

      {/* ⚖️ ৪:৮২ ফিল্টার টেস্ট (লজিক্যাল ও টার্মিনোলজিক্যাল কনসিস্টেন্সি) সেকশন */}
      {(() => {
        const hasConsistencyData = Boolean(surahConsistency?.content_bn?.trim() || surahConsistency?.content_en?.trim());
        return (
          <div
            style={{ display: (showLogicalConsistency && (hasConsistencyData || isAdmin)) ? "block" : "none" }}
            className="rounded-2xl border border-border/60 bg-muted/20 p-4 sm:p-5 space-y-2.5 transition-colors hover:border-border/80"
          >
            <div className="flex items-center justify-between gap-2 border-b border-border/30 pb-2.5">
              <div className="flex items-center gap-2 min-w-0">
                <Scale className="size-4 text-primary shrink-0" />
                <div className="min-w-0 flex flex-wrap items-baseline gap-x-2">
                  <span className="text-xs sm:text-sm font-semibold text-foreground">
                    {lang === "bn"
                      ? (surahConsistency?.title_bn || "৪:৮২ ফিল্টার টেস্ট (লজিক্যাল ও টার্মিনোলজিক্যাল কনসিস্টেন্সি)")
                      : (surahConsistency?.title_en || "Verse 4:82 Filter Test (Logical & Terminological Consistency)")}
                  </span>
                  <span className="text-[11px] text-muted-foreground hidden sm:inline">
                    {lang === "bn"
                      ? "— কুরআনের সার্বজনীন ইনফরমেশন আর্কিটেকচার ও বৈজ্ঞানিক সামঞ্জস্য বিশ্লেষণ"
                      : "— Internal non-contradiction & universal systemic harmony analysis"}
                  </span>
                </div>
              </div>

              {isAdmin && (
                <Button
                  size="sm"
                  variant="ghost"
                  onClick={() => {
                    setEditConsistencyTitleBn(surahConsistency?.title_bn || "৪:৮২ ফিল্টার টেস্ট (লজিক্যাল ও টার্মিনোলজিক্যাল কনসিস্টেন্সি)");
                    setEditConsistencyBn(surahConsistency?.content_bn || "");
                    setEditConsistencyEn(surahConsistency?.content_en || "");
                    setConsistencyEditDialogOpen(true);
                  }}
                  className="h-6 px-2 text-[10px] font-bold text-emerald-600 dark:text-emerald-400 bg-emerald-500/10 hover:bg-emerald-500/20 border border-emerald-500/30 rounded-md cursor-pointer shrink-0"
                >
                  <Edit3 className="size-3 mr-1" />
                  <span>{lang === "bn" ? "ফিল্টার টেস্ট এডিট" : "Edit Filter Test"}</span>
                </Button>
              )}
            </div>

            {hasConsistencyData ? (
              <div className="pt-1">
                <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed font-normal whitespace-pre-line">
                  {lang === "bn" ? (surahConsistency?.content_bn || surahConsistency?.content_en) : (surahConsistency?.content_en || surahConsistency?.content_bn)}
                </p>
              </div>
            ) : isAdmin ? (
              <div className="p-3 text-center text-xs text-muted-foreground/70">
                {lang === "bn"
                  ? "এই সুরার ৪:৮২ ফিল্টার টেস্ট গবেষণা কাজ চলমান রয়েছে..."
                  : "Verse 4:82 Filter Test research is currently under development for this Surah..."}
              </div>
            ) : null}
          </div>
        );
      })()}

      {/* 🧠 বিজ্ঞানভিত্তিক সমাপনী বক্তব্য (Scientific Concluding Statement) সেকশন */}
      {(() => {
        const hasConcludingData = Boolean(surahConsistency?.concluding_statement_bn?.trim() || surahConsistency?.concluding_statement_en?.trim());
        return (
          <div
            style={{ display: (showLogicalConsistency && (hasConcludingData || isAdmin)) ? "block" : "none" }}
            className="rounded-2xl border border-emerald-500/30 bg-emerald-500/5 p-4 sm:p-5 space-y-2.5 transition-colors hover:border-emerald-500/50"
          >
            <div className="flex items-center justify-between gap-2 border-b border-border/30 pb-2.5">
              <div className="flex items-center gap-2 min-w-0">
                <Microscope className="size-4 text-emerald-600 dark:text-emerald-400 shrink-0" />
                <div className="min-w-0 flex flex-wrap items-baseline gap-x-2">
                  <span className="text-xs sm:text-sm font-semibold text-foreground">
                    {lang === "bn"
                      ? (surahConsistency?.concluding_title_bn || "বিজ্ঞানভিত্তিক সমাপনী বক্তব্য (Scientific Concluding Statement)")
                      : (surahConsistency?.concluding_title_en || "Scientific Concluding Statement")}
                  </span>
                  <span className="text-[11px] text-muted-foreground hidden sm:inline">
                    {lang === "bn"
                      ? "— সূরার বৈজ্ঞানিক ও সিস্টেমিক বিশ্লেষণের চূড়ান্ত সিদ্ধান্ত"
                      : "— Final scientific & systemic synthesis"}
                  </span>
                </div>
              </div>

              {isAdmin && (
                <Button
                  size="sm"
                  variant="ghost"
                  onClick={() => {
                    setEditConcludingTitleBn(surahConsistency?.concluding_title_bn || "বিজ্ঞানভিত্তিক সমাপনী বক্তব্য (Scientific Concluding Statement)");
                    setEditConcludingBn(surahConsistency?.concluding_statement_bn || "");
                    setEditConcludingEn(surahConsistency?.concluding_statement_en || "");
                    setConcludingEditDialogOpen(true);
                  }}
                  className="h-6 px-2 text-[10px] font-bold text-emerald-600 dark:text-emerald-400 bg-emerald-500/10 hover:bg-emerald-500/20 border border-emerald-500/30 rounded-md cursor-pointer shrink-0"
                >
                  <Edit3 className="size-3 mr-1" />
                  <span>{lang === "bn" ? "সমাপনী বক্তব্য এডিট" : "Edit Concluding"}</span>
                </Button>
              )}
            </div>

            {hasConcludingData ? (
              <div className="pt-1">
                <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed font-normal whitespace-pre-line">
                  {lang === "bn" ? (surahConsistency?.concluding_statement_bn || surahConsistency?.concluding_statement_en) : (surahConsistency?.concluding_statement_en || surahConsistency?.concluding_statement_bn)}
                </p>
              </div>
            ) : isAdmin ? (
              <div className="p-3 text-center text-xs text-muted-foreground/70">
                {lang === "bn"
                  ? "এই সুরার বিজ্ঞানভিত্তিক সমাপনী বক্তব্য গবেষণা কাজ চলমান রয়েছে..."
                  : "Scientific Concluding Statement research is currently under development for this Surah..."}
              </div>
            ) : null}
          </div>
        );
      })()}

      {/* সুরার নিচে পূর্ববর্তী ও পরবর্তী সূরা নেভিগেশন কার্ড (Footer Surah Navigation) */}
      <nav
        aria-label={lang === "bn" ? "সূরা নেভিগেশন" : "Surah Navigation"}
        className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-4 border-t border-border/60"
      >
        {surahId > 1 ? (
          <Link
            to="/surah/$id"
            params={{ id: String(surahId - 1) }}
            className="group flex items-center justify-start gap-3 p-3.5 rounded-2xl border border-[#c4aa82]/40 dark:border-border/80 bg-card/90 hover:bg-card hover:border-primary/50 text-left transition-all shadow-2xs cursor-pointer backdrop-blur-xs"
          >
            <div className="size-8 rounded-xl bg-primary/10 flex items-center justify-center shrink-0 group-hover:bg-primary/20 transition-colors">
              <ChevronLeft className="size-5 text-primary transition-transform group-hover:-translate-x-0.5" />
            </div>
            <div className="min-w-0">
              <p className="text-[11px] text-muted-foreground font-medium">
                {lang === "bn" ? "পূর্ববর্তী সূরা" : "Previous Surah"}
              </p>
              <h3 className="text-sm font-bold text-foreground group-hover:text-primary transition-colors truncate font-serif">
                {formatNumber(surahId - 1, lang)}. {lang === "bn" ? (SURAH_META_MAP[surahId - 1]?.name_bn || `সূরা ${surahId - 1}`) : (SURAH_META_MAP[surahId - 1]?.name_ar || `Surah ${surahId - 1}`)}
              </h3>
            </div>
          </Link>
        ) : (
          <div className="hidden sm:block" />
        )}

        {surahId < 114 ? (
          <Link
            to="/surah/$id"
            params={{ id: String(surahId + 1) }}
            className="group flex items-center justify-end gap-3 p-3.5 rounded-2xl border border-[#c4aa82]/40 dark:border-border/80 bg-card/90 hover:bg-card hover:border-primary/50 text-right transition-all shadow-2xs cursor-pointer backdrop-blur-xs"
          >
            <div className="min-w-0 text-right">
              <p className="text-[11px] text-muted-foreground font-medium">
                {lang === "bn" ? "পরবর্তী সূরা" : "Next Surah"}
              </p>
              <h3 className="text-sm font-bold text-foreground group-hover:text-primary transition-colors truncate font-serif">
                {formatNumber(surahId + 1, lang)}. {lang === "bn" ? (SURAH_META_MAP[surahId + 1]?.name_bn || `সূরা ${surahId + 1}`) : (SURAH_META_MAP[surahId + 1]?.name_ar || `Surah ${surahId + 1}`)}
              </h3>
            </div>
            <div className="size-8 rounded-xl bg-primary/10 flex items-center justify-center shrink-0 group-hover:bg-primary/20 transition-colors">
              <ChevronRight className="size-5 text-primary transition-transform group-hover:translate-x-0.5" />
            </div>
          </Link>
        ) : (
          <div className="hidden sm:block" />
        )}
      </nav>

      {embedAyah !== null && (
        <EmbedAyahDialog
          open={embedAyah !== null}
          onOpenChange={(open) => !open && setEmbedAyah(null)}
          surahId={surahId}
          surahName={meta.name_bn}
          ayahNum={embedAyah}
        />
      )}

      {shareAyah !== null && (
        <ShareAyahDialog
          open={shareAyah !== null}
          onOpenChange={(open) => !open && setShareAyah(null)}
          surahId={surahId}
          surahNameBn={meta.name_bn}
          surahNameEn={ALL_SURAHS_DATABASE.find((s) => s.id === surahId)?.name_en || meta.name_ar || ""}
          totalAyahs={meta.total || currentSurahData?.ayahs?.length || 1}
          initialAyah={shareAyah}
          ayahs={currentSurahData?.ayahs || []}
        />
      )}

      {photoCardAyah !== null && (
        <AyahPhotoCardDialog
          open={photoCardAyah !== null}
          onOpenChange={(open) => !open && setPhotoCardAyah(null)}
          surahId={surahId}
          initialAyah={photoCardAyah}
          ayahsData={currentSurahData?.ayahs || []}
        />
      )}

      <WordAndRootSearchDialog
        selectedWord={selectedWordInfo}
        onClose={() => setSelectedWordInfo(null)}
      />

      <Dialog open={activeNoteAyah !== null} onOpenChange={(open) => !open && setActiveNoteAyah(null)}>
        <DialogContent className="sm:max-w-md bg-card border-border/80">
          <DialogHeader>
            <DialogTitle className="text-base font-semibold flex items-center gap-2">
              <StickyNote className="size-4 text-amber-400" />
              <span>আয়াত {surahId}:{activeNoteAyah} এর ব্যক্তিগত নোট</span>
            </DialogTitle>
          </DialogHeader>

          <div className="space-y-4 pt-2">
            <Textarea
              value={currentNoteText}
              onChange={(e) => setCurrentNoteText(e.target.value)}
              placeholder="এই আয়াত সম্পর্কিত আপনার ব্যক্তিগত অনুভূতি, তাদাব্বুর বা নোট এখানে লিখুন..."
              rows={5}
              className="bg-background text-sm leading-relaxed focus-visible:ring-amber-400/40"
            />

            <div className="flex justify-end gap-2">
              <Button variant="ghost" size="sm" onClick={() => setActiveNoteAyah(null)}>
                বাতিল
              </Button>
              <Button size="sm" onClick={handleSaveNote}>
                সংরক্ষণ করুন
              </Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>

      {/* অডিও প্লেব্যাক মোড ও অনুবাদের ভয়েস সেটিংস ডায়ালগ */}
      <Dialog open={audioSettingsOpen} onOpenChange={setAudioSettingsOpen}>
        <DialogContent className="max-w-md w-[92vw] p-4 sm:p-6 rounded-2xl max-h-[88vh] overflow-y-auto">
          <DialogHeader className="space-y-1 border-b border-border/40 pb-3">
            <DialogTitle className="text-base sm:text-lg font-bold flex items-center gap-2 text-foreground">
              <Headphones className="size-5 text-primary" />
              <span>{lang === "bn" ? "অডিও প্লেব্যাক ও ভয়েস সেটিংস" : "Audio Playback & Voice Settings"}</span>
            </DialogTitle>
            <p className="text-xs text-muted-foreground">
              {lang === "bn"
                ? "আরবী তেলাওয়াত ও সৈয়দ ইসমত তোহার বাচিক কণ্ঠে বাংলা অনুবাদ"
                : "Select Arabic recitation and Syed Ismat Toha translation narration"}
            </p>
          </DialogHeader>

          <div className="py-2 space-y-4 text-sm">
            {/* ১. প্লেব্যাক মোড */}
            <div className="space-y-2">
              <Label className="text-xs font-semibold text-foreground uppercase tracking-wider">
                {lang === "bn" ? "১. প্লেব্যাক মোড নির্বাচন করুন" : "1. Select Playback Mode"}
              </Label>
              <div className="grid grid-cols-1 gap-2">
                {[
                  {
                    id: "arabic_only",
                    icon: "🕋",
                    titleBn: "শুধু আরবী তেলাওয়াত",
                    titleEn: "Arabic Recitation Only",
                    descBn: "কারি মিশারী রাশিদ আল-আফাসীর সুললিত কণ্ঠ",
                    descEn: "Mishary Rashid Al-Afasy recitation",
                  },
                  {
                    id: "arabic_and_translation",
                    icon: "🎙️",
                    titleBn: "আরবী তেলাওয়াত + অনুবাদ",
                    titleEn: "Arabic + Translation",
                    descBn: "প্রথমে আরবী আয়াত, এরপর সৈয়দ ইসমত তোহার বাচিক কণ্ঠে অনুবাদ পাঠ",
                    descEn: "Arabic ayah followed by Syed Ismat Toha translation recitation",
                  },
                  {
                    id: "translation_only",
                    icon: "🗣️",
                    titleBn: "শুধুমাত্র অনুবাদ পাঠ",
                    titleEn: "Translation Only",
                    descBn: "আরবী ব্যতীত সরাসরি সৈয়দ ইসমত তোহার বাচিক কণ্ঠে অনুবাদ পাঠ",
                    descEn: "Listen directly to translation in Syed Ismat Toha's voice",
                  },
                ].map((mode) => {
                  const isSelected = prefs.audioPlaybackMode === mode.id;
                  return (
                    <button
                      key={mode.id}
                      type="button"
                      onClick={() => {
                        updatePref("audioPlaybackMode", mode.id as AudioPlaybackMode);
                        toast.success(
                          lang === "bn"
                            ? `${mode.titleBn} মোড নির্বাচন করা হয়েছে`
                            : `Switched to ${mode.titleEn}`
                        );
                      }}
                      className={`flex items-start gap-3 p-2.5 sm:p-3 rounded-xl border text-left transition-all cursor-pointer ${
                        isSelected
                          ? "border-primary bg-primary/10 ring-1 ring-primary/40 text-foreground"
                          : "border-border/60 hover:border-border hover:bg-muted/40 text-muted-foreground"
                      }`}
                    >
                      <span className="text-xl shrink-0 mt-0.5">{mode.icon}</span>
                      <div className="min-w-0 flex-1">
                        <div className="flex items-center justify-between">
                          <span className={`font-semibold text-xs sm:text-sm ${isSelected ? "text-primary" : "text-foreground"}`}>
                            {lang === "bn" ? mode.titleBn : mode.titleEn}
                          </span>
                          {isSelected && <Check className="size-4 text-primary shrink-0" />}
                        </div>
                        <p className="text-[11px] text-muted-foreground mt-0.5 leading-snug">
                          {lang === "bn" ? mode.descBn : mode.descEn}
                        </p>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* ২. অনুবাদ নির্বাচন (৬টি অনুবাদ) */}
            <div className="space-y-2.5 pt-2 border-t border-border/40">
              <div className="flex items-center justify-between">
                <Label className="text-xs font-semibold text-foreground uppercase tracking-wider">
                  {lang === "bn" ? "২. অনুবাদের ভয়েস ট্র্যাক (৬টি অনুবাদ)" : "2. Translation Voice Track (6 Options)"}
                </Label>
                <button
                  type="button"
                  onClick={() => handlePlayVoiceSample(prefs.translationAudioTrack)}
                  disabled={isPlayingVoiceSample}
                  className="text-[11px] font-medium text-primary hover:underline flex items-center gap-1 cursor-pointer bg-primary/10 px-2 py-0.5 rounded-md"
                >
                  {isPlayingVoiceSample ? (
                    <>
                      <Loader2 className="size-3 animate-spin" />
                      <span>{lang === "bn" ? "বাজছে..." : "Playing..."}</span>
                    </>
                  ) : (
                    <>
                      <Volume2 className="size-3" />
                      <span>{lang === "bn" ? "ভয়েস প্রিভিউ শুনুন" : "Preview Voice"}</span>
                    </>
                  )}
                </button>
              </div>

              {/* বাংলা অনুবাদ অপশনসমূহ */}
              <div className="space-y-1.5">
                <div className="text-[11px] font-bold text-muted-foreground flex items-center gap-1">
                  <span>🇧🇩 বাংলা অনুবাদ (সৈয়দ ইসমত তোহা - বাচিক কণ্ঠ):</span>
                </div>
                <div className="grid grid-cols-1 gap-1.5">
                  {[
                    { id: "conventional_bn", label: "১. প্রচলিত ও আক্ষরিক অনুবাদ", sub: "Conventional / Literal" },
                    { id: "modern_bn", label: "২. কুরআন অন্বেষা", sub: "Qur'an Explorer" },
                  ].map((t) => {
                    const isSelected = prefs.translationAudioTrack === t.id;
                    const isAllowedForUser = isTranslationAudioAllowed(t.id as TranslationAudioTrack, isAdmin);
                    const isPublicRestricted = !isTranslationAudioAllowed(t.id as TranslationAudioTrack, false);

                    return (
                      <button
                        key={t.id}
                        type="button"
                        onClick={() => {
                          if (!isAllowedForUser) {
                            toast.error(
                              lang === "bn"
                                ? "প্রশাসনিক নির্দেশনায় এই অনুবাদের অডিও প্লেব্যাক সাধারণ ভিজিটরদের জন্য সাময়িকভাবে স্থগিত রয়েছে।"
                                : "Audio playback for this translation is temporarily restricted."
                            );
                            return;
                          }
                          updatePref("translationAudioTrack", t.id as TranslationAudioTrack);
                          toast.success(lang === "bn" ? `${t.label} নির্বাচিত হয়েছে` : `Selected ${t.label}`);
                        }}
                        className={`flex items-center justify-between px-3 py-2 rounded-lg border text-left text-xs transition-all ${
                          !isAllowedForUser
                            ? "border-border/40 bg-muted/20 opacity-60 cursor-not-allowed text-muted-foreground"
                            : isSelected
                            ? "border-primary/80 bg-primary/10 font-semibold text-foreground cursor-pointer"
                            : "border-border/60 hover:bg-muted/40 text-muted-foreground cursor-pointer"
                        }`}
                      >
                        <div className="flex items-center flex-wrap gap-1.5">
                          <span className={isSelected ? "text-primary" : "text-foreground"}>{t.label}</span>
                          <span className="text-[10px] text-muted-foreground hidden sm:inline">({t.sub})</span>
                          {!isAllowedForUser && (
                            <span className="text-[10px] font-bold text-amber-600 bg-amber-500/15 px-1.5 py-0.2 rounded inline-flex items-center gap-0.5">
                              <Lock className="size-2.5" />
                              {lang === "bn" ? "স্থগিত" : "Restricted"}
                            </span>
                          )}
                          {isAdmin && isPublicRestricted && (
                            <span className="text-[10px] font-medium text-blue-600 dark:text-blue-400 bg-blue-500/10 px-1.5 py-0.2 rounded inline-flex items-center gap-0.5">
                              <ShieldCheck className="size-2.5" />
                              {lang === "bn" ? "এডমিন প্রিভিউ" : "Admin Preview"}
                            </span>
                          )}
                        </div>
                        {isSelected && <Check className="size-3.5 text-primary shrink-0 ml-2" />}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* ইংরেজি অনুবাদ অপশনসমূহ */}
              <div className="space-y-1.5 pt-1.5">
                <div className="text-[11px] font-bold text-muted-foreground flex items-center gap-1">
                  <span>🇬🇧 English Translations (Guy - Natural Male Voice):</span>
                </div>
                <div className="grid grid-cols-1 gap-1.5">
                  {[
                    { id: "conventional_en", label: "3. Conventional / Surface Translation", sub: "Surface Meaning" },
                    { id: "modern_en", label: "4. Qur'an Explorer", sub: "Qur'an Explorer" },
                  ].map((t) => {
                    const isSelected = prefs.translationAudioTrack === t.id;
                    const isAllowedForUser = isTranslationAudioAllowed(t.id as TranslationAudioTrack, isAdmin);
                    const isPublicRestricted = !isTranslationAudioAllowed(t.id as TranslationAudioTrack, false);

                    return (
                      <button
                        key={t.id}
                        type="button"
                        onClick={() => {
                          if (!isAllowedForUser) {
                            toast.error(
                              lang === "bn"
                                ? "প্রশাসনিক নির্দেশনায় এই অনুবাদের অডিও প্লেব্যাক সাধারণ ভিজিটরদের জন্য সাময়িকভাবে স্থগিত রয়েছে।"
                                : "Audio playback for this translation is temporarily restricted."
                            );
                            return;
                          }
                          updatePref("translationAudioTrack", t.id as TranslationAudioTrack);
                          toast.success(`Selected ${t.label}`);
                        }}
                        className={`flex items-center justify-between px-3 py-2 rounded-lg border text-left text-xs transition-all ${
                          !isAllowedForUser
                            ? "border-border/40 bg-muted/20 opacity-60 cursor-not-allowed text-muted-foreground"
                            : isSelected
                            ? "border-primary/80 bg-primary/10 font-semibold text-foreground cursor-pointer"
                            : "border-border/60 hover:bg-muted/40 text-muted-foreground cursor-pointer"
                        }`}
                      >
                        <div className="flex items-center flex-wrap gap-1.5">
                          <span className={isSelected ? "text-primary" : "text-foreground"}>{t.label}</span>
                          <span className="text-[10px] text-muted-foreground hidden sm:inline">({t.sub})</span>
                          {!isAllowedForUser && (
                            <span className="text-[10px] font-bold text-amber-600 bg-amber-500/15 px-1.5 py-0.2 rounded inline-flex items-center gap-0.5">
                              <Lock className="size-2.5" />
                              {lang === "bn" ? "Restricted" : "Restricted"}
                            </span>
                          )}
                          {isAdmin && isPublicRestricted && (
                            <span className="text-[10px] font-medium text-blue-600 dark:text-blue-400 bg-blue-500/10 px-1.5 py-0.2 rounded inline-flex items-center gap-0.5">
                              <ShieldCheck className="size-2.5" />
                              {lang === "bn" ? "এডমিন প্রিভিউ" : "Admin Preview"}
                            </span>
                          )}
                        </div>
                        {isSelected && <Check className="size-3.5 text-primary shrink-0 ml-2" />}
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>

            <Button
              type="button"
              className="w-full h-8 text-xs font-semibold cursor-pointer"
              onClick={() => setAudioSettingsOpen(false)}
            >
              {lang === "bn" ? "ঠিক আছে" : "Done"}
            </Button>
          </div>
        </DialogContent>
      </Dialog>

      {/* সুরার প্রচলিত ও বিজ্ঞানভিত্তিক অর্থ এডিট ডায়ালগ (এডমিন অনলি) */}
      <Dialog open={meaningEditDialogOpen} onOpenChange={setMeaningEditDialogOpen}>
        <DialogContent className="max-w-xl max-h-[85vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle className="text-base font-bold flex items-center gap-2">
              <Sparkles className="size-4 text-primary" />
              <span>{lang === "bn" ? `সুরা ${meta.name_bn}-এর প্রচলিত ও বিজ্ঞানভিত্তিক অর্থ এডিট` : `Edit Surah ${meta.name_en} Meanings`}</span>
            </DialogTitle>
          </DialogHeader>

          <div className="space-y-4 pt-2">
            {/* বাংলা সেকশন */}
            <div className="rounded-xl border border-border/70 bg-muted/20 p-3.5 space-y-3">
              <span className="text-xs font-bold text-foreground flex items-center gap-1.5 border-b border-border/40 pb-1.5">
                <BookOpen className="size-3.5 text-primary" />
                <span>বাংলা অর্থ (Bangla Meanings)</span>
              </span>

              <div className="space-y-1.5">
                <Label className="text-[11px] font-semibold text-foreground/80">
                  প্রচলিত অর্থ (Bangla Conventional)
                </Label>
                <Input
                  value={editMeaningConventionalBn}
                  onChange={(e) => setEditMeaningConventionalBn(e.target.value)}
                  placeholder="যেমন: উদ্বোধনী"
                  className="text-sm font-medium"
                />
              </div>

              <div className="space-y-1.5">
                <Label className="text-[11px] font-semibold text-foreground/80">
                  বিজ্ঞানভিত্তিক অর্থ (Bangla Science-Based)
                </Label>
                <Textarea
                  rows={2}
                  value={editMeaningScientificBn}
                  onChange={(e) => setEditMeaningScientificBn(e.target.value)}
                  placeholder="যেমন: মাস্টার বুট লোডার / সিস্টেম ইনিশিয়ালাইজেশন প্রটোকল..."
                  className="text-xs sm:text-sm font-medium leading-relaxed resize-none"
                />
              </div>
            </div>

            {/* ইংলিশ সেকশন */}
            <div className="rounded-xl border border-border/70 bg-muted/20 p-3.5 space-y-3">
              <span className="text-xs font-bold text-foreground flex items-center gap-1.5 border-b border-border/40 pb-1.5">
                <Languages className="size-3.5 text-emerald-500" />
                <span>English Meanings</span>
              </span>

              <div className="space-y-1.5">
                <Label className="text-[11px] font-semibold text-foreground/80">
                  Popular Meaning (English)
                </Label>
                <Input
                  value={editMeaningConventionalEn}
                  onChange={(e) => setEditMeaningConventionalEn(e.target.value)}
                  placeholder="e.g. The Opening"
                  className="text-sm font-medium"
                />
              </div>

              <div className="space-y-1.5">
                <Label className="text-[11px] font-semibold text-foreground/80">
                  Science-Based Meaning (English)
                </Label>
                <Textarea
                  rows={2}
                  value={editMeaningScientificEn}
                  onChange={(e) => setEditMeaningScientificEn(e.target.value)}
                  placeholder="e.g. Master Boot Loader / System Initialization Protocol..."
                  className="text-xs sm:text-sm font-medium leading-relaxed resize-none"
                />
              </div>
            </div>

            <div className="flex items-center justify-end gap-2 pt-2 border-t border-border/50">
              <Button variant="outline" size="sm" onClick={() => setMeaningEditDialogOpen(false)}>
                {lang === "bn" ? "বাতিল" : "Cancel"}
              </Button>
              <Button size="sm" onClick={handleSaveSurahMeaning} className="bg-primary text-primary-foreground cursor-pointer">
                <Check className="size-3.5 mr-1" />
                {lang === "bn" ? "সংরক্ষণ করুন" : "Save Meanings"}
              </Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>

      {/* ৪:৮২ ফিল্টার টেস্ট এডিট ডায়ালগ (এডমিন অনলি) */}
      <Dialog open={consistencyEditDialogOpen} onOpenChange={setConsistencyEditDialogOpen}>
        <DialogContent className="max-w-xl max-h-[85vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle className="text-base font-bold flex items-center gap-2">
              <Scale className="size-4 text-primary" />
              <span>{lang === "bn" ? `সুরা ${meta.name_bn} — ৪:৮২ ফিল্টার টেস্ট এডিট` : `Edit Surah ${meta.name_en} Filter Test`}</span>
            </DialogTitle>
          </DialogHeader>

          <div className="space-y-4 pt-2">
            <div className="space-y-1.5">
              <Label className="text-xs font-bold text-foreground">শিরোনাম (Title)</Label>
              <Input
                value={editConsistencyTitleBn}
                onChange={(e) => setEditConsistencyTitleBn(e.target.value)}
                placeholder="৪:৮২ ফিল্টার টেস্ট (লজিক্যাল ও টার্মিনোলজিক্যাল কনসিস্টেন্সি)"
                className="text-sm font-medium"
              />
            </div>

            <div className="space-y-1.5">
              <Label className="text-xs font-bold text-foreground">বাংলা বিশ্লেষণ (Bangla Content)</Label>
              <Textarea
                rows={6}
                value={editConsistencyBn}
                onChange={(e) => setEditConsistencyBn(e.target.value)}
                placeholder="এই সুরার ৪:৮২ ভিত্তিক বৈজ্ঞানিক সামঞ্জস্য বিশ্লেষণ লিখুন..."
                className="text-xs sm:text-sm font-normal leading-relaxed resize-none"
              />
            </div>

            <div className="space-y-1.5">
              <Label className="text-xs font-bold text-foreground">English Analysis (Optional)</Label>
              <Textarea
                rows={4}
                value={editConsistencyEn}
                onChange={(e) => setEditConsistencyEn(e.target.value)}
                placeholder="English logical consistency analysis..."
                className="text-xs sm:text-sm font-normal leading-relaxed resize-none"
              />
            </div>

            <div className="flex items-center justify-end gap-2 pt-2 border-t border-border/50">
              <Button variant="outline" size="sm" onClick={() => setConsistencyEditDialogOpen(false)}>
                {lang === "bn" ? "বাতিল" : "Cancel"}
              </Button>
              <Button size="sm" onClick={handleSaveSurahConsistency} className="bg-primary text-primary-foreground cursor-pointer">
                <Check className="size-3.5 mr-1" />
                {lang === "bn" ? "সংরক্ষণ করুন" : "Save Filter Test"}
              </Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>

      {/* 🧠 বিজ্ঞানভিত্তিক সমাপনী বক্তব্য এডিট ডায়ালগ (এডমিন অনলি) */}
      <Dialog open={concludingEditDialogOpen} onOpenChange={setConcludingEditDialogOpen}>
        <DialogContent className="max-w-xl max-h-[85vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle className="text-base font-bold flex items-center gap-2">
              <Microscope className="size-4 text-emerald-600 dark:text-emerald-400" />
              <span>{lang === "bn" ? `সুরা ${meta.name_bn} — বিজ্ঞানভিত্তিক সমাপনী বক্তব্য এডিট` : `Edit Surah ${meta.name_en} Scientific Concluding Statement`}</span>
            </DialogTitle>
          </DialogHeader>

          <div className="space-y-4 pt-2">
            <div className="space-y-1.5">
              <Label className="text-xs font-bold text-foreground">শিরোনাম (Title)</Label>
              <Input
                value={editConcludingTitleBn}
                onChange={(e) => setEditConcludingTitleBn(e.target.value)}
                placeholder="বিজ্ঞানভিত্তিক সমাপনী বক্তব্য (Scientific Concluding Statement)"
                className="text-sm font-medium"
              />
            </div>

            <div className="space-y-1.5">
              <Label className="text-xs font-bold text-foreground">বাংলা সমাপনী বক্তব্য (Bangla Concluding Statement)</Label>
              <Textarea
                rows={8}
                value={editConcludingBn}
                onChange={(e) => setEditConcludingBn(e.target.value)}
                placeholder="এই সুরার বিজ্ঞানভিত্তিক সমাপনী বক্তব্য লিখুন..."
                className="text-xs sm:text-sm font-normal leading-relaxed resize-none"
              />
            </div>

            <div className="space-y-1.5">
              <Label className="text-xs font-bold text-foreground">English Concluding Statement (Optional)</Label>
              <Textarea
                rows={5}
                value={editConcludingEn}
                onChange={(e) => setEditConcludingEn(e.target.value)}
                placeholder="English scientific concluding statement..."
                className="text-xs sm:text-sm font-normal leading-relaxed resize-none"
              />
            </div>

            <div className="flex items-center justify-end gap-2 pt-2 border-t border-border/50">
              <Button variant="outline" size="sm" onClick={() => setConcludingEditDialogOpen(false)}>
                {lang === "bn" ? "বাতিল" : "Cancel"}
              </Button>
              <Button size="sm" onClick={handleSaveSurahConcluding} className="bg-emerald-600 hover:bg-emerald-700 text-white cursor-pointer">
                <Check className="size-3.5 mr-1" />
                {lang === "bn" ? "সংরক্ষণ করুন" : "Save Concluding"}
              </Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}

function WordAndRootSearchDialog({
  selectedWord,
  onClose,
}: {
  selectedWord: {
    surah: number;
    ayah: number;
    word: QuranWord;
  } | null;
  onClose: () => void;
}) {
  const target: ConcordanceTarget | null = useMemo(() => {
    if (!selectedWord) return null;
    const w = selectedWord.word;
    const authRoot = extractAuthenticRoot(w);
    const lemmaClean = cleanArabicForDisplay(w.lemma || "");
    return {
      mode: "exact",
      arabicText: cleanArabicForDisplay(w.text_uthmani),
      root: authRoot || undefined,
      lemma: lemmaClean || undefined,
      grammar: w.grammar_bn || undefined,
      transliteration: w.transliteration || undefined,
      meaningBn: w.translation_bn || undefined,
      meaningEn: (w as any).translation_en || undefined,
    };
  }, [selectedWord]);

  return <QuranConcordanceDialog target={target} onClose={onClose} />;
}
