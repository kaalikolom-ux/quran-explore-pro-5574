import fs from "node:fs";
import path from "node:path";
import { STATIC_ARTICLES } from "../src/lib/staticArticlesData.ts";
import { cleanLeadingMetadataAndTitle } from "./universalCleanArticleContent.mjs";

console.log(`Auditing ${STATIC_ARTICLES.length} static articles...`);

let changedBnCount = 0;
let changedEnCount = 0;

const updatedArticles = STATIC_ARTICLES.map((art) => {
  const origBn = art.content_bn || "";
  const cleanedBn = cleanLeadingMetadataAndTitle(origBn, art.title_bn, art.title_en);
  if (cleanedBn !== origBn) {
    changedBnCount++;
  }

  const origEn = art.content_en || "";
  let cleanedEn = origEn;
  if (origEn) {
    cleanedEn = cleanLeadingMetadataAndTitle(origEn, art.title_bn, art.title_en);
    if (cleanedEn !== origEn) {
      changedEnCount++;
    }
  }

  return {
    ...art,
    content_bn: cleanedBn,
    content_en: cleanedEn
  };
});

console.log(`Changes detected: BN=${changedBnCount}, EN=${changedEnCount}`);

if (changedBnCount > 0 || changedEnCount > 0) {
  const targetFile = path.resolve(process.cwd(), "src/lib/staticArticlesData.ts");
  const header = `// src/lib/staticArticlesData.ts\n// Auto-generated full static articles payload (Duplicates cleaned)\n\nexport const STATIC_ARTICLES = `;
  const jsonContent = JSON.stringify(updatedArticles, null, 2);
  const footer = `;\n`;

  fs.writeFileSync(targetFile, header + jsonContent + footer, "utf8");
  console.log(`✅ Successfully updated ${targetFile}!`);
} else {
  console.log("No changes needed in static articles data.");
}
