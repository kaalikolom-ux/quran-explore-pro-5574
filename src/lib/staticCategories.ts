// src/lib/staticCategories.ts
// Ultra-lightweight category and author constants for optimal initial bundle size.

export interface StaticCategory {
  id: string;
  name_bn: string;
  name_en: string;
  slug: string;
  description_bn?: string;
  description_en?: string;
  sort_order?: number;
  is_restricted?: boolean;
  show_in_menu?: boolean;
}

export interface StaticAuthor {
  id: string;
  name_bn: string;
  name_en: string;
  bio_bn?: string;
  bio_en?: string;
  image_url?: string;
}

export interface StaticArticleMeta {
  id: string;
  slug: string;
  title_bn: string;
  title_en?: string | null;
  excerpt_bn: string;
  excerpt_en?: string | null;
  cover_image_url?: string | null;
  published: boolean;
  published_at: string;
  created_at: string;
  updated_at?: string;
  author_id?: string | null;
  category_id?: string | null;
  tags?: string[];
  author?: StaticAuthor | null;
  category?: StaticCategory | null;
}

export const STATIC_CATEGORIES: StaticCategory[] = [
  {
      "id": "ac88073f-6774-4f58-ae95-c86495bf7e31",
      "name_bn": "একাডেমিক",
      "name_en": "Academic",
      "slug": "academic",
      "description_bn": "ধর্মতত্ত্ব, ইতিহাস, তুলনামূলক ধর্মতত্ত্ব ও প্রাচীন সভ্যতার দার্শনিক চিন্তার বস্তুনিষ্ঠ একাডেমিক গবেষণা ও বিশ্লেষণ।",
      "description_en": "Academic research, theology, comparative religion, and philosophical studies of ancient civilizations by Alam M.",
      "sort_order": 6,
      "is_restricted": false,
      "show_in_menu": true
  },
  {
    "id": "026ab14b-6fa0-47b4-bced-d27d9d90fff7",
    "name_bn": "ফিচার্ড",
    "name_en": "Featured",
    "slug": "featured",
    "description_bn": "কুরআনের ভেতরে সংরক্ষিত রাসূলুল্লাহ (সা.)-এর সরাসরি বাণী ও মৌলিক গবেষণাধর্মী বিশেষ সংকলন।",
    "description_en": "Featured and foundational Quranic research, reflections, and key compilations.",
    "sort_order": 0,
    "is_restricted": false,
    "show_in_menu": true
  },
  {
    "id": "a1b2c3d4-e5f6-7890-abcd-ef1234567890",
    "name_bn": "রাজনৈতিক",
    "name_en": "Political",
    "slug": "political",
    "description_bn": "কুরআনের দৃষ্টিতে রাষ্ট্রনীতি, সুশাসন, সামষ্টিক ন্যায়বিচার ও রাজনৈতিক নৈতিকতার পর্যালোচনা।",
    "description_en": "Quranic perspectives on governance, justice, political ethics, and socio-economic responsibility.",
    "sort_order": 5,
    "is_restricted": false,
    "show_in_menu": true
  },
  {
    "id": "e5a19d08-41fb-489d-905e-88c9f52a71b2",
    "name_bn": "গবেষণা",
    "name_en": "Research",
    "slug": "research",
    "description_bn": "পবিত্র কুরআনের মূল শব্দতত্ত্ব, কসমিক ওওএস ফ্রেমওয়ার্ক এবং ৪:৮২ ফিল্টারের আলোকে মৌলিক গবেষণা ও বিশ্লেষণ।",
    "description_en": "Root-level linguistic, systemic, and philosophical Quranic research by Alam M.",
    "sort_order": 4,
    "is_restricted": false,
    "show_in_menu": true
  },
  {
    "id": "9046c108-9d88-46bc-a84b-2e563b7527d1",
    "name_bn": "কুরআন ও বিজ্ঞান",
    "name_en": "Qur'an and Science",
    "slug": "quran-and-science",
    "description_bn": "পবিত্র কুরআন ও আধুনিক বিজ্ঞানের তুলনামূলক ও চিন্তাশীল অনুসন্ধান, জীববিজ্ঞানের বিস্ময় ও আত্মিক নিদর্শন।",
    "description_en": "Quranic signs in modern science, biological marvels, genetics, and reflective contemplation.",
    "sort_order": 3,
    "is_restricted": false,
    "show_in_menu": true
  },
  {
    "id": "7f3d2a1b-4c5e-4689-a012-3456789abcde",
    "name_bn": "বিজ্ঞানভিত্তিক",
    "name_en": "Scientific",
    "slug": "scientific",
    "description_bn": "পবিত্র কুরআনের আয়াতভিত্তিক বৈজ্ঞানিক বিশ্লেষণ, ইনফরমেশন থিওরি ও মহাজাগতিক অপারেটিং সিস্টেম ফ্রেমওয়ার্ক।",
    "description_en": "Scientific verse analysis, information theory, and Cosmic Operating System frameworks of the Holy Quran.",
    "sort_order": 1,
    "is_restricted": false,
    "show_in_menu": true
  },
  {
    "id": "9397b0e6-f196-47a1-80bd-fdfc98f82015",
    "name_bn": "কুরআনিক",
    "name_en": "Quranic",
    "slug": "quranic",
    "description_bn": "পবিত্র কুরআনের আয়াতভিত্তিক চিন্তাশীল আলোচনা, গভীর তাদাব্বুর ও জ্ঞান অন্বেষণ।",
    "description_en": "Quranic reflections, deep contemplation, and thematic explorations.",
    "sort_order": 2,
    "is_restricted": false,
    "show_in_menu": true
  },
  {
    "id": "d2f1a8c3-9e4b-4a7d-b1c2-5e8f9a0b3c14",
    "name_bn": "হাদিস",
    "name_en": "Hadith",
    "slug": "hadith",
    "description_bn": "প্রচলিত হাদিসসমূহের সারফেস ও কোর মিনিং বিশ্লেষণ এবং পবিত্র কুরআনের সামগ্রিক বক্তব্য ও ভাষাতত্ত্বের আলোকে পুনঃপাঠ।",
    "description_en": "Surface and core-meaning analysis of hadith narrations and critical re-examination in the light of the Qur'an.",
    "sort_order": 7,
    "is_restricted": false,
    "show_in_menu": true
  }
];

