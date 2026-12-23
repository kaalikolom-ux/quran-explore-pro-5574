import { createFileRoute } from "@tanstack/react-router";
import { d1Query, d1Execute, setD1Database } from "@/lib/d1";
import {
  notifySubscribersOfExplorerTranslation,
  scheduleWaitUntil,
  setEmailSender,
} from "@/lib/emailSender";
import { verifyAdmin } from "@/lib/edgeAuthServer";

const CORS_HEADERS: Record<string, string> = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Methods": "GET, POST, OPTIONS",
  "Access-Control-Allow-Headers": "Content-Type, Authorization, X-Requested-With",
};

export const Route = createFileRoute("/api/public/verse-translations")({
  server: {
    handlers: {
      OPTIONS: async () => {
        return new Response(null, {
          status: 204,
          headers: CORS_HEADERS,
        });
      },

      GET: async ({ request }) => {
        try {
          const url = new URL(request.url);
          const surahParam = url.searchParams.get("surah");
          const ayahParam = url.searchParams.get("ayah");

          if (!surahParam) {
            return Response.json(
              { error: "surah parameter is required" },
              { status: 400, headers: CORS_HEADERS }
            );
          }

          const surahId = parseInt(surahParam, 10);
          if (isNaN(surahId) || surahId < 1 || surahId > 114) {
            return Response.json(
              { error: "Invalid surah number" },
              { status: 400, headers: CORS_HEADERS }
            );
          }

          let transSql = "SELECT id, surah, ayah, lang, text, note, updated_at FROM verse_translations WHERE surah = ?";
          let metaSql = "SELECT surah, ayah, meta_bn, meta_en, updated_at FROM ayah_metadata WHERE surah = ?";
          const params: any[] = [surahId];

          if (ayahParam) {
            const ayahNum = parseInt(ayahParam, 10);
            if (!isNaN(ayahNum)) {
              transSql += " AND ayah = ?";
              metaSql += " AND ayah = ?";
              params.push(ayahNum);
            }
          }

          transSql += " ORDER BY ayah ASC, lang ASC";
          metaSql += " ORDER BY ayah ASC";

          let wordSql = "SELECT surah, ayah, word_position, word_arabic, transliteration, root, mode, meaning, notes FROM word_translations WHERE surah = ?";
          let lexiconSql = "SELECT surah, ayah, word_position, arabic, root, mode, meaning_bn, meaning_en, grammar_note, scientific_note FROM ayah_lexicon_rows WHERE surah = ?";
          if (ayahParam) {
            const ayahNum = parseInt(ayahParam, 10);
            if (!isNaN(ayahNum)) {
              wordSql += " AND ayah = ?";
              lexiconSql += " AND ayah = ?";
            }
          }
          wordSql += " ORDER BY ayah ASC, word_position ASC";
          lexiconSql += " ORDER BY ayah ASC, word_position ASC, mode ASC";

          const [translations, metadata, wordTranslations, lexiconRows] = await Promise.all([
            d1Query<any>(transSql, params),
            d1Query<any>(metaSql, params),
            d1Query<any>(wordSql, params),
            d1Query<any>(lexiconSql, params).catch(() => []),
          ]);

          // Build quick lookup map by ayah number
          const byAyah: Record<number, any> = {};

          for (const m of metadata || []) {
            const a = Number(m.ayah);
            if (!byAyah[a]) byAyah[a] = { ayah: a };
            if (m.meta_bn) byAyah[a].meta_bn = m.meta_bn;
            if (m.meta_en) byAyah[a].meta_en = m.meta_en;
          }

          for (const t of translations || []) {
            const a = Number(t.ayah);
            if (!byAyah[a]) byAyah[a] = { ayah: a };
            const cleanText = typeof t.text === "string" ? t.text.trim() : "";
            if (!cleanText || cleanText === "—") continue;

            if (t.lang === "bn" || t.lang === "modern_bn" || t.lang === "modern_translation_bn") {
              byAyah[a].modern_translation_bn = cleanText;
            } else if (t.lang === "en" || t.lang === "modern_en" || t.lang === "modern_translation_en") {
              byAyah[a].modern_translation_en = cleanText;
            } else if (t.lang === "scientific_bn" || t.lang === "scientific_translation_bn") {
              byAyah[a].scientific_translation_bn = cleanText;
            } else if (t.lang === "scientific_en" || t.lang === "scientific_translation_en") {
              byAyah[a].scientific_translation_en = cleanText;
            } else if (t.lang === "bn_std" || t.lang === "conventional_bn") {
              byAyah[a].conventional_bn = cleanText;
            } else if (t.lang === "en_std" || t.lang === "conventional_en") {
              byAyah[a].conventional_en = cleanText;
            }
            if (t.note) {
              byAyah[a].lexicon_modern_notes = t.note;
            }
          }

          for (const w of wordTranslations || []) {
            const a = Number(w.ayah);
            const wPos = Number(w.word_position);
            if (!byAyah[a]) byAyah[a] = { ayah: a };
            if (!byAyah[a].words) byAyah[a].words = {};
            if (!byAyah[a].words[wPos]) byAyah[a].words[wPos] = {};

            const m = String(w.mode || "scientific").toLowerCase();
            if (m === "scientific") {
              byAyah[a].words[wPos].scientific_bn = w.meaning;
            } else if (m === "explorer" || m === "modern") {
              byAyah[a].words[wPos].modern_bn = w.meaning;
            } else if (m === "conventional") {
              byAyah[a].words[wPos].conventional_bn = w.meaning;
            }
            if (w.notes) {
              byAyah[a].words[wPos][`${m}_notes`] = w.notes;
            }
          }

          for (const lx of lexiconRows || []) {
            const a = Number(lx.ayah);
            const wPos = Number(lx.word_position);
            if (!byAyah[a]) byAyah[a] = { ayah: a };
            if (!byAyah[a].words) byAyah[a].words = {};
            if (!byAyah[a].words[wPos]) byAyah[a].words[wPos] = {};
            if (!byAyah[a].lexicon_rows) byAyah[a].lexicon_rows = [];

            const m = String(lx.mode || "conventional").toLowerCase();
            if (m === "scientific") {
              byAyah[a].words[wPos].scientific_bn = lx.meaning_bn;
              if (lx.meaning_en) byAyah[a].words[wPos].scientific_en = lx.meaning_en;
            } else if (m === "explorer" || m === "modern") {
              byAyah[a].words[wPos].modern_bn = lx.meaning_bn;
              if (lx.meaning_en) byAyah[a].words[wPos].modern_en = lx.meaning_en;
            } else if (m === "conventional") {
              byAyah[a].words[wPos].conventional_bn = lx.meaning_bn;
              if (lx.meaning_en) byAyah[a].words[wPos].conventional_en = lx.meaning_en;
            }
            if (lx.root) byAyah[a].words[wPos].root = lx.root;
            if (lx.grammar_note) byAyah[a].words[wPos].grammar_note = lx.grammar_note;
            if (lx.scientific_note) byAyah[a].words[wPos].scientific_note = lx.scientific_note;

            byAyah[a].lexicon_rows.push(lx);
          }

          return Response.json(
            {
              surah: surahId,
              translations: translations || [],
              metadata: metadata || [],
              byAyah,
              total_translations: (translations || []).length,
              total_metadata: (metadata || []).length,
              word_translations: wordTranslations || [],
              total_word_translations: (wordTranslations || []).length,
            },
            {
              headers: {
                ...CORS_HEADERS,
                "Content-Type": "application/json; charset=utf-8",
                "Cache-Control": "public, max-age=15, s-maxage=60, stale-while-revalidate=86400",
                "Cloudflare-CDN-Cache-Control": "max-age=60, stale-while-revalidate=86400",
                "CDN-Cache-Control": "max-age=60, stale-while-revalidate=86400",
              },
            }
          );
        } catch (err: any) {
          return Response.json(
            { error: err?.message || "Failed to fetch verse translations" },
            { status: 500, headers: CORS_HEADERS }
          );
        }
      },

      POST: async ({ request }) => {
        try {
          const reqAny = request as any;
          const cfEnv = reqAny.runtime?.cloudflare?.env || reqAny.env || reqAny.context?.env;
          const cfCtx = reqAny.runtime?.cloudflare?.context || reqAny.context;
          if (cfEnv?.DB) setD1Database(cfEnv.DB);
          if (cfEnv?.EMAIL) setEmailSender(cfEnv.EMAIL);

          const isAdmin = await verifyAdmin(request);
          if (!isAdmin) {
            return Response.json(
              { ok: false, error: "unauthorized" },
              { status: 401, headers: CORS_HEADERS }
            );
          }

          const body = await request.json().catch(() => ({}));
          const surahId = parseInt(body.surah, 10);
          const ayahNumber = parseInt(body.ayah, 10);

          if (isNaN(surahId) || isNaN(ayahNumber) || surahId < 1 || ayahNumber < 1) {
            return Response.json(
              { ok: false, error: "Invalid surah or ayah number" },
              { status: 400, headers: CORS_HEADERS }
            );
          }

          // Snapshot existing "কুরআন অন্বেষা / Qur'an Explorer" translations to detect genuine add/update
          const existingExplorerRows = await d1Query<{ lang: string; text: string }>(
            `SELECT lang, text FROM verse_translations
             WHERE surah = ? AND ayah = ?
               AND lang IN ('bn', 'modern_bn', 'modern_translation_bn', 'en', 'modern_en', 'modern_translation_en')`,
            [surahId, ayahNumber]
          ).catch(() => []);

          const prevExplorerBn =
            existingExplorerRows
              .find((r) => r.lang === "bn" || r.lang === "modern_bn" || r.lang === "modern_translation_bn")
              ?.text?.trim() || "";
          const prevExplorerEn =
            existingExplorerRows
              .find((r) => r.lang === "en" || r.lang === "modern_en" || r.lang === "modern_translation_en")
              ?.text?.trim() || "";

          let nextExplorerBn = "";
          let nextExplorerEn = "";

          // Single row update (e.g., from admin panel single-field edit)
          if (body.lang && body.text !== undefined) {
            const lang = String(body.lang).trim();
            const text = String(body.text || "").trim();
            const note = body.note ? String(body.note).trim() : null;
            const targetId = body.id || `vt_${surahId}_${ayahNumber}_${lang}`;

            if (lang === "bn" || lang === "modern_bn" || lang === "modern_translation_bn") {
              nextExplorerBn = text;
            } else if (lang === "en" || lang === "modern_en" || lang === "modern_translation_en") {
              nextExplorerEn = text;
            }

            if (text.length > 0 && text !== "—") {
              await d1Execute(
                `INSERT INTO verse_translations (id, surah, ayah, lang, text, note, updated_at)
                 VALUES (?, ?, ?, ?, ?, ?, datetime('now'))
                 ON CONFLICT(surah, ayah, lang) DO UPDATE SET
                   text = excluded.text,
                   note = coalesce(excluded.note, verse_translations.note),
                   updated_at = datetime('now')`,
                [targetId, surahId, ayahNumber, lang, text, note]
              );
            } else {
              await d1Execute(
                "DELETE FROM verse_translations WHERE surah = ? AND ayah = ? AND lang = ?",
                [surahId, ayahNumber, lang]
              );
            }
          }

          // Comprehensive multi-field update (from surah page inline editor or bulk admin)
          const translationMappings: Array<{ lang: string; val: any; note?: string }> = [];

          if (body.modern_translation_bn !== undefined) {
            nextExplorerBn = String(body.modern_translation_bn || "").trim();
            translationMappings.push({ lang: "bn", val: body.modern_translation_bn });
          }
          if (body.modern_translation_en !== undefined) {
            nextExplorerEn = String(body.modern_translation_en || "").trim();
            translationMappings.push({ lang: "en", val: body.modern_translation_en });
          }
          if (body.scientific_translation_bn !== undefined) {
            translationMappings.push({ lang: "scientific_bn", val: body.scientific_translation_bn });
          }
          if (body.scientific_translation_en !== undefined) {
            translationMappings.push({ lang: "scientific_en", val: body.scientific_translation_en });
          }
          if (body.conventional_bn !== undefined) {
            translationMappings.push({ lang: "bn_std", val: body.conventional_bn, note: body.meta_bn });
          }
          if (body.conventional_en !== undefined) {
            translationMappings.push({ lang: "en_std", val: body.conventional_en, note: body.meta_en });
          }

          for (const item of translationMappings) {
            const tText = typeof item.val === "string" ? item.val.trim() : "";
            const tNote = item.note ? String(item.note).trim() : (body.lexicon_modern_notes ? String(body.lexicon_modern_notes).trim() : null);
            const targetId = `vt_${surahId}_${ayahNumber}_${item.lang}`;

            if (tText.length > 0 && tText !== "—") {
              await d1Execute(
                `INSERT INTO verse_translations (id, surah, ayah, lang, text, note, updated_at)
                 VALUES (?, ?, ?, ?, ?, ?, datetime('now'))
                 ON CONFLICT(surah, ayah, lang) DO UPDATE SET
                   text = excluded.text,
                   note = coalesce(excluded.note, verse_translations.note),
                   updated_at = datetime('now')`,
                [targetId, surahId, ayahNumber, item.lang, tText, tNote]
              );
            } else if (body.allow_delete) {
              await d1Execute(
                "DELETE FROM verse_translations WHERE surah = ? AND ayah = ? AND lang = ?",
                [surahId, ayahNumber, item.lang]
              );
            }
          }

          // Word translations upsert into D1 SQLite
          if (Array.isArray(body.word_translations)) {
            for (const wt of body.word_translations) {
              const wPos = parseInt(wt.word_position || wt.word, 10);
              const wAr = String(wt.word_arabic || wt.text || "").trim();
              const wMode = String(wt.mode || "scientific").toLowerCase();
              const wMeaning = String(wt.meaning || wt.meaning_bn || "").trim();
              const wTranslit = wt.transliteration ? String(wt.transliteration).trim() : null;
              const wRoot = wt.root ? String(wt.root).trim() : null;
              const wNotes = wt.notes ? String(wt.notes).trim() : null;
              const wtId = wt.id || `${surahId}:${ayahNumber}:${wPos}:${wMode}`;

              if (!isNaN(wPos) && wPos > 0 && wAr && wMeaning) {
                await d1Execute(
                  `INSERT INTO word_translations (
                     id, surah, ayah, word_position, word_arabic, transliteration, root, mode, meaning, notes, updated_at
                   ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, datetime('now'))
                   ON CONFLICT(surah, ayah, word_position, mode) DO UPDATE SET
                     word_arabic = excluded.word_arabic,
                     transliteration = coalesce(excluded.transliteration, word_translations.transliteration),
                     root = coalesce(excluded.root, word_translations.root),
                     meaning = excluded.meaning,
                     notes = excluded.notes,
                     updated_at = datetime('now')`,
                  [wtId, surahId, ayahNumber, wPos, wAr, wTranslit, wRoot, wMode, wMeaning, wNotes]
                );
              }
            }
          }

          // Ayah metadata upsert
          const metaBn = typeof body.meta_bn === "string" ? body.meta_bn.trim() : null;
          const metaEn = typeof body.meta_en === "string" ? body.meta_en.trim() : null;

          if (metaBn !== null || metaEn !== null) {
            await d1Execute(
              `INSERT INTO ayah_metadata (surah, ayah, meta_bn, meta_en, updated_at)
               VALUES (?, ?, ?, ?, datetime('now'))
               ON CONFLICT(surah, ayah) DO UPDATE SET
                 meta_bn = coalesce(excluded.meta_bn, ayah_metadata.meta_bn),
                 meta_en = coalesce(excluded.meta_en, ayah_metadata.meta_en),
                 updated_at = datetime('now')`,
              [surahId, ayahNumber, metaBn, metaEn]
            );
          }

          const bnUpdated = Boolean(nextExplorerBn && nextExplorerBn !== "—" && nextExplorerBn !== prevExplorerBn);
          const enUpdated = Boolean(nextExplorerEn && nextExplorerEn !== "—" && nextExplorerEn !== prevExplorerEn);
          const shouldNotifyExplorer =
            (bnUpdated || enUpdated) &&
            body.notify_subscribers !== false &&
            body.skip_email_notify !== true;

          if (shouldNotifyExplorer) {
            const finalBnForMail = bnUpdated ? nextExplorerBn : (nextExplorerBn || prevExplorerBn || undefined);
            const finalEnForMail = enUpdated ? nextExplorerEn : (nextExplorerEn || prevExplorerEn || undefined);
            scheduleWaitUntil(
              cfCtx,
              notifySubscribersOfExplorerTranslation({
                surah: surahId,
                ayah: ayahNumber,
                ...(typeof body.ayah_arabic === "string" && body.ayah_arabic.trim()
                  ? { ayahArabic: body.ayah_arabic.trim() }
                  : {}),
                ...(finalBnForMail ? { modernBn: finalBnForMail } : {}),
                ...(finalEnForMail ? { modernEn: finalEnForMail } : {}),
                isNew: !prevExplorerBn && !prevExplorerEn,
                respectAutoSend: true,
                env: cfEnv,
              })
            );
          }

          return Response.json(
            {
              ok: true,
              surah: surahId,
              ayah: ayahNumber,
              explorerEmailQueued: shouldNotifyExplorer,
              updated_at: new Date().toISOString(),
              message: "Verse translations and metadata saved successfully in Edge D1",
            },
            {
              status: 200,
              headers: {
                ...CORS_HEADERS,
                "Content-Type": "application/json; charset=utf-8",
              },
            }
          );
        } catch (err: any) {
          console.error("[Verse Translations Edge API Error]:", err);
          return Response.json(
            { ok: false, error: err?.message || "Failed to save verse translations" },
            { status: 500, headers: CORS_HEADERS }
          );
        }
      },
    },
  },
});
