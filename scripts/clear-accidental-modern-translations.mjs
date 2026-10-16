import fs from "fs";
import path from "path";

const targets = [
  { surah: 73, ayahs: [12, 13, 14, 15, 16, 17, 18, 19, 20] },
  { surah: 110, ayahs: [1, 2, 3] },
  { surah: 114, ayahs: [1, 2, 3, 4, 5, 6] }
];

const dirs = [
  path.resolve("public/data/quran/surahs"),
  path.resolve("public/data/quran/surahs/init"),
  path.resolve("android/app/src/main/assets/data/quran/surahs")
];

for (const target of targets) {
  for (const dir of dirs) {
    const filePath = path.join(dir, `${target.surah}.json`);
    if (!fs.existsSync(filePath)) continue;

    const data = JSON.parse(fs.readFileSync(filePath, "utf-8"));
    let count = 0;
    for (const ayahObj of data.ayahs) {
      if (target.ayahs.includes(ayahObj.ayah)) {
        ayahObj.modern_translation_bn = "";
        ayahObj.modern_translation_en = "";
        count++;
      }
    }
    fs.writeFileSync(filePath, JSON.stringify(data, null, 2), "utf-8");
    console.log(`Cleared modern translations for ${count} ayahs in ${filePath}`);
  }
}
