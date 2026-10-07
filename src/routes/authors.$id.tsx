import { useMemo, useEffect } from "react";
import { createFileRoute, Link, useSearch, useNavigate } from "@tanstack/react-router";
import { useQuery } from "@tanstack/react-query";
import { User, Calendar, BookOpen, ArrowLeft, FileText } from "lucide-react";
import { z } from "zod";

import { supabase } from "@/integrations/supabase/client";
import { usePrefs } from "@/lib/prefs";
import { Button } from "@/components/ui/button";
import { Pagination } from "@/components/ui/pagination";
import { useResponsivePageSize } from "@/hooks/use-mobile";
import { STATIC_ARTICLES_META } from "@/lib/staticArticlesMeta";
import { STATIC_AUTHORS, STATIC_CATEGORIES } from "@/lib/staticCategories";
import { isUuid } from "@/lib/utils";
import { ArticleCardCover } from "@/components/ArticleCardCover";
import { PageHeroBackground } from "@/components/PageHeroBackground";

const authorSearchSchema = z.object({
  page: z.coerce.number().int().min(1).optional().default(1),
});

export const Route = createFileRoute("/authors/$id")({
  validateSearch: (search) => authorSearchSchema.parse(search),
  head: () => ({
    meta: [
      { title: "লেখক প্রোফাইল ও রচনাবলী — কুরআন অন্বেষা | Quran Explorer" },
      { name: "description", content: "নির্দিষ্ট লেখকের সকল প্রকাশিত আর্টিকেল ও প্রবন্ধ।" },
      { property: "og:type", content: "profile" },
      { property: "og:site_name", content: "কুরআন অন্বেষা — Quran Explorer" },
      { property: "og:title", content: "লেখক প্রোফাইল ও রচনাবলী — কুরআন অন্বেষা | Quran Explorer" },
      { property: "og:description", content: "নির্দিষ্ট লেখকের সকল প্রকাশিত আর্টিকেল ও প্রবন্ধ।" },
      { property: "og:image", content: "https://wooniche.com/og-image.jpg" },
      { property: "og:image:secure_url", content: "https://wooniche.com/og-image.jpg" },
      { property: "og:image:type", content: "image/jpeg" },
      { property: "og:image:width", content: "1200" },
      { property: "og:image:height", content: "630" },
      { property: "og:image:alt", content: "পবিত্র কুরআন — বুঝে পড়ুন | কুরআন অন্বেষা" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: "লেখক প্রোফাইল ও রচনাবলী — কুরআন অন্বেষা | Quran Explorer" },
      { name: "twitter:description", content: "নির্দিষ্ট লেখকের সকল প্রকাশিত আর্টিকেল ও প্রবন্ধ।" },
      { name: "twitter:image", content: "https://wooniche.com/og-image.jpg" },
    ],
  }),
  component: AuthorDetailPage,
});

function toBnDigits(num: number | string, isBn: boolean): string {
  if (!isBn) return String(num);
  const bn = ["০", "১", "২", "৩", "৪", "৫", "৬", "৭", "৮", "৯"];
  return String(num).replace(/\d/g, (d) => bn[Number(d)]);
}

function getCleanExcerpt(content?: string | null, excerpt?: string | null, maxLength = 120): string {
  if (excerpt && excerpt.trim().length > 0) return excerpt.trim();
  if (!content) return "বিস্তারিত প্রবন্ধটি পড়তে ক্লিক করুন...";
  const clean = content.replace(/<[^>]*>?/gm, "").replace(/\s+/g, " ").trim();
  return clean.length > maxLength ? `${clean.slice(0, maxLength)}...` : clean;
}

