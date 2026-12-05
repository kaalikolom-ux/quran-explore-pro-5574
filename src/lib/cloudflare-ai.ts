// src/lib/cloudflare-ai.ts
// Cloudflare Workers AI Integration for Quran Explore Pro (কুরআন অন্বেষা)

import { QURAN_THEMATIC_DATABASE } from "./quranThematicData";
import { ALL_SURAHS_DATABASE } from "./quranSearchEngine";

export interface CloudflareAiBinding {
  run(model: string, inputs: Record<string, any>): Promise<any>;
}

let _ai: CloudflareAiBinding | null = null;

export function setCloudflareAI(ai: CloudflareAiBinding | null) {
  if (ai) {
    _ai = ai;
    (globalThis as any).__CF_AI__ = ai;
  }
}

export function getCloudflareAI(): CloudflareAiBinding | null {
  if (_ai) return _ai;
  if (typeof globalThis !== "undefined") {
    const g = globalThis as any;
    if (g.__env__?.AI) return (_ai = g.__env__.AI);
    if (g.__CF_AI__) return (_ai = g.__CF_AI__);
    if (g.AI) return (_ai = g.AI);
    if (g.env?.AI) return (_ai = g.env.AI);
  }
  if (typeof process !== "undefined" && (process.env as any)?.AI) {
    return (_ai = (process.env as any).AI);
  }
  return null;
}

export interface TadabburAiResult {
  query: string;
  source: "cloudflare-workers-ai" | "semantic-synthesizer";
  modelUsed?: string;
  insight_bn: string;
  insight_en?: string;
  matchedVerses: {
    surahNumber: number;
    surahNameBn: string;
    surahNameEn: string;
    verseNumber?: number | string;
    refText: string;
  }[];
  matchedArticles: {
    id: string;
    slug: string;
    title_bn: string;
    title_en?: string | null;
    excerpt_bn: string;
  }[];
  suggestedTopics: string[];
}

/**
 * Perform AI Tadabbur & Semantic Search using Cloudflare Workers AI with fallback
 */
