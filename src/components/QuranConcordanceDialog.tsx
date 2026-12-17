// src/components/QuranConcordanceDialog.tsx
// Reusable GreentechApps Al-Quran Style Root, Lemma & Exact Word Concordance Explorer Modal

import React, { useEffect, useMemo, useState } from "react";
import { Link } from "@tanstack/react-router";
import { getSurahSlugParam } from "@/lib/quranSlugs";
import {
  BookOpen,
  ChevronLeft,
  ChevronRight,
  ExternalLink,
  Filter,
  Loader2,
  Sparkles,
} from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { usePrefs } from "@/lib/prefs";
import { localNumber } from "@/lib/quran";
import { ALL_SURAHS_DATABASE } from "@/lib/quranSearchEngine";
import {
  buildExactWordConcordance,
  buildLemmaConcordance,
  buildRootConcordance,
  ConcordanceAyahRef,
  ConcordanceDerivedForm,
  ConcordanceResult,
  fetchSearchDictionary,
  hydrateConcordancePage,
  HydratedConcordanceAyah,
} from "@/lib/quranLexiconSearchEngine";
import { formatRootSpaced, isVerseEndMarkerToken } from "@/lib/arabicTokenizer";

export type ConcordanceMode = "root" | "lemma" | "exact";

export interface ConcordanceTarget {
  mode: ConcordanceMode;
  arabicText: string;
  root?: string | undefined;
  lemma?: string | undefined;
  grammar?: string | undefined;
  transliteration?: string | undefined;
  meaningBn?: string | undefined;
  meaningEn?: string | undefined;
  initialExactDiacritics?: boolean | undefined;
}

interface QuranConcordanceDialogProps {
  target: ConcordanceTarget | null;
  onClose: () => void;
  onNavigateAyah?: (() => void) | undefined;
  onSwitchTarget?: ((next: ConcordanceTarget) => void) | undefined;
}

const SURAH_NAME_MAP = new Map<number, { name_bn: string; name_en: string }>(
  ALL_SURAHS_DATABASE.map((s) => [s.id, { name_bn: s.name_bn, name_en: s.name_en }])
);

const PAGE_SIZE = 15;

