import { createFileRoute } from "@tanstack/react-router";
import { STATIC_CATEGORIES } from "@/lib/staticCategories";
import { SLUG_ALIASES } from "@/lib/slugAliases";
import { PRECOMPILED_DB_SLUG_MAP } from "@/lib/precompiledDbSlugMap";
import { supabase } from "@/integrations/supabase/client";
import { isUuid } from "@/lib/utils";
import { d1FindArticle, d1Query, d1GetCategories, d1Execute } from "@/lib/d1";
import { verifyAdmin } from "@/lib/edgeAuthServer";

const CORS_HEADERS: Record<string, string> = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Methods": "GET, POST, OPTIONS",
  "Access-Control-Allow-Headers": "Content-Type, Authorization, X-Requested-With",
};

let _staticArticlesMetaCache: any[] | null = null;
let _staticMetaMapCache: Map<string, any> | null = null;

async function getStaticArticlesMeta() {
  if (!_staticArticlesMetaCache) {
    const { STATIC_ARTICLES_META } = await import("@/lib/staticArticlesMeta");
    _staticArticlesMetaCache = STATIC_ARTICLES_META;
  }
  return _staticArticlesMetaCache;
}

async function getStaticMetaMap() {
  if (!_staticMetaMapCache) {
    const list = await getStaticArticlesMeta();
    const m = new Map<string, any>();
    for (const item of list) {
      if (item.slug) m.set(item.slug, item);
      if (item.id) m.set(item.id, item);
    }
    _staticMetaMapCache = m;
  }
  return _staticMetaMapCache;
}

let cachedPublicListJson: string | null = null;
let cachedPublicListExpiresAt = 0;
const PUBLIC_LIST_CACHE_TTL_MS = 60 * 1000;

