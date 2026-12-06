// src/routes/api/public/common-words.ts
import { createFileRoute } from "@tanstack/react-router";
import { d1Query } from "@/lib/d1";

const CORS_HEADERS: Record<string, string> = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Methods": "GET, OPTIONS",
  "Access-Control-Allow-Headers": "Content-Type",
  "Cache-Control": "public, max-age=3600, s-maxage=86400",
};

export const Route = createFileRoute("/api/public/common-words")({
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
          const search = url.searchParams.get("search")?.trim().toLowerCase() || "";
          const pos = url.searchParams.get("pos")?.trim() || "all";
          const limit = Math.min(parseInt(url.searchParams.get("limit") || "200", 10), 500);

          let sql = `
            SELECT id, arabic_word, transliteration, pronunciation_bn, meaning_bn, meaning_en,
                   root_word, pos_type, frequency, percentage_coverage,
                   example_surah, example_ayah, example_arabic, example_translation_bn
            FROM quran_common_words
            WHERE 1=1
          `;
          const params: any[] = [];

          if (pos !== "all" && ["noun", "verb", "particle"].includes(pos)) {
            sql += " AND pos_type = ?";
            params.push(pos);
          }

          if (search) {
            sql += ` AND (
              arabic_word LIKE ? OR
              meaning_bn LIKE ? OR
              meaning_en LIKE ? OR
              transliteration LIKE ? OR
              pronunciation_bn LIKE ? OR
              root_word LIKE ?
            )`;
            const wildcard = `%${search}%`;
            params.push(wildcard, wildcard, wildcard, wildcard, wildcard, wildcard);
          }

          sql += " ORDER BY frequency DESC LIMIT ?";
          params.push(limit);

          let entries: any[] = [];
          try {
            entries = await d1Query<any>(sql, params);
          } catch (d1Err) {
            console.warn("D1 query fallback for common words:", d1Err);
          }

          // Fallback to static dataset if D1 is empty or unavailable
          if (!entries || entries.length === 0) {
            const { QURAN_COMMON_WORDS } = await import("@/lib/quranCommonWordsData");
            let filtered = [...QURAN_COMMON_WORDS];
            if (pos !== "all") {
              filtered = filtered.filter((w) => w.pos_type === pos);
            }
            if (search) {
              filtered = filtered.filter(
                (w) =>
                  w.arabic_word.includes(search) ||
                  w.meaning_bn.toLowerCase().includes(search) ||
                  w.meaning_en.toLowerCase().includes(search) ||
                  w.transliteration.toLowerCase().includes(search) ||
                  (w.pronunciation_bn && w.pronunciation_bn.includes(search)) ||
                  (w.root_word && w.root_word.includes(search))
              );
            }
            entries = filtered.slice(0, limit);
          }

          return Response.json(
            {
              success: true,
              count: entries.length,
              data: entries,
            },
            {
              status: 200,
              headers: {
                "Content-Type": "application/json; charset=utf-8",
                ...CORS_HEADERS,
              },
            }
          );
        } catch (err: any) {
          return Response.json(
            {
              success: false,
              error: err.message || "Failed to fetch common words",
              data: QURAN_COMMON_WORDS,
            },
            {
              status: 500,
              headers: CORS_HEADERS,
            }
          );
        }
      },
    },
  },
});
