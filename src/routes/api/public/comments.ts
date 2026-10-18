// src/routes/api/public/comments.ts
import { createFileRoute } from "@tanstack/react-router";
import { z } from "zod";
import { d1Query, d1Execute, setD1Database } from "@/lib/d1";

const CORS_HEADERS: Record<string, string> = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Methods": "GET, POST, OPTIONS",
  "Access-Control-Allow-Headers": "Content-Type, Authorization",
};

const commentPostSchema = z.object({
  article_id: z.string().min(1).max(100),
  author_name: z.string().trim().min(2, "নাম ন্যূনতম ২ অক্ষরের হতে হবে").max(80),
  author_email: z.string().trim().email("সঠিক ইমেইল এড্রেস প্রদান করুন").max(120),
  content: z.string().trim().min(2, "মন্তব্য লিখুন").max(2000),
  parent_id: z.string().nullable().optional(),
});

export const Route = createFileRoute("/api/public/comments")({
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

          const url = new URL(request.url);
          const articleId = url.searchParams.get("article_id");
          if (!articleId) {
            return Response.json([], { headers: CORS_HEADERS });
          }

          const comments = await d1Query<any>(
            `SELECT id, article_id, author_name, author_email, content, parent_id, created_at
             FROM comments
             WHERE article_id = ?
             ORDER BY created_at ASC`,
            [articleId]
          );

          return Response.json(comments || [], {
            headers: {
              ...CORS_HEADERS,
              "Cache-Control": "public, max-age=30, stale-while-revalidate=120",
            },
          });
        } catch (err: any) {
          console.error("GET /api/public/comments error:", err);
          return Response.json([], { headers: CORS_HEADERS });
        }
      },

      POST: async ({ request }) => {
        try {
          const reqAny = request as any;
          const cfEnv = reqAny.runtime?.cloudflare?.env || reqAny.env || reqAny.context?.env;
          if (cfEnv?.DB) {
            setD1Database(cfEnv.DB);
          }

          const body = await request.json().catch(() => ({}));
          const parsed = commentPostSchema.safeParse(body);
          if (!parsed.success) {
            return Response.json(
              { ok: false, error: parsed.error.issues[0]?.message || "অবৈধ তথ্য" },
              { status: 400, headers: CORS_HEADERS }
            );
          }

          const { article_id, author_name, author_email, content, parent_id } = parsed.data;
          const commentId = crypto.randomUUID ? crypto.randomUUID() : `cmt_${Date.now()}_${Math.random().toString(36).slice(2, 8)}`;

          await d1Execute(
            `INSERT INTO comments (id, article_id, author_name, author_email, content, parent_id, created_at)
             VALUES (?, ?, ?, ?, ?, ?, datetime('now'))`,
            [commentId, article_id, author_name, author_email, content, parent_id || null]
          );

          return Response.json(
            {
              ok: true,
              comment: {
                id: commentId,
                article_id,
                author_name,
                author_email,
                content,
                parent_id: parent_id || null,
                created_at: new Date().toISOString(),
              },
            },
            { headers: CORS_HEADERS }
          );
        } catch (err: any) {
          console.error("POST /api/public/comments error:", err);
          return Response.json(
            { ok: false, error: err.message || "মন্তব্য প্রকাশে সমস্যা হয়েছে" },
            { status: 500, headers: CORS_HEADERS }
          );
        }
      },
    },
  },
});
