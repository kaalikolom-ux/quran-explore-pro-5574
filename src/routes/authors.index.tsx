import { useState, useMemo } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { useQuery } from "@tanstack/react-query";
import { User, FileText, ChevronRight, PenTool } from "lucide-react";

import { supabase } from "@/integrations/supabase/client";
import { usePrefs } from "@/lib/prefs";
import { STATIC_ARTICLES_META } from "@/lib/staticArticlesMeta";
import { STATIC_AUTHORS } from "@/lib/staticCategories";
import { Pagination } from "@/components/ui/pagination";
import { useResponsivePageSize } from "@/hooks/use-mobile";
import { PageHeroBackground } from "@/components/PageHeroBackground";
import { buildCollectionSchema, buildBreadcrumbSchema } from "@/lib/seoSchema";

function toBnDigits(num: number | string, isBn: boolean): string {
  if (!isBn) return String(num);
  const bn = ["০", "১", "২", "৩", "৪", "৫", "৬", "৭", "৮", "৯"];
  return String(num).replace(/\d/g, (d) => bn[Number(d)]);
}

function normalizeAuthorName(name?: string | null): string {
  if (!name) return "";
  return name.trim().toLowerCase().replace(/উসমানি/g, "ওসমানি");
}

function getAuthorPublishedArticles(author: any) {
  const dbArticles = Array.isArray(author.articles)
    ? author.articles.filter((a: any) => a.published && !a.deleted_at)
    : [];

  const authorId = author.id;
  const authorNameBnNorm = normalizeAuthorName(author.name_bn);
  const authorNameEnNorm = (author.name_en || "").trim().toLowerCase();
  const isAlamM = authorId === "38aa28c8-3535-4a1b-ba06-3d1e2792a9c1";

  const staticArticles = STATIC_ARTICLES_META.filter((sa) => {
    if (!sa.published) return false;
    if (sa.author_id && sa.author_id === authorId) return true;
    if (sa.author?.id && sa.author.id === authorId) return true;
    if (isAlamM && !sa.author_id && !sa.author?.id) return true;
    if (
      authorNameBnNorm &&
      sa.author?.name_bn &&
      normalizeAuthorName(sa.author.name_bn) === authorNameBnNorm
    ) {
      return true;
    }
    if (
      authorNameEnNorm &&
      sa.author?.name_en &&
      sa.author.name_en.trim().toLowerCase() === authorNameEnNorm
    ) {
      return true;
    }
    return false;
  });

  const remainingStatic = staticArticles.filter(
    (sa) => !dbArticles.some((da: any) => da.id === sa.id || (da.slug && da.slug === sa.slug))
  );

  return [...dbArticles, ...remainingStatic];
}

export const Route = createFileRoute("/authors/")({
  head: () => ({
    meta: [
      { title: "লেখক ও গবেষকবৃন্দ — কুরআন অন্বেষা | Quran Explorer" },
      { name: "description", content: "কুরআন অন্বেষার সম্মানিত লেখক ও গবেষকবৃন্দের তালিকা।" },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "https://www.quraan.bd/authors" },
      { property: "og:site_name", content: "কুরআন অন্বেষা — Quran Explorer" },
      { property: "og:title", content: "লেখক ও গবেষকবৃন্দ — কুরআন অন্বেষা | Quran Explorer" },
      { property: "og:description", content: "কুরআন অন্বেষার সম্মানিত লেখক ও গবেষকবৃন্দের তালিকা।" },
      { property: "og:image", content: "https://www.quraan.bd/og-preview-v3.jpg" },
      { property: "og:image:secure_url", content: "https://www.quraan.bd/og-preview-v3.jpg" },
      { property: "og:image:type", content: "image/jpeg" },
      { property: "og:image:width", content: "1200" },
      { property: "og:image:height", content: "630" },
      { property: "og:image:alt", content: "পবিত্র কুরআন — বুঝে পড়ুন | কুরআন অন্বেষা" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: "লেখক ও গবেষকবৃন্দ — কুরআন অন্বেষা | Quran Explorer" },
      { name: "twitter:description", content: "কুরআন অন্বেষার সম্মানিত লেখক ও গবেষকবৃন্দের তালিকা।" },
      { name: "twitter:image", content: "https://www.quraan.bd/og-preview-v3.jpg" },
    ],
    links: [
      { rel: "canonical", href: "https://www.quraan.bd/authors" },
    ],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify(
          buildCollectionSchema({
            url: "https://www.quraan.bd/authors",
            name: "লেখক ও গবেষকবৃন্দ — কুরআন অন্বেষা",
            description: "কুরআন অন্বেষার সম্মানিত লেখক ও গবেষকবৃন্দের তালিকা।",
          })
        ),
      },
      {
        type: "application/ld+json",
        children: JSON.stringify(
          buildBreadcrumbSchema([
            { name: "হোম", url: "https://www.quraan.bd" },
            { name: "লেখক ও গবেষকবৃন্দ", url: "https://www.quraan.bd/authors" },
          ])
        ),
      },
    ],
  }),
  component: AuthorsDirectoryPage,
});