export async function runTadabburAI(query: string, lang: "bn" | "en" = "bn"): Promise<TadabburAiResult> {
  const clean = (query || "").trim().toLowerCase();
  if (!clean) {
    return {
      query: "",
      source: "semantic-synthesizer",
      insight_bn: "অনুগ্রহ করে কুরআনের কোনো বিষয়, আয়াত বা ধারণা লিখে অনুসন্ধান করুন।",
      matchedVerses: [],
      matchedArticles: [],
      suggestedTopics: ["মহাবিশ্ব সৃষ্টি", "ধৈর্য ও অবিচলতা", "সমুদ্রের অন্ধকার", "লোহার রহস্য", "জীবজগতের নিদর্শন"]
    };
  }

  // 1. Gather relevant local thematic context
  const matchedTopics = QURAN_THEMATIC_DATABASE.filter((topic) => {
    return (
      topic.title_bn.toLowerCase().includes(clean) ||
      topic.title_en.toLowerCase().includes(clean) ||
      topic.keywords.some((k) => k.toLowerCase().includes(clean))
    );
  }).slice(0, 4);

  // 2. Gather relevant articles from STATIC_ARTICLES_META (lazy-loaded on demand so SSR root stays lean)
  const { STATIC_ARTICLES_META } = await import("./staticArticlesMeta");
  const matchedArticles = STATIC_ARTICLES_META.filter((art) => {
    const titleMatch = art.title_bn.toLowerCase().includes(clean) || (art.title_en || "").toLowerCase().includes(clean);
    const tagMatch = (art.tags || []).some((t) => t.toLowerCase().includes(clean));
    const excerptMatch = art.excerpt_bn.toLowerCase().includes(clean);
    return titleMatch || tagMatch || excerptMatch;
  }).slice(0, 4).map((art) => ({
    id: art.id,
    slug: art.slug,
    title_bn: art.title_bn,
    title_en: art.title_en,
    excerpt_bn: art.excerpt_bn
  }));

  // 3. Extract relevant verses from matched topics & surahs
  const matchedVerses: TadabburAiResult["matchedVerses"] = [];
  const verseMap = new Set<string>();

  matchedTopics.forEach((topic) => {
    topic.references.forEach((ref) => {
      const firstAyah = ref.ayahs?.[0] || 1;
      const key = `${ref.surah}:${firstAyah}`;
      if (!verseMap.has(key)) {
        verseMap.add(key);
        matchedVerses.push({
          surahNumber: ref.surah,
          surahNameBn: ref.surah_name_bn || `সূরা ${ref.surah}`,
          surahNameEn: ref.surah_name_en || `Surah ${ref.surah}`,
          verseNumber: firstAyah,
          refText: `${ref.surah_name_bn} (${ref.ayah_range})`
        });
      }
    });
  });

  // Also check if user typed a specific Surah name or alias
  const matchedSurah = ALL_SURAHS_DATABASE.find((s) =>
    s.name_bn.toLowerCase().includes(clean) ||
    s.name_en.toLowerCase().includes(clean) ||
    (s.aliases && s.aliases.some((a) => a.toLowerCase().includes(clean))) ||
    String(s.id) === clean
  );
  if (matchedSurah && !matchedVerses.some((v) => v.surahNumber === matchedSurah.id)) {
    matchedVerses.unshift({
      surahNumber: matchedSurah.id,
      surahNameBn: matchedSurah.name_bn,
      surahNameEn: matchedSurah.name_en,
      refText: `${matchedSurah.name_bn} (${matchedSurah.id})`
    });
  }

  // 4. Try Cloudflare Workers AI if bound at edge
  const ai = getCloudflareAI();
  if (ai) {
    try {
      const model = "@cf/meta/llama-3.1-8b-instruct";
      const promptContext = `
You are the scholarly AI Tadabbur & Quranic Research Assistant for "Quran Explore Pro" (কুরআন অন্বেষা - quraan.bd).
The user is asking a research query about the Quran.
User query: "${query}"
Context information available in the platform:
- Thematic matches: ${matchedTopics.map((t) => t.title_bn + " (" + t.title_en + ")").join(", ") || "None"}
- Known relevant verses: ${matchedVerses.map((v) => v.refText).join(", ") || "None"}
- Platform research articles: ${matchedArticles.map((a) => a.title_bn).join(", ") || "None"}

Please provide a concise, deeply contemplative (তাদাব্বুর), respectful and balanced research answer in Bengali.
Format:
1. মূল তাদাব্বুর ও দৃষ্টিভঙ্গি (2-3 short paragraphs explaining the concept in light of Quran)
2. কুরআনিক নির্দেশক আয়াত (mention Surah:Ayah references)
3. শব্দতাত্ত্বিক বা বৈজ্ঞানিক ভাবনা (brief root word or cosmic/thematic insight)
Avoid sectarian bias; maintain reverence to the text and rigorous analytical clarity. Write in natural, elegant Bengali.
      `.trim();

      const aiResponse = await ai.run(model, {
        messages: [
          {
            role: "system",
            content: "You are an insightful, balanced Quranic research assistant specializing in linguistic root analysis and thematic contemplation (তাদাব্বুর) for Quran Explore Pro. You answer primarily in Bengali with Quranic citations."
          },
          {
            role: "user",
            content: promptContext
          }
        ],
        max_tokens: 600,
        temperature: 0.3
      });

      const responseText = (aiResponse?.response || aiResponse?.text || "").trim();
      if (responseText) {
        return {
          query,
          source: "cloudflare-workers-ai",
          modelUsed: model,
          insight_bn: responseText,
          matchedVerses: matchedVerses.slice(0, 6),
          matchedArticles,
          suggestedTopics: matchedTopics.map((t) => t.title_bn)
        };
      }
    } catch (err: any) {
      console.warn("Cloudflare Workers AI execution fallback:", err?.message || err);
    }
  }

  // 5. Intelligent Semantic Synthesizer Fallback (Runs instantly with 0ms latency)
  let fallbackInsight = "";
  if (matchedTopics.length > 0) {
    const top = matchedTopics[0];
    fallbackInsight = `**${top.title_bn} (${top.title_en})** সংক্রান্ত কুরআনিক আয়াতসমূহ মানুষকে গভীর পর্যবেক্ষণ ও চিন্তার আহ্বান জানায়। কুরআনের বর্ণনায় এই বিষয়টি বিচ্ছিন্ন কোনো তথ্য নয়; বরং স্রষ্টার অসীম প্রজ্ঞা, সার্বিক শৃঙ্খলা ও নিয়ামতের নিদর্শন (আয়াত)।\n\nকুরআনে এই বিষয়ে বিশেষ তাদাব্বুরের জন্য নিম্নোক্ত আয়াতসমূহ ও গবেষণা নিবন্ধগুলোর প্রতি লক্ষ্য করার নির্দেশ দেওয়া হয়েছে:`;
  } else if (matchedArticles.length > 0) {
    const topArt = matchedArticles[0];
    fallbackInsight = `আপনার অনুসন্ধানের সাথে প্রাসঙ্গিক বিষয়াদি আমাদের গবেষণা বিভাগে আলোচিত হয়েছে। বিশেষ করে **“${topArt.title_bn}”** নিবন্ধে এই বিষয়ের শব্দতত্ত্ব ও সামগ্রিক কুরআনিক দর্শন বিস্তারিতভাবে বিশ্লেষণ করা হয়েছে।`;
  } else {
    fallbackInsight = `পবিত্র কুরআনে আকাশ, পৃথিবী, জীবন, বিবেক ও সৃষ্টির পরিবর্তনশীল প্রতিটি বিষয়কে নিবিড়ভাবে অনুধাবনের নির্দেশ দেওয়া হয়েছে। আপনার অনুসন্ধানকৃত “${query}” বিষয়টি কুরআনের সামগ্রিক বিশ্বদৃষ্টিভঙ্গি ও মহাজাগতিক শৃঙ্খলার সাথে গভীরভাবে সম্পর্কিত।`;
  }

  return {
    query,
    source: "semantic-synthesizer",
    insight_bn: fallbackInsight,
    matchedVerses: matchedVerses.slice(0, 6),
    matchedArticles,
    suggestedTopics: matchedTopics.map((t) => t.title_bn).concat(["সৃষ্টির নিদর্শন", "তাদাব্বুর"])
  };
}
