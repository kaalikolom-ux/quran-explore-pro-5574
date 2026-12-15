// src/routes/api/public/categories.ts
import { createFileRoute } from "@tanstack/react-router";
import { d1Query, d1Execute, d1GetCategories } from "@/lib/d1";
import { STATIC_CATEGORIES } from "@/lib/staticCategories";
import { verifyAdmin } from "@/lib/edgeAuthServer";

const CORS_HEADERS: Record<string, string> = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Methods": "GET, POST, OPTIONS",
  "Access-Control-Allow-Headers": "Content-Type, Authorization, X-Requested-With",
};

export const Route = createFileRoute("/api/public/categories")({
  server: {
    handlers: {
      OPTIONS: async () => {
        return new Response(null, { status: 204, headers: CORS_HEADERS });
      },

      GET: async () => {
        try {
          const dbRows = await d1GetCategories();

          if (dbRows && dbRows.length > 0) {
            const merged = [
              ...dbRows,
              ...STATIC_CATEGORIES.filter(
                (sc) => !dbRows.some((dc: any) => dc.slug === sc.slug || dc.id === sc.id)
              ),
            ];
            return Response.json(merged, {
              headers: {
                ...CORS_HEADERS,
                "Cache-Control": "public, max-age=0, s-maxage=300, must-revalidate",
              },
            });
          }

          // Fallback to static categories
          return Response.json(STATIC_CATEGORIES, { headers: CORS_HEADERS });
        } catch (err: any) {
          return Response.json(STATIC_CATEGORIES, { headers: CORS_HEADERS });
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
            const { id, slug, name_bn, name_en, sort_order, show_in_menu, is_restricted } = body;
            if (!slug || !name_bn) {
              return Response.json({ ok: false, error: "slug_and_name_required" }, { status: 400, headers: CORS_HEADERS });
            }

            const targetId =
              id ||
              (typeof crypto !== "undefined" && typeof crypto.randomUUID === "function"
                ? crypto.randomUUID()
                : String(Date.now()));
            await d1Execute(
              `INSERT INTO categories (id, slug, name_bn, name_en, sort_order, show_in_menu, is_restricted, created_at, updated_at)
               VALUES (?, ?, ?, ?, ?, ?, ?, datetime('now'), datetime('now'))
               ON CONFLICT(id) DO UPDATE SET
                 slug = excluded.slug,
                 name_bn = excluded.name_bn,
                 name_en = excluded.name_en,
                 sort_order = excluded.sort_order,
                 show_in_menu = excluded.show_in_menu,
                 is_restricted = excluded.is_restricted,
                 updated_at = datetime('now')`,
              [
                targetId,
                slug.trim().toLowerCase(),
                name_bn.trim(),
                name_en ? name_en.trim() : null,
                typeof sort_order === "number" ? sort_order : 0,
                show_in_menu === false ? 0 : 1,
                is_restricted ? 1 : 0,
              ]
            );

            return Response.json({ ok: true, id: targetId }, { headers: CORS_HEADERS });
          }

          // 2. TOGGLE VISIBILITY
          if (action === "toggle_visibility") {
            const { id, show_in_menu } = body;
            if (!id) {
              return Response.json({ ok: false, error: "id_required" }, { status: 400, headers: CORS_HEADERS });
            }
            await d1Execute(
              `UPDATE categories SET show_in_menu = ?, updated_at = datetime('now') WHERE id = ?`,
              [show_in_menu ? 1 : 0, id]
            );
            return Response.json({ ok: true, id, show_in_menu: Boolean(show_in_menu) }, { headers: CORS_HEADERS });
          }

          // 3. DELETE
          if (action === "delete") {
            const { id } = body;
            if (!id) {
              return Response.json({ ok: false, error: "id_required" }, { status: 400, headers: CORS_HEADERS });
            }
            await d1Execute("DELETE FROM categories WHERE id = ?", [id]);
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
