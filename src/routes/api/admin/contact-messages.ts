// src/routes/api/admin/contact-messages.ts
import { createFileRoute } from "@tanstack/react-router";
import { d1Query, d1Execute, setD1Database } from "@/lib/d1";

const CORS_HEADERS: Record<string, string> = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Methods": "GET, PATCH, DELETE, OPTIONS",
  "Access-Control-Allow-Headers": "Content-Type, Authorization",
};

export const Route = createFileRoute("/api/admin/contact-messages")({
  server: {
    handlers: {
      OPTIONS: async () => {
        return new Response(null, { status: 204, headers: CORS_HEADERS });
      },

      GET: async ({ request }) => {
        try {
          const reqAny = request as any;
          const cfEnv = reqAny.runtime?.cloudflare?.env || reqAny.env || reqAny.context?.env;
          if (cfEnv?.DB) {
            setD1Database(cfEnv.DB);
          }

          const messages = await d1Query<any>(
            `SELECT id, name, email, subject, message, is_read, created_at
             FROM contact_messages
             ORDER BY created_at DESC`
          );

          return Response.json(messages || [], { headers: CORS_HEADERS });
        } catch (err: any) {
          console.error("GET /api/admin/contact-messages error:", err);
          return Response.json([], { headers: CORS_HEADERS });
        }
      },

      PATCH: async ({ request }) => {
        try {
          const reqAny = request as any;
          const cfEnv = reqAny.runtime?.cloudflare?.env || reqAny.env || reqAny.context?.env;
          if (cfEnv?.DB) {
            setD1Database(cfEnv.DB);
          }

          const body = await request.json().catch(() => ({}));
          const id = body.id;
          if (!id) {
            return Response.json({ ok: false, error: "ID missing" }, { status: 400, headers: CORS_HEADERS });
          }

          await d1Execute("UPDATE contact_messages SET is_read = 1 WHERE id = ?", [id]);
          return Response.json({ ok: true }, { headers: CORS_HEADERS });
        } catch (err: any) {
          console.error("PATCH /api/admin/contact-messages error:", err);
          return Response.json({ ok: false, error: err.message }, { status: 500, headers: CORS_HEADERS });
        }
      },

      DELETE: async ({ request }) => {
        try {
          const reqAny = request as any;
          const cfEnv = reqAny.runtime?.cloudflare?.env || reqAny.env || reqAny.context?.env;
          if (cfEnv?.DB) {
            setD1Database(cfEnv.DB);
          }

          const url = new URL(request.url);
          const id = url.searchParams.get("id");
          if (!id) {
            return Response.json({ ok: false, error: "ID missing" }, { status: 400, headers: CORS_HEADERS });
          }

          await d1Execute("DELETE FROM contact_messages WHERE id = ?", [id]);
          return Response.json({ ok: true }, { headers: CORS_HEADERS });
        } catch (err: any) {
          console.error("DELETE /api/admin/contact-messages error:", err);
          return Response.json({ ok: false, error: err.message }, { status: 500, headers: CORS_HEADERS });
        }
      },
    },
  },
});