export const Route = createFileRoute("/api/public/articles")({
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
          const slugParam = url.searchParams.get("slug");
          const fullParam = url.searchParams.get("full");
          const adminParam = url.searchParams.get("admin");

          // 0. Admin list requested
          if (adminParam === "1") {
            const isAdmin = await verifyAdmin(request);
            if (!isAdmin) {
              return Response.json({ error: "unauthorized" }, { status: 401, headers: CORS_HEADERS });
            }
            const allArticles = await d1Query<any>(`
              SELECT a.id, a.slug, a.title_bn, a.title_en, a.excerpt_bn, a.excerpt_en, a.cover_image_url, a.published, a.published_at, a.created_at, a.updated_at, a.deleted_at, a.author_id, a.category_id, a.category_ids, a.tags,
                json_object('id', au.id, 'name_bn', au.name_bn, 'name_en', au.name_en, 'image_url', au.avatar_url, 'bio_bn', au.bio_bn, 'bio_en', au.bio_en) as author,
                json_object('id', c.id, 'name_bn', c.name_bn, 'name_en', c.name_en, 'slug', c.slug, 'is_restricted', c.is_restricted) as category
              FROM articles a
              LEFT JOIN authors au ON a.author_id = au.id
              LEFT JOIN categories c ON a.category_id = c.id
              ORDER BY a.created_at DESC
            `);
            for (const item of allArticles) {
              if (typeof item.author === "string") {
                try { item.author = JSON.parse(item.author); } catch {}
              }
              if (typeof item.category === "string") {
                try { item.category = JSON.parse(item.category); } catch {}
              }
              if (typeof item.category_ids === "string") {
                try { item.category_ids = JSON.parse(item.category_ids); } catch {}
              }
              if (typeof item.tags === "string") {
                try { item.tags = JSON.parse(item.tags); } catch {}
              }
            }
            return Response.json(allArticles, {
              headers: {
                ...CORS_HEADERS,
                "Content-Type": "application/json; charset=utf-8",
                "Cache-Control": "no-cache, no-store, must-revalidate",
              },
            });
          }

          // 1. Single article requested by slug or id
          if (slugParam) {
            let cleanSlug = slugParam;
            try {
              cleanSlug = decodeURIComponent(slugParam);
            } catch {}
            const effectiveSlug = SLUG_ALIASES[cleanSlug] || SLUG_ALIASES[slugParam] || cleanSlug;

            // Lazy-loaded static metadata map (avoids loading 1.45MB chunk at cold isolate boot)
            const staticMetaMap = await getStaticMetaMap();
            const metaMatch =
              staticMetaMap.get(effectiveSlug) ||
              staticMetaMap.get(cleanSlug) ||
              staticMetaMap.get(slugParam);

            // Check Cloudflare D1 first (sub-1ms), then Supabase fallback if needed
            let dbMatch: any = null;
            try {
              const reverseAliases: string[] = [];
              for (const [k, v] of Object.entries(SLUG_ALIASES)) {
                if (v === effectiveSlug || v === cleanSlug || v === slugParam) {
                  reverseAliases.push(k);
                }
              }

              const candidates = Array.from(
                new Set([effectiveSlug, slugParam, cleanSlug, ...reverseAliases].filter(Boolean))
              );
              // 1. D1 First (Edge query, ~0.2ms)
              for (const candidate of candidates) {
                const d1Art = await d1FindArticle(candidate);
                if (d1Art) {
                  dbMatch = d1Art;
                  break;
                }
              }

              // 2. Supabase Fallback (if not matched in D1)
              if (!dbMatch) {
                for (const candidate of candidates) {
                  const { data } = await supabase
                    .from("articles")
                    .select("*, author:authors(id, name_bn, name_en, image_url, bio_bn, bio_en), category:categories(id, name_bn, name_en, slug, is_restricted, show_in_menu)")
                    .eq("slug", candidate)
                    .maybeSingle();
                  if (data) {
                    dbMatch = data;
                    break;
                  }
                }
              }

              // Try by UUID if valid
              if (!dbMatch && (isUuid(slugParam) || isUuid(cleanSlug))) {
                const targetId = isUuid(cleanSlug) ? cleanSlug : slugParam;
                const { data: dataId } = await supabase
                  .from("articles")
                  .select("*, author:authors(id, name_bn, name_en, image_url, bio_bn, bio_en), category:categories(id, name_bn, name_en, slug, is_restricted, show_in_menu)")
                  .eq("id", targetId)
                  .maybeSingle();
                if (dataId) dbMatch = dataId;
              }

              // Try PRECOMPILED_DB_SLUG_MAP reverse lookup
              if (!dbMatch) {
                for (const [id, s] of Object.entries(PRECOMPILED_DB_SLUG_MAP)) {
                  if (s === effectiveSlug || s === cleanSlug || s === slugParam) {
                    const { data: dataMapped } = await supabase
                      .from("articles")
                      .select("*, author:authors(id, name_bn, name_en, image_url, bio_bn, bio_en), category:categories(id, name_bn, name_en, slug, is_restricted, show_in_menu)")
                      .eq("id", id)
                      .maybeSingle();
                    if (dataMapped) {
                      dbMatch = dataMapped;
                      break;
                    }
                  }
                }
              }
            } catch (dbErr) {
              console.warn("DB fetch error in /api/public/articles:", dbErr);
            }

            if (dbMatch?.deleted_at) {
              return Response.json(
                { error: "Article has been deleted", slug: slugParam },
                { status: 404, headers: CORS_HEADERS }
              );
            }

            // Only load 14.7MB staticArticlesData if D1/DB doesn't have the article content
            // or if static meta indicates a newer static update timestamp
            const dbTime = dbMatch ? new Date(dbMatch.updated_at || dbMatch.created_at || 0).getTime() : 0;
            const metaTime = metaMatch ? new Date(metaMatch.updated_at || metaMatch.created_at || 0).getTime() : 0;
            const needsFullStaticLoad = !dbMatch || !dbMatch.content_bn || (metaMatch && metaTime > dbTime);

            let staticMatch: any = metaMatch || null;
            if (needsFullStaticLoad) {
              const { STATIC_ARTICLES } = await import("@/lib/staticArticlesData");
              staticMatch =
                STATIC_ARTICLES.find(
                  (a) =>
                    a.slug === slugParam ||
                    a.slug === cleanSlug ||
                    a.slug === effectiveSlug ||
                    a.id === slugParam ||
                    a.id === cleanSlug
                ) || staticMatch;
            }

            let resultArticle = staticMatch;
            if (dbMatch && staticMatch) {
              const staticFullTime = new Date(staticMatch.updated_at || staticMatch.created_at || 0).getTime();
              resultArticle =
                needsFullStaticLoad && staticFullTime >= dbTime
                  ? { ...dbMatch, ...staticMatch }
                  : { ...staticMatch, ...dbMatch };
            } else if (dbMatch) {
              resultArticle = dbMatch;
            }

            if (resultArticle && !resultArticle.content_bn) {
              if (staticMatch?.content_bn) resultArticle.content_bn = staticMatch.content_bn;
              else if (dbMatch?.content_bn) resultArticle.content_bn = dbMatch.content_bn;
            }

            if (!resultArticle) {
              return Response.json(
                { error: "Article not found", slug: slugParam },
                { status: 404, headers: CORS_HEADERS }
              );
            }

            return Response.json(resultArticle, {
              headers: {
                ...CORS_HEADERS,
                "Content-Type": "application/json; charset=utf-8",
                "Cache-Control": "no-cache, no-store, must-revalidate",
              },
            });
          }

          // 2. All articles list requested
          const listHeaders = {
            ...CORS_HEADERS,
            "Content-Type": "application/json; charset=utf-8",
            "Cache-Control": "public, max-age=60, s-maxage=3600, stale-while-revalidate=86400",
            "Cloudflare-CDN-Cache-Control": "max-age=3600, stale-while-revalidate=86400",
            "CDN-Cache-Control": "max-age=3600, stale-while-revalidate=86400",
          };

          if (fullParam !== "1" && cachedPublicListJson && cachedPublicListExpiresAt > Date.now()) {
            return new Response(cachedPublicListJson, {
              status: 200,
              headers: listHeaders,
            });
          }

          // Fetch D1 / Supabase published articles (excluding trashed ones)
          let dbArticles: any[] = [];
          let dbCategories: any[] = [];
          try {
            // 1. D1 First (0-2ms latency)
            dbCategories = await d1GetCategories();
            dbArticles = await d1Query(`
              SELECT a.id, a.slug, a.title_bn, a.title_en, a.excerpt_bn, a.excerpt_en, a.cover_image_url, a.published, a.published_at, a.created_at, a.updated_at, a.author_id, a.category_id, a.category_ids, a.tags,
                json_object('id', au.id, 'name_bn', au.name_bn, 'name_en', au.name_en, 'image_url', au.avatar_url, 'bio_bn', au.bio_bn, 'bio_en', au.bio_en) as author,
                json_object('id', c.id, 'name_bn', c.name_bn, 'name_en', c.name_en, 'slug', c.slug, 'is_restricted', c.is_restricted) as category
              FROM articles a
              LEFT JOIN authors au ON a.author_id = au.id
              LEFT JOIN categories c ON a.category_id = c.id
              WHERE a.published = 1 AND a.deleted_at IS NULL
              ORDER BY a.created_at DESC
            `);

            // Parse json_object strings from SQLite
            for (const item of dbArticles) {
              if (typeof item.author === "string") {
                try { item.author = JSON.parse(item.author); } catch {}
              }
              if (typeof item.category === "string") {
                try { item.category = JSON.parse(item.category); } catch {}
              }
              if (typeof item.category_ids === "string") {
                try { item.category_ids = JSON.parse(item.category_ids); } catch {}
              }
              if (typeof item.tags === "string") {
                try { item.tags = JSON.parse(item.tags); } catch {}
              }
            }

            // 2. Supabase Fallback (only if D1 returned no articles)
            if (dbArticles.length === 0) {
              const [artRes, catRes] = await Promise.all([
                supabase
                  .from("articles")
                  .select(
                    fullParam === "1"
                      ? "*, author:authors(id, name_bn, name_en, image_url, bio_bn, bio_en), category:categories(id, name_bn, name_en, slug, is_restricted, show_in_menu)"
                      : "id, slug, title_bn, title_en, excerpt_bn, excerpt_en, cover_image_url, published, published_at, created_at, updated_at, author_id, category_id, tags, author:authors(id, name_bn, name_en, image_url, bio_bn, bio_en), category:categories(id, name_bn, name_en, slug, is_restricted, show_in_menu)"
                  )
                  .eq("published", true)
                  .is("deleted_at", null)
                  .order("created_at", { ascending: false }),
                supabase
                  .from("categories")
                  .select("id, slug, name_bn, name_en, show_in_menu, sort_order, is_restricted")
                  .order("sort_order", { ascending: true }),
              ]);
              if (Array.isArray(artRes.data)) dbArticles = artRes.data;
              if (Array.isArray(catRes.data) && catRes.data.length > 0) dbCategories = catRes.data;
            }
          } catch (dbErr) {
            console.warn("Failed to fetch articles/categories from D1/Supabase in /api/public/articles:", dbErr);
          }

          const finalCategories = [
            ...STATIC_CATEGORIES.filter(
              (sc) => !dbCategories.some((dc: any) => dc.slug === sc.slug || dc.id === sc.id)
            ),
            ...dbCategories,
          ];
          const staticList =
            fullParam === "1"
              ? (await import("@/lib/staticArticlesData")).STATIC_ARTICLES
              : await getStaticArticlesMeta();

          const staticMetaMap = fullParam === "1" ? null : await getStaticMetaMap();
          let fullStaticMap: Map<string, any> | null = null;
          if (fullParam === "1") {
            fullStaticMap = new Map();
            for (const item of staticList) {
              if (item.slug) fullStaticMap.set(item.slug, item);
              if (item.id) fullStaticMap.set(item.id, item);
            }
          }

          // Merge both, deduplicate by slug and id in O(N) time
          const seen = new Set<string>();
          const merged: any[] = [];

          // Add database articles, preserving authentic English title/excerpt from staticList
          for (const art of dbArticles) {
            if (art.slug) seen.add(art.slug);
            if (art.id) seen.add(art.id);
            const lookupMap = fullStaticMap || staticMetaMap!;
            const staticMatch =
              (art.slug ? lookupMap.get(art.slug) : undefined) ||
              (art.id ? lookupMap.get(art.id) : undefined);
            const hasBnInTitleEn = !art.title_en || /[\u0980-\u09FF]/.test(art.title_en);
            const finalTitleEn = !hasBnInTitleEn ? art.title_en : (staticMatch?.title_en || art.title_en);
            const finalExcerptEn = art.excerpt_en || staticMatch?.excerpt_en || null;
            merged.push({
              ...art,
              title_en: finalTitleEn,
              excerpt_en: finalExcerptEn,
              category_ids: Array.isArray(art.category_ids) && art.category_ids.length > 0 ? art.category_ids : staticMatch?.category_ids,
              categories: Array.isArray((art as any).categories) && (art as any).categories.length > 0 ? (art as any).categories : (staticMatch as any)?.categories,
            });
          }

          // Add static articles not in database
          for (const sa of staticList) {
            const isSeen = (sa.slug && seen.has(sa.slug)) || (sa.id && seen.has(sa.id));
            if (!isSeen) {
              if (sa.slug) seen.add(sa.slug);
              if (sa.id) seen.add(sa.id);
              merged.push(sa);
            }
          }

          merged.sort((a, b) => {
            const tA = new Date(a.created_at || a.published_at || 0).getTime();
            const tB = new Date(b.created_at || b.published_at || 0).getTime();
            return tB - tA;
          });

          const responsePayload = JSON.stringify({
            articles: merged,
            categories: finalCategories,
            total: merged.length,
            synced_at: new Date().toISOString(),
          });

          if (fullParam !== "1") {
            cachedPublicListJson = responsePayload;
            cachedPublicListExpiresAt = Date.now() + PUBLIC_LIST_CACHE_TTL_MS;
          }

          return new Response(responsePayload, {
            status: 200,
            headers: listHeaders,
          });
        } catch (err: any) {
          return Response.json(
            { error: err?.message || "Failed to fetch articles" },
            { status: 500, headers: CORS_HEADERS }
          );
        }
      },

      POST: async ({ request }) => {
        try {
          const isAdmin = await verifyAdmin(request);
          if (!isAdmin) {
            return Response.json({ ok: false, error: "unauthorized" }, { status: 401, headers: CORS_HEADERS });
          }

          // Invalidate cached public list immediately on any admin mutation
          cachedPublicListJson = null;
          cachedPublicListExpiresAt = 0;

          const body = await request.json().catch(() => ({}));
          const action = body.action || "save";

          // 1. SAVE / UPSERT
          if (action === "save") {
            const {
              id, slug, title_bn, title_en, content_bn, content_en,
              excerpt_bn, excerpt_en, cover_image_url, published, published_at,
              category_id, author_id, tags
            } = body;

            if (!title_bn || !slug) {
              return Response.json({ ok: false, error: "title_and_slug_required" }, { status: 400, headers: CORS_HEADERS });
            }

            const targetId = id || (crypto.randomUUID ? crypto.randomUUID() : String(Date.now()));
            const tagsJson = Array.isArray(tags) ? JSON.stringify(tags) : (typeof tags === "string" ? tags : "[]");

            await d1Execute(`
              INSERT INTO articles (
                id, slug, title_bn, title_en, content_bn, content_en,
                excerpt_bn, excerpt_en, cover_image_url, published, published_at,
                category_id, author_id, tags, updated_at
              ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, datetime('now'))
              ON CONFLICT(id) DO UPDATE SET
                slug = excluded.slug,
                title_bn = excluded.title_bn,
                title_en = excluded.title_en,
                content_bn = excluded.content_bn,
                content_en = excluded.content_en,
                excerpt_bn = excluded.excerpt_bn,
                excerpt_en = excluded.excerpt_en,
                cover_image_url = excluded.cover_image_url,
                published = excluded.published,
                published_at = excluded.published_at,
                category_id = excluded.category_id,
                author_id = excluded.author_id,
                tags = excluded.tags,
                updated_at = datetime('now')
            `, [
              targetId,
              slug,
              title_bn,
              title_en || null,
              content_bn || null,
              content_en || null,
              excerpt_bn || null,
              excerpt_en || null,
              cover_image_url || null,
              published ? 1 : 0,
              published_at || (published ? new Date().toISOString() : null),
              category_id || null,
              author_id || null,
              tagsJson
            ]);

            return Response.json({ ok: true, id: targetId, slug }, { headers: CORS_HEADERS });
          }

          // 2. TOGGLE PUBLISH
          if (action === "toggle_publish") {
            const { id, published, published_at } = body;
            if (!id) return Response.json({ ok: false, error: "id_required" }, { status: 400, headers: CORS_HEADERS });
            await d1Execute(`
              UPDATE articles 
              SET published = ?, published_at = ?, updated_at = datetime('now')
              WHERE id = ? OR slug = ?
            `, [published ? 1 : 0, published_at || (published ? new Date().toISOString() : null), id, id]);
            return Response.json({ ok: true }, { headers: CORS_HEADERS });
          }

          // 3. TRASH (SOFT DELETE)
          if (action === "trash") {
            const { id } = body;
            if (!id) return Response.json({ ok: false, error: "id_required" }, { status: 400, headers: CORS_HEADERS });
            await d1Execute(`
              UPDATE articles 
              SET deleted_at = datetime('now'), published = 0, updated_at = datetime('now')
              WHERE id = ? OR slug = ?
            `, [id, id]);
            return Response.json({ ok: true }, { headers: CORS_HEADERS });
          }

          // 4. RESTORE
          if (action === "restore") {
            const { id } = body;
            if (!id) return Response.json({ ok: false, error: "id_required" }, { status: 400, headers: CORS_HEADERS });
            await d1Execute(`
              UPDATE articles 
              SET deleted_at = NULL, updated_at = datetime('now')
              WHERE id = ? OR slug = ?
            `, [id, id]);
            return Response.json({ ok: true }, { headers: CORS_HEADERS });
          }

          // 5. PERMANENT DELETE
          if (action === "delete") {
            const { id } = body;
            if (!id) return Response.json({ ok: false, error: "id_required" }, { status: 400, headers: CORS_HEADERS });
            await d1Execute(`DELETE FROM articles WHERE id = ? OR slug = ?`, [id, id]);
            return Response.json({ ok: true }, { headers: CORS_HEADERS });
          }

          return Response.json({ ok: false, error: "unknown_action" }, { status: 400, headers: CORS_HEADERS });
        } catch (err: any) {
          return Response.json({ ok: false, error: err?.message || "Internal error" }, { status: 500, headers: CORS_HEADERS });
        }
      },
    },
  },
});
