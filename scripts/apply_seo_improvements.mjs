// scripts/apply_seo_improvements.mjs
import fs from 'node:fs';
import path from 'node:path';

console.log("🚀 Applying Comprehensive Quran SEO & Indexing Optimizations...");

// 1. UPDATE src/routes/__root.tsx
const rootPath = path.resolve('src/routes/__root.tsx');
let rootCode = fs.readFileSync(rootPath, 'utf8');

// Title & Meta
rootCode = rootCode.replace(
  /\{ title: "কুরআন অন্বেষা — শব্দে শব্দে বাংলা অনুবাদ \| Quran Explorer" \},/,
  `{ title: "কুরআন অন্বেষা — শব্দে শব্দে বাংলা অর্থ, আধুনিক বৈজ্ঞানিক অনুবাদ ও তাদাব্বুর | Quran Explorer" },`
);

rootCode = rootCode.replace(
  /content:\s*"পবিত্র কুরআনের প্রতিটি শব্দের বাংলা অর্থ, সহজ অনুবাদ ও বিজ্ঞানভিত্তিক গবেষণা। ১১৪টি সুরা, শব্দকোষ ও প্রবন্ধ পড়ুন কুরআন অন্বেষা \(Quran Explorer\)-এ।",/,
  `content: "পবিত্র কুরআনের প্রতিটি শব্দের বাংলা অর্থ, সহজ অনুবাদ ও আধুনিক বৈজ্ঞানিক অনুবাদ (Scientific Translation)। ১১৪টি সুরা, শব্দকোষ ও গবেষণাধর্মী প্রবন্ধ পড়ুন কুরআন অন্বেষা (Quran Explorer)-এ।",`
);

rootCode = rootCode.replace(
  /\{ name: "keywords", content: "কুরআন, শব্দে শব্দে কুরআন, কুরআন অনুবাদ, বাংলা কুরআন, আল কুরআন, Quran Bangla, Word by word Quran, Quran Explorer, কুরআন অন্বেষা" \},/,
  `{ name: "keywords", content: "কুরআন অন্বেষা, Quran Explorer, Qur'an Explorer, বৈজ্ঞানিক অনুবাদ, Scientific Translation, বিজ্ঞানভিত্তিক অনুবাদ, শব্দে শব্দে কুরআন, কুরআন অনুবাদ, বাংলা কুরআন, আল কুরআন, Quran Bangla, Word by word Quran, Quran Scientific Translation, তাদাব্বুর, তাফসীর" },`
);

// Schema.org alternateName in __root.tsx
const webSiteSearch = `"name": "কুরআন অন্বেষা — Quran Explorer",\n              "description": "পবিত্র কুরআনের শব্দে শব্দে বাংলা অর্থ, উচ্চারণ, প্রামাণ্য অনুবাদ ও আধুনিক বিজ্ঞানভিত্তিক গবেষণা।",`;
const webSiteReplace = `"name": "কুরআন অন্বেষা — Quran Explorer",\n              "alternateName": [\n                "কুরআন অন্বেষা",\n                "Quran Explorer",\n                "Qur'an Explorer",\n                "কুরআনের বৈজ্ঞানিক অনুবাদ",\n                "Quran Scientific Translation",\n                "Scientific Translation"\n              ],\n              "description": "পবিত্র কুরআনের শব্দে শব্দে বাংলা অর্থ, উচ্চারণ, প্রামাণ্য অনুবাদ ও আধুনিক বৈজ্ঞানিক অনুবাদ (Scientific Translation)।",`;

if (rootCode.includes(webSiteSearch)) {
  rootCode = rootCode.replace(webSiteSearch, webSiteReplace);
} else {
  // Try CRLF
  const webSiteSearchCRLF = webSiteSearch.replace(/\n/g, '\r\n');
  const webSiteReplaceCRLF = webSiteReplace.replace(/\n/g, '\r\n');
  if (rootCode.includes(webSiteSearchCRLF)) {
    rootCode = rootCode.replace(webSiteSearchCRLF, webSiteReplaceCRLF);
  }
}

