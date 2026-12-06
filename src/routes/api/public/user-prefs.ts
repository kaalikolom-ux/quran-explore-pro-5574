// src/routes/api/public/user-prefs.ts
import { createFileRoute } from "@tanstack/react-router";
import { z } from "zod";
import { d1Execute, d1QueryOne } from "@/lib/d1";
import { getSessionUserIdFromRequest } from "@/lib/edgeAuthServer";

const CORS_HEADERS: Record<string, string> = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Methods": "GET, POST, OPTIONS",
  "Access-Control-Allow-Headers": "Content-Type, Authorization, X-Requested-With",
};

const NO_STORE_HEADERS: Record<string, string> = {
  ...CORS_HEADERS,
  "Cache-Control": "private, no-cache, no-store, must-revalidate",
  Pragma: "no-cache",
  Expires: "0",
};

const BOOLEAN_LAYER_KEYS = [
  "showArabic",
  "showWordByWord",
  "showTransliteration",
  "showConventionalBn",
  "showConventionalEn",
  "showSahih",
  "showPickthall",
  "showYusufAli",
  "showShakir",
  "showSarwar",
  "showMohsinKhan",
  "showArberry",
  "showModernBn",
  "showModernEn",
  "showScientificBn",
  "showScientificEn",
  "showLexicon",
  "showLexiconModern",
  "showLexiconScientific",
  "showMetaData",
  "showSurahScientificMeaning",
  "showLogicalConsistency",
  "showAudioPlayback",
] as const;

const prefsInputSchema = z
  .object({
    lang: z.enum(["bn", "en"]).optional(),
    arabicFontSize: z.number().min(14).max(48).optional(),
    translationFontSize: z.number().min(10).max(32).optional(),
    audioPlaybackMode: z.enum(["arabic_only", "arabic_and_translation", "translation_only"]).optional(),
    translationAudioTrack: z.enum(["conventional_bn", "modern_bn", "conventional_en", "modern_en"]).optional(),
    wordByWordMode: z.enum(["conventional", "modern", "scientific"]).optional(),
  })
  .catchall(z.boolean().optional());

function sanitizePrefsPayload(raw: Record<string, unknown>): Record<string, unknown> {
  const clean: Record<string, unknown> = {};
  const langVal = raw["lang"];
  if (langVal === "bn" || langVal === "en") clean["lang"] = langVal;

  const arabicFontSize = raw["arabicFontSize"];
  if (typeof arabicFontSize === "number" && Number.isFinite(arabicFontSize)) {
    clean["arabicFontSize"] = Math.min(48, Math.max(14, Math.round(arabicFontSize)));
  }

  const translationFontSize = raw["translationFontSize"];
  if (typeof translationFontSize === "number" && Number.isFinite(translationFontSize)) {
    clean["translationFontSize"] = Math.min(32, Math.max(10, Math.round(translationFontSize)));
  }

  const audioMode = raw["audioPlaybackMode"];
  if (
    audioMode === "arabic_only" ||
    audioMode === "arabic_and_translation" ||
    audioMode === "translation_only"
  ) {
    clean["audioPlaybackMode"] = audioMode;
  }

  const audioTrack = raw["translationAudioTrack"];
  if (
    audioTrack === "conventional_bn" ||
    audioTrack === "modern_bn" ||
    audioTrack === "conventional_en" ||
    audioTrack === "modern_en"
  ) {
    clean["translationAudioTrack"] = audioTrack;
  }

  const wbwMode = raw["wordByWordMode"];
  if (
    wbwMode === "conventional" ||
    wbwMode === "modern" ||
    wbwMode === "scientific"
  ) {
    clean["wordByWordMode"] = wbwMode;
  }

  for (const key of BOOLEAN_LAYER_KEYS) {
    if (typeof raw[key] === "boolean") {
      clean[key] = raw[key];
    }
  }
  return clean;
}

let _tableEnsured = false;
async function ensureUserPreferencesTable() {
  if (_tableEnsured) return;
  try {
    await d1Execute(
      `CREATE TABLE IF NOT EXISTS user_preferences (
        user_id TEXT PRIMARY KEY,
        prefs_json TEXT NOT NULL,
        updated_at TEXT DEFAULT (datetime('now')),
        FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
      )`
    );
    _tableEnsured = true;
  } catch {}
}

export const Route = createFileRoute("/api/public/user-prefs")({
  server: {
    handlers: {
      OPTIONS: async () => new Response(null, { status: 204, headers: CORS_HEADERS }),

      GET: async ({ request }) => {
        try {
          const userId = await getSessionUserIdFromRequest(request);
          if (!userId) {
            return Response.json({ ok: false, prefs: null }, { status: 401, headers: NO_STORE_HEADERS });
          }

          await ensureUserPreferencesTable();
          const row = await d1QueryOne<{ prefs_json: string; updated_at: string }>(
            `SELECT prefs_json, updated_at FROM user_preferences WHERE user_id = ? LIMIT 1`,
            [userId]
          );

          if (!row?.prefs_json) {
            return Response.json(
              { ok: true, prefs: null, updated_at: null },
              { headers: NO_STORE_HEADERS }
            );
          }

          let parsed: Record<string, unknown> | null = null;
          try {
            parsed = sanitizePrefsPayload(JSON.parse(row.prefs_json));
          } catch {
            parsed = null;
          }

          return Response.json(
            { ok: true, prefs: parsed, updated_at: row.updated_at || null },
            { headers: NO_STORE_HEADERS }
          );
        } catch (err: any) {
          return Response.json(
            { ok: false, error: err?.message || "Failed to fetch user preferences" },
            { status: 500, headers: NO_STORE_HEADERS }
          );
        }
      },

      POST: async ({ request }) => {
        try {
          const userId = await getSessionUserIdFromRequest(request);
          if (!userId) {
            return Response.json({ ok: false, error: "unauthorized" }, { status: 401, headers: NO_STORE_HEADERS });
          }

          await ensureUserPreferencesTable();
          const body = (await request.json().catch(() => ({}))) as {
            action?: string;
            prefs?: Record<string, unknown>;
          };

          if (body.action === "reset") {
            await d1Execute(`DELETE FROM user_preferences WHERE user_id = ?`, [userId]);
            return Response.json({ ok: true, prefs: null, reset: true }, { headers: NO_STORE_HEADERS });
          }

          const rawPrefs = body.prefs && typeof body.prefs === "object" ? body.prefs : {};
          const parsedCheck = prefsInputSchema.safeParse(rawPrefs);
          const sanitized = sanitizePrefsPayload(parsedCheck.success ? parsedCheck.data : rawPrefs);
          const updatedAt = new Date().toISOString();

          await d1Execute(
            `INSERT INTO user_preferences (user_id, prefs_json, updated_at)
             VALUES (?, ?, ?)
             ON CONFLICT(user_id) DO UPDATE SET
               prefs_json = excluded.prefs_json,
               updated_at = excluded.updated_at`,
            [userId, JSON.stringify(sanitized), updatedAt]
          );

          return Response.json(
            { ok: true, prefs: sanitized, updated_at: updatedAt },
            { headers: NO_STORE_HEADERS }
          );
        } catch (err: any) {
          return Response.json(
            { ok: false, error: err?.message || "Failed to save user preferences" },
            { status: 500, headers: NO_STORE_HEADERS }
          );
        }
      },
    },
  },
});