export const STATIC_AUTHORS: Record<string, StaticAuthor> = {
  "113fa30d-a5f5-4ba3-8863-7496f6404257": {
    "id": "113fa30d-a5f5-4ba3-8863-7496f6404257",
    "name_bn": "তাওফিক উসমানি",
    "name_en": "Tawfiq Usmani",
    "bio_bn": "কুরআনকে বুঝি কুরআনের নিজস্ব ভাষা, শব্দমূল ও ব্যাকরণের আলোকে। প্রচলিত ধারণা নয়, সত্যের সন্ধানে কুরআনের আয়াতই আমার পথনির্দেশক। অনুবাদ আমার প্রয়াস, কুরআনই আমার মানদণ্ড।",
    "bio_en": "I seek to understand the Qur’an through its own language, roots, and grammar. Rather than inherited assumptions, I look to the Qur’an itself in pursuit of truth. Translation is my endeavor; the Qur’an is my ultimate criterion.",
    "image_url": "https://res.cloudinary.com/coindyna/image/upload/v1793319505/TawfiqUsmani.jpg"
  },
  "5b11dcbc-f2c6-4be7-ad4e-e4da21823f93": {
    "id": "113fa30d-a5f5-4ba3-8863-7496f6404257",
    "name_bn": "তাওফিক উসমানি",
    "name_en": "Tawfiq Usmani",
    "bio_bn": "কুরআনকে বুঝি কুরআনের নিজস্ব ভাষা, শব্দমূল ও ব্যাকরণের আলোকে। প্রচলিত ধারণা নয়, সত্যের সন্ধানে কুরআনের আয়াতই আমার পথনির্দেশক। অনুবাদ আমার প্রয়াস, কুরআনই আমার মানদণ্ড।",
    "bio_en": "I seek to understand the Qur’an through its own language, roots, and grammar. Rather than inherited assumptions, I look to the Qur’an itself in pursuit of truth. Translation is my endeavor; the Qur’an is my ultimate criterion.",
    "image_url": "https://res.cloudinary.com/coindyna/image/upload/v1793319505/TawfiqUsmani.jpg"
  },
  "947970c2-44be-4b74-bdb5-220f0a98f223": {
    "id": "947970c2-44be-4b74-bdb5-220f0a98f223",
    "name_bn": "শফিকুল ইসলাম",
    "name_en": "Shafiqul Islam",
    "bio_bn": "স্থানভেদে সংস্কৃতি ভিন্ন হতে পারে, কিন্তু প্রতিটি মানব হৃদয়ের স্পন্দন একই—যা ব্যাকুল হয়ে খোঁজে শান্তি, সৌহার্দ্য আর নিবিড় মেলবন্ধন।",
    "bio_en": "Different places, different cultures, but the same human heart—seeking peace, kindness, and meaningful connections.",
    "image_url": "https://res.cloudinary.com/coindyna/image/upload/v1790917437/shafiqul_islam.jpg"
  },
  "36db4dd6-c85d-472c-9685-66488486c8b8": {
    "id": "36db4dd6-c85d-472c-9685-66488486c8b8",
    "name_bn": "এম. লিয়াকত",
    "name_en": "Md Liakat",
    "bio_bn": "পার্থিব জীবনে কর্মব্যস্ত আর আত্মিক জীবনে 'মুফলিহুন' বা সফলতার সন্ধানী। পেশাগত দায়িত্ব পালনের পাশাপাশি রাতের নীরবতায় মহান স্রষ্টার সান্নিধ্য ও প্রার্থনায় প্রশান্তি খোঁজার এক সাধারণ পথিক।",
    "bio_en": "Busy with worldly duties by day, and a seeker of ultimate success as a 'Muflihun' by night. A simple traveler who balances professional responsibilities with finding peace through prayer and closeness to the Almighty in the silence of the night.",
    "image_url": "https://res.cloudinary.com/coindyna/image/upload/v1790221446/liakat.jpg"
  },
  "38aa28c8-3535-4a1b-ba06-3d1e2792a9c1": {
    "id": "38aa28c8-3535-4a1b-ba06-3d1e2792a9c1",
    "name_bn": "আলম এম.",
    "name_en": "Alam M",
    "bio_bn": "কুরআনের শব্দ ও সংখ্যা গভীর চিন্তার আহ্বান জানায়। আমি সেই চিহ্নগুলো অনুসরণ করি। আমি আলম, পাঠ্যের কাছে নম্র, বিশ্লেষণে কঠোর। লিখি নিজের বোধ থেকে; চূড়ান্ত জ্ঞান একমাত্র আল্লাহর কাছে।",
    "bio_en": "The Quran’s words and numbers invite deep thought. I trace those traces. I'm Alam, humble before the text, rigorous in analysis. I write from my understanding; only ALLAH knows best.",
    "image_url": "https://res.cloudinary.com/coindyna/image/upload/i_am_alam.webp"
  },
  "d70139dc-cebc-4e25-a2cc-80c92a18b021": {
    "id": "d70139dc-cebc-4e25-a2cc-80c92a18b021",
    "name_bn": "এআর প্রধান",
    "name_en": "AR Prodhan",
    "bio_bn": "আমি কুরআনের শব্দমূল, আরবি ভাষাতত্ত্ব, ব্যাকরণ ও প্রায়োগিক দর্শনের আলোকে আয়াতের অন্তর্নিহিত অর্থ অনুসন্ধানকারী একজন তত্ত্বনিষ্ঠ গবেষক। কুরআনের নিজস্ব ভাষা, শব্দের প্রয়োগ ও আয়াতের পারস্পরিক সামঞ্জস্যের ভিত্তিতে অর্থ বিশ্লেষণ ও অনুবাদে নিবেদিত। অনুবাদ আমার প্রয়াস, কুরআনই আমার মানদণ্ড।",
    "bio_en": "I am a principled researcher seeking to uncover the deeper meanings of Qur’anic verses through root-word analysis, Arabic linguistics, grammar, and applied philosophy. My work is dedicated to analyzing and translating the Qur’an based on its own language, the contextual usage of words, and the coherence among its verses. Translation is my endeavor; the Qur’an is my standard.",
    "image_url": "https://res.cloudinary.com/coindyna/image/upload/v1793241339/AR%20Prodhan.jpg"
  },
  "8294f018-d8df-470b-a7ed-312dff34be4e": {
    "id": "8294f018-d8df-470b-a7ed-312dff34be4e",
    "name_bn": "আব্দুর রহমান",
    "name_en": "Abdur Rahman",
    "bio_bn": "আমি কুরআনের শব্দমূল, আরবি ভাষাতত্ত্ব, ব্যাকরণ ও প্রায়োগিক দর্শনের আলোকে আয়াতের অন্তর্নিহিত অর্থ অনুসন্ধানকারী একজন তত্ত্বনিষ্ঠ গবেষক। কুরআনের নিজস্ব ভাষা, শব্দের প্রয়োগ ও আয়াতের পারস্পরিক সামঞ্জস্যের ভিত্তিতে অর্থ বিশ্লেষণ ও অনুবাদে নিবেদিত। অনুবাদ আমার প্রয়াস, কুরআনই আমার মানদণ্ড।",
    "bio_en": "I am a principled researcher seeking to uncover the deeper meanings of Qur’anic verses through root-word analysis, Arabic linguistics, grammar, and applied philosophy. My work is dedicated to analyzing and translating the Qur’an based on its own language, the contextual usage of words, and the coherence among its verses. Translation is my endeavor; the Qur’an is my standard.",
    "image_url": "https://res.cloudinary.com/coindyna/image/upload/v1793242932/AbdurRahman.jpg"
  },
  "1b5d0b4e-530f-4f2a-9bc2-9e4381efef31": {
    "id": "1b5d0b4e-530f-4f2a-9bc2-9e4381efef31",
    "name_bn": "খাজা মইন উদ্দিন",
    "name_en": "Khaza Moyin Uddin",
    "bio_bn": "কুরআনের শর্তে জীবনযাপনে বিশ্বাসী। কারও ক্ষতি করি না, কারও স্বাধীনতায় হস্তক্ষেপ করি না। অহংকার ও অন্ধ মতাদর্শের ঊর্ধ্বে থেকে সত্য ও মানবিকতার চর্চা করি। কুরআনের ভাষাতত্ত্ব, শব্দমূল ও ব্যাকরণের আলোকে কুরআন গবেষণায় নিবেদিত।",
    "bio_en": "I believe in living by the principles of the Qur'an. I neither harm others nor interfere with their freedom. I rise above ego and blind ideology, embracing truth and humanity. Dedicated to Qur'anic research through Arabic linguistics, root analysis, and grammar.",
    "image_url": "https://res.cloudinary.com/coindyna/image/upload/v1793493091/KhazaMoyinUddin.jpg"
  }
};