const orgSearch = `"name": "কুরআন অন্বেষা — Quran Explorer",\n              "url": "https://quraan.bd/",\n              "logo": {`;
const orgReplace = `"name": "কুরআন অন্বেষা — Quran Explorer",\n              "alternateName": [\n                "কুরআন অন্বেষা",\n                "Quran Explorer",\n                "Qur'an Explorer",\n                "কুরআনের বৈজ্ঞানিক অনুবাদ",\n                "Quran Scientific Translation"\n              ],\n              "url": "https://quraan.bd/",\n              "logo": {`;

if (rootCode.includes(orgSearch)) {
  rootCode = rootCode.replace(orgSearch, orgReplace);
} else {
  const orgSearchCRLF = orgSearch.replace(/\n/g, '\r\n');
  const orgReplaceCRLF = orgReplace.replace(/\n/g, '\r\n');
  if (rootCode.includes(orgSearchCRLF)) {
    rootCode = rootCode.replace(orgSearchCRLF, orgReplaceCRLF);
  }
}

fs.writeFileSync(rootPath, rootCode, 'utf8');
console.log("✅ Updated src/routes/__root.tsx");


// 2. UPDATE src/routes/index.tsx
const indexPath = path.resolve('src/routes/index.tsx');
let indexCode = fs.readFileSync(indexPath, 'utf8');

indexCode = indexCode.replace(
  /\{ title: "কুরআন অন্বেষা — শব্দে শব্দে বাংলা অনুবাদ \| Quran Explorer" \},/g,
  `{ title: "কুরআন অন্বেষা — শব্দে শব্দে বাংলা অর্থ, আধুনিক বৈজ্ঞানিক অনুবাদ ও তাদাব্বুর | Quran Explorer" },`
);

indexCode = indexCode.replace(
  /content:\s*"পবিত্র কুরআনের প্রতিটি শব্দের বাংলা অর্থ, সহজ অনুবাদ ও বিজ্ঞানভিত্তিক গবেষণা। ১১৪টি সুরা, শব্দকোষ ও প্রবন্ধ পড়ুন কুরআন অন্বেষা \(Quran Explorer\)-এ।"/g,
  `content: "পবিত্র কুরআনের প্রতিটি শব্দের বাংলা অর্থ, সহজ অনুবাদ ও আধুনিক বৈজ্ঞানিক অনুবাদ (Scientific Translation)। ১১৪টি সুরা, শব্দকোষ ও গবেষণাধর্মী প্রবন্ধ পড়ুন কুরআন অন্বেষা (Quran Explorer)-এ।"`
);

indexCode = indexCode.replace(
  /\{ name: "keywords", content: "কুরআন, শব্দে শব্দে কুরআন, কুরআন অনুবাদ, বাংলা কুরআন, আল কুরআন, Quran Bangla, Word by word Quran, Quran Explorer, কুরআন অন্বেষা" \},/g,
  `{ name: "keywords", content: "কুরআন অন্বেষা, Quran Explorer, Qur'an Explorer, বৈজ্ঞানিক অনুবাদ, Scientific Translation, বিজ্ঞানভিত্তিক অনুবাদ, শব্দে শব্দে কুরআন, কুরআন অনুবাদ, বাংলা কুরআন, আল কুরআন, Quran Bangla, Word by word Quran, Quran Scientific Translation, তাদাব্বুর, তাফসীর" },`
);

indexCode = indexCode.replace(
  /\{ property: "og:title", content: "কুরআন অন্বেষা — শব্দে শব্দে বাংলা অনুবাদ \| Quran Explorer" \},/g,
  `{ property: "og:title", content: "কুরআন অন্বেষা — শব্দে শব্দে বাংলা অর্থ, আধুনিক বৈজ্ঞানিক অনুবাদ ও তাদাব্বুর | Quran Explorer" },`
);

indexCode = indexCode.replace(
  /\{ name: "twitter:title", content: "কুরআন অন্বেষা — শব্দে শব্দে বাংলা অনুবাদ \| Quran Explorer" \},/g,
  `{ name: "twitter:title", content: "কুরআন অন্বেষা — শব্দে শব্দে বাংলা অর্থ, আধুনিক বৈজ্ঞানিক অনুবাদ ও তাদাব্বুর | Quran Explorer" },`
);

