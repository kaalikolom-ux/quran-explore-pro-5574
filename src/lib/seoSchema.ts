export const SITE_URL = "https://www.quraan.bd";
export const WEBSITE_ID = `${SITE_URL}/#website`;
export const ORGANIZATION_ID = `${SITE_URL}/#organization`;
export const DEFAULT_OG_IMAGE = `${SITE_URL}/og-preview-v3.jpg`;
export const SITE_NAME = "কুরআন অন্বেষা — Quran Explorer";

export const SITE_ALTERNATE_NAMES = [
  "কুরআন অন্বেষা",
  "Qur'an Explorer",
  "Quran Explorer",
  "বৈজ্ঞানিক অনুবাদ",
  "Scientific Translation",
  "কুরআনের বৈজ্ঞানিক অনুবাদ",
  "Quran Scientific Translation",
];

export const SITE_SAME_AS = [
  "https://facebook.com/quranexplore",
  "https://x.com/quranexplore",
  "https://youtube.com/@quranexplore",
  "https://instagram.com/quranexplore",
  "https://t.me/quranexplore",
  "https://github.com/kaalikolom-ux",
];

const LEGACY_AUTHOR_REDIRECTS: Record<string, string> = {
  "13fa3770-af74-4052-8c49-60570fa6edb0": "113fa30d-a5f5-4ba3-8863-7496f6404257",
  "5b11dcbc-f2c6-4be7-ad4e-e4da21823f93": "113fa30d-a5f5-4ba3-8863-7496f6404257",
};

export function resolveCanonicalAuthorId(authorId?: string | null): string | undefined {
  if (!authorId) return undefined;
  return LEGACY_AUTHOR_REDIRECTS[authorId] || authorId;
}

export function buildRootGraphSchema() {
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebSite",
        "@id": WEBSITE_ID,
        url: `${SITE_URL}/`,
        name: SITE_NAME,
        alternateName: SITE_ALTERNATE_NAMES,
        description:
          "পবিত্র কুরআনের প্রতিটি আয়াতের শব্দে শব্দে অর্থ, সহজ বাংলা অনুবাদ, আধুনিক ভাবানুবাদ ও বিজ্ঞানভিত্তিক মহাজাগতিক অনুবাদ (Scientific Translation)।",
        inLanguage: ["bn-BD", "ar", "en"],
        publisher: { "@id": ORGANIZATION_ID },
        potentialAction: {
          "@type": "SearchAction",
          target: {
            "@type": "EntryPoint",
            urlTemplate: `${SITE_URL}/?search={search_term_string}`,
          },
          "query-input": "required name=search_term_string",
        },
      },
      {
        "@type": ["Organization", "EducationalOrganization"],
        "@id": ORGANIZATION_ID,
        name: SITE_NAME,
        alternateName: SITE_ALTERNATE_NAMES,
        url: `${SITE_URL}/`,
        description:
          "An independent Bengali and English digital Qur'anic research and linguistic analysis platform offering word-by-word roots, 1,600+ root lexicon, and contemporary scientific translations of the Holy Qur'an.",
        logo: {
          "@type": "ImageObject",
          "@id": `${SITE_URL}/#logo`,
          url: `${SITE_URL}/favicon.png`,
          caption: "কুরআন অন্বেষা লোগো",
        },
        image: { "@id": `${SITE_URL}/#logo` },
        areaServed: [{ "@type": "Country", name: "Bangladesh" }, "Worldwide"],
        knowsLanguage: ["bn", "bn-BD", "ar", "en"],
        knowsAbout: [
          "Holy Quran",
          "Quranic Arabic",
          "Arabic Root Etymology",
          "Tadabbur & Tafsir",
          "Scientific Translation of the Quran",
          "Bengali Quran Translation",
        ],
        contactPoint: {
          "@type": "ContactPoint",
          contactType: "editorial and reader support",
          url: `${SITE_URL}/contact`,
          availableLanguage: ["Bengali", "English"],
        },
        sameAs: SITE_SAME_AS,
      },
    ],
  };
}

export interface BreadcrumbItem {
  name: string;
  url: string;
}

export function buildBreadcrumbSchema(items: BreadcrumbItem[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, idx) => ({
      "@type": "ListItem",
      position: idx + 1,
      name: item.name,
      item: item.url,
    })),
  };
}

export interface ArticleSchemaInput {
  url: string;
  headline: string;
  alternativeHeadline?: string | null;
  description: string;
  images: string[];
  datePublished: string;
  dateModified: string;
  authorName: string;
  authorId?: string | null;
  authorBio?: string | null;
  inLanguage?: string[];
  keywords?: string[];
  articleSection?: string | null;
  readingTimeMinutes?: number | null;
  articleBody?: string | null;
}

