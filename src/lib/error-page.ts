import { ALL_SURAHS_DATABASE } from "./quranSearchEngine";
import {
  buildAyahSeoMeta,
  buildSurahSeoMeta,
  getSurahPath,
  parseAyahParam,
  parseSurahParam,
} from "./quranSlugs";

export function renderResilientFallbackPage(pathname = "/"): string {
  let title = "কুরআন অন্বেষা — শব্দে শব্দে বাংলা অর্থ, আধুনিক ভাবানুবাদ ও বৈজ্ঞানিক অনুবাদ | Quran Explorer";
  let description = "পবিত্র কুরআনের ১১৪টি সূরার প্রতিটি আয়াতের শব্দে শব্দে বাংলা অর্থ, আধুনিক ভাবানুবাদ ও বৈজ্ঞানিক অনুবাদ পড়ুন কুরআন অন্বেষায় (Quran Explorer)।";
  let canonicalUrl = pathname === "/" ? "https://www.quraan.bd/" : `https://www.quraan.bd${pathname.split("?")[0]}`;

  if (pathname.startsWith("/surah/")) {
    const parts = pathname.slice("/surah/".length).split("/").filter(Boolean);
    const parsedSurah = parseSurahParam(parts[0]?.split("?")[0]);
    if (parsedSurah) {
      const parsedAyah = parts[1] ? parseAyahParam(parsedSurah.surahId, parts[1].split("?")[0]) : null;
      if (parsedAyah) {
        const meta = buildAyahSeoMeta(parsedSurah.surahId, parsedAyah.ayahNum);
        title = meta.title;
        description = meta.description;
        canonicalUrl = meta.canonicalUrl;
      } else {
        const meta = buildSurahSeoMeta(parsedSurah.surahId);
        title = meta.title;
        description = meta.description;
        canonicalUrl = meta.canonicalUrl;
      }
    }
  } else if (pathname.startsWith("/articles")) {
    title = "গবেষণামূলক প্রবন্ধ ও তাদাব্বুর — কুরআন অন্বেষা | Articles & Quranic Research";
    description = "পবিত্র কুরআনের আয়াত ও মহাজাগতিক বিজ্ঞানের গবেষণামূলক সমসাময়িক প্রবন্ধসমূহ পড়ুন।";
  } else if (pathname.startsWith("/photocard")) {
    title = "কুরআন আয়াত ফটোকার্ড জেনারেটর — কুরআন অন্বেষা | Ayah Photocard Generator";
    description = "পবিত্র কুরআনের যেকোনো সুরার নির্দিষ্ট আয়াতের দৃষ্টিনন্দন ফটোকার্ড তৈরি করুন।";
  } else if (pathname.startsWith("/lexicon") || pathname.startsWith("/dictionary")) {
    title = "কুরআনিক শব্দমূল অভিধান ও রুট বিশ্লেষণ — কুরআন অন্বেষা | Dictionary";
    description = "পবিত্র কুরআনের মূল আরবী শব্দ ও রুট ডিরেক্টরি বিশ্লেষণ।";
  } else if (pathname.startsWith("/topics")) {
    title = "কুরআনের বিষয়ভিত্তিক ও বিজ্ঞানভিত্তিক অধ্যায়সমূহ — কুরআন অন্বেষা | Topic Hubs";
    description = "মহাবিশ্ব সম্প্রসারণ, বিগ ব্যাং, ভ্রূণতত্ত্ব, পর্বতের ভূমিকা ও জীবনব্যবস্থার কুরআনিক হাব।";
  }

  const bnSurahsQuickLinks = ALL_SURAHS_DATABASE.slice(0, 30)
    .map((s) => `<a href="${getSurahPath(s.id)}" class="quick-link">সূরা ${s.name_bn}</a>`)
    .join(" ");

  return `<!doctype html>
<html lang="bn" dir="ltr">
  <head>
    <meta charset="utf-8" />
    <title>${title}</title>
    <meta name="description" content="${description}" />
    <meta name="viewport" content="width=device-width, initial-scale=1" />
    <link rel="canonical" href="${canonicalUrl}" />
    <link rel="sitemap" type="application/xml" title="Sitemap" href="https://www.quraan.bd/sitemap.xml" />
    <meta property="og:type" content="website" />
    <meta property="og:url" content="${canonicalUrl}" />
    <meta property="og:title" content="${title}" />
    <meta property="og:description" content="${description}" />
    <meta property="og:image" content="https://www.quraan.bd/og-preview-v3.jpg" />
    <meta property="og:image:secure_url" content="https://www.quraan.bd/og-preview-v3.jpg" />
    <meta property="og:image:type" content="image/jpeg" />
    <meta property="og:image:width" content="1200" />
    <meta property="og:image:height" content="630" />
    <meta name="twitter:card" content="summary_large_image" />
    <meta name="twitter:title" content="${title}" />
    <meta name="twitter:description" content="${description}" />
    <meta name="twitter:image" content="https://www.quraan.bd/og-preview-v3.jpg" />
    <style>
      :root { --bg: #090d16; --card-bg: #111827; --text: #f3f4f6; --muted: #9ca3af; --accent: #10b981; --border: #1f2937; }
      body { font-family: system-ui, -apple-system, 'Segoe UI', Roboto, sans-serif; background: var(--bg); color: var(--text); margin: 0; padding: 1.5rem; line-height: 1.6; display: flex; flex-direction: column; align-items: center; min-height: 100vh; }
      .container { max-width: 48rem; width: 100%; margin: auto; padding: 2rem; background: var(--card-bg); border: 1px solid var(--border); border-radius: 1rem; box-shadow: 0 10px 25px -5px rgba(0,0,0,0.5); }
      .brand { font-size: 1.75rem; font-weight: 700; color: #34d399; margin: 0 0 0.5rem; text-align: center; }
      .subtitle { color: var(--muted); text-align: center; font-size: 0.95rem; margin-bottom: 2rem; }
      .content-box { background: rgba(255,255,255,0.03); border: 1px solid var(--border); border-radius: 0.75rem; padding: 1.5rem; margin-bottom: 2rem; text-align: center; }
      h1 { font-size: 1.25rem; margin: 0 0 0.75rem; color: #fff; }
      p { color: var(--muted); margin: 0 0 1rem; font-size: 0.95rem; }
      .nav-links { display: flex; flex-wrap: wrap; gap: 0.75rem; justify-content: center; margin: 1.5rem 0; }
      .btn { display: inline-flex; align-items: center; padding: 0.6rem 1.25rem; border-radius: 0.5rem; font-weight: 500; font-size: 0.9rem; text-decoration: none; transition: all 0.2s; }
      .btn-primary { background: #059669; color: #fff; }
      .btn-primary:hover { background: #10b981; }
      .btn-secondary { background: #1f2937; color: #d1d5db; border: 1px solid #374151; }
      .btn-secondary:hover { background: #374151; color: #fff; }
      .surah-grid { display: flex; flex-wrap: wrap; gap: 0.5rem; justify-content: center; margin-top: 1.5rem; }
      .quick-link { padding: 0.35rem 0.65rem; background: rgba(255,255,255,0.05); border: 1px solid var(--border); border-radius: 0.375rem; color: #a7f3d0; text-decoration: none; font-size: 0.825rem; }
      .quick-link:hover { background: rgba(16,185,129,0.15); border-color: #059669; }
    </style>
  </head>
  <body>
    <div class="container">
      <div class="brand">কুরআন অন্বেষা (Quran Explorer)</div>
      <div class="subtitle">শব্দে শব্দে বাংলা অর্থ, আধুনিক ভাবানুবাদ ও বিজ্ঞানভিত্তিক মহাজাগতিক অনুবাদ</div>
      
      <div class="content-box">
        <h1>${title}</h1>
        <p>${description}</p>
        <div class="nav-links">
          <a href="/" class="btn btn-primary">মূল পাতায় যান</a>
          <a href="/articles" class="btn btn-secondary">গবেষণামূলক প্রবন্ধ</a>
          <a href="/photocard" class="btn btn-secondary">আয়াত ফটোকার্ড</a>
        </div>
      </div>

      <div style="text-align: center; color: var(--muted); font-size: 0.85rem; margin-bottom: 0.5rem;">সূরা ব্রাউজিং:</div>
      <div class="surah-grid">
        ${bnSurahsQuickLinks}
      </div>
    </div>
    <script>
      if (typeof window !== "undefined" && !window.__CF_SSR_FALLBACK_LOADED) {
        window.__CF_SSR_FALLBACK_LOADED = true;
        setTimeout(() => {
          if (document.visibilityState === "visible") {
            location.reload();
          }
        }, 5000);
      }
    </script>
  </body>
</html>`;
}

export function renderErrorPage(): string {
  return renderResilientFallbackPage("/");
}