// H1 sr-only upgrade in index.tsx
const h1Search = `<span className="sr-only"> (বাংলা অনুবাদ | Quran Explorer)</span>`;
const h1Replace = `<span className="sr-only"> (শব্দে শব্দে অর্থ ও বৈজ্ঞানিক অনুবাদ | Quran Explorer — Scientific Translation)</span>`;
if (indexCode.includes(h1Search)) {
  indexCode = indexCode.replace(h1Search, h1Replace);
}

fs.writeFileSync(indexPath, indexCode, 'utf8');
console.log("✅ Updated src/routes/index.tsx");


// 3. UPDATE src/routes/surah.$id.tsx
const surahRoutePath = path.resolve('src/routes/surah.$id.tsx');
let surahCode = fs.readFileSync(surahRoutePath, 'utf8');

// Replace the head function in surah.$id.tsx
const oldHeadRegex = /head:\s*\(\{ params, match \}\) => \{[\s\S]*?component: SurahDetailPage,/m;

const newHeadCode = `head: ({ params, match }) => {
    const sId = Number(params.id) || 1;
    const rawAyah = Number((match as any)?.search?.ayah || 0);
    const metaObj = SURAH_META_MAP[sId] || { name_bn: \`সুরা \${sId}\`, name_ar: "", type: "কুরআন", total: 0 };
    const surahDb = ALL_SURAHS_DATABASE.find((s) => s.id === sId);
    const nameEn = surahDb?.name_en || "";
    const isValidAyah = rawAyah >= 1 && (metaObj.total === 0 || rawAyah <= metaObj.total);
    const bnDigits = ["০", "১", "২", "৩", "৪", "৫", "৬", "৭", "৮", "৯"];
    const toBn = (n: number) => String(n).replace(/\\d/g, (d) => bnDigits[Number(d)]);
    const sIdBn = toBn(sId);
    const ayahBn = isValidAyah ? toBn(rawAyah) : "";

    const canonicalHref = isValidAyah
      ? \`https://quraan.bd/surah/\${sId}?ayah=\${rawAyah}\`
      : \`https://quraan.bd/surah/\${sId}\`;

    const pageTitle = isValidAyah
      ? \`সূরা \${metaObj.name_bn} আয়াত \${ayahBn} (\${sIdBn}:\${ayahBn}, \${sIdBn}/\${ayahBn}, \${sId}:\${rawAyah}) — শব্দে শব্দে অর্থ ও বৈজ্ঞানিক অনুবাদ | কুরআন অন্বেষা\`
      : \`সুরা \${metaObj.name_bn} — সুরা \${sIdBn} (Surah \${sId}: \${nameEn}) — শব্দে শব্দে অর্থ, বৈজ্ঞানিক ও সহজ বাংলা অনুবাদ | কুরআন অন্বেষা\`;

    const pageDesc = isValidAyah
      ? \`পবিত্র কুরআনের সূরা \${metaObj.name_bn} এর \${ayahBn} নং আয়াত (\${sIdBn}:\${ayahBn}, \${sIdBn}/\${ayahBn}, \${sIdBn}ঃ\${ayahBn}, \${sId}:\${rawAyah}, \${sId}/\${rawAyah}, Surah \${nameEn} \${sId}:\${rawAyah}) — আরবি পাঠ, বাংলা উচ্চারণ, শব্দে শব্দে অর্থ, আধুনিক বৈজ্ঞানিক অনুবাদ (Scientific Translation) ও প্রামাণ্য তাফসীর পড়ুন কুরআন অন্বেষা (Quran Explorer)-এ।\`
      : \`পবিত্র কুরআনের সুরা \${metaObj.name_bn} (সুরা নং \${sIdBn} / Surah \${sId} \${nameEn}, \${metaObj.name_ar}, \${metaObj.type}, মোট আয়াত \${metaObj.total}) এর প্রতিটি আয়াত ও শব্দের বাংলা অর্থ, উচ্চারণ, আধুনিক বৈজ্ঞানিক অনুবাদ (Scientific Translation) ও অডিও শুনুন — কুরআন অন্বেষা (Quran Explorer)।\`;

    const pageKeywords = isValidAyah
      ? \`\${sIdBn}:\${ayahBn}, \${sIdBn}/\${ayahBn}, \${sIdBn}ঃ\${ayahBn}, \${sId}:\${rawAyah}, \${sId}/\${rawAyah}, সুরা \${sIdBn} আয়াত \${ayahBn}, সূরা \${metaObj.name_bn} আয়াত \${ayahBn}, \${metaObj.name_bn} \${ayahBn}, Surah \${nameEn} \${sId}:\${rawAyah}, Surah \${sId} Ayah \${rawAyah}, বৈজ্ঞানিক অনুবাদ, Scientific Translation, কুরআন অন্বেষা, Quran Explorer, word by word Quran\`
      : \`সুরা \${sIdBn}, সূরা \${sIdBn}, সুরা \${metaObj.name_bn}, সূরা \${metaObj.name_bn}, Surah \${sId}, Surah \${nameEn}, \${nameEn}, \${metaObj.name_ar}, বৈজ্ঞানিক অনুবাদ, Scientific Translation, শব্দে শব্দে কুরআন, কুরআন অন্বেষা, Quran Explorer, Quran Bangla, Al Quran\`;

    const breadcrumbItems: Array<Record<string, unknown>> = [
      {
        "@type": "ListItem",
        position: 1,
        name: "হোম",
        item: "https://quraan.bd",
      },
      {
        "@type": "ListItem",
        position: 2,
        name: "কুরআন",
        item: "https://quraan.bd/#surahs",
      },
      {
        "@type": "ListItem",
        position: 3,
        name: \`সুরা \${metaObj.name_bn} (সুরা \${sIdBn} / Surah \${sId})\`,
        item: \`https://quraan.bd/surah/\${sId}\`,
      },
    ];

    if (isValidAyah) {
      breadcrumbItems.push({
        "@type": "ListItem",
        position: 4,
        name: \`আয়াত \${ayahBn} (\${sIdBn}:\${ayahBn} / \${sId}:\${rawAyah})\`,
        item: canonicalHref,
      });
    }

    const jsonLdItems: Array<Record<string, unknown>> = [
      {
        "@context": "https://schema.org",
        "@type": "BreadcrumbList",
        itemListElement: breadcrumbItems,
      },
      {
        "@context": "https://schema.org",
        "@type": "WebPage",
        "@id": \`\${canonicalHref}#webpage\`,
        url: canonicalHref,
        name: pageTitle,
        description: pageDesc,
        alternateName: isValidAyah
          ? [
              \`\${sIdBn}:\${ayahBn}\`,
              \`\${sIdBn}/\${ayahBn}\`,
              \`\${sIdBn}ঃ\${ayahBn}\`,
              \`\${sId}:\${rawAyah}\`,
              \`\${sId}/\${rawAyah}\`,
              \`সুরা \${sIdBn} আয়াত \${ayahBn}\`,
              \`সূরা \${metaObj.name_bn} আয়াত \${ayahBn}\`,
              \`Surah \${nameEn} \${sId}:\${rawAyah}\`,
              \`Surah \${sId}:\${rawAyah}\`,
              "বৈজ্ঞানিক অনুবাদ",
              "Scientific Translation"
            ]
          : [
              \`সুরা \${sIdBn}\`,
              \`সূরা \${sIdBn}\`,
              \`Surah \${sId}\`,
              \`Surah \${nameEn}\`,
              metaObj.name_bn,
              \`সূরা \${metaObj.name_bn}\`,
              "বৈজ্ঞানিক অনুবাদ",
              "Scientific Translation"
            ],
        isPartOf: {
          "@type": "WebSite",
          "@id": "https://quraan.bd/#website",
          name: "কুরআন অন্বেষা — Quran Explorer",
        },
        inLanguage: ["bn", "ar", "en"],
      },
    ];

    return {
      meta: [
        { title: pageTitle },
        { name: "description", content: pageDesc },
        { name: "keywords", content: pageKeywords },
        { property: "og:type", content: "article" },
        { property: "og:url", content: canonicalHref },
        { property: "og:site_name", content: "কুরআন অন্বেষা — Quran Explorer" },
        { property: "og:title", content: pageTitle },
        { property: "og:description", content: pageDesc },
        { property: "og:image", content: "https://quraan.bd/og-image.jpg" },
        { property: "og:image:secure_url", content: "https://quraan.bd/og-image.jpg" },
        { property: "og:image:type", content: "image/jpeg" },
        { property: "og:image:width", content: "1200" },
        { property: "og:image:height", content: "630" },
        { property: "og:image:alt", content: pageTitle },
        { name: "twitter:card", content: "summary_large_image" },
        { name: "twitter:title", content: pageTitle },
        { name: "twitter:description", content: pageDesc },
        { name: "twitter:image", content: "https://quraan.bd/og-image.jpg" },
      ],
      links: [
        { rel: "canonical", href: canonicalHref },
      ],
      scripts: [
        {
          type: "application/ld+json",
          children: JSON.stringify(jsonLdItems),
        },
      ],
    };
  },
  component: SurahDetailPage,`;

if (oldHeadRegex.test(surahCode)) {
  surahCode = surahCode.replace(oldHeadRegex, newHeadCode);
  console.log("✅ Replaced head function in src/routes/surah.$id.tsx");
} else {
  console.error("❌ Failed to match old head function in surah.$id.tsx");
  process.exit(1);
}

// In AyahCard: Add sr-only tokens for all formats in the ayah anchor tag
const oldAyahAnchor = `{formatNumber(surahId, lang)}:{formatNumber(ayah.ayah, lang)}\n            </a>`;
const newAyahAnchor = `{formatNumber(surahId, lang)}:{formatNumber(ayah.ayah, lang)}\n              <span className="sr-only"> ({surahId}:{ayah.ayah}, {surahId}/{ayah.ayah}, {formatNumber(surahId, "bn")}/{formatNumber(ayah.ayah, "bn")})</span>\n            </a>`;

if (surahCode.includes(oldAyahAnchor)) {
  surahCode = surahCode.replace(oldAyahAnchor, newAyahAnchor);
  console.log("✅ Injected sr-only ayah delimiters into AyahCard in surah.$id.tsx");
} else {
  // Try CRLF
  const oldAyahAnchorCRLF = oldAyahAnchor.replace(/\n/g, '\r\n');
  const newAyahAnchorCRLF = newAyahAnchor.replace(/\n/g, '\r\n');
  if (surahCode.includes(oldAyahAnchorCRLF)) {
    surahCode = surahCode.replace(oldAyahAnchorCRLF, newAyahAnchorCRLF);
    console.log("✅ Injected sr-only ayah delimiters into AyahCard (CRLF) in surah.$id.tsx");
  } else {
    console.warn("⚠️ Could not locate exact ayah anchor tag in surah.$id.tsx");
  }
}

// In Surah Header H1: Add sr-only tokens for Surah number and Scientific Translation
const oldH1 = `<h1 className="arabic text-3xl sm:text-5xl md:text-6xl font-bold tracking-normal text-foreground font-serif leading-tight drop-shadow-xs">\n              سُورَةُ {meta.name_ar}\n            </h1>`;
const newH1 = `<h1 className="arabic text-3xl sm:text-5xl md:text-6xl font-bold tracking-normal text-foreground font-serif leading-tight drop-shadow-xs">\n              سُورَةُ {meta.name_ar}\n              <span className="sr-only"> — সুরা {formatNumber(surahId, lang)} ({surahNameEn}) | বৈজ্ঞানিক ও সহজ বাংলা অনুবাদ (Scientific Translation) | কুরআন অন্বেষা (Quran Explorer)</span>\n            </h1>`;

if (surahCode.includes(oldH1)) {
  surahCode = surahCode.replace(oldH1, newH1);
  console.log("✅ Injected sr-only Surah number & branding into H1 in surah.$id.tsx");
} else {
  const oldH1CRLF = oldH1.replace(/\n/g, '\r\n');
  const newH1CRLF = newH1.replace(/\n/g, '\r\n');
  if (surahCode.includes(oldH1CRLF)) {
    surahCode = surahCode.replace(oldH1CRLF, newH1CRLF);
    console.log("✅ Injected sr-only Surah number & branding into H1 (CRLF) in surah.$id.tsx");
  } else {
    console.warn("⚠️ Could not locate exact H1 in surah.$id.tsx");
  }
}

fs.writeFileSync(surahRoutePath, surahCode, 'utf8');
console.log("✅ Successfully updated src/routes/surah.$id.tsx");

console.log("🎉 All SEO & Indexing enhancements applied successfully!");
