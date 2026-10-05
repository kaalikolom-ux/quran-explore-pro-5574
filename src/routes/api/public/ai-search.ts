import { createFileRoute } from "@tanstack/react-router";
import { runTadabburAI } from "@/lib/cloudflare-ai";

export const Route = createFileRoute("/api/public/ai-search")({
  server: {
    handlers: {
      GET: async ({ request }) => {
        const url = new URL(request.url);
        const query = url.searchParams.get("q") || url.searchParams.get("query") || "";
        const lang = (url.searchParams.get("lang") === "en" ? "en" : "bn") as "bn" | "en";

        const result = await runTadabburAI(query, lang);
        return Response.json(result, {
          headers: {
            "Content-Type": "application/json; charset=utf-8",
            "Cache-Control": "public, max-age=60, s-maxage=300",
          },
        });
      },
      POST: async ({ request }) => {
        try {
          const body = (await request.json()) as { query?: string; q?: string; lang?: "bn" | "en" };
          const query = body.query || body.q || "";
          const lang = body.lang === "en" ? "en" : "bn";

          const result = await runTadabburAI(query, lang);
          return Response.json(result, {
            headers: {
              "Content-Type": "application/json; charset=utf-8",
              "Cache-Control": "public, max-age=60, s-maxage=300",
            },
          });
        } catch {
          return Response.json({ error: "Invalid request payload" }, { status: 400 });
        }
      },
    },
  },
});
