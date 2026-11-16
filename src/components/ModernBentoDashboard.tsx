import React, { useState } from "react";
import { Link } from "@tanstack/react-router";
import {
  BookOpen,
  BookA,
  FileText,
  Search,
  Headphones,
  Sparkles,
  Smartphone,
  Laptop,
  ArrowRight,
  ChevronRight,
  TrendingUp,
  Bookmark,
  Share2,
  Compass,
  Layers,
  Award,
  Zap,
  Radio,
} from "lucide-react";
import { usePrefs } from "@/lib/prefs";

interface ModernBentoDashboardProps {
  onOpenSearch?: () => void;
}

export function ModernBentoDashboard({ onOpenSearch }: ModernBentoDashboardProps) {
  const { lang } = usePrefs();
  const [activeTab, setActiveTab] = useState<string>("home");

  return (
    <section className="relative w-full max-w-6xl mx-auto px-3 sm:px-4 py-6 sm:py-10">
      
      {/* 1. TOP PILL NAVIGATION BAR (Reference Top Bar: Home, About, Questions, Products, Contact, #FF7100) */}
      <div className="w-full mb-6 sm:mb-8">
        <div className="bg-[#18263e] p-1.5 sm:p-2 rounded-2xl sm:rounded-3xl shadow-[0_10px_25px_rgba(10,18,32,0.3),inset_0_1px_1px_rgba(255,255,255,0.08)] border border-[#2a3f65]/60 flex items-center justify-between gap-1 overflow-x-auto scrollbar-none">
          <div className="flex items-center gap-1 sm:gap-2">
            <button
              type="button"
              onClick={() => setActiveTab("home")}
              className={`px-3 sm:px-5 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-all duration-200 cursor-pointer select-none whitespace-nowrap ${
                activeTab === "home"
                  ? "bg-[#223554] text-white shadow-[0_4px_12px_rgba(0,0,0,0.25)]"
                  : "text-gray-300 hover:text-white hover:bg-white/5"
              }`}
            >
              {lang === "bn" ? "হোম" : "Home"}
            </button>

            <a
              href="#surah-list-section"
              onClick={() => setActiveTab("surahs")}
              className={`px-3 sm:px-5 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-all duration-200 cursor-pointer select-none whitespace-nowrap ${
                activeTab === "surahs"
                  ? "bg-[#223554] text-white shadow-[0_4px_12px_rgba(0,0,0,0.25)]"
                  : "text-gray-300 hover:text-white hover:bg-white/5"
              }`}
            >
              {lang === "bn" ? "সূরা তালিকা" : "Surahs"}
            </a>

            <a
              href="#latest-articles-section"
              onClick={() => setActiveTab("articles")}
              className={`px-3 sm:px-5 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-all duration-200 cursor-pointer select-none whitespace-nowrap ${
                activeTab === "articles"
                  ? "bg-[#223554] text-white shadow-[0_4px_12px_rgba(0,0,0,0.25)]"
                  : "text-gray-300 hover:text-white hover:bg-white/5"
              }`}
            >
              {lang === "bn" ? "গবেষণা" : "Research"}
            </a>

            <Link
              to="/lexicon"
              onClick={() => setActiveTab("lexicon")}
              className={`px-3 sm:px-5 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-all duration-200 cursor-pointer select-none whitespace-nowrap ${
                activeTab === "lexicon"
                  ? "bg-[#223554] text-white shadow-[0_4px_12px_rgba(0,0,0,0.25)]"
                  : "text-gray-300 hover:text-white hover:bg-white/5"
              }`}
            >
              {lang === "bn" ? "শব্দকোষ" : "Lexicon"}
            </Link>

            <Link
              to="/photocard"
              onClick={() => setActiveTab("photocard")}
              className={`px-3 sm:px-5 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-all duration-200 cursor-pointer select-none whitespace-nowrap ${
                activeTab === "photocard"
                  ? "bg-[#223554] text-white shadow-[0_4px_12px_rgba(0,0,0,0.25)]"
                  : "text-gray-300 hover:text-white hover:bg-white/5"
              }`}
            >
              {lang === "bn" ? "ফটোর্কার্ড" : "Photocard"}
            </Link>
          </div>

          {/* VIBRANT ORANGE ACCENT TAB (#FF7100) */}
          <button
            type="button"
            onClick={onOpenSearch}
            className="flex items-center gap-1.5 px-4 sm:px-5 py-2 rounded-xl bg-gradient-to-r from-[#ff7a18] to-[#ff5500] hover:from-[#ff882e] hover:to-[#ff661a] text-white text-xs sm:text-sm font-bold shadow-[0_4px_15px_rgba(255,113,0,0.45),inset_0_1px_1px_rgba(255,255,255,0.3)] active:scale-95 transition-all duration-200 shrink-0 cursor-pointer select-none"
          >
            <Search className="size-3.5 sm:size-4" />
            <span>{lang === "bn" ? "অনুসন্ধান" : "Search"}</span>
          </button>
        </div>
      </div>

      {/* 2. THE 3D BENTO GRID SYSTEM */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-4 sm:gap-6">

        {/* ------------------------------------------------------------------ */}
        {/* ROW 1: LEFT CREAM CARD (Col 1-5) & RIGHT NAVY 3D CARD (Col 6-12)   */}
        {/* ------------------------------------------------------------------ */}

        {/* CARD 1: SOFT CREAM CARD (Reference: Contact Us / WordPress branch) */}
        <div className="md:col-span-5 rounded-3xl bg-[#f5f7fc] text-slate-900 p-6 sm:p-7 shadow-[0_14px_30px_rgba(15,25,45,0.08),inset_0_1px_2px_rgba(255,255,255,0.9)] border border-slate-200/80 flex flex-col justify-between transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_18px_36px_rgba(15,25,45,0.12)]">
          <div>
            <div className="flex items-center gap-2 mb-2">
              <span className="text-[11px] font-bold uppercase tracking-widest text-[#ff7100]">
                {lang === "bn" ? "কুরআন অন্বেষা" : "QURAN EXPLORE PRO"}
              </span>
              <span className="w-1.5 h-1.5 rounded-full bg-[#ff7100]"></span>
            </div>
            
            <h2 className="text-2xl sm:text-3xl font-extrabold font-serif text-[#16233b] tracking-tight leading-snug mb-3">
              {lang === "bn" ? (
                <>কুরআনকে কুরআনের ভাষায় অনুধাবন করুন</>
              ) : (
                <>Comprehend the Qur’an in Its Own Words</>
              )}
            </h2>

            <p className="text-slate-600 text-xs sm:text-sm font-sans leading-relaxed mb-6">
              {lang === "bn"
                ? "শব্দমূল, ব্যাকরণ, শাব্দিক অর্থ ও সূরা ৪:৮২ ফিল্টারে আয়াতসমূহের অভ্যন্তরীণ সামঞ্জস্য নিয়ে এক অনন্য বুদ্ধিবৃত্তিক যাত্রা।"
                : "A systematic analytical approach based on Arabic roots, syntax, and intra-Quranic semantic consistency."}
            </p>
          </div>

          <div>
            <a
              href="#surah-list-section"
              className="inline-flex items-center justify-center gap-2 bg-gradient-to-b from-[#1c2c48] to-[#121c2e] hover:from-[#25395c] hover:to-[#18263e] text-white px-6 py-2.5 rounded-xl font-bold text-sm shadow-[0_6px_18px_rgba(18,28,46,0.35),inset_0_1px_1px_rgba(255,255,255,0.2)] active:scale-95 transition-all"
            >
              <span>{lang === "bn" ? "পাঠ শুরু করুন" : "Start Reading"}</span>
              <ChevronRight className="size-4" />
            </a>
          </div>
        </div>

        {/* CARD 2: NAVY BLUE WITH 3D MOBILE & FLOATING BADGES (Reference: 4K / Mobile with 3D mail & clock) */}
        <div className="md:col-span-7 rounded-3xl bg-gradient-to-br from-[#1c2c48] via-[#16233b] to-[#0e1726] border border-[#2a3f65]/60 p-6 sm:p-7 shadow-[0_16px_36px_rgba(5,12,25,0.45),inset_0_1px_1px_rgba(255,255,255,0.08)] relative overflow-hidden flex flex-col justify-between transition-all duration-300 hover:-translate-y-1">
          {/* Ambient Glows */}
          <div className="absolute top-0 right-0 w-52 h-52 bg-[#ff7100]/15 rounded-full blur-3xl pointer-events-none"></div>
          <div className="absolute bottom-0 left-0 w-44 h-44 bg-[#00c9ff]/10 rounded-full blur-2xl pointer-events-none"></div>

          <div className="relative z-10 flex flex-col sm:flex-row items-center justify-between gap-6">
            <div className="space-y-3 max-w-sm text-left">
              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#ff7100]/20 border border-[#ff7100]/40 text-[#ff8c2e] text-[11px] font-bold uppercase tracking-wider">
                <Sparkles className="size-3" />
                <span>{lang === "bn" ? "দৈনিক আয়াত ও তাদাব্বুর" : "Daily Reflection"}</span>
              </div>

              <h3 className="text-xl sm:text-2xl font-bold text-white font-serif leading-snug">
                {lang === "bn" ? (
                  <>“তারা কি কুরআন নিয়ে গভীর চিন্তা করে না?” <span className="text-[#ff8c2e]">(৪:৮২)</span></>
                ) : (
                  <>“Do they not reflect upon the Quran?” <span className="text-[#ff8c2e]">(4:82)</span></>
                )}
              </h3>

              <p className="text-gray-300 text-xs sm:text-sm font-sans leading-relaxed">
                {lang === "bn"
                  ? "কুরআনের প্রতিটি শব্দ ও আয়াত একে অপরের পরিপূরক। কোনো অসামঞ্জস্য ছাড়াই সত্যের স্বরূপ উন্মোচিত হয়।"
                  : "Discover intra-quranic harmony with zero internal contradictions."}
              </p>

              <div className="pt-2">
                <Link
                  to="/surah/4"
                  className="inline-flex items-center gap-2 bg-[#ff7100] hover:bg-[#ff8224] text-white px-5 py-2 rounded-xl text-xs sm:text-sm font-bold shadow-[0_4px_14px_rgba(255,113,0,0.4)] transition-all"
                >
                  <span>{lang === "bn" ? "সূরা ৪:৮২ দেখুন" : "Explore 4:82"}</span>
                  <ArrowRight className="size-3.5" />
                </Link>
              </div>
            </div>

            {/* 3D Visual Isometric Representation (Mobile Screen with Charts & 3D Badges) */}
            <div className="relative w-44 h-48 sm:w-52 sm:h-52 shrink-0 flex items-center justify-center">
              {/* Slanted Orange Base Pad */}
              <div className="absolute w-36 h-40 bg-gradient-to-br from-[#ff7a18] to-[#e65a00] rounded-2xl rotate-12 shadow-[0_12px_24px_rgba(255,106,0,0.35)] -z-0"></div>

              {/* 3D Phone Screen Mockup */}
              <div className="relative z-10 w-28 h-40 bg-white rounded-xl shadow-[0_10px_25px_rgba(0,0,0,0.4)] p-2.5 flex flex-col justify-between border-2 border-slate-100 -rotate-3 hover:rotate-0 transition-transform duration-300">
                <div className="w-6 h-1 bg-slate-300 rounded-full mx-auto mb-2"></div>
                {/* Colorful Graph Bars like Reference Image */}
                <div className="flex items-end justify-center gap-1.5 h-16 bg-[#edf2f9] rounded-lg p-2">
                  <div className="w-2.5 h-6 bg-[#00c9ff] rounded-t-sm"></div>
                  <div className="w-2.5 h-10 bg-[#ff7100] rounded-t-sm"></div>
                  <div className="w-2.5 h-14 bg-[#1e2f4a] rounded-t-sm"></div>
                  <div className="w-2.5 h-8 bg-[#38bdf8] rounded-t-sm"></div>
                </div>
                <div className="w-full h-1.5 bg-slate-200 rounded-full mt-1"></div>
                <div className="w-2/3 h-1.5 bg-slate-200 rounded-full mt-1"></div>
              </div>

              {/* Floating 3D Badge 1: 4K / Ayah Count */}
              <div className="absolute top-2 left-2 z-20 bg-[#121c2e] text-[#00c9ff] border border-[#00c9ff]/40 text-[10px] font-black px-2 py-1 rounded-lg shadow-lg">
                ১১৪ সূরা
              </div>

              {/* Floating 3D Badge 2: Orange Message Box */}
              <div className="absolute top-1 right-1 z-20 bg-[#ff7100] text-white p-2 rounded-xl shadow-[0_6px_14px_rgba(255,113,0,0.45)]">
                <Bookmark className="size-4" />
              </div>

              {/* Floating 3D Badge 3: Cyan Sphere */}
              <div className="absolute bottom-2 left-4 z-20 w-5 h-5 rounded-full bg-gradient-to-tr from-[#00c9ff] to-[#38bdf8] shadow-[0_4px_10px_rgba(0,201,255,0.6)]"></div>
            </div>
          </div>
        </div>

        {/* ------------------------------------------------------------------ */}
        {/* ROW 2: MIDDLE WIDE NAVY (Col 1-8) & RIGHT SOLID ORANGE (Col 9-12)  */}
        {/* ------------------------------------------------------------------ */}

        {/* CARD 3: DEEP NAVY WIDE (Reference: Burfeer tier Meael / Hand holding phone) */}
        <div className="md:col-span-8 rounded-3xl bg-gradient-to-br from-[#1c2c48] via-[#16233b] to-[#0e1726] border border-[#2a3f65]/60 p-6 sm:p-7 shadow-[0_16px_36px_rgba(5,12,25,0.45),inset_0_1px_1px_rgba(255,255,255,0.08)] flex flex-col sm:flex-row justify-between items-center gap-6 transition-all duration-300 hover:-translate-y-1">
          <div className="space-y-3 max-w-md text-left">
            <span className="text-[11px] font-bold uppercase tracking-wider text-[#ff8c2e]">
              {lang === "bn" ? "সূরা পাঠ ও তিলাওয়াত" : "READ & EXPLORE SURAHS"}
            </span>
            <h3 className="text-xl sm:text-2xl font-bold font-serif text-white leading-snug">
              {lang === "bn"
                ? "সূরা আল-ফাতিহা থেকে সূরা আন-নাস"
                : "Surah Al-Fatihah to Surah An-Nas"}
            </h3>
            <p className="text-gray-300 text-xs sm:text-sm font-sans leading-relaxed">
              {lang === "bn"
                ? "প্রতিটি আয়াতের মূল আরবি, আন্তর্জাতিক ফনেটিক উচ্চারণ, সহজ বাংলা ভাবানুবাদ এবং শব্দে শব্দে বিশ্লেষণ।"
                : "Every verse with authentic Arabic script, transliteration, vocabulary breakdown, and interpretive clarity."}
            </p>
            <div className="pt-2">
              <a
                href="#surah-list-section"
                className="inline-flex items-center gap-2 bg-gradient-to-r from-[#ff7a18] to-[#ff5500] hover:from-[#ff882e] hover:to-[#ff661a] text-white px-6 py-2.5 rounded-xl font-bold text-sm shadow-[0_6px_18px_rgba(255,113,0,0.4)] active:scale-95 transition-all"
              >
                <span>{lang === "bn" ? "সূরা তালিকা দেখুন" : "Explore All Surahs"}</span>
                <ChevronRight className="size-4" />
              </a>
            </div>
          </div>

          {/* Interactive Visual Graphic */}
          <div className="w-36 h-36 sm:w-44 sm:h-44 bg-[#101929] rounded-2xl border border-slate-700/60 p-3 shadow-inner flex flex-col justify-between shrink-0">
            <div className="flex items-center justify-between text-[11px] font-bold text-gray-300 border-b border-gray-800 pb-2">
              <span>{lang === "bn" ? "পড়ার অগ্রগতি" : "Reading Track"}</span>
              <span className="text-[#00c9ff]">১১৪/১১৪</span>
            </div>
            <div className="space-y-2 py-2">
              <div className="flex items-center justify-between text-xs text-gray-400">
                <span>সূরা ফাতিহা</span>
                <span className="text-[#ff7100] font-bold">৭ আয়াত</span>
              </div>
              <div className="w-full bg-gray-800 h-2 rounded-full overflow-hidden">
                <div className="bg-gradient-to-r from-[#00c9ff] to-[#ff7100] h-full w-full rounded-full"></div>
              </div>
              <div className="flex items-center justify-between text-xs text-gray-400">
                <span>সূরা বাকারা</span>
                <span className="text-[#ff7100] font-bold">২৮৬ আয়াত</span>
              </div>
              <div className="w-full bg-gray-800 h-2 rounded-full overflow-hidden">
                <div className="bg-gradient-to-r from-[#ff7100] to-[#ff8c2e] h-full w-4/5 rounded-full"></div>
              </div>
            </div>
            <div className="text-[10px] text-center text-gray-400 font-sans">
              পবিত্র কুরআনের ৬,২৩৬টি আয়াত
            </div>
          </div>
        </div>

        {/* CARD 4: SOLID VIBRANT ORANGE CARD (Reference: Cownlour Brade / Orange with White Button) */}
        <div className="md:col-span-4 rounded-3xl bg-gradient-to-br from-[#ff7a18] via-[#ff6a00] to-[#e65a00] text-white p-6 sm:p-7 shadow-[0_16px_36px_rgba(255,106,0,0.4),inset_0_1px_1px_rgba(255,255,255,0.3)] flex flex-col justify-between transition-all duration-300 hover:-translate-y-1">
          <div>
            <div className="w-10 h-10 rounded-xl bg-white/20 backdrop-blur-md flex items-center justify-center text-white mb-4 shadow-sm border border-white/20">
              <BookA className="size-5" />
            </div>

            <h3 className="text-2xl font-bold font-serif leading-snug mb-2">
              {lang === "bn" ? "কুরআনিক শব্দকোষ ও রুট লেক্সিকন" : "Quranic Root Lexicon"}
            </h3>

            <p className="text-white/90 text-xs sm:text-sm font-sans leading-relaxed mb-6">
              {lang === "bn"
                ? "আরবি শব্দমূল (Root Words), লিসানুল আরব ও আধুনিক গবেষণার আলোকে ১,৭০০+ মৌলিক শব্দের অর্থকোষ।"
                : "Explore 1,700+ Quranic root words with grammatical contexts and linguistic semantics."}
            </p>
          </div>

          <div>
            <Link
              to="/lexicon"
              className="inline-flex items-center justify-center gap-2 bg-white hover:bg-slate-50 text-[#16233b] px-6 py-2.5 rounded-xl font-bold text-sm shadow-[0_6px_18px_rgba(0,0,0,0.18)] active:scale-95 transition-all"
            >
              <span>{lang === "bn" ? "শব্দকোষে প্রবেশ" : "Open Lexicon"}</span>
              <ChevronRight className="size-4" />
            </Link>
          </div>
        </div>

        {/* ------------------------------------------------------------------ */}
        {/* ROW 3: LOWER LEFT (Col 1-8) & LOWER RIGHT WITH HEADPHONES (Col 9-12)*/}
        {/* ------------------------------------------------------------------ */}

        {/* CARD 5: NAVY WITH INSET FLOATING CARD (Reference: Loash Qualbles & Inset white card with badge 1) */}
        <div className="md:col-span-8 rounded-3xl bg-gradient-to-br from-[#1c2c48] via-[#16233b] to-[#0e1726] border border-[#2a3f65]/60 p-6 sm:p-7 shadow-[0_16px_36px_rgba(5,12,25,0.45),inset_0_1px_1px_rgba(255,255,255,0.08)] flex flex-col sm:flex-row justify-between items-center gap-6 transition-all duration-300 hover:-translate-y-1">
          <div className="space-y-3 max-w-sm text-left">
            <span className="text-[11px] font-bold uppercase tracking-wider text-[#ff8c2e]">
              {lang === "bn" ? "তাত্ত্বিক ও সমকালীন বিষয়" : "THEMATIC RESEARCH & SCIENCE"}
            </span>
            <h3 className="text-xl sm:text-2xl font-bold font-serif text-white leading-snug">
              {lang === "bn"
                ? "মহাবিশ্ব সম্প্রসারণ, সৃষ্টিতত্ত্ব ও বিজ্ঞান"
                : "Cosmology, Embryology & Science"}
            </h3>
            <p className="text-gray-300 text-xs sm:text-sm font-sans leading-relaxed">
              {lang === "bn"
                ? "বিগ ব্যাং, ভূত্বকের ভারসাম্য, সমুদ্রের অদৃশ্য প্রাচীর ও ভ্রূণতত্ত্ব নিয়ে কুরআনের বৈজ্ঞানিক আয়াতসমূহ।"
                : "Explore scientifically coherent Quranic verses on expanding universe, oceans, and life."}
            </p>
            <div className="pt-2">
              <Link
                to="/articles/topics"
                className="inline-flex items-center gap-2 bg-gradient-to-r from-[#ff7a18] to-[#ff5500] hover:from-[#ff882e] hover:to-[#ff661a] text-white px-6 py-2.5 rounded-xl font-bold text-sm shadow-[0_6px_18px_rgba(255,113,0,0.4)] active:scale-95 transition-all"
              >
                <span>{lang === "bn" ? "বিষয়ভিত্তিক গবেষণা" : "Browse Topics"}</span>
                <ChevronRight className="size-4" />
              </Link>
            </div>
          </div>

          {/* Inset White Floating Card with Orange Notification Badge "1" */}
          <div className="relative w-full sm:w-56 bg-white rounded-2xl p-5 shadow-[0_12px_28px_rgba(0,0,0,0.25)] text-slate-800 flex flex-col justify-between border-2 border-slate-100">
            {/* Orange Badge with number 1 like reference */}
            <div className="absolute -top-2.5 -right-2.5 w-7 h-7 rounded-full bg-[#ff7100] text-white font-bold text-xs flex items-center justify-center shadow-[0_4px_10px_rgba(255,113,0,0.5)] border-2 border-white">
              ১
            </div>

            <div className="space-y-2">
              <div className="w-8 h-8 rounded-lg bg-[#16233b] text-white flex items-center justify-center mb-1">
                <Compass className="size-4 text-[#ff7100]" />
              </div>
              <h4 className="font-bold text-sm text-[#16233b]">
                {lang === "bn" ? "১৭টি নির্বাচিত বিষয়" : "17 Curated Themes"}
              </h4>
              <p className="text-slate-500 text-xs leading-normal">
                {lang === "bn" ? "প্রকৃতি, মহাবিশ্ব ও বিজ্ঞানের সমন্বিত রেফারেন্স।" : "Scientific references with root cross-checks."}
              </p>
            </div>

            <div className="mt-3 pt-3 border-t border-slate-100 text-center">
              <Link
                to="/articles/topics"
                className="text-xs font-bold text-[#ff7100] hover:text-[#e65a00] inline-flex items-center gap-1"
              >
                <span>{lang === "bn" ? "তালিকা দেখুন" : "View List"}</span>
                <ChevronRight className="size-3" />
              </Link>
            </div>
          </div>
        </div>

        {/* CARD 6: NAVY BLUE WITH 3D HEADPHONES (Reference: Lower Right Headphones Card) */}
        <div className="md:col-span-4 rounded-3xl bg-gradient-to-br from-[#1c2c48] via-[#16233b] to-[#0e1726] border border-[#2a3f65]/60 p-6 sm:p-7 shadow-[0_16px_36px_rgba(5,12,25,0.45),inset_0_1px_1px_rgba(255,255,255,0.08)] flex flex-col justify-between relative overflow-hidden transition-all duration-300 hover:-translate-y-1">
          {/* Cyan Glow for Audio */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-40 h-40 bg-[#00c9ff]/10 rounded-full blur-3xl pointer-events-none"></div>

          <div>
            <div className="flex items-center justify-between mb-4">
              <span className="text-[11px] font-bold uppercase tracking-wider text-[#00c9ff]">
                {lang === "bn" ? "শ্রুতিমধুর অডিও" : "QURAN AUDIO"}
              </span>
              <span className="flex items-center gap-1 text-[11px] text-gray-400">
                <Radio className="size-3 text-[#ff7100] animate-pulse" />
                <span>লাইভ স্পিচ</span>
              </span>
            </div>

            <h3 className="text-xl sm:text-2xl font-bold font-serif text-white leading-snug mb-2">
              {lang === "bn" ? "কুরআন অডিও ও সরাসরি ভয়েস" : "Audio Recitation & Live AI"}
            </h3>

            <p className="text-gray-300 text-xs sm:text-sm font-sans leading-relaxed mb-4">
              {lang === "bn"
                ? "বিশ্বখ্যাত কারীদের কণ্ঠে আয়াতওয়ারি তিলাওয়াত শুনুন এবং সরাসরি কণ্ঠ শুনে আয়াত অনুসন্ধান করুন।"
                : "Listen to verse-by-verse recitations and use speech recognition."}
            </p>
          </div>

          {/* 3D Headphones Graphic Representation */}
          <div className="py-2 flex flex-col items-center justify-center">
            <div className="relative w-28 h-28 flex items-center justify-center">
              <div className="absolute inset-0 rounded-full border-2 border-dashed border-[#00c9ff]/30 animate-spin" style={{ animationDuration: "20s" }}></div>
              <div className="w-20 h-20 rounded-full bg-gradient-to-br from-[#243757] to-[#121c2e] border border-[#00c9ff]/50 flex items-center justify-center shadow-[0_8px_20px_rgba(0,201,255,0.3)]">
                <Headphones className="size-10 text-[#00c9ff]" />
              </div>
            </div>
          </div>

          <div>
            <Link
              to="/surah/1"
              className="w-full inline-flex items-center justify-center gap-2 bg-[#ff7100] hover:bg-[#ff8224] text-white px-5 py-2.5 rounded-xl font-bold text-sm shadow-[0_6px_16px_rgba(255,113,0,0.4)] active:scale-95 transition-all text-center"
            >
              <span>{lang === "bn" ? "অডিও চালু করুন" : "Play Recitation"}</span>
              <ChevronRight className="size-4" />
            </Link>
          </div>
        </div>

        {/* ------------------------------------------------------------------ */}
        {/* ROW 4: BOTTOM MINI-BENTO (Photocard, Offline Download, Stats)      */}
        {/* ------------------------------------------------------------------ */}

        {/* MINI CARD 1: Cream Photocard Generator */}
        <div className="md:col-span-4 rounded-3xl bg-[#f5f7fc] text-slate-900 p-5 sm:p-6 shadow-[0_12px_24px_rgba(15,25,45,0.06),inset_0_1px_2px_rgba(255,255,255,0.8)] border border-slate-200/80 flex flex-col justify-between transition-all duration-300 hover:-translate-y-1">
          <div>
            <span className="text-[10px] font-bold uppercase tracking-wider text-[#ff7100]">
              {lang === "bn" ? "সোশ্যাল শেয়ারিং" : "PHOTO CARD"}
            </span>
            <h4 className="text-lg font-bold text-[#16233b] font-serif mt-1 mb-2">
              {lang === "bn" ? "আয়াত ফটোর্কার্ড তৈরি করুন" : "Generate Ayah Photo Cards"}
            </h4>
            <p className="text-slate-600 text-xs font-sans leading-relaxed mb-4">
              {lang === "bn" ? "পছন্দের আয়াত দিয়ে সোশ্যাল মিডিয়ায় শেয়ারযোগ্য দৃষ্টিনন্দন ফটোকার্ড তৈরি করুন।" : "Design customized Ayah cards for Facebook and Instagram."}
            </p>
          </div>
          <Link
            to="/photocard"
            className="inline-flex items-center gap-1.5 text-xs font-bold text-[#ff7100] hover:text-[#e65a00]"
          >
            <span>{lang === "bn" ? "ফটোর্কার্ড স্টুডিও" : "Open Studio"}</span>
            <ChevronRight className="size-3.5" />
          </Link>
        </div>

        {/* MINI CARD 2: Orange Offline App Download */}
        <div className="md:col-span-4 rounded-3xl bg-gradient-to-br from-[#ff7a18] via-[#ff6a00] to-[#e65a00] text-white p-5 sm:p-6 shadow-[0_14px_30px_rgba(255,106,0,0.35)] flex flex-col justify-between transition-all duration-300 hover:-translate-y-1">
          <div>
            <span className="text-[10px] font-bold uppercase tracking-wider text-white/80">
              {lang === "bn" ? "অ্যান্ড্রয়েড অ্যাপ" : "ANDROID APK"}
            </span>
            <h4 className="text-lg font-bold text-white font-serif mt-1 mb-2">
              {lang === "bn" ? "অফলাইন কুরআন অন্বেষা" : "Offline Quran Explorer"}
            </h4>
            <p className="text-white/90 text-xs font-sans leading-relaxed mb-4">
              {lang === "bn" ? "ইন্টারনেট ছাড়া সম্পূর্ণ ১১৪টি সূরা, অডিও ও অনুবাদসহ চালানোর জন্য APK ডাউনলোড করুন।" : "Download the full standalone offline APK without needing active internet."}
            </p>
          </div>
          <Link
            to="/download"
            className="inline-flex items-center gap-1.5 text-xs font-bold bg-white text-[#16233b] px-4 py-2 rounded-xl shadow-md w-fit hover:bg-slate-50 transition-colors"
          >
            <span>{lang === "bn" ? "APK ডাউনলোড" : "Download APK"}</span>
            <ChevronRight className="size-3.5" />
          </Link>
        </div>

        {/* MINI CARD 3: Navy Articles & Insights */}
        <div className="md:col-span-4 rounded-3xl bg-gradient-to-br from-[#1c2c48] to-[#121c2e] text-white p-5 sm:p-6 border border-[#2a3f65]/60 shadow-[0_14px_30px_rgba(5,12,25,0.4)] flex flex-col justify-between transition-all duration-300 hover:-translate-y-1">
          <div>
            <span className="text-[10px] font-bold uppercase tracking-wider text-[#00c9ff]">
              {lang === "bn" ? "৩৫০+ গবেষণা" : "350+ ESSAYS"}
            </span>
            <h4 className="text-lg font-bold text-white font-serif mt-1 mb-2">
              {lang === "bn" ? "সমকালীন চিন্তাশীল প্রবন্ধ" : "In-Depth Quranic Studies"}
            </h4>
            <p className="text-gray-300 text-xs font-sans leading-relaxed mb-4">
              {lang === "bn" ? "দ্বীন, সালাত, সিজদা, তূর, লাওহে মাহফুজ ও তাওহীদের ওপর তাত্ত্বিক গবেষণা প্রবন্ধ।" : "Deep theological and linguistic research by contemporary scholars."}
            </p>
          </div>
          <a
            href="#latest-articles-section"
            className="inline-flex items-center gap-1.5 text-xs font-bold text-[#00c9ff] hover:text-white"
          >
            <span>{lang === "bn" ? "প্রবন্ধসমূহ পড়ুন" : "Read Articles"}</span>
            <ChevronRight className="size-3.5" />
          </a>
        </div>

      </div>
    </section>
  );
}