export function isArticleInCategory(art: any, cat: any): boolean {
  if (!art || !cat) return false;
  const catId = cat.id;
  const catSlug = (cat.slug || "").toLowerCase();
  const catNameBn = (cat.name_bn || "").toLowerCase();
  const catNameEn = (cat.name_en || "").toLowerCase();

  // 1. Direct category match
  if (
    (art.category_id && art.category_id === catId) ||
    (art.category?.id && art.category.id === catId) ||
    (art.category?.slug && art.category.slug.toLowerCase() === catSlug) ||
    (art.category?.name_bn && art.category.name_bn.toLowerCase() === catNameBn) ||
    (art.category?.name_en && art.category.name_en.toLowerCase() === catNameEn)
  ) {
    return true;
  }

  // 2. Multi-category IDs array
  if (Array.isArray(art.category_ids) && art.category_ids.includes(catId)) {
    return true;
  }

  // 3. Multi-category objects array
  if (
    Array.isArray(art.categories) &&
    art.categories.some(
      (c: any) =>
        c.id === catId ||
        (c.slug && c.slug.toLowerCase() === catSlug) ||
        (c.name_bn && c.name_bn.toLowerCase() === catNameBn) ||
        (c.name_en && c.name_en.toLowerCase() === catNameEn)
    )
  ) {
    return true;
  }

  // 4. Tags matching category name or slug
  if (
    Array.isArray(art.tags) &&
    art.tags.some((t: string) => {
      const clean = String(t).trim().toLowerCase();
      return clean === catNameBn || clean === catSlug || (catNameEn && clean === catNameEn);
    })
  ) {
    return true;
  }

  return false;
}

export function isArticleInVisibleCategory(art: any, categories: any[]): boolean {
  if (!art) return false;
  if (!categories || categories.length === 0) return true;

  const hasCategory = Boolean(
    art.category_id ||
    art.category?.id ||
    art.category?.slug ||
    (Array.isArray(art.category_ids) && art.category_ids.length > 0) ||
    (Array.isArray(art.categories) && art.categories.length > 0)
  );

  if (!hasCategory) return true;

  const matchingCategories = categories.filter((c: any) => isArticleInCategory(art, c));
  if (matchingCategories.length === 0) return true;

  return matchingCategories.some((c: any) => c.show_in_menu !== false);
}
