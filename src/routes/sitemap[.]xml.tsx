import { createFileRoute } from "@tanstack/react-router";
import { createClient } from "@supabase/supabase-js";

import { STATIC_ARTICLES_META } from "@/lib/staticArticlesMeta";

const BASE_URL = "https://wooniche.com";

export const Route = createFileRoute("/sitemap.xml")({
  server: {
    handlers: {
      GET: async () => {
        const urls: string[] = [
          `${BASE_URL}/`,
          `${BASE_URL}/about`,
          `${BASE_URL}/articles`,
          `${BASE_URL}/articles/topics`,
          `${BASE_URL}/lexicon`,
          `${BASE_URL}/download`,
          `${BASE_URL}/authors`,
          `${BASE_URL}/about`,
          `${BASE_URL}/contact`,
          `${BASE_URL}/privacy`,
          `${BASE_URL}/readme`,
        ];

        for (let i = 1; i <= 114; i += 1) urls.push(`${BASE_URL}/surah/${i}`);

        for (const sa of STATIC_ARTICLES_META) {
          if (sa.published && !urls.includes(`${BASE_URL}/articles/${sa.slug}`)) {
            urls.push(`${BASE_URL}/articles/${sa.slug}`);
          }
        }

        try {
          const { d1Query } = await import("@/lib/d1");
          const d1Rows = await d1Query<{ slug: string }>(
            "SELECT slug FROM articles WHERE published = 1 AND deleted_at IS NULL LIMIT 500"
          );
          for (const a of d1Rows ?? []) {
            if (a.slug) {
              const artUrl = `${BASE_URL}/articles/${a.slug}`;
              if (!urls.includes(artUrl)) {
                urls.push(artUrl);
              }
            }
          }
        } catch {}

        try {
          if (process.env['SUPABASE_URL'] && process.env['SUPABASE_PUBLISHABLE_KEY']) {
            const supabase = createClient(
              process.env['SUPABASE_URL'],
              process.env['SUPABASE_PUBLISHABLE_KEY'],
              { auth: { storage: undefined, persistSession: false, autoRefreshToken: false } },
            );
            const { data } = await supabase
              .from("articles")
              .select("slug")
              .eq("published", true)
              .order("published_at", { ascending: false })
              .limit(500);
            for (const a of data ?? []) {
              const artUrl = `${BASE_URL}/articles/${a.slug}`;
              if (!urls.includes(artUrl)) {
                urls.push(artUrl);
              }
            }
          }
        } catch {
          // sitemap still serves static and D1 routes if Supabase is unreachable
        }

        const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls.map((u) => `  <url><loc>${u}</loc></url>`).join("\n")}
</urlset>`;

        return new Response(xml, {
          headers: {
            "Content-Type": "application/xml",
            "Cache-Control": "public, max-age=3600",
          },
        });
      },
    },
  },
});