export function buildArticleSchema(input: ArticleSchemaInput) {
  const canonicalAuthorId = resolveCanonicalAuthorId(input.authorId);
  const authorUrl = canonicalAuthorId
    ? `${SITE_URL}/authors/${canonicalAuthorId}`
    : `${SITE_URL}/authors`;

  const schema: Record<string, unknown> = {
    "@context": "https://schema.org",
    "@type": "Article",
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": input.url,
    },
    headline: input.headline,
    ...(input.alternativeHeadline ? { alternativeHeadline: input.alternativeHeadline } : {}),
    description: input.description,
    image: input.images.length > 0 ? input.images : [DEFAULT_OG_IMAGE],
    datePublished: input.datePublished,
    dateModified: input.dateModified,
    author: {
      "@type": "Person",
      name: input.authorName,
      url: authorUrl,
      ...(input.authorBio ? { description: input.authorBio } : {}),
    },
    publisher: {
      "@type": "Organization",
      "@id": ORGANIZATION_ID,
      name: SITE_NAME,
      logo: {
        "@type": "ImageObject",
        url: `${SITE_URL}/favicon.png`,
      },
    },
    isPartOf: { "@id": WEBSITE_ID },
    inLanguage: input.inLanguage && input.inLanguage.length > 0 ? input.inLanguage : ["bn-BD"],
    speakable: {
      "@type": "SpeakableSpecification",
      cssSelector: ["h1", ".article-key-takeaways", "article p:first-of-type"],
    },
  };

  if (input.articleSection) {
    schema["articleSection"] = input.articleSection;
  }
  if (input.keywords && input.keywords.length > 0) {
    schema["keywords"] = Array.from(new Set(input.keywords.filter(Boolean)));
  }
  if (input.readingTimeMinutes && Number(input.readingTimeMinutes) > 0) {
    schema["timeRequired"] = `PT${Math.max(1, Math.round(Number(input.readingTimeMinutes)))}M`;
  }
  if (input.articleBody) {
    schema["articleBody"] = input.articleBody;
  }

  return schema;
}

export function buildProfileSchema(params: {
  id: string;
  name: string;
  alternateName?: string | null;
  description: string;
  image?: string | null;
  dateModified?: string;
}) {
  const url = `${SITE_URL}/authors/${resolveCanonicalAuthorId(params.id) || params.id}`;
  return {
    "@context": "https://schema.org",
    "@type": "ProfilePage",
    mainEntity: {
      "@type": "Person",
      "@id": `${url}#person`,
      name: params.name,
      ...(params.alternateName ? { alternateName: params.alternateName } : {}),
      description: params.description,
      ...(params.image ? { image: params.image } : {}),
      url,
      worksFor: { "@id": ORGANIZATION_ID },
      knowsAbout: ["Holy Quran", "Quranic Arabic", "Root Analysis", "Bengali Tafsir"],
    },
    ...(params.dateModified ? { dateModified: params.dateModified } : {}),
  };
}

export function buildCollectionSchema(params: {
  url: string;
  name: string;
  description: string;
  items?: Array<{ name: string; url: string; description?: string }>;
}) {
  const base: Record<string, unknown> = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    "@id": `${params.url}#collection`,
    url: params.url,
    name: params.name,
    description: params.description,
    inLanguage: ["bn-BD", "en"],
    isPartOf: { "@id": WEBSITE_ID },
    publisher: { "@id": ORGANIZATION_ID },
  };
  if (params.items && params.items.length > 0) {
    base["mainEntity"] = {
      "@type": "ItemList",
      numberOfItems: params.items.length,
      itemListElement: params.items.map((item, idx) => ({
        "@type": "ListItem",
        position: idx + 1,
        name: item.name,
        url: item.url,
        ...(item.description ? { description: item.description } : {}),
      })),
    };
  }
  return base;
}

export function buildDefinedTermSetSchema(params: {
  url: string;
  name: string;
  description: string;
  terms: Array<{ name: string; description: string; termCode?: string; url?: string }>;
}) {
  return {
    "@context": "https://schema.org",
    "@type": "DefinedTermSet",
    "@id": `${params.url}#termset`,
    url: params.url,
    name: params.name,
    description: params.description,
    inLanguage: ["bn-BD", "ar", "en"],
    publisher: { "@id": ORGANIZATION_ID },
    hasDefinedTerm: params.terms.map((term) => ({
      "@type": "DefinedTerm",
      name: term.name,
      description: term.description,
      ...(term.termCode ? { termCode: term.termCode } : {}),
      ...(term.url ? { url: term.url } : {}),
      inDefinedTermSet: `${params.url}#termset`,
    })),
  };
}

