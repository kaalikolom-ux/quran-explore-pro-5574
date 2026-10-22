// src/routes/api/public/ayah-lexicon.ts
import { createFileRoute } from "@tanstack/react-router";
import { d1Query, d1Execute } from "@/lib/d1";
import { verifyAdmin } from "@/lib/edgeAuthServer";

const CORS_HEADERS: Record<string, string> = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Methods": "GET, POST, PUT, DELETE, OPTIONS",
  "Access-Control-Allow-Headers": "Content-Type, Authorization, X-Requested-With",
};

export const Route = createFileRoute("/api/public/ayah-lexicon")({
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
          const modeParam = url.searchParams.get("mode");

          let sql = "SELECT id, surah, ayah, word_position, arabic, root, mode, meaning_bn, meaning_en, grammar_note, scientific_note, created_at, updated_at FROM ayah_lexicon_rows WHERE 1=1";
          const params: any[] = [];

          if (surahParam) {
            const sId = parseInt(surahParam, 10);
            if (!isNaN(sId)) {
              sql += " AND surah = ?";
              params.push(sId);
            }
          }

          if (ayahParam) {
            const aNum = parseInt(ayahParam, 10);
            if (!isNaN(aNum)) {
              sql += " AND ayah = ?";
              params.push(aNum);
            }
          }

          if (modeParam && modeParam !== "all") {
            sql += " AND mode = ?";
            params.push(modeParam);
          }

          sql += " ORDER BY surah ASC, ayah ASC, word_position ASC, mode ASC";

          const rows = await d1Query<any>(sql, params);

          return Response.json(
            {
              success: true,
              rows: rows || [],
              count: (rows || []).length,
            },
            {
              headers: {
                ...CORS_HEADERS,
                "Content-Type": "application/json; charset=utf-8",
                "Cache-Control": "public, max-age=60, s-maxage=300, stale-while-revalidate=86400",
              },
            }
          );
        } catch (err: any) {
          return Response.json(
            { success: false, error: err?.message || "Failed to fetch ayah lexicon rows from D1" },
            { status: 500, headers: CORS_HEADERS }
          );
        }
      },

      POST: async ({ request }) => {
        try {
          const authHeader = request.headers.get("Authorization");
          const isAdmin = await verifyAdmin(authHeader);
          if (!isAdmin) {
            return Response.json(
              { error: "Unauthorized: Admin privileges required" },
              { status: 401, headers: CORS_HEADERS }
            );
          }

          const body = await request.json();
          if (!body || !body.surah || !body.ayah || !body.word_position || !body.arabic || !body.meaning_bn) {
            return Response.json(
              { error: "Missing required fields (surah, ayah, word_position, arabic, meaning_bn)" },
              { status: 400, headers: CORS_HEADERS }
            );
          }

          const surah = parseInt(body.surah, 10);
          const ayah = parseInt(body.ayah, 10);
          const word_position = parseInt(body.word_position, 10);
          const mode = body.mode ? String(body.mode).trim().toLowerCase() : "conventional";
          const id = body.id || `lex_${surah}_${ayah}_${word_position}_${mode}`;
          const arabic = String(body.arabic).trim();
          const root = body.root ? String(body.root).trim() : null;
          const meaning_bn = String(body.meaning_bn).trim();
          const meaning_en = body.meaning_en ? String(body.meaning_en).trim() : null;
          const grammar_note = body.grammar_note ? String(body.grammar_note).trim() : null;
          const scientific_note = body.scientific_note ? String(body.scientific_note).trim() : null;

          const sql = `
            INSERT INTO ayah_lexicon_rows (id, surah, ayah, word_position, arabic, root, mode, meaning_bn, meaning_en, grammar_note, scientific_note, updated_at)
            VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, datetime('now'))
            ON CONFLICT(surah, ayah, word_position, mode) DO UPDATE SET
              arabic = excluded.arabic,
              root = excluded.root,
              meaning_bn = excluded.meaning_bn,
              meaning_en = excluded.meaning_en,
              grammar_note = excluded.grammar_note,
              scientific_note = excluded.scientific_note,
              updated_at = datetime('now')
          `;

          await d1Execute(sql, [id, surah, ayah, word_position, arabic, root, mode, meaning_bn, meaning_en, grammar_note, scientific_note]);

          return Response.json({ success: true, message: "Ayah lexicon row saved successfully" }, { headers: CORS_HEADERS });
        } catch (err: any) {
          return Response.json(
            { success: false, error: err?.message || "Failed to save ayah lexicon row" },
            { status: 500, headers: CORS_HEADERS }
          );
        }
      },
    },
  },
});