function AuthorDetailPage() {
  const { id } = Route.useParams();
  const { lang } = usePrefs();

  const initialAuthorData = useMemo(() => {
    const staticAuthor = STATIC_AUTHORS[id];
    if (!staticAuthor) return undefined;
    const isAlamM = id === "38aa28c8-3535-4a1b-ba06-3d1e2792a9c1";
    const staticAuthArticles = STATIC_ARTICLES_META.filter(
      (a) => a.published && (a.author_id === id || a.author?.id === id || (isAlamM && !a.author_id && !a.author?.id))
    );
    return {
      ...staticAuthor,
      articles: staticAuthArticles,
    };
  }, [id]);

  // ১. লেখকের বিস্তারিত প্রোফাইল ও সংশ্লিষ্ট আর্টিকেল ফেচ (১০০% নির্ভরযোগ্য)
  const { data: author, isLoading } = useQuery({
    queryKey: ["author-detail-page", id],
    initialData: initialAuthorData,
    initialDataUpdatedAt: 0,
    staleTime: 1000 * 30,
    refetchOnMount: "always",
    refetchOnWindowFocus: "always",
    queryFn: async () => {
      let authorData = null;
      try {
        const res = await fetch("/api/public/authors");
        if (res.ok) {
          const list = await res.json();
          if (Array.isArray(list)) {
            authorData = list.find((a: any) => a.id === id) || null;
          }
        }
      } catch {}

      if (!authorData && isUuid(id)) {
        try {
          const { data } = await supabase
            .from("authors")
            .select("*")
            .eq("id", id)
            .maybeSingle();
          authorData = data;
        } catch {}
      }

      const staticAuthor = STATIC_AUTHORS[id];
      const authorBase = authorData || staticAuthor;

      if (!authorBase) return null;

      // লেখকের সকল প্রকাশিত আর্টিকেল ফেচ
      let dbArticles: any[] = [];
      try {
        const res = await fetch("/api/public/articles");
        if (res.ok) {
          const json = await res.json();
          const allArts = Array.isArray(json.articles) ? json.articles : (Array.isArray(json) ? json : []);
          dbArticles = allArts.filter((a: any) => {
            if (id === "38aa28c8-3535-4a1b-ba06-3d1e2792a9c1") {
              return a.author_id === id || a.author?.id === id || !a.author_id;
            }
            return a.author_id === id || a.author?.id === id;
          });
        }
      } catch {}

      if (dbArticles.length === 0 && isUuid(id)) {
        try {
          let q = supabase
            .from("articles")
            .select("id, slug, title_bn, title_en, excerpt_bn, excerpt_en, cover_image_url, published, published_at, created_at, updated_at, author_id, category_id, tags")
            .eq("published", true)
            .order("published_at", { ascending: false });

          if (id === "38aa28c8-3535-4a1b-ba06-3d1e2792a9c1") {
            q = q.or(`author_id.eq.${id},author_id.is.null`);
          } else {
            q = q.eq("author_id", id);
          }
          const { data } = await q;
          if (data) dbArticles = data;
        } catch {}
      }

      const rawDb = Array.isArray(dbArticles) ? dbArticles : [];
      const isAlamM = id === "38aa28c8-3535-4a1b-ba06-3d1e2792a9c1";
      const staticAuthArticles = STATIC_ARTICLES_META.filter(
        (a) => a.published && (a.author_id === id || a.author?.id === id || (isAlamM && !a.author_id && !a.author?.id))
      );
      const staticRemaining = staticAuthArticles.filter((sa) => !rawDb.some((da) => da.slug === sa.slug || da.id === sa.id));
      const mergedArticles = [...rawDb, ...staticRemaining].sort((a: any, b: any) => {
        const timeA = new Date(a.created_at || a.published_at || 0).getTime();
        const timeB = new Date(b.created_at || b.published_at || 0).getTime();
        return timeB - timeA;
      });

      return {
        ...authorBase,
        articles: mergedArticles,
      };
    },
  });

  if (isLoading) {
    return (
      <div className="mx-auto max-w-5xl px-4 py-20 text-center text-xs text-muted-foreground">
        লেখক প্রোফাইল ও পোস্ট লোড হচ্ছে...
      </div>
    );
  }

  if (!author) {
    return (
      <div className="mx-auto max-w-md px-4 py-20 text-center space-y-4">
        <p className="text-muted-foreground text-sm">লেখক প্রোফাইলটি খুঁজে পাওয়া যায়নি।</p>
        <Button asChild variant="outline" size="sm">
          <Link to="/authors">
            <ArrowLeft className="size-4 mr-1.5" /> সকল লেখকবৃন্দ
          </Link>
        </Button>
      </div>
    );
  }

  const name = lang === "en" && author.name_en ? author.name_en : author.name_bn;
  const bio = lang === "en" && author.bio_en ? author.bio_en : author.bio_bn;
  const authorArticles = author.articles || [];

  const searchParams = useSearch({ from: "/authors/$id" });
  const navigate = useNavigate();
  const postsPerPage = useResponsivePageSize(12, 9);
  const rawPage = searchParams.page ? Math.max(1, Number(searchParams.page)) : 1;
  const totalPages = Math.max(1, Math.ceil(authorArticles.length / postsPerPage));
  const currentPage = Math.min(rawPage, totalPages);
  const paginatedArticles = authorArticles.slice(
    (currentPage - 1) * postsPerPage,
    currentPage * postsPerPage
  );

  useEffect(() => {
    if (rawPage > totalPages && totalPages > 0) {
      navigate({
        to: "/authors/$id",
        params: { id },
        search: (prev: any) => ({
          ...prev,
          page: totalPages === 1 ? undefined : totalPages,
        }),
        replace: true,
      });
    }
  }, [rawPage, totalPages, id, navigate]);

  const handlePageChange = (newPage: number) => {
    navigate({
      to: "/authors/$id",
      params: { id },
      search: (prev: any) => ({
        ...prev,
        page: newPage === 1 ? undefined : newPage,
      }),
    });
    const el = document.getElementById("author-articles-section");
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <div className="mx-auto max-w-5xl px-4 py-10 sm:py-14 space-y-10">
      <div>
        <Button asChild variant="ghost" size="sm" className="-ml-2 text-xs">
          <Link to="/authors">
            <ArrowLeft className="size-3.5 mr-1" /> সকল লেখকবৃন্দ
          </Link>
        </Button>
      </div>

      {/* লেখক পরিচিতি হিরো হেডার বক্স — হোম পেইজের আদলে লাইট ও ডার্ক মোডের ব্র্যান্ড ব্যাকগ্রাউন্ড */}
      <div className="relative overflow-hidden rounded-2xl sm:rounded-3xl border border-[#c4aa82]/40 dark:border-primary/20 bg-[var(--gradient-hero)] p-6 sm:p-8 shadow-xs contain-paint transition-colors duration-300">
        <PageHeroBackground alt={name} fadeBottom />

        <div className="relative z-10 flex flex-col sm:flex-row items-center sm:items-start gap-6 text-center sm:text-left">
          {author.image_url ? (
            <img
              src={author.image_url}
              alt={name}
              className="size-24 rounded-full object-cover border-2 border-[#c4aa82] dark:border-primary/40 shadow-md"
            />
          ) : (
            <div className="flex size-24 items-center justify-center rounded-full bg-primary/10 text-primary border border-primary/20">
              <User className="size-12" />
            </div>
          )}

          <div className="space-y-2 flex-1">
            <h1 className="text-2xl sm:text-3xl font-bold font-serif text-foreground">{name}</h1>
            <p className="text-xs text-primary font-semibold inline-flex items-center gap-1 bg-[#fbf7ee]/95 dark:bg-[#12171f]/90 border border-[#c4aa82]/40 dark:border-primary/30 px-3 py-1 rounded-full shadow-xs">
              <FileText className="size-3" /> {toBnDigits(authorArticles.length, lang !== "en")} {lang === "en" ? "Published Articles" : "টি প্রকাশিত আর্টিকেল"}
            </p>
            {bio && (
              <p className="text-xs sm:text-sm text-[#4b3c2e]/90 dark:text-[#f4f4f6]/85 leading-relaxed pt-1 font-serif max-w-2xl font-normal">
                {bio}
              </p>
            )}
          </div>
        </div>
      </div>

      {/* লেখকের প্রকাশিত আর্টিকেল তালিকা */}
      <div className="space-y-6">
        <div id="author-articles-section" className="scroll-mt-6" />
        <h2 className="text-lg font-bold text-foreground font-serif">
          {name} এর প্রকাশিত রচনাবলী ({toBnDigits(authorArticles.length, lang !== "en")})
        </h2>

        {authorArticles.length === 0 ? (
          <div className="rounded-xl border border-dashed border-border/70 p-10 text-center text-xs text-muted-foreground">
            এই লেখকের কোনো প্রকাশিত আর্টিকেল পাওয়া যায়নি।
          </div>
        ) : (
          <>
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
              {paginatedArticles.map((art: any) => {
                const title = lang === "en" && art.title_en ? art.title_en : art.title_bn;
                const excerpt = getCleanExcerpt(
                  lang === "en" ? art.content_en : art.content_bn,
                  lang === "en" ? art.excerpt_en : art.excerpt_bn
                );

                const artCategory = art.category || STATIC_CATEGORIES.find((c) => c.id === art.category_id);
                const artCategoriesList: any[] = Array.isArray(art.categories) && art.categories.length > 0
                  ? art.categories
                  : (artCategory ? [artCategory] : []);

                return (
                  <div
                    key={art.id}
                    className="card-soft group relative flex flex-col overflow-hidden transition-all duration-300 hover:-translate-y-1.5 hover:shadow-xl border border-border/80 hover:border-primary/40 rounded-2xl"
                  >
                    <Link
                      to="/articles/$slug"
                      params={{ slug: art.slug }}
                      aria-label={title}
                      className="cursor-pointer block relative overflow-hidden"
                    >
                      <ArticleCardCover
                        coverUrl={art.cover_image_url}
                        title={title}
                        slugOrId={art.slug || art.id}
                        categories={artCategoriesList}
                        lang={lang}
                      />
                    </Link>

                    <div className="flex flex-1 flex-col justify-between p-4">
                      <div>
                        <h3 className="text-sm font-bold text-foreground leading-snug group-hover:text-primary transition-colors line-clamp-2">
                          <Link to="/articles/$slug" params={{ slug: art.slug }}>
                            {title}
                          </Link>
                        </h3>
                        <p className="mt-2 line-clamp-2 text-xs leading-relaxed text-muted-foreground">
                          {excerpt}
                        </p>
                      </div>

                      <div className="mt-4 pt-3 border-t border-border/50 text-[11px] text-muted-foreground flex items-center justify-between">
                        <span>
                          {art.published_at
                            ? new Date(art.published_at).toLocaleDateString(lang === "en" ? "en-US" : "bn-BD")
                            : ""}
                        </span>
                        <Link
                          to="/articles/$slug"
                          params={{ slug: art.slug }}
                          className="font-medium text-primary hover:underline"
                        >
                          পড়ুন →
                        </Link>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>

            <Pagination
              currentPage={currentPage}
              totalPages={totalPages}
              totalItems={authorArticles.length}
              itemsPerPage={postsPerPage}
              onPageChange={handlePageChange}
              scrollToId="author-articles-section"
            />
          </>
        )}
      </div>
    </div>
  );
}
