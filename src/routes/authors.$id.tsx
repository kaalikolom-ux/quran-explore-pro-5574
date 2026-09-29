import { useMemo } from "react";
import { createFileRoute, Link, useSearch, useNavigate } from "@tanstack/react-router";
import { useQuery } from "@tanstack/react-query";
import { User, Calendar, BookOpen, ArrowLeft, FileText } from "lucide-react";
import { z } from "zod";

import { supabase } from "@/integrations/supabase/client";
import { usePrefs } from "@/lib/prefs";
import { Button } from "@/components/ui/button";
import { Pagination } from "@/components/ui/pagination";
import { STATIC_ARTICLES_META, STATIC_AUTHORS } from "@/lib/staticArticlesMeta";
import { isUuid } from "@/lib/utils";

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
    const staticAuthArticles = STATIC_ARTICLES_META.filter(
      (a) => a.published && (a.author_id === id || a.author?.id === id)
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
    staleTime: 1000 * 60 * 5,
    queryFn: async () => {
      let authorData = null;
      if (isUuid(id)) {
        const { data } = await supabase
          .from("authors")
          .select("*")
          .eq("id", id)
          .maybeSingle();
        authorData = data;
      }

      const staticAuthor = STATIC_AUTHORS[id];
      const authorBase = authorData || staticAuthor;

      if (!authorBase) return null;

      // লেখকের সকল প্রকাশিত আর্টিকেল ফেচ
      let dbArticles: any[] = [];
      if (isUuid(id)) {
        const { data } = await supabase
          .from("articles")
          .select("*")
          .eq("author_id", id)
          .eq("published", true)
          .order("published_at", { ascending: false });
        dbArticles = data || [];
      }

      const rawDb = Array.isArray(dbArticles) ? dbArticles : [];
      const staticAuthArticles = STATIC_ARTICLES_META.filter(
        (a) => a.published && (a.author_id === id || a.author?.id === id)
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
  const POSTS_PER_PAGE = 6;
  const currentPage = searchParams.page ? Math.max(1, Number(searchParams.page)) : 1;
  const totalPages = Math.ceil(authorArticles.length / POSTS_PER_PAGE);
  const paginatedArticles = authorArticles.slice(
    (currentPage - 1) * POSTS_PER_PAGE,
    currentPage * POSTS_PER_PAGE
  );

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

      {/* লেখক পরিচিতি হেডার বক্স */}
      <div className="card-soft p-6 sm:p-8 flex flex-col sm:flex-row items-center sm:items-start gap-6 text-center sm:text-left">
        {author.image_url ? (
          <img
            src={author.image_url}
            alt={name}
            className="size-24 rounded-full object-cover border-2 border-primary/30 shadow-md"
          />
        ) : (
          <div className="flex size-24 items-center justify-center rounded-full bg-primary/10 text-primary border border-primary/20">
            <User className="size-12" />
          </div>
        )}

        <div className="space-y-2 flex-1">
          <h1 className="text-2xl sm:text-3xl font-bold font-serif text-foreground">{name}</h1>
          <p className="text-xs text-primary font-medium inline-flex items-center gap-1 bg-primary/10 px-2.5 py-0.5 rounded-full">
            <FileText className="size-3" /> {toBnDigits(authorArticles.length, lang !== "en")} {lang === "en" ? "Published Articles" : "টি প্রকাশিত আর্টিকেল"}
          </p>
          {bio && (
            <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed pt-1 font-serif max-w-2xl">
              {bio}
            </p>
          )}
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

                return (
                  <div
                    key={art.id}
                    className="card-soft group relative flex flex-col overflow-hidden transition-all hover:-translate-y-1 hover:shadow-md"
                  >
                    <Link
                      to="/articles/$slug"
                      params={{ slug: art.slug }}
                      aria-label={title}
                      className="relative aspect-[16/10] w-full overflow-hidden bg-muted/30 flex items-center justify-center border-b border-border/40 cursor-pointer block"
                    >
                      {art.cover_image_url ? (
                        <img
                          src={art.cover_image_url}
                          alt={title}
                          loading="lazy"
                          className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                        />
                      ) : (
                        <div
                          className="h-full w-full bg-gradient-to-br from-primary/15 via-primary/10 to-primary/5 dark:from-primary/20 dark:via-primary/10 dark:to-card flex items-center justify-center text-center px-4 select-none relative overflow-hidden"
                          aria-hidden="true"
                        >
                          <div className="absolute inset-2.5 rounded-lg border border-primary/20 pointer-events-none" />
                          <span className="font-arabic text-lg sm:text-xl font-bold text-foreground tracking-wide relative z-10">
                            بِسْمِ ٱللَّهِ ٱلرَّحْمَٰنِ ٱلرَّحِيمِ
                          </span>
                        </div>
                      )}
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
              itemsPerPage={POSTS_PER_PAGE}
              onPageChange={handlePageChange}
              scrollToId="author-articles-section"
            />
          </>
        )}
      </div>
    </div>
  );
}