export function buildAboutPageSchema(params: {
  url: string;
  name: string;
  description: string;
}) {
  return {
    "@context": "https://schema.org",
    "@type": "AboutPage",
    "@id": `${params.url}#about`,
    url: params.url,
    name: params.name,
    description: params.description,
    inLanguage: ["bn-BD", "en"],
    mainEntity: { "@id": ORGANIZATION_ID },
    isPartOf: { "@id": WEBSITE_ID },
  };
}

export function buildCreativeWorkSchema(params: {
  url: string;
  name: string;
  headline?: string;
  alternativeHeadline?: string;
  description: string;
  inLanguage?: string;
  keywords?: string[];
  about?: Array<{ "@type": string; name: string; description?: string }>;
  isPartOfUrl?: string;
  image?: string;
  dateModified?: string;
  text?: string;
}) {
  const schema: Record<string, unknown> = {
    "@context": "https://schema.org",
    "@type": "CreativeWork",
    "@id": `${params.url}#work`,
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": params.url,
    },
    url: params.url,
    name: params.name,
    headline: params.headline || params.name,
    ...(params.alternativeHeadline ? { alternativeHeadline: params.alternativeHeadline } : {}),
    description: params.description,
    inLanguage: params.inLanguage || "bn",
    image: params.image || DEFAULT_OG_IMAGE,
    publisher: { "@id": ORGANIZATION_ID },
    author: { "@id": ORGANIZATION_ID },
    isPartOf: params.isPartOfUrl ? { "@id": `${params.isPartOfUrl}#work`, url: params.isPartOfUrl } : { "@id": WEBSITE_ID },
  };

  if (params.keywords && params.keywords.length > 0) {
    schema["keywords"] = Array.from(new Set(params.keywords.filter(Boolean)));
  }
  if (params.about && params.about.length > 0) {
    schema["about"] = params.about;
  }
  if (params.dateModified) {
    schema["dateModified"] = params.dateModified;
  }
  if (params.text) {
    schema["text"] = params.text;
  }

  return schema;
}

export function buildArdManifest() {
  return {
    specVersion: "0.9",
    host: {
      displayName: SITE_NAME,
      identifier: `${SITE_URL}/`,
      documentationUrl: `${SITE_URL}/llms.txt`,
      logoUrl: `${SITE_URL}/favicon.png`,
    },
    entries: [
      {
        identifier: "urn:air:www.quraan.bd:ai-catalog",
        displayName: "Quran Explorer AI Resource Catalog",
        type: "application/ai-catalog+json",
        url: `${SITE_URL}/.well-known/ai-catalog.json`,
        description:
          "Canonical Agentic Resource Discovery (ARD) catalog listing machine-readable knowledge maps and research endpoints on quraan.bd.",
        representativeQueries: [
          "Discover AI-readable resources and schemas on quraan.bd",
          "Inspect quraan.bd agentic resource discovery catalog",
        ],
        capabilities: ["resource_discovery"],
        tags: ["ard", "ai-catalog", "quran", "quraan-bd"],
        version: "1.0.0",
      },
      {
        identifier: "urn:air:www.quraan.bd:llms-index:skill",
        displayName: "Quran Explorer Knowledge Map (llms.txt)",
        type: "application/agent-skills+md",
        url: `${SITE_URL}/llms.txt`,
        description:
          "Structured Markdown index covering all 114 Surahs (6,236 ayahs), 1,642 Arabic root dictionary entries, 23 thematic scientific hubs, and featured bilingual articles.",
        representativeQueries: [
          "Browse all 114 Surahs and ayah URL patterns on quraan.bd",
          "Find Qur'anic Arabic root lexicon and scientific topic hubs",
          "Read featured Bengali and English Qur'anic research essays",
        ],
        capabilities: ["surah_index", "arabic_root_lexicon", "topic_hubs", "articles_index"],
        tags: ["quran", "bengali", "arabic-roots", "llms-txt"],
        version: "1.0.0",
      },
      {
        identifier: "urn:air:www.quraan.bd:full-corpus-index:skill",
        displayName: "Quran Explorer Complete Corpus Registry (llms-full.txt)",
        type: 'text/markdown; profile="urn:air:agent-skills"',
        url: `${SITE_URL}/llms-full.txt`,
        description:
          "Expanded machine-readable Markdown registry enumerating every Surah, author bibliography, research topic, and published article on quraan.bd.",
        representativeQueries: [
          "List complete catalog of published research articles on quraan.bd",
          "Retrieve all researcher profiles and Surah verse counts",
        ],
        capabilities: ["full_corpus_directory", "author_bibliographies", "article_catalog"],
        tags: ["quran", "corpus", "llms-full-txt", "research"],
        version: "1.0.0",
      },
    ],
  };
}

export function getArdManifestJson(): string {
  return JSON.stringify(buildArdManifest(), null, 2) + "\n";
}
