import fs from "node:fs";
import path from "node:path";

const SUPABASE_KEY = "sb_publishable_AGmD3MCDM_5-9yqQuqnDLw_WDAIfNGp";
const SUPABASE_REST = "https://djoshusyzfsndnmwpoxd.supabase.co/rest/v1";
const surahsDir = path.resolve("public/data/quran/surahs");

async function syncCloudTranslations() {
  console.log("🔄 Syncing cloud translations & metadata into static Surah JSON files for SEO...");

  const headers = {
    apikey: SUPABASE_KEY,
    Authorization: `Bearer ${SUPABASE_KEY}`,
    Accept: "application/json",
  };

  try {
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 15000);

    const [transRes, metaRes] = await Promise.all([
      fetch(`${SUPABASE_REST}/verse_translations?select=surah,ayah,lang,text,note`, {
        signal: controller.signal,
        headers,
      }).then((r) => (r.ok ? r.json() : [])),
      fetch(`${SUPABASE_REST}/ayah_metadata?select=surah,ayah,meta_bn,meta_en`, {
        signal: controller.signal,
        headers,
      }).then((r) => (r.ok ? r.json() : [])),
    ]);

    clearTimeout(timeout);

    console.log(`📥 Fetched ${transRes?.length || 0} translations and ${metaRes?.length || 0} metadata rows from cloud.`);

    const affectedSurahs = new Set();
    if (Array.isArray(transRes)) {
      for (const t of transRes) if (t.surah) affectedSurahs.add(Number(t.surah));
    }
    if (Array.isArray(metaRes)) {
      for (const m of metaRes) if (m.surah) affectedSurahs.add(Number(m.surah));
    }

    let updatedSurahCount = 0;
    let updatedAyahCount = 0;

    for (const sId of affectedSurahs) {
      const filePath = path.join(surahsDir, `${sId}.json`);
      if (!fs.existsSync(filePath)) continue;

      let surahData;
      try {
        surahData = JSON.parse(fs.readFileSync(filePath, "utf-8"));
      } catch (err) {
        console.warn(`⚠️ Error reading ${filePath}:`, err.message);
        continue;
      }

      if (!surahData || !Array.isArray(surahData.ayahs)) continue;

      let modified = false;

      // 1. Apply ayah_metadata
      const sMetas = (metaRes || []).filter((m) => Number(m.surah) === sId);
      for (const m of sMetas) {
        const a = surahData.ayahs.find((item) => Number(item.ayah) === Number(m.ayah));
        if (a) {
          if (m.meta_bn && typeof m.meta_bn === "string" && m.meta_bn.trim().length > 0) {
            a.meta_bn = m.meta_bn.trim();
            modified = true;
          }
          if (m.meta_en && typeof m.meta_en === "string" && m.meta_en.trim().length > 0) {
            a.meta_en = m.meta_en.trim();
            modified = true;
          }
        }
      }

      // 2. Apply verse_translations
      const sTrans = (transRes || []).filter((t) => Number(t.surah) === sId);
      for (const t of sTrans) {
        const a = surahData.ayahs.find((item) => Number(item.ayah) === Number(t.ayah));
        if (!a) continue;

        const text = typeof t.text === "string" ? t.text.trim() : "";
        const note = typeof t.note === "string" ? t.note.trim() : "";

        if (note && note.length > 0) {
          if ((t.lang === "bn_std" || t.lang === "bn") && !a.meta_bn) {
            a.meta_bn = note;
            modified = true;
          } else if ((t.lang === "en_std" || t.lang === "en") && !a.meta_en) {
            a.meta_en = note;
            modified = true;
          }
        }

        if (!text || text === "—") continue;

        if (t.lang === "bn" || t.lang === "modern_bn" || t.lang === "modern_translation_bn") {
          a.modern_translation_bn = text;
          modified = true;
          updatedAyahCount++;
        } else if (t.lang === "en" || t.lang === "modern_en" || t.lang === "modern_translation_en") {
          a.modern_translation_en = text;
          modified = true;
          updatedAyahCount++;
        } else if (t.lang === "scientific_bn" || t.lang === "scientific_translation_bn") {
          a.scientific_translation_bn = text;
          modified = true;
          updatedAyahCount++;
        } else if (t.lang === "scientific_en" || t.lang === "scientific_translation_en") {
          a.scientific_translation_en = text;
          modified = true;
          updatedAyahCount++;
        } else if (t.lang === "bn_std" || t.lang === "conventional_bn") {
          a.conventional_bn = text;
          modified = true;
        } else if (t.lang === "en_std" || t.lang === "conventional_en") {
          a.conventional_en = text;
          modified = true;
        }
      }

      if (modified) {
        fs.writeFileSync(filePath, JSON.stringify(surahData, null, 2), "utf-8");
        updatedSurahCount++;
      }
    }

    console.log(`✅ Successfully synced cloud translations into ${updatedSurahCount} surah files (${updatedAyahCount} translations applied).`);
  } catch (err) {
    console.warn("⚠️ Warning syncing cloud translations:", err.message);
  }
}

syncCloudTranslations();
