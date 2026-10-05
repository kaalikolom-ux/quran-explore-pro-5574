// src/routes/api/public/authors.ts
import { createFileRoute } from "@tanstack/react-router";
import { d1Query, d1Execute } from "@/lib/d1";
import { STATIC_AUTHORS } from "@/lib/staticArticlesMeta";
import { verifyAdmin } from "@/lib/edgeAuthServer";

const CORS_HEADERS: Record<string, string> = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Methods": "GET, POST, OPTIONS",
  "Access-Control-Allow-Headers": "Content-Type, Authorization, X-Requested-With",
};

export const Route = createFileRoute("/api/public/authors")({
  server: {
    handlers: {
      OPTIONS: async () => {
        return new Response(null, { status: 204, headers: CORS_HEADERS });
      },

      GET: async () => {
        try {
          const dbRows = await d1Query<any>(
            `SELECT id, name_bn, name_en, avatar_url as image_url, bio_bn, bio_en, is_active, created_at, updated_at
             FROM authors
             ORDER BY created_at DESC`
          );

          if (dbRows && dbRows.length > 0) {
            return Response.json(dbRows, {
              headers: {
                ...CORS_HEADERS,
                "Cache-Control": "public, max-age=60, s-maxage=300",
              },
            });
          }

          return Response.json(Object.values(STATIC_AUTHORS), { headers: CORS_HEADERS });
        } catch {
          return Response.json(Object.values(STATIC_AUTHORS), { headers: CORS_HEADERS });
        }
      },

      POST: async ({ request }) => {
        try {
          const isAdmin = await verifyAdmin(request);
          if (!isAdmin) {
            return Response.json({ ok: false, error: "unauthorized" }, { status: 401, headers: CORS_HEADERS });
          }

          const body = await request.json().catch(() => ({}));
          const action = body.action || "save";

          // 1. SAVE / UPSERT
          if (action === "save") {
            const { id, name_bn, name_en, image_url, bio_bn, bio_en } = body;
            if (!name_bn) {
              return Response.json({ ok: false, error: "name_bn_required" }, { status: 400, headers: CORS_HEADERS });
            }

            const targetId = id || crypto.randomUUID ? crypto.randomUUID() : String(Date.now());
            await d1Execute(
              `INSERT INTO authors (id, name_bn, name_en, avatar_url, bio_bn, bio_en, is_active, created_at, updated_at)
               VALUES (?, ?, ?, ?, ?, ?, 1, datetime('now'), datetime('now'))
               ON CONFLICT(id) DO UPDATE SET
                 name_bn = excluded.name_bn,
                 name_en = excluded.name_en,
                 avatar_url = excluded.avatar_url,
                 bio_bn = excluded.bio_bn,
                 bio_en = excluded.bio_en,
                 updated_at = datetime('now')`,
              [
                targetId,
                name_bn.trim(),
                name_en ? name_en.trim() : null,
                image_url ? image_url.trim() : null,
                bio_bn ? bio_bn.trim() : null,
                bio_en ? bio_en.trim() : null,
              ]
            );

            return Response.json({ ok: true, id: targetId }, { headers: CORS_HEADERS });
          }

          // 2. DELETE
          if (action === "delete") {
            const { id } = body;
            if (!id) {
              return Response.json({ ok: false, error: "id_required" }, { status: 400, headers: CORS_HEADERS });
            }
            await d1Execute("DELETE FROM authors WHERE id = ?", [id]);
            return Response.json({ ok: true, deleted: id }, { headers: CORS_HEADERS });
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
