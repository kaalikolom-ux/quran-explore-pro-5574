// src/routes/api/public/bookmarks.ts
import { createFileRoute } from "@tanstack/react-router";
import { z } from "zod";
import { d1Query, d1Execute, d1QueryOne, setD1Database } from "@/lib/d1";

const CORS_HEADERS: Record<string, string> = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Methods": "GET, POST, OPTIONS",
  "Access-Control-Allow-Headers": "Content-Type, Authorization, X-Requested-With",
};

async function getUserIdFromToken(request: Request): Promise<string | null> {
  const reqAny = request as any;
  const cfEnv = reqAny.runtime?.cloudflare?.env || reqAny.env || reqAny.context?.env;
  if (cfEnv?.DB) {
    setD1Database(cfEnv.DB);
  }

  const authHeader = request.headers.get("Authorization") || "";
  let token = "";
  if (authHeader.startsWith("Bearer ")) {
    token = authHeader.substring(7).trim();
  }
  if (!token) {
    const cookie = request.headers.get("Cookie") || "";
    const match = cookie.match(/quran_anwesha_token=([^;]+)/);
    if (match) token = match[1].trim();
  }
  if (!token) return null;

  const session = await d1QueryOne<{ user_id: string }>(
    `SELECT user_id FROM sessions WHERE token = ? AND datetime(expires_at) > datetime('now') LIMIT 1`,
    [token]
  );
  return session?.user_id || null;
}

const bookmarkItemSchema = z.object({
  kind: z.enum(["surah", "ayah", "article"]),
  surah: z.number().optional(),
  ayah: z.number().optional(),
  slug: z.string().optional(),
  label: z.string().optional().default(""),
  note: z.string().optional(),
});

export const Route = createFileRoute("/api/public/bookmarks")({
  server: {
    handlers: {
      OPTIONS: async () => {
        return new Response(null, { status: 204, headers: CORS_HEADERS });
      },

      GET: async ({ request }) => {
        try {
          const userId = await getUserIdFromToken(request);
          if (!userId) {
            return Response.json({ ok: false, bookmarks: [] }, { headers: CORS_HEADERS });
          }

          const rows = await d1Query<any>(
            `SELECT id, kind, surah, ayah, article_id as slug, label, note, created_at
             FROM bookmarks
             WHERE user_id = ?
             ORDER BY created_at DESC`,
            [userId]
          );

          return Response.json(
            {
              ok: true,
              bookmarks: rows.map((r) => {
                if (r.kind === "article") {
                  return { kind: "article", slug: r.slug, label: r.label, note: r.note };
                }
                if (r.kind === "ayah") {
                  return { kind: "ayah", surah: r.surah, ayah: r.ayah, label: r.label, note: r.note };
                }
                return { kind: "surah", surah: r.surah, label: r.label, note: r.note };
              }),
            },
            { headers: CORS_HEADERS }
          );
        } catch (err: any) {
          return Response.json(
            { ok: false, error: err?.message || "Failed to fetch bookmarks" },
            { status: 500, headers: CORS_HEADERS }
          );
        }
      },

      POST: async ({ request }) => {
        try {
          const userId = await getUserIdFromToken(request);
          if (!userId) {
            return Response.json({ ok: false, error: "unauthorized" }, { status: 401, headers: CORS_HEADERS });
          }

          const body = await request.json().catch(() => ({}));
          const action = body.action || "sync";

          // 1. SYNC MULTIPLE BOOKMARKS (from local storage to D1)
          if (action === "sync") {
            const list = Array.isArray(body.bookmarks) ? body.bookmarks : [];
            for (const item of list) {
              const parsed = bookmarkItemSchema.safeParse(item);
              if (!parsed.success) continue;
              const { kind, surah, ayah, slug, label, note } = parsed.data;
              const articleId = kind === "article" ? slug : null;

              // Check existing
              let existing: any = null;
              if (kind === "article") {
                existing = await d1QueryOne(
                  "SELECT id FROM bookmarks WHERE user_id = ? AND kind = 'article' AND article_id = ? LIMIT 1",
                  [userId, articleId]
                );
              } else if (kind === "ayah") {
                existing = await d1QueryOne(
                  "SELECT id FROM bookmarks WHERE user_id = ? AND kind = 'ayah' AND surah = ? AND ayah = ? LIMIT 1",
                  [userId, surah || 1, ayah || 1]
                );
              } else {
                existing = await d1QueryOne(
                  "SELECT id FROM bookmarks WHERE user_id = ? AND kind = 'surah' AND surah = ? LIMIT 1",
                  [userId, surah || 1]
                );
              }

              if (!existing) {
                const newId = crypto.randomUUID ? crypto.randomUUID() : String(Date.now() + Math.random());
                await d1Execute(
                  `INSERT INTO bookmarks (id, user_id, kind, surah, ayah, article_id, label, note, created_at)
                   VALUES (?, ?, ?, ?, ?, ?, ?, ?, datetime('now'))`,
                  [newId, userId, kind, surah || null, ayah || null, articleId || null, label || "", note || null]
                );
              }
            }
            return Response.json({ ok: true, synced: true }, { headers: CORS_HEADERS });
          }

          // 2. TOGGLE SINGLE BOOKMARK
          if (action === "toggle") {
            const parsed = bookmarkItemSchema.safeParse(body.target);
            if (!parsed.success) {
              return Response.json({ ok: false, error: "invalid_input" }, { status: 400, headers: CORS_HEADERS });
            }
            const { kind, surah, ayah, slug, label, note } = parsed.data;
            const articleId = kind === "article" ? slug : null;

            let existing: any = null;
            if (kind === "article") {
              existing = await d1QueryOne(
                "SELECT id FROM bookmarks WHERE user_id = ? AND kind = 'article' AND article_id = ? LIMIT 1",
                [userId, articleId]
              );
            } else if (kind === "ayah") {
              existing = await d1QueryOne(
                "SELECT id FROM bookmarks WHERE user_id = ? AND kind = 'ayah' AND surah = ? AND ayah = ? LIMIT 1",
                [userId, surah || 1, ayah || 1]
              );
            } else {
              existing = await d1QueryOne(
                "SELECT id FROM bookmarks WHERE user_id = ? AND kind = 'surah' AND surah = ? LIMIT 1",
                [userId, surah || 1]
              );
            }

            if (existing) {
              await d1Execute("DELETE FROM bookmarks WHERE id = ?", [existing.id]);
              return Response.json({ ok: true, isBookmarked: false }, { headers: CORS_HEADERS });
            } else {
              const newId = crypto.randomUUID ? crypto.randomUUID() : String(Date.now() + Math.random());
              await d1Execute(
                `INSERT INTO bookmarks (id, user_id, kind, surah, ayah, article_id, label, note, created_at)
                 VALUES (?, ?, ?, ?, ?, ?, ?, ?, datetime('now'))`,
                [newId, userId, kind, surah || null, ayah || null, articleId || null, label || "", note || null]
              );
              return Response.json({ ok: true, isBookmarked: true }, { headers: CORS_HEADERS });
            }
          }

          // 3. CLEAR ALL BOOKMARKS
          if (action === "clear") {
            await d1Execute("DELETE FROM bookmarks WHERE user_id = ?", [userId]);
            return Response.json({ ok: true, cleared: true }, { headers: CORS_HEADERS });
          }

          return Response.json({ ok: false, error: "unknown_action" }, { status: 400, headers: CORS_HEADERS });
        } catch (err: any) {
          return Response.json(
            { ok: false, error: err?.message || "Internal error" },
            { status: 500, headers: CORS_HEADERS }
          );
        }
      },
    },
  },
});