function AuthorsDirectoryPage() {
  const { lang, t } = usePrefs();

  const { data: authors = [], isLoading } = useQuery({
    queryKey: ["authors-directory-list"],
    initialData: () => {
      const list = Object.values(STATIC_AUTHORS).map((sa) => {
        const articles = getAuthorPublishedArticles(sa);
        return {
          ...sa,
          articles,
          publishedCount: articles.length,
        };
      });
      // পোস্টের সংখ্যার ভিত্তিতে ডিসেন্ডিং সর্ট (সর্বাধিক পোস্ট যার, তিনি ১ নম্বর পজিশনে)
      return list.sort((a, b) => (b.publishedCount ?? 0) - (a.publishedCount ?? 0)) as any;
    },
    initialDataUpdatedAt: 0,
    staleTime: 1000 * 30,
    refetchOnMount: "always",
    refetchOnWindowFocus: "always",
    queryFn: async () => {
      let dbAuthors: any[] = [];
      try {
        const res = await fetch("/api/public/authors");
        if (res.ok) {
          const json = await res.json();
          if (Array.isArray(json) && json.length > 0) dbAuthors = json;
        }
      } catch {}

      if (dbAuthors.length === 0) {
        try {
          const { data, error } = await supabase
            .from("authors")
            .select("*, articles:articles(id, slug, published, deleted_at)");
          if (data && !error) dbAuthors = data;
        } catch {}
      }
      const authorMap = new Map<string, any>();

      // ১. স্ট্যাটিক লেখক ও তাঁদের আর্টিকেলের ডাটা ইনিশিয়ালাইজ
      Object.values(STATIC_AUTHORS).forEach((sa) => {
        const articles = getAuthorPublishedArticles(sa);
        authorMap.set(sa.id, {
          ...sa,
          articles,
          publishedCount: articles.length,
        });
      });

      // ২. ডাটাবেজ লেখক ও আর্টিকেল মার্জ (আইডি বা নাম সাদৃশ্য অনুযায়ী মার্জ করে ডুপ্লিকেট রোধ)
      dbAuthors.forEach((dbA: any) => {
        let existingKey = dbA.id;
        if (!authorMap.has(existingKey)) {
          for (const [key, val] of authorMap.entries()) {
            if (
              (val.name_bn && normalizeAuthorName(val.name_bn) === normalizeAuthorName(dbA.name_bn)) ||
              (val.name_en && val.name_en.trim().toLowerCase() === (dbA.name_en || "").trim().toLowerCase())
            ) {
              existingKey = key;
              break;
            }
          }
        }
        const existing = authorMap.get(existingKey);
        const mergedArticles = getAuthorPublishedArticles({
          ...existing,
          ...dbA,
        });
        const finalId = dbA.id || existing?.id || existingKey;
        if (existingKey !== finalId) {
          authorMap.delete(existingKey);
        }
        authorMap.set(finalId, {
          ...(existing || {}),
          ...dbA,
          id: finalId,
          articles: mergedArticles,
          publishedCount: mergedArticles.length,
        });
      });

      const list = Array.from(authorMap.values());
      // ৩. সর্বাধিক প্রকাশিত পোস্ট যার, তিনি সবার প্রথমে (১ নম্বর পজিশনে) থাকবেন
      return list.sort((a, b) => {
        const countDiff = (b.publishedCount ?? 0) - (a.publishedCount ?? 0);
        if (countDiff !== 0) return countDiff;
        return (a.name_bn || "").localeCompare(b.name_bn || "");
      });
    },
  });

  const authorsList = useMemo(() => {
    const rawList = Array.isArray(authors) && authors.length > 0 ? authors : Object.values(STATIC_AUTHORS);
    return [...rawList].sort((a: any, b: any) => {
      const countA = typeof a.publishedCount === "number"
        ? a.publishedCount
        : (Array.isArray(a.articles) ? a.articles.length : getAuthorPublishedArticles(a).length);
      const countB = typeof b.publishedCount === "number"
        ? b.publishedCount
        : (Array.isArray(b.articles) ? b.articles.length : getAuthorPublishedArticles(b).length);

      // সর্বাধিক পোস্ট যার, তিনি সবার প্রথমে (১ নম্বর পজিশনে) থাকবেন
      if (countB !== countA) {
        return countB - countA;
      }
      return (a.name_bn || "").localeCompare(b.name_bn || "");
    });
  }, [authors]);

  const [currentPage, setCurrentPage] = useState(1);
  const authorsPerPage = useResponsivePageSize(12, 9);
  const totalPages = Math.max(1, Math.ceil(authorsList.length / authorsPerPage));
  const safeCurrentPage = Math.min(currentPage, totalPages);
  const paginatedAuthors = authorsList.slice(
    (safeCurrentPage - 1) * authorsPerPage,
    safeCurrentPage * authorsPerPage
  );

  return (
    <div className="min-h-screen bg-transparent text-foreground">
      {/* হিরো ব্যানার সেকশন */}
      <section className="relative overflow-hidden text-foreground pb-8 sm:pb-12 pt-6 sm:pt-10 contain-paint bg-[var(--gradient-hero)] transition-colors duration-300 border-b border-border">
        <PageHeroBackground alt="লেখক ও গবেষকবৃন্দ" fadeBottom />

        <div className="relative z-10 mx-auto max-w-5xl px-4 text-center">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-[#0f5c4d]/25 bg-[#0f5c4d]/10 text-[#0f5c4d] dark:border-[#e0ceba]/25 dark:bg-white/10 dark:text-[#e0ceba] px-3.5 py-1 text-xs font-semibold tracking-wide shadow-xs backdrop-blur-md mb-2.5 transition-colors">
            <PenTool className="size-3.5 text-[#0f5c4d] dark:text-[#e0ceba]" />
            <span>{lang === "en" ? "Authors & Scholars" : "লেখক ও গবেষকবৃন্দ"}</span>
          </span>

          <h1 className="text-2xl sm:text-3xl md:text-4xl font-bold font-serif text-foreground leading-snug">
            {lang === "en" ? "Authors & Contributors" : "লেখক ও গবেষকবৃন্দ"}
          </h1>

          <p className="mt-2 text-xs sm:text-sm text-muted-foreground max-w-xl mx-auto leading-relaxed font-normal">
            {lang === "en"
              ? "Distinguished scholars and reflective researchers contributing deep Tadabbur articles."
              : "পবিত্র কুরআনের জ্ঞানগর্ভ তাদাব্বুর ও গবেষণাধর্মী লেখালেখির সাথে যুক্ত বিজ্ঞ লেখক ও চিন্তকগণ।"}
          </p>
        </div>
      </section>

      <div className="mx-auto max-w-5xl px-4 py-8 sm:py-12">
        <div id="authors-directory-top" className="scroll-mt-6" />

      {isLoading ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {[1, 2, 3].map((i) => (
            <div key={i} className="h-44 rounded-2xl bg-muted/40 animate-pulse border border-border" />
          ))}
        </div>
      ) : authorsList.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-border p-12 text-center space-y-3">
          <User className="mx-auto size-10 text-muted-foreground/50" />
          <p className="text-sm text-muted-foreground">
            {lang === "en" ? "No author profiles found." : "কোনো লেখকের প্রোফাইল পাওয়া যায়নি।"}
          </p>
        </div>
      ) : (
        <>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {paginatedAuthors.map((author: any) => {
              const name = lang === "en" && author.name_en ? author.name_en : author.name_bn;
              const bio = lang === "en" && author.bio_en ? author.bio_en : author.bio_bn;
              const publishedCount = typeof author.publishedCount === "number"
                ? author.publishedCount
                : (Array.isArray(author.articles) ? author.articles.length : getAuthorPublishedArticles(author).length);

              return (
                <Link
                  key={author.id}
                  to="/authors/$id"
                  params={{ id: author.id }}
                  className="group relative flex flex-col justify-between p-6 rounded-xl sm:rounded-2xl border border-border bg-card backdrop-blur-sm hover:border-[#0f5c4d]/50 dark:hover:border-[#e0ceba]/50 hover:shadow-lg hover:-translate-y-0.5 transition-all duration-300 cursor-pointer overflow-hidden contain-paint"
                >
                  <PageHeroBackground alt={name} intensity="subtle" loading="lazy" />

                  <div className="relative z-10 flex flex-col justify-between h-full">
                    <div className="space-y-4">
                      <div className="flex items-center gap-4">
                        {author.image_url ? (
                          <img
                            src={author.image_url}
                            alt={name}
                            className="size-14 rounded-full object-cover border-2 border-[#0f5c4d]/40 dark:border-[#e0ceba]/45 shadow-xs"
                          />
                        ) : (
                          <div className="flex size-14 items-center justify-center rounded-full bg-primary/15 text-primary border border-border shadow-xs">
                            <User className="size-7" />
                          </div>
                        )}
                        <div>
                          <h2 className="text-base font-bold font-serif text-foreground group-hover:text-primary transition-colors">
                            {name}
                          </h2>
                          <span className="inline-flex items-center gap-1 text-[11px] text-muted-foreground mt-0.5 font-medium">
                            <FileText className="size-3" />
                            {toBnDigits(publishedCount, lang !== "en")} {lang === "en" ? "Published Articles" : "টি প্রকাশিত আর্টিকেল"}
                          </span>
                        </div>
                      </div>

                      {bio && (
                        <p className="text-xs text-muted-foreground line-clamp-3 leading-relaxed font-serif">
                          {bio}
                        </p>
                      )}
                    </div>

                    <div className="mt-5 flex items-center justify-between border-t border-border pt-3 text-xs font-semibold text-primary">
                      <span>{lang === "en" ? "View all articles" : "সব লেখা দেখুন"}</span>
                      <ChevronRight className="size-4 ml-0.5 transition-transform group-hover:translate-x-1" />
                    </div>
                  </div>
                </Link>
              );
            })}
          </div>

          {totalPages > 1 && (
            <div className="mt-8">
              <Pagination
                currentPage={safeCurrentPage}
                totalPages={totalPages}
                totalItems={authorsList.length}
                itemsPerPage={authorsPerPage}
                onPageChange={(p) => {
                  setCurrentPage(p);
                  const el = document.getElementById("authors-directory-top");
                  if (el) {
                    el.scrollIntoView({ behavior: "smooth", block: "start" });
                  }
                }}
                scrollToId="authors-directory-top"
              />
            </div>
          )}
        </>
      )}
      </div>
    </div>
  );
}