export function QuranConcordanceDialog({
  target,
  onClose,
  onNavigateAyah,
}: QuranConcordanceDialogProps) {
  const { lang } = usePrefs();
  const [activeMode, setActiveMode] = useState<ConcordanceMode>("root");
  const [matchDiacritics, setMatchDiacritics] = useState(false);
  const [selectedFormNorm, setSelectedFormNorm] = useState<string | null>(null);
  const [page, setPage] = useState(1);

  const [concordance, setConcordance] = useState<ConcordanceResult | null>(null);
  const [isDictLoading, setIsDictLoading] = useState(false);
  const [hydratedAyahs, setHydratedAyahs] = useState<HydratedConcordanceAyah[]>([]);
  const [isAyahsLoading, setIsAyahsLoading] = useState(false);

  useEffect(() => {
    if (!target) return;
    setActiveMode(target.mode);
    setMatchDiacritics(Boolean(target.initialExactDiacritics));
    setSelectedFormNorm(null);
    setPage(1);
  }, [target]);

  useEffect(() => {
    setSelectedFormNorm(null);
    setPage(1);
  }, [activeMode, matchDiacritics]);

  // 1. Compute full-Quran Root / Lemma / Exact concordance from cached search-dictionary.json
  useEffect(() => {
    if (!target) {
      setConcordance(null);
      return;
    }

    let cancelled = false;
    setIsDictLoading(true);

    (async () => {
      try {
        const dict = await fetchSearchDictionary();
        if (cancelled) return;

        let res: ConcordanceResult;
        if (activeMode === "root") {
          const rootQuery = target.root || target.arabicText;
          res = buildRootConcordance(rootQuery, dict, {
            meaningBn: target.meaningBn,
            meaningEn: target.meaningEn,
          });
        } else if (activeMode === "lemma") {
          const lemmaQuery = target.lemma || target.arabicText;
          res = buildLemmaConcordance(lemmaQuery, dict, target.root);
        } else {
          res = buildExactWordConcordance(target.arabicText, dict, {
            matchDiacritics,
            allowSubstringFallback: true,
          });
        }

        if (!cancelled) {
          setConcordance(res);
          setIsDictLoading(false);
        }
      } catch {
        if (!cancelled) setIsDictLoading(false);
      }
    })();

    return () => {
      cancelled = true;
    };
  }, [target, activeMode, matchDiacritics]);

  // Optional sub-filter by clicking a specific derived surface word form pill
  const activeRefs: ConcordanceAyahRef[] = useMemo(() => {
    if (!concordance) return [];
    if (!selectedFormNorm) return concordance.ayahRefs;

    const form = concordance.derivedForms.find((f) => f.wordNorm === selectedFormNorm);
    if (!form) return concordance.ayahRefs;

    const byKey = new Map<number, ConcordanceAyahRef>();
    for (const [surah, ayah, pos] of form.refs) {
      const key = (surah << 10) | ayah;
      const existing = byKey.get(key);
      if (existing) {
        if (!existing.positions.includes(pos)) existing.positions.push(pos);
      } else {
        byKey.set(key, { surah, ayah, positions: [pos] });
      }
    }
    return Array.from(byKey.values()).sort((a, b) => a.surah - b.surah || a.ayah - b.ayah);
  }, [concordance, selectedFormNorm]);

  const totalPages = Math.max(1, Math.ceil(activeRefs.length / PAGE_SIZE));
  const safePage = Math.min(page, totalPages);

  // 2. Hydrate ONLY visible page verses from cached Surah JSONs
  useEffect(() => {
    if (!target || activeRefs.length === 0) {
      setHydratedAyahs([]);
      return;
    }

    let cancelled = false;
    setIsAyahsLoading(true);

    hydrateConcordancePage(activeRefs, safePage, PAGE_SIZE)
      .then((rows) => {
        if (!cancelled) {
          setHydratedAyahs(rows);
          setIsAyahsLoading(false);
        }
      })
      .catch(() => {
        if (!cancelled) setIsAyahsLoading(false);
      });

    return () => {
      cancelled = true;
    };
  }, [target, activeRefs, safePage]);

  if (!target) return null;

  const canRoot = Boolean(target.root || concordance?.rootNorm);
  const canLemma = Boolean(target.lemma || concordance?.lemmaClean || target.mode === "lemma");
  const canExact = Boolean(target.arabicText && target.mode !== "root");

  const resolvedRoot = target.root || concordance?.rootNorm || "";
  const resolvedLemma = target.lemma || concordance?.lemmaClean || "";

  const displayTitle =
    activeMode === "root" && resolvedRoot
      ? formatRootSpaced(resolvedRoot)
      : activeMode === "lemma" && resolvedLemma
      ? resolvedLemma
      : concordance?.titleArabic || target.arabicText;

  const filteredTotalOccurrences = selectedFormNorm
    ? concordance?.derivedForms.find((f) => f.wordNorm === selectedFormNorm)?.count || activeRefs.length
    : concordance?.totalOccurrences || 0;

  return (
    <Dialog open={!!target} onOpenChange={(open) => !open && onClose()}>
      <DialogContent className="max-h-[92vh] w-[calc(100vw-1rem)] sm:max-w-3xl p-0 gap-0 overflow-hidden flex flex-col border border-border/80 bg-card shadow-2xl rounded-2xl">
        {/* Header Summary */}
        <DialogHeader className="p-4 sm:p-5 pb-3 border-b border-border/60 bg-muted/25 text-center shrink-0 space-y-2">
          <div className="flex items-center justify-center gap-2 flex-wrap">
            {(target.grammar || concordance?.grammar) && (
              <span className="inline-flex items-center gap-1.5 rounded-full bg-primary/10 border border-primary/25 px-2.5 py-0.5 text-[11px] font-semibold text-primary">
                <span className="size-1.5 rounded-full bg-primary" />
                {target.grammar || concordance?.grammar}
              </span>
            )}
            <span className="inline-flex items-center gap-1 rounded-full bg-[#b88e58]/15 border border-[#b88e58]/35 px-2.5 py-0.5 text-[11px] font-bold text-[#8a6212] dark:text-[#ecd599]">
              {activeMode === "root"
                ? lang === "bn" ? "রূট ভিত্তিক অনুসন্ধান (Root)" : "Root Search"
                : activeMode === "lemma"
                ? lang === "bn" ? "মূল শব্দ / লেম্মা (Lemma)" : "Lemma / Base Word"
                : lang === "bn" ? "নির্দিষ্ট শব্দ (Exact Word)" : "Exact Word"}
            </span>
          </div>

          <DialogTitle className="arabic text-3xl sm:text-4xl font-bold text-foreground tracking-wide leading-relaxed">
            {displayTitle}
          </DialogTitle>

          {(target.transliteration || concordance?.titleSub) && (
            <p className="text-xs italic font-mono font-semibold text-[#946300] dark:text-[#ecd599]">
              {target.transliteration ? `[${target.transliteration}]` : concordance?.titleSub}
            </p>
          )}

          {(target.meaningBn || concordance?.meaningBn || target.meaningEn || concordance?.meaningEn) && (
            <div className="space-y-0.5 max-w-xl mx-auto">
              {(target.meaningBn || concordance?.meaningBn) && (
                <p className="text-sm font-semibold text-foreground/95">
                  "{target.meaningBn || concordance?.meaningBn}"
                </p>
              )}
              {(target.meaningEn || concordance?.meaningEn) && (
                <p className="text-xs text-muted-foreground italic">
                  "{target.meaningEn || concordance?.meaningEn}"
                </p>
              )}
            </div>
          )}

          {/* Root & Lemma Metadata Chips */}
          {(resolvedRoot || resolvedLemma) && (
            <div className="grid grid-cols-2 gap-2 max-w-xs mx-auto pt-1">
              <div className="rounded-xl border border-border/70 bg-card p-2 text-center shadow-2xs">
                <span className="text-[10px] text-muted-foreground block">
                  {lang === "bn" ? "মূল শব্দ (Lemma)" : "Lemma"}
                </span>
                <span className="arabic text-sm sm:text-base font-bold text-foreground">
                  {resolvedLemma || "—"}
                </span>
              </div>
              <div className="rounded-xl border border-border/70 bg-card p-2 text-center shadow-2xs">
                <span className="text-[10px] text-muted-foreground block">
                  {lang === "bn" ? "মূল ধাতু (Root)" : "Root"}
                </span>
                <span className="arabic text-sm sm:text-base font-bold text-primary">
                  {resolvedRoot ? formatRootSpaced(resolvedRoot) : "অব্যয় / সর্বনাম"}
                </span>
              </div>
            </div>
          )}

          {/* Greentech Style Mode Switcher */}
          <div className="flex flex-wrap items-center justify-center gap-1.5 pt-2">
            <div className="inline-flex flex-wrap items-center justify-center gap-1 p-1 rounded-xl bg-muted/80 border border-border/60">
              {canExact && (
                <button
                  type="button"
                  onClick={() => setActiveMode("exact")}
                  className={`flex items-center gap-1.5 rounded-lg px-2.5 py-1 text-xs font-medium transition-all cursor-pointer ${
                    activeMode === "exact"
                      ? "bg-background text-foreground shadow-xs font-bold"
                      : "text-muted-foreground hover:text-foreground"
                  }`}
                >
                  <BookOpen className="size-3.5" />
                  <span>{lang === "bn" ? "হুবহু এই শব্দ" : "Exact Word"}</span>
                </button>
              )}
              {canLemma && (
                <button
                  type="button"
                  onClick={() => setActiveMode("lemma")}
                  className={`flex items-center gap-1.5 rounded-lg px-2.5 py-1 text-xs font-medium transition-all cursor-pointer ${
                    activeMode === "lemma"
                      ? "bg-background text-primary shadow-xs font-bold"
                      : "text-muted-foreground hover:text-foreground"
                  }`}
                >
                  <Filter className="size-3.5 text-primary" />
                  <span>{lang === "bn" ? "মূল শব্দ (Lemma)" : "By Lemma"}</span>
                </button>
              )}
              <button
                type="button"
                disabled={!canRoot}
                onClick={() => setActiveMode("root")}
                className={`flex items-center gap-1.5 rounded-lg px-2.5 py-1 text-xs font-medium transition-all cursor-pointer ${
                  activeMode === "root"
                    ? "bg-background text-[#0f5c4d] dark:text-[#ecd599] shadow-xs font-bold"
                    : "text-muted-foreground hover:text-foreground disabled:opacity-40 disabled:cursor-not-allowed"
                }`}
              >
                <Sparkles className="size-3.5 text-[#b88e58]" />
                <span>
                  {lang === "bn"
                    ? `মূল রূট${resolvedRoot ? ` (${formatRootSpaced(resolvedRoot)})` : ""}`
                    : `Root${resolvedRoot ? ` (${formatRootSpaced(resolvedRoot)})` : ""}`}
                </span>
              </button>
            </div>

            {activeMode === "exact" && (
              <button
                type="button"
                onClick={() => setMatchDiacritics((v) => !v)}
                className={`rounded-xl px-2.5 py-1.5 text-[11px] font-semibold border transition-all cursor-pointer ${
                  matchDiacritics
                    ? "bg-amber-500/15 border-amber-500/40 text-amber-700 dark:text-amber-300"
                    : "bg-muted/60 border-border text-muted-foreground hover:text-foreground"
                }`}
                title="হরকত/তাশকীলসহ নাকি তাশকীল ছাড়া মিলানো হবে"
              >
                {matchDiacritics
                  ? lang === "bn" ? "✓ হুবহু তাশকীলসহ (Exact)" : "✓ With Tashkeel"
                  : lang === "bn" ? "হরকত ছাড়া সমরূপ (Greentech)" : "Normalized (Greentech)"}
              </button>
            )}
          </div>
        </DialogHeader>

        {/* Scrollable Concordance Body */}
        <div className="flex-1 overflow-y-auto p-4 space-y-3.5">
          {/* Status bar */}
          <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-muted-foreground border-b border-border/40 pb-2">
            <span>
              {activeMode === "root"
                ? `মূল রূট "${formatRootSpaced(resolvedRoot)}" থেকে গঠিত সকল শব্দের তালিকা ও আয়াত`
                : activeMode === "lemma"
                ? `মূল শব্দ "${resolvedLemma}"-এর সকল রূপ ও ব্যবহার`
                : matchDiacritics
                ? `তাশকীলসহ হুবহু "${target.arabicText}" শব্দের ব্যবহার`
                : `হরকত-নিরপেক্ষ "${target.arabicText}" শব্দের ব্যবহার`}
            </span>
            <span className="font-bold text-foreground bg-muted px-2.5 py-0.5 rounded-full">
              {localNumber(activeRefs.length, lang)}টি আয়াতে {localNumber(filteredTotalOccurrences, lang)} বার
            </span>
          </div>

          {/* Derived Surface Forms Filter Pills (Root & Lemma Modes) */}
          {concordance && concordance.derivedForms.length > 1 && (
            <div className="space-y-1.5">
              <div className="flex items-center justify-between text-[11px] text-muted-foreground font-semibold">
                <span>
                  {lang === "bn"
                    ? `কুরআনে ব্যবহৃত রূপসমূহ (${localNumber(concordance.derivedForms.length, lang)}টি রূপ — ফিল্টার করতে ক্লিক করুন):`
                    : `Derived forms (${concordance.derivedForms.length} forms):`}
                </span>
                {selectedFormNorm && (
                  <button
                    type="button"
                    onClick={() => {
                      setSelectedFormNorm(null);
                      setPage(1);
                    }}
                    className="text-primary hover:underline cursor-pointer"
                  >
                    {lang === "bn" ? "সব রূপ দেখুন" : "Show all"}
                  </button>
                )}
              </div>

              <div className="flex flex-wrap gap-1.5 max-h-28 overflow-y-auto pr-1">
                {concordance.derivedForms.slice(0, 36).map((df: ConcordanceDerivedForm) => {
                  const isActive = selectedFormNorm === df.wordNorm;
                  return (
                    <button
                      key={df.wordNorm}
                      type="button"
                      onClick={() => {
                        setSelectedFormNorm((prev) => (prev === df.wordNorm ? null : df.wordNorm));
                        setPage(1);
                      }}
                      className={`inline-flex items-center gap-1.5 rounded-lg px-2.5 py-1 text-xs border transition-all cursor-pointer ${
                        isActive
                          ? "bg-primary text-primary-foreground border-primary shadow-xs font-bold"
                          : "bg-muted/40 hover:bg-muted border-border/70 text-foreground"
                      }`}
                      title={`${df.meaningBn || df.transliteration} (${df.count} বার)`}
                    >
                      <span className="arabic text-sm leading-normal">{df.word}</span>
                      <span
                        className={`text-[10px] font-mono px-1 rounded ${
                          isActive ? "bg-white/20 text-white" : "bg-background text-muted-foreground"
                        }`}
                      >
                        {localNumber(df.count, lang)}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {/* Verse Results */}
          {isDictLoading || isAyahsLoading ? (
            <div className="py-14 text-center text-xs text-muted-foreground flex flex-col items-center gap-2.5">
              <Loader2 className="size-6 animate-spin text-primary" />
              <span>
                {isDictLoading
                  ? lang === "bn"
                    ? "কুরআনিক শব্দভাণ্ডার (৭৭,৪২৯ শব্দ) লোড হচ্ছে..."
                    : "Loading Quran word concordance index..."
                  : lang === "bn"
                  ? "আয়াতসমূহ সাজানো হচ্ছে..."
                  : "Loading matching verses..."}
              </span>
            </div>
          ) : hydratedAyahs.length === 0 ? (
            <div className="py-12 text-center space-y-2 text-xs text-muted-foreground">
              <p className="text-sm font-semibold text-foreground">
                {lang === "bn" ? "কোনো ফলাফল পাওয়া যায়নি" : "No occurrences found"}
              </p>
              {activeMode === "exact" && matchDiacritics && (
                <button
                  type="button"
                  onClick={() => setMatchDiacritics(false)}
                  className="text-primary font-semibold hover:underline cursor-pointer"
                >
                  {lang === "bn"
                    ? "তাশকীল ছাড়া (Greentech Tokenizer) অনুসন্ধান করে দেখুন →"
                    : "Try diacritic-insensitive search →"}
                </button>
              )}
            </div>
          ) : (
            <div className="space-y-3">
              {hydratedAyahs.map((item) => {
                const surahMeta = SURAH_NAME_MAP.get(item.surah);
                const posSet = new Set(item.positions);
                const matchedWords = item.words.filter((w) => posSet.has(Number(w.position)));

                return (
                  <div
                    key={`${item.surah}:${item.ayah}`}
                    className="rounded-xl border border-border/75 bg-card p-3.5 sm:p-4 space-y-2.5 shadow-2xs hover:border-primary/45 transition-all"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="inline-flex items-center gap-1.5 text-xs font-bold text-foreground font-mono">
                        <span className="size-2 rounded-full bg-primary shrink-0" />
                        {lang === "bn" ? surahMeta?.name_bn || `সুরা ${item.surah}` : surahMeta?.name_en || `Surah ${item.surah}`}{" "}
                        ({localNumber(item.surah, lang)}:{localNumber(item.ayah, lang)})
                      </span>

                      <Link
                        to="/surah/$id/$ayah"
                        params={{ id: getSurahSlugParam(item.surah), ayah: String(item.ayah) }}
                        onClick={() => {
                          onClose();
                          onNavigateAyah?.();
                        }}
                        className="inline-flex items-center gap-1 text-[11px] font-semibold text-primary hover:underline cursor-pointer shrink-0"
                      >
                        <span>{lang === "bn" ? "আয়াতে যান" : "Open Ayah"}</span>
                        <ExternalLink className="size-3" />
                      </Link>
                    </div>

                    {/* Full RTL Quran Verse with Highlighted Words */}
                    <div
                      dir="rtl"
                      className="flex flex-wrap items-center justify-start gap-x-1.5 gap-y-2 py-1 leading-loose"
                    >
                      {item.words
                        .filter((w) => !isVerseEndMarkerToken(w))
                        .map((w, idx) => {
                          const isMatch = posSet.has(Number(w.position));
                          return (
                            <span
                              key={idx}
                              className={`arabic text-lg sm:text-xl rounded-md px-1.5 py-0.5 transition-all ${
                                isMatch
                                  ? "bg-primary/20 text-primary dark:bg-[#e0ceba]/20 dark:text-[#ecd599] font-bold border border-primary/40 dark:border-[#e0ceba]/40 shadow-2xs"
                                  : "text-foreground/90 font-normal"
                              }`}
                            >
                              {w.text_uthmani}
                            </span>
                          );
                        })}
                    </div>

                    {/* Verse Translation */}
                    {(lang === "en" ? item.translationEn || item.translationBn : item.translationBn) && (
                      <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed border-t border-border/40 pt-2">
                        {lang === "en" ? item.translationEn || item.translationBn : item.translationBn}
                      </p>
                    )}

                    {/* Matched Word Breakdown Chips */}
                    {matchedWords.length > 0 && (
                      <div className="flex flex-wrap gap-1.5 pt-0.5">
                        {matchedWords.map((mw, mIdx) => (
                          <div
                            key={mIdx}
                            className="inline-flex items-center gap-1.5 rounded-lg bg-muted/50 px-2.5 py-1 border border-border/50 text-[11px]"
                          >
                            <span className="arabic text-sm font-bold text-foreground">
                              {mw.text_uthmani}
                            </span>
                            {mw.transliteration && (
                              <span className="italic font-mono text-[#946300] dark:text-[#ecd599]">
                                [{mw.transliteration}]
                              </span>
                            )}
                            {mw.translation_bn && (
                              <span className="text-foreground/85">: {mw.translation_bn}</span>
                            )}
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          )}

          {/* Pagination */}
          {totalPages > 1 && (
            <div className="pt-2 flex items-center justify-between gap-2 border-t border-border/50 text-xs">
              <button
                type="button"
                disabled={safePage <= 1}
                onClick={() => setPage((p) => Math.max(1, p - 1))}
                className="inline-flex items-center gap-1 rounded-lg border border-border bg-card px-2.5 py-1.5 font-semibold text-foreground hover:bg-muted disabled:opacity-40 cursor-pointer"
              >
                <ChevronLeft className="size-3.5" />
                <span>{lang === "bn" ? "পূর্ববর্তী" : "Prev"}</span>
              </button>

              <span className="text-muted-foreground font-medium">
                {lang === "bn"
                  ? `পৃষ্ঠা ${localNumber(safePage, lang)} / ${localNumber(totalPages, lang)}`
                  : `Page ${safePage} / ${totalPages}`}
              </span>

              <button
                type="button"
                disabled={safePage >= totalPages}
                onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
                className="inline-flex items-center gap-1 rounded-lg border border-border bg-card px-2.5 py-1.5 font-semibold text-foreground hover:bg-muted disabled:opacity-40 cursor-pointer"
              >
                <span>{lang === "bn" ? "পরবর্তী" : "Next"}</span>
                <ChevronRight className="size-3.5" />
              </button>
            </div>
          )}
        </div>
      </DialogContent>
    </Dialog>
  );
}
