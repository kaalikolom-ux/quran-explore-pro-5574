import { createFileRoute } from "@tanstack/react-router";
import { STATIC_CATEGORIES } from "@/lib/staticCategories";
import { SLUG_ALIASES } from "@/lib/slugAliases";
import { cleanEnglishSlug, generateConciseEnglishSlugSync } from "@/lib/slugHelper";
import { supabase } from "@/integrations/supabase/client";
import { isUuid } from "@/lib/utils";
import { d1FindArticle, d1Query, d1QueryOne, d1GetCategories, d1Execute, setD1Database } from "@/lib/d1";
import { notifySubscribersOfNewArticle, scheduleWaitUntil, setEmailSender } from "@/lib/emailSender";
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

            // Check Cloudflare D1 first (sub-1ms), then Supabase fallback if needed (avoids loading 1.45MB static meta unless needed)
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

              // Try PRECOMPILED_DB_SLUG_MAP reverse lookup (lazy-loaded only when DB miss)
              if (!dbMatch) {
                const { PRECOMPILED_DB_SLUG_MAP } = await import("@/lib/precompiledDbSlugMap");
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

            let staticMatch: any = null;
            if (!dbMatch || !dbMatch.content_bn || !dbMatch.title_en || !dbMatch.excerpt_en) {
              const staticMetaMap = await getStaticMetaMap();
              staticMatch =
                staticMetaMap.get(effectiveSlug) ||
                staticMetaMap.get(cleanSlug) ||
                staticMetaMap.get(slugParam) ||
                null;
            }

            let resultArticle = dbMatch || staticMatch;
            if (dbMatch && staticMatch) {
              resultArticle = { ...staticMatch, ...dbMatch };
            }

            if (resultArticle && !resultArticle.content_bn && dbMatch?.content_bn) {
              resultArticle.content_bn = dbMatch.content_bn;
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
              SELECT a.id, a.slug, a.title_bn, a.title_en, a.excerpt_bn, a.excerpt_en, ${fullParam === "1" ? "a.content_bn, a.content_en, " : ""}a.cover_image_url, a.published, a.published_at, a.created_at, a.updated_at, a.author_id, a.category_id, a.category_ids, a.tags,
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
          const staticList = await getStaticArticlesMeta();
          const staticMetaMap = await getStaticMetaMap();

          // Merge both, deduplicate by slug and id in O(N) time
          const seen = new Set<string>();
          const merged: any[] = [];

          // Add database articles, preserving authentic English title/excerpt from staticList
          for (const art of dbArticles) {
            if (art.slug) seen.add(art.slug);
            if (art.id) seen.add(art.id);
            const staticMatch =
              (art.slug ? staticMetaMap.get(art.slug) : undefined) ||
              (art.id ? staticMetaMap.get(art.id) : undefined);
            const hasBnInTitleEn = !art.title_en || /[\u0980-\u09FF]/.test(art.title_en);
            const finalTitleEn = !hasBnInTitleEn ? art.title_en : (staticMatch?.title_en || art.title_en);
            const finalExcerptEn = art.excerpt_en || staticMatch?.excerpt_en || null;
            const resolvedCategoryIds =
              Array.isArray(art.category_ids) && art.category_ids.length > 0
                ? art.category_ids
                : staticMatch?.category_ids;
            const resolvedCategories =
              Array.isArray((art as any).categories) && (art as any).categories.length > 0
                ? (art as any).categories
                : Array.isArray(resolvedCategoryIds) && resolvedCategoryIds.length > 0
                ? resolvedCategoryIds
                    .map((cid: any) =>
                      finalCategories.find(
                        (fc: any) =>
                          fc.id === cid ||
                          (typeof cid === "string" && fc.slug?.toLowerCase() === cid.toLowerCase())
                      )
                    )
                    .filter(Boolean)
                : (staticMatch as any)?.categories;
            merged.push({
              ...art,
              title_en: finalTitleEn,
              excerpt_en: finalExcerptEn,
              category_ids: resolvedCategoryIds,
              categories: resolvedCategories,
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
          const reqAny = request as any;
          const cfEnv = reqAny.runtime?.cloudflare?.env || reqAny.env || reqAny.context?.env;
          const cfCtx = reqAny.runtime?.cloudflare?.context || reqAny.context;
          if (cfEnv?.DB) setD1Database(cfEnv.DB);
          if (cfEnv?.EMAIL) setEmailSender(cfEnv.EMAIL);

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

            if (!title_bn) {
              return Response.json({ ok: false, error: "title_required" }, { status: 400, headers: CORS_HEADERS });
            }

            const targetId = id || (crypto.randomUUID ? crypto.randomUUID() : String(Date.now()));

            // Protect existing published article permalinks from accidental alteration (zero 404 guarantee)
            const existingRow = id
              ? await d1QueryOne<{ id: string; slug: string; published: number }>(
                  "SELECT id, slug, published FROM articles WHERE id = ? LIMIT 1",
                  [targetId]
                )
              : null;

            let resolvedSlug = "";
            if (existingRow && Number(existingRow.published) === 1 && existingRow.slug) {
              resolvedSlug = existingRow.slug;
            } else {
              const rawCandidate = typeof slug === "string" ? slug.trim() : "";
              if (rawCandidate) {
                resolvedSlug =
                  cleanEnglishSlug(rawCandidate, 5, 49) ||
                  generateConciseEnglishSlugSync(String(title_en || title_bn), targetId.slice(0, 6));
              } else {
                resolvedSlug = generateConciseEnglishSlugSync(
                  String(title_en || title_bn),
                  targetId.slice(0, 6)
                );
              }

              // Ensure slug uniqueness for new articles while staying under 50 characters
              if (!existingRow && resolvedSlug) {
                const baseSlug = resolvedSlug;
                let suffix = 1;
                while (true) {
                  const collision = await d1QueryOne<{ id: string }>(
                    "SELECT id FROM articles WHERE slug = ? LIMIT 1",
                    [resolvedSlug]
                  );
                  if (!collision || collision.id === targetId) break;
                  suffix += 1;
                  const suffixStr = `-${suffix}`;
                  resolvedSlug = `${baseSlug.slice(0, 49 - suffixStr.length).replace(/-+$/g, "")}${suffixStr}`;
                  if (suffix > 25) break;
                }
              }
            }

            if (!resolvedSlug) {
              return Response.json({ ok: false, error: "title_and_slug_required" }, { status: 400, headers: CORS_HEADERS });
            }

            const tagsJson = Array.isArray(tags) ? JSON.stringify(tags) : (typeof tags === "string" ? tags : "[]");

            await d1Execute(`
              INSERT INTO articles (
                id, slug, title_bn, title_en, content_bn, content_en,
                excerpt_bn, excerpt_en, cover_image_url, published, published_at,
                category_id, author_id, tags, updated_at
              ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, datetime('now'))
              ON CONFLICT(id) DO UPDATE SET
                slug = CASE WHEN articles.published = 1 AND length(trim(articles.slug)) > 0 THEN articles.slug ELSE excluded.slug END,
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
              resolvedSlug,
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

            const wasAlreadyPublished = Boolean(existingRow && Number(existingRow.published) === 1);
            const parsedTagsArray: string[] = Array.isArray(tags)
              ? tags.map((t: any) => String(t)).filter(Boolean)
              : typeof tags === "string"
                ? (() => {
                    try {
                      const arr = JSON.parse(tags);
                      return Array.isArray(arr) ? arr.map(String) : [];
                    } catch {
                      return [];
                    }
                  })()
                : [];

            const shouldNotifyNewPost =
              Boolean(published) &&
              !wasAlreadyPublished &&
              body.notify_subscribers !== false &&
              body.skip_auto_broadcast !== true;

            if (shouldNotifyNewPost) {
              const authorRow = author_id
                ? await d1QueryOne<{ name_bn: string }>(
                    "SELECT name_bn FROM authors WHERE id = ? LIMIT 1",
                    [author_id]
                  ).catch(() => null)
                : null;
              scheduleWaitUntil(
                cfCtx,
                notifySubscribersOfNewArticle({
                  article: {
                    id: targetId,
                    title_bn,
                    title_en: title_en || null,
                    slug: resolvedSlug,
                    excerpt_bn: excerpt_bn || null,
                    excerpt_en: excerpt_en || null,
                    cover_image_url: cover_image_url || null,
                    authorName: authorRow?.name_bn || "আলম এম.",
                    tags: parsedTagsArray,
                  },
                  includeAdminCopy: true,
                  respectAutoSend: true,
                  env: cfEnv,
                })
              );
            }

            return Response.json(
              {
                ok: true,
                id: targetId,
                slug: resolvedSlug,
                newsletterNotified: shouldNotifyNewPost,
              },
              { headers: CORS_HEADERS }
            );
          }

          // 2. TOGGLE PUBLISH
          if (action === "toggle_publish") {
            const { id, published, published_at } = body;
            if (!id) return Response.json({ ok: false, error: "id_required" }, { status: 400, headers: CORS_HEADERS });

            const existingArticle = await d1QueryOne<{
              id: string;
              slug: string;
              title_bn: string;
              title_en: string | null;
              excerpt_bn: string | null;
              excerpt_en: string | null;
              cover_image_url: string | null;
              author_id: string | null;
              tags: string | null;
              published: number;
            }>(
              "SELECT id, slug, title_bn, title_en, excerpt_bn, excerpt_en, cover_image_url, author_id, tags, published FROM articles WHERE id = ? OR slug = ? LIMIT 1",
              [id, id]
            ).catch(() => null);

            await d1Execute(`
              UPDATE articles 
              SET published = ?, published_at = ?, updated_at = datetime('now')
              WHERE id = ? OR slug = ?
            `, [published ? 1 : 0, published_at || (published ? new Date().toISOString() : null), id, id]);

            const newlyPublished =
              Boolean(published) &&
              Boolean(existingArticle?.slug && existingArticle?.title_bn) &&
              Number(existingArticle?.published) !== 1 &&
              body.notify_subscribers !== false &&
              body.skip_auto_broadcast !== true;

            if (newlyPublished && existingArticle) {
              const authorRow = existingArticle.author_id
                ? await d1QueryOne<{ name_bn: string }>(
                    "SELECT name_bn FROM authors WHERE id = ? LIMIT 1",
                    [existingArticle.author_id]
                  ).catch(() => null)
                : null;
              let parsedTags: string[] = [];
              if (typeof existingArticle.tags === "string") {
                try {
                  const arr = JSON.parse(existingArticle.tags);
                  if (Array.isArray(arr)) parsedTags = arr.map(String);
                } catch {}
              }
              scheduleWaitUntil(
                cfCtx,
                notifySubscribersOfNewArticle({
                  article: {
                    id: existingArticle.id,
                    title_bn: existingArticle.title_bn,
                    title_en: existingArticle.title_en,
                    slug: existingArticle.slug,
                    excerpt_bn: existingArticle.excerpt_bn,
                    excerpt_en: existingArticle.excerpt_en,
                    cover_image_url: existingArticle.cover_image_url,
                    authorName: authorRow?.name_bn || "আলম এম.",
                    tags: parsedTags,
                  },
                  includeAdminCopy: true,
                  respectAutoSend: true,
                  env: cfEnv,
                })
              );
            }

            return Response.json({ ok: true, newsletterNotified: newlyPublished }, { headers: CORS_HEADERS });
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
