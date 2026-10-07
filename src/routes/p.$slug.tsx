import { useEffect } from "react";
import { createFileRoute } from "@tanstack/react-router";

import { usePrefs } from "@/lib/prefs";
import { usePage } from "@/lib/site";
import { PageHeroBackground } from "@/components/PageHeroBackground";

export const Route = createFileRoute("/p/$slug")({
  head: () => ({
    meta: [
      { title: "কুরআন অন্বেষা — পাতা / Quran Explorer — Page" },
      {
        name: "description",
        content: "কুরআন অন্বেষার তথ্যপাতা — সাইট সম্পর্কিত বিস্তারিত তথ্য ও নীতিমালা।",
      },
      { property: "og:title", content: "কুরআন অন্বেষা — পাতা" },
      { property: "og:description", content: "কুরআন অন্বেষার তথ্যপাতা।" },
      { property: "og:type", content: "article" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: PageView,
});

function PageView() {
  const { slug } = Route.useParams();
  const { t, lang } = usePrefs();
  const page = usePage(slug);

  useEffect(() => {
    if (page.data && typeof document !== "undefined") {
      const pageTitle = lang === "en" && page.data.title_en ? page.data.title_en : page.data.title_bn;
      if (pageTitle) {
        document.title = lang === "en" ? `Qur'an Explorer — ${pageTitle}` : `কুরআন অন্বেষা — ${pageTitle}`;
      }
    }
  }, [page.data, lang]);

  if (page.isLoading) {
    return <p className="mx-auto max-w-3xl px-4 py-16 text-sm text-muted-foreground">{t("loading")}</p>;
  }

  if (!page.data) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-20 text-center">
        <p className="text-sm text-muted-foreground">
          {lang === "en" ? "Page not found." : "পাতাটি পাওয়া যায়নি।"}
        </p>
      </div>
    );
  }

  const title = lang === "en" && page.data.title_en ? page.data.title_en : page.data.title_bn;
  const content =
    lang === "en" && page.data.content_en ? page.data.content_en : page.data.content_bn;

  return (
    <div className="min-h-screen bg-background text-foreground">
      {/* হিরো ব্যানার সেকশন — হোম পেইজের আদলে লাইট ও ডার্ক মোডের ব্র্যান্ড ব্যাকগ্রাউন্ড */}
      <section className="relative overflow-hidden text-foreground pb-8 sm:pb-12 pt-6 sm:pt-10 contain-paint bg-[var(--gradient-hero)] transition-colors duration-300 border-b border-border/40">
        <PageHeroBackground alt={title || "কুরআন অন্বেষা"} fadeBottom />

        <div className="relative z-10 mx-auto max-w-3xl px-4 text-center">
          <h1 className="text-2xl sm:text-3xl md:text-4xl font-bold font-serif text-foreground leading-snug">
            {title}
          </h1>
        </div>
      </section>

      <article className="mx-auto w-full max-w-3xl px-4 py-8 sm:py-12">
        <div className="space-y-4 text-base leading-relaxed">
          {(content ?? "")
            .split(/\n{2,}/)
            .filter(Boolean)
            .map((para, i) => (
              <p key={i} className="whitespace-pre-line">
                {para}
              </p>
            ))}
        </div>
      </article>
    </div>
  );
}
