// src/routes/api/public/lexicon-entries.ts
import { createFileRoute } from "@tanstack/react-router";
import { d1Query, d1Execute } from "@/lib/d1";
import { verifyAdmin } from "@/lib/edgeAuthServer";

const CORS_HEADERS: Record<string, string> = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Methods": "GET, POST, PUT, DELETE, OPTIONS",
  "Access-Control-Allow-Headers": "Content-Type, Authorization, X-Requested-With",
};

export const Route = createFileRoute("/api/public/lexicon-entries")({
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
          const modeParam = url.searchParams.get("mode");
          const rootParam = url.searchParams.get("root");
          const surahParam = url.searchParams.get("surah");

          let sql = "SELECT id, root, arabic_word, mode, title_bn, title_en, meaning_bn, meaning_en, details_bn, references_text, surah, ayah, created_at, updated_at FROM lexicon_entries WHERE 1=1";
          const params: any[] = [];

          if (modeParam && modeParam !== "all") {
            sql += " AND mode = ?";
            params.push(modeParam);
          }

          if (rootParam) {
            sql += " AND root = ?";
            params.push(rootParam.trim());
          }

          if (surahParam) {
            const sId = parseInt(surahParam, 10);
            if (!isNaN(sId)) {
              sql += " AND surah = ?";
              params.push(sId);
            }
          }

          sql += " ORDER BY mode ASC, root ASC, surah ASC, ayah ASC";

          const entries = await d1Query<any>(sql, params);

          return Response.json(
            {
              success: true,
              entries: entries || [],
              count: (entries || []).length,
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
            { success: false, error: err?.message || "Failed to fetch lexicon entries from D1" },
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
          if (!body || !body.root || !body.meaning_bn) {
            return Response.json(
              { error: "Missing required fields (root, meaning_bn)" },
              { status: 400, headers: CORS_HEADERS }
            );
          }

          const id = body.id || `${body.root}_${body.mode || "scientific"}_${body.surah || 0}_${body.ayah || 0}`;
          const root = String(body.root).trim();
          const arabic_word = body.arabic_word ? String(body.arabic_word).trim() : null;
          const mode = body.mode ? String(body.mode).trim() : "scientific";
          const title_bn = String(body.title_bn || "").trim();
          const title_en = body.title_en ? String(body.title_en).trim() : null;
          const meaning_bn = String(body.meaning_bn).trim();
          const meaning_en = body.meaning_en ? String(body.meaning_en).trim() : null;
          const details_bn = body.details_bn ? String(body.details_bn).trim() : null;
          const references_text = body.references_text ? String(body.references_text).trim() : null;
          const surah = body.surah ? parseInt(body.surah, 10) : null;
          const ayah = body.ayah ? parseInt(body.ayah, 10) : null;

          const sql = `
            INSERT INTO lexicon_entries (
              id, root, arabic_word, mode, title_bn, title_en, meaning_bn, meaning_en, details_bn, references_text, surah, ayah, updated_at
            ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, datetime('now'))
            ON CONFLICT(id) DO UPDATE SET
              root = excluded.root,
              arabic_word = excluded.arabic_word,
              mode = excluded.mode,
              title_bn = excluded.title_bn,
              title_en = excluded.title_en,
              meaning_bn = excluded.meaning_bn,
              meaning_en = excluded.meaning_en,
              details_bn = excluded.details_bn,
              references_text = excluded.references_text,
              surah = excluded.surah,
              ayah = excluded.ayah,
              updated_at = datetime('now');
          `;

          const result = await d1Execute(sql, [
            id,
            root,
            arabic_word,
            mode,
            title_bn,
            title_en,
            meaning_bn,
            meaning_en,
            details_bn,
            references_text,
            surah,
            ayah,
          ]);

          return Response.json(
            { success: result.success, id },
            { headers: CORS_HEADERS }
          );
        } catch (err: any) {
          return Response.json(
            { error: err?.message || "Failed to save lexicon entry" },
            { status: 500, headers: CORS_HEADERS }
          );
        }
      },
    },
  },
});
