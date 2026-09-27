import fs from "fs";
import path from "path";
import { STATIC_ARTICLES } from "../src/lib/staticArticlesData";
import { translateBengaliHtml, hasBengaliCharacters } from "../src/lib/articleTranslation";

const webOutDir = path.join(process.cwd(), "public", "data", "articles_en");
const androidOutDir = path.join(process.cwd(), "android", "app", "src", "main", "assets", "data", "articles_en");

if (!fs.existsSync(webOutDir)) {
  fs.mkdirSync(webOutDir, { recursive: true });
}
if (!fs.existsSync(androidOutDir)) {
  fs.mkdirSync(androidOutDir, { recursive: true });
}

console.log(`Starting pre-translation for ${STATIC_ARTICLES.length} static articles...`);

async function translateArticle(art: any, index: number, total: number) {
  const webFile = path.join(webOutDir, `${art.slug}.json`);
  const androidFile = path.join(androidOutDir, `${art.slug}.json`);

  if (fs.existsSync(webFile) && fs.statSync(webFile).size > 500) {
    try {
      const existing = JSON.parse(fs.readFileSync(webFile, "utf-8"));
      if (existing.content_en && !hasBengaliCharacters(existing.content_en.slice(0, 500))) {
        // Copy to android if missing
        if (!fs.existsSync(androidFile) || fs.statSync(androidFile).size < 500) {
          fs.writeFileSync(androidFile, JSON.stringify(existing, null, 2), "utf-8");
        }
        console.log(`[${index + 1}/${total}] Skipped (already translated): ${art.slug}`);
        return;
      }
    } catch {}
  }

  const t0 = Date.now();
  console.log(`[${index + 1}/${total}] Translating: ${art.slug} (Bn Length: ${art.content_bn?.length || 0})...`);

  let content_en = "";
  try {
    if (art.content_en && !hasBengaliCharacters(art.content_en)) {
      content_en = art.content_en;
    } else if (art.content_bn) {
      content_en = await translateBengaliHtml(art.content_bn);
    }
  } catch (err) {
    console.error(`Error translating ${art.slug}:`, err);
    content_en = art.content_bn || "";
  }

  const payload = {
    id: art.id,
    slug: art.slug,
    title_en: art.title_en || art.title_bn,
    excerpt_en: art.excerpt_en || art.excerpt_bn,
    content_en,
    translated_at: new Date().toISOString(),
  };

  const jsonStr = JSON.stringify(payload, null, 2);
  fs.writeFileSync(webFile, jsonStr, "utf-8");
  fs.writeFileSync(androidFile, jsonStr, "utf-8");

  console.log(`[${index + 1}/${total}] Saved ${art.slug} (${Math.round(jsonStr.length / 1024)} KB) in ${Date.now() - t0}ms`);
}

async function runInParallel(items: any[], concurrency: number) {
  let currentIndex = 0;
  const workers = Array.from({ length: concurrency }, async (_, workerId) => {
    while (currentIndex < items.length) {
      const idx = currentIndex++;
      await translateArticle(items[idx], idx, items.length);
    }
  });
  await Promise.all(workers);
}

runInParallel(STATIC_ARTICLES, 6)
  .then(() => {
    console.log("All static articles pre-translated successfully!");
    process.exit(0);
  })
  .catch((e) => {
    console.error("Fatal pre-translation failure:", e);
    process.exit(1);
  });
