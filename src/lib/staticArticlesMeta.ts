// src/lib/staticArticlesMeta.ts
// Lightweight metadata version of articles data for high-performance home & directory pages.
// DO NOT import full content here - keeps the initial bundle ultra lightweight (< 20 KB).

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
  }
];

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

  // ১. যে আর্টিকেলে কোনো ক্যাটাগরি সেট করা নেই (বা ক্যাটাগরিবিহীন সাধারণ পোস্ট), তা সবসময় দৃশ্যমান থাকবে
  const hasCategory = Boolean(
    art.category_id ||
    art.category?.id ||
    art.category?.slug ||
    (Array.isArray(art.category_ids) && art.category_ids.length > 0) ||
    (Array.isArray(art.categories) && art.categories.length > 0)
  );

  if (!hasCategory) {
    return true;
  }

  // ২. আর্টিকেলটি বিদ্যমান যে যে ক্যাটাগরির অন্তর্ভুক্ত, সেগুলো বের করা
  const matchingCategories = categories.filter((c: any) => isArticleInCategory(art, c));
  if (matchingCategories.length === 0) {
    // যদি বিদ্যমান তালিকার কোনো ক্যাটাগরির সাথে সরাসরি না মেলে, তবে পোস্টটি ব্লক করা হবে না
    return true;
  }

  // ৩. ম্যাচিং ক্যাটাগরিগুলোর মধ্যে অন্তত একটি ক্যাটাগরিও যদি দৃশ্যমান থাকে (show_in_menu !== false), তবে পোস্টটি দৃশ্যমান হবে
  return matchingCategories.some((c: any) => c.show_in_menu !== false);
}

export const STATIC_AUTHORS: Record<string, StaticAuthor> = {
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
  }
};

export const STATIC_ARTICLES_META: StaticArticleMeta[] = [
  {
    "id": "d3619a98-876f-4051-ac48-dba15201a966",
    "slug": "what-quran-means-by-worshipping-satan",
    "title_bn": "শয়তানের ইবাদত বলতে কুরআন কী বোঝায়?",
    "title_en": "What Does the Quran Mean by Worshipping Satan?",
    "excerpt_bn": "কুরআনে ‘শয়তানের ইবাদত’ কথাটি নিছক কোনো দৃশ্যমান মূর্তিপূজা নয়। সূরা ইয়াসীন, বাকারা, মায়িদাহ, নিসা ও মারইয়ামের আলোকে শয়তানের প্ররোচনা, আনুগত্য, পদাঙ্ক অনুসরণ ও কর্তৃত্ব মানার গভীর কুরআন-ভিত্তিক ভাষাতাত্ত্বিক বিশ্লেষণ। লেখক: শফিকুল ইসলাম।",
    "excerpt_en": "What does the Quran mean by 'worshipping Satan'? A deep linguistic and conceptual Quranic exploration across Surah Ya-Sin, Al-Baqarah, Al-Ma'idah, An-Nisa, and Maryam examining Satanic whispers, blind obedience, and footstep tracking. By Shafiqul Islam.",
    "cover_image_url": null,
    "published": true,
    "published_at": "2026-10-02T05:30:00.000Z",
    "created_at": "2026-10-02T05:30:00.000Z",
    "updated_at": "2026-10-02T05:30:00.000Z",
    "author_id": "947970c2-44be-4b74-bdb5-220f0a98f223",
    "category_id": "9397b0e6-f196-47a1-80bd-fdfc98f82015",
    "category_ids": [
      "9397b0e6-f196-47a1-80bd-fdfc98f82015",
      "e5a19d08-41fb-489d-905e-88c9f52a71b2"
    ],
    "tags": [
      "কুরআনিক",
      "গবেষণা",
      "শয়তানের ইবাদত",
      "সূরা ইয়াসীন",
      "সূরা আল-বাকারা",
      "সূরা আল-মায়িদাহ",
      "সূরা মারইয়াম",
      "শব্দতত্ত্ব",
      "সিরাতুম মুস্তাকীম",
      "শফিকুল ইসলাম"
    ],
    "author": {
      "id": "947970c2-44be-4b74-bdb5-220f0a98f223",
      "name_bn": "শফিকুল ইসলাম",
      "name_en": "Shafiqul Islam",
      "bio_bn": "স্থানভেদে সংস্কৃতি ভিন্ন হতে পারে, কিন্তু প্রতিটি মানব হৃদয়ের স্পন্দন একই—যা ব্যাকুল হয়ে খোঁজে শান্তি, সৌহার্দ্য আর নিবিড় মেলবন্ধন।",
      "bio_en": "Different places, different cultures, but the same human heart—seeking peace, kindness, and meaningful connections.",
      "image_url": "https://res.cloudinary.com/coindyna/image/upload/v1790917437/shafiqul_islam.jpg"
    },
    "category": {
      "id": "9397b0e6-f196-47a1-80bd-fdfc98f82015",
      "name_bn": "কুরআনিক",
      "name_en": "Quranic",
      "slug": "quranic"
    },
    "categories": [
      {
        "id": "9397b0e6-f196-47a1-80bd-fdfc98f82015",
        "name_bn": "কুরআনিক",
        "name_en": "Quranic",
        "slug": "quranic"
      },
      {
        "id": "e5a19d08-41fb-489d-905e-88c9f52a71b2",
        "name_bn": "গবেষণা",
        "name_en": "Research",
        "slug": "research"
      }
    ]
  },
  {
    "id": "150f1146-45ce-4c15-a0fb-949809009751",
    "slug": "ghusl-of-the-deceased-human-dignity-privacy-quranic-analysis",
    "title_bn": "মৃত্যের গোসল",
    "title_en": "Ghusl of the Deceased: Human Dignity and Privacy in the Light of the Quran",
    "excerpt_bn": "মৃত্যুর পর মানবদেহের মর্যাদা ও গোপনীয়তা কীভাবে রক্ষা করা হবে? প্রচলিত গোসল পদ্ধতির নিয়ম বনাম কুরআনে 'সাওআহ' আড়াল ও মানুষের সহজাত মর্যাদার ভাষাতাত্ত্বিক বিশ্লেষণ। আলম এম.-এর গবেষণা।",
    "excerpt_en": "How should human dignity and bodily privacy be preserved after death? An in-depth linguistic and conceptual analysis of 'Saw'ah', 'Yuwari', and funeral traditions in the Quran by Alam M.",
    "cover_image_url": null,
    "published": true,
    "published_at": "2026-10-01T23:54:32.184Z",
    "created_at": "2026-10-01T23:54:32.184Z",
    "updated_at": "2026-10-01T23:54:32.184Z",
    "author_id": "38aa28c8-3535-4a1b-ba06-3d1e2792a9c1",
    "category_id": "9397b0e6-f196-47a1-80bd-fdfc98f82015",
    "category_ids": [
      "9397b0e6-f196-47a1-80bd-fdfc98f82015",
      "e5a19d08-41fb-489d-905e-88c9f52a71b2"
    ],
    "tags": [
      "কুরআনিক",
      "গবেষণা",
      "মৃত্যের গোসল",
      "মৃতদেহ",
      "সাওআহ",
      "ইউওয়ারী",
      "মানব মর্যাদা",
      "গোপনীয়তা",
      "আলম এম."
    ],
    "author": {
      "id": "38aa28c8-3535-4a1b-ba06-3d1e2792a9c1",
      "name_bn": "আলম এম.",
      "name_en": "Alam M",
      "bio_bn": "কুরআনের শব্দ ও সংখ্যা গভীর চিন্তার আহ্বান জানায়। আমি সেই চিহ্নগুলো অনুসরণ করি। আমি আলম, পাঠ্যের কাছে নম্র, বিশ্লেষণে কঠোর। লিখি নিজের বোধ থেকে; চূড়ান্ত জ্ঞান একমাত্র আল্লাহর কাছে।",
      "bio_en": "The Quran’s words and numbers invite deep thought. I trace those traces. I'm Alam, humble before the text, rigorous in analysis. I write from my understanding; only ALLAH knows best.",
      "image_url": "https://res.cloudinary.com/coindyna/image/upload/i_am_alam.webp"
    },
    "category": {
      "id": "9397b0e6-f196-47a1-80bd-fdfc98f82015",
      "name_bn": "কুরআনিক",
      "name_en": "Quranic",
      "slug": "quranic"
    },
    "categories": [
      {
        "id": "9397b0e6-f196-47a1-80bd-fdfc98f82015",
        "name_bn": "কুরআনিক",
        "name_en": "Quranic",
        "slug": "quranic"
      },
      {
        "id": "e5a19d08-41fb-489d-905e-88c9f52a71b2",
        "name_bn": "গবেষণা",
        "name_en": "Research",
        "slug": "research"
      }
    ]
  },
  {
    "id": "af404eac-e0d2-4be4-89d6-0b6ebe01c2f0",
    "slug": "did-ibrahim-really-break-idols-quranic-reconsideration",
    "title_bn": "ইব্রাহিম কি সত্যিই মূর্তি ভেঙেছিলেন?",
    "title_en": "Did Abraham Really Break the Idols? A Reconsideration of a Traditional Tale in Quranic Narrative",
    "excerpt_bn": "নবী ইব্রাহিমের সঙ্গে তথাকথিত 'কুঠার দিয়ে মূর্তি ভাঙার' প্রচলিত গল্প কি সরাসরি কুরআন সমর্থন করে? 'আসনাম', 'তামাসিল' ও 'জুযাযান' শব্দের গভীর ভাষাতাত্ত্বিক বিশ্লেষণ ও কুরআনিক চিন্তার কাঠামোগত পাঠ। আলম এম.-এর গবেষণা।",
    "excerpt_en": "Did Prophet Abraham truly smash stone idols with an axe in a temple? A critical linguistic and conceptual inquiry into 'Asnam', 'Tamathil', and 'Judhadhan' in the Quran by Alam M.",
    "cover_image_url": null,
    "published": true,
    "published_at": "2026-10-01T23:04:58.705Z",
    "created_at": "2026-10-01T23:04:58.705Z",
    "updated_at": "2026-10-01T23:04:58.705Z",
    "author_id": "38aa28c8-3535-4a1b-ba06-3d1e2792a9c1",
    "category_id": "9397b0e6-f196-47a1-80bd-fdfc98f82015",
    "category_ids": [
      "9397b0e6-f196-47a1-80bd-fdfc98f82015",
      "e5a19d08-41fb-489d-905e-88c9f52a71b2"
    ],
    "tags": [
      "কুরআনিক",
      "গবেষণা",
      "ইব্রাহিম",
      "মূর্তি",
      "সানাম",
      "আসনাম",
      "তামাসিল",
      "জুযাযান",
      "চিন্তা ও তাদাব্বুর",
      "আলম এম."
    ],
    "author": {
      "id": "38aa28c8-3535-4a1b-ba06-3d1e2792a9c1",
      "name_bn": "আলম এম.",
      "name_en": "Alam M",
      "bio_bn": "কুরআনের শব্দ ও সংখ্যা গভীর চিন্তার আহ্বান জানায়। আমি সেই চিহ্নগুলো অনুসরণ করি। আমি আলম, পাঠ্যের কাছে নম্র, বিশ্লেষণে কঠোর। লিখি নিজের বোধ থেকে; চূড়ান্ত জ্ঞান একমাত্র আল্লাহর কাছে।",
      "bio_en": "The Quran’s words and numbers invite deep thought. I trace those traces. I'm Alam, humble before the text, rigorous in analysis. I write from my understanding; only ALLAH knows best.",
      "image_url": "https://res.cloudinary.com/coindyna/image/upload/i_am_alam.webp"
    },
    "category": {
      "id": "9397b0e6-f196-47a1-80bd-fdfc98f82015",
      "name_bn": "কুরআনিক",
      "name_en": "Quranic",
      "slug": "quranic"
    },
    "categories": [
      {
        "id": "9397b0e6-f196-47a1-80bd-fdfc98f82015",
        "name_bn": "কুরআনিক",
        "name_en": "Quranic",
        "slug": "quranic"
      },
      {
        "id": "e5a19d08-41fb-489d-905e-88c9f52a71b2",
        "name_bn": "গবেষণা",
        "name_en": "Research",
        "slug": "research"
      }
    ]
  },
  {
    "id": "9d0e1f23-8a9b-4c0d-a3e4-5f6a7b8c9d0e",
    "slug": "is-paradise-sharab-alcohol-quranic-roots-context",
    "title_bn": "জান্নাতের ‘সারাব’ কি মদ? কুরআনের শব্দ, মূলধাতু ও প্রসঙ্গের আলোকে একটি পাঠ",
    "title_en": "Is Paradise's 'Sharab' Wine? A Linguistic Analysis in Light of Quranic Roots and Context",
    "excerpt_bn": "জান্নাত-বর্ণনায় ৪৭:১৫-এর 'খামর' ও 'শারাব' কি পার্থিব মদ? 'মাসাল' (উপমা), আরবি মূলধাতু (খ-ম-র ও শ-র-ব) এবং তুলনামূলক আয়াতের আলোকে একটি মৌলিক ভাষাতাত্ত্বিক পাঠ। আলম এম.-এর বিশ্লেষণ।",
    "excerpt_en": "Is Paradise's 'Sharab' wine? A linguistic analysis of Surah Muhammad 47:15, root words (sh-r-b, kh-m-r), and Quranic cross-references by Alam M.",
    "cover_image_url": null,
    "published": true,
    "published_at": "2026-09-30T13:30:00.000Z",
    "created_at": "2026-09-30T13:30:00.000Z",
    "updated_at": "2026-09-30T13:30:00.000Z",
    "author_id": "38aa28c8-3535-4a1b-ba06-3d1e2792a9c1",
    "category_id": "9397b0e6-f196-47a1-80bd-fdfc98f82015",
    "category_ids": [
      "9397b0e6-f196-47a1-80bd-fdfc98f82015",
      "e5a19d08-41fb-489d-905e-88c9f52a71b2"
    ],
    "tags": [
      "কুরআনিক",
      "গবেষণা",
      "জান্নাত",
      "শারাব",
      "খামর",
      "শব্দার্থ",
      "আলম এম."
    ],
    "author": {
      "id": "38aa28c8-3535-4a1b-ba06-3d1e2792a9c1",
      "name_bn": "আলম এম.",
      "name_en": "Alam M",
      "bio_bn": "কুরআনের শব্দ ও সংখ্যা গভীর চিন্তার আহ্বান জানায়। আমি সেই চিহ্নগুলো অনুসরণ করি। আমি আলম, পাঠ্যের কাছে নম্র, বিশ্লেষণে কঠোর। লিখি নিজের বোধ থেকে; চূড়ান্ত জ্ঞান একমাত্র আল্লাহর কাছে।",
      "bio_en": "The Quran’s words and numbers invite deep thought. I trace those traces. I'm Alam, humble before the text, rigorous in analysis. I write from my understanding; only ALLAH knows best.",
      "image_url": "https://res.cloudinary.com/coindyna/image/upload/i_am_alam.webp"
    },
    "category": {
      "id": "9397b0e6-f196-47a1-80bd-fdfc98f82015",
      "name_bn": "কুরআনিক",
      "name_en": "Quranic",
      "slug": "quranic"
    },
    "categories": [
      {
        "id": "9397b0e6-f196-47a1-80bd-fdfc98f82015",
        "name_bn": "কুরআনিক",
        "name_en": "Quranic",
        "slug": "quranic"
      },
      {
        "id": "e5a19d08-41fb-489d-905e-88c9f52a71b2",
        "name_bn": "গবেষণা",
        "name_en": "Research",
        "slug": "research"
      }
    ]
  },
  {
  "id": "6a7f8e12-4c5b-4d9e-87a3-9b1c2d3e4f5a",
  "slug": "does-allah-swear-by-his-creation-la-uqsimu",
  "title_bn": "আল্লাহ কি তাঁর সৃষ্টির কসম করেন?",
  "title_en": "Does Allah Swear by His Creation? An In-Depth Linguistic Analysis of 'La Uqsimu' in the Quran",
  "excerpt_bn": "কুরআনের কিছু আয়াতের প্রচলিত অনুবাদে মনে হয় আল্লাহ তাঁর সৃষ্টির বিভিন্ন বস্তুর কসম করেছেন। কিন্তু আরবি 'لَا أُقْسِمُ' (লা উকসিমু) এবং 'فَلَا أُقْسِمُ'-এর 'لَا' (না)-কে অকার্যকর না ধরে তার স্বাভাবিক অস্বীকৃতির অর্থে পড়লে কী দাঁড়ায়? সূরা আল-হাক্কাহ, আল-ওয়াকিয়াহ, আল-কিয়ামাহ ও আল-মা'আরিজের আলোকে 'কসম' ও 'আকসামা' মূলশব্দের গভীর ভাষাতাত্ত্বিক ও গবেষণামূলক পর্যালোচনা। আলম এম.-এর বিশ্লেষণ।",
  "excerpt_en": "Conventional translations suggest that Allah swears oaths by worldly creations such as stars, dawn, the Day of Resurrection, or the human soul. But what if the particle 'La' in 'La Uqsimu' is retained in its literal grammatical negative sense? An investigative linguistic analysis of the root Q-S-M and divine oaths across Surahs Al-Haqqah, Al-Waqi'ah, Al-Qiyamah, and Al-Ma'arij by Alam M.",
  "cover_image_url": null,
  "published": true,
  "published_at": "2026-09-30T07:45:00.000Z",
  "created_at": "2026-09-30T07:45:00.000Z",
  "updated_at": "2026-09-30T07:45:00.000Z",
  "author_id": "38aa28c8-3535-4a1b-ba06-3d1e2792a9c1",
  "category_id": "9397b0e6-f196-47a1-80bd-fdfc98f82015",
  "category_ids": [
    "9397b0e6-f196-47a1-80bd-fdfc98f82015",
    "e5a19d08-41fb-489d-905e-88c9f52a71b2"
  ],
  "tags": [
    "কুরআনিক",
    "গবেষণা",
    "লা উকসিমু",
    "কসম",
    "শপথ",
    "সূরা আল-হাক্কাহ",
    "সূরা আল-ওয়াকিয়াহ",
    "সূরা আল-কিয়ামাহ",
    "সূরা আল-মা'আরিজ",
    "শব্দতত্ত্ব",
    "ভাষাতাত্ত্বিক বিশ্লেষণ",
    "আলম এম"
  ],
  "author": {
    "id": "38aa28c8-3535-4a1b-ba06-3d1e2792a9c1",
    "name_bn": "আলম এম.",
    "name_en": "Alam M",
    "bio_bn": "কুরআনের শব্দ ও সংখ্যা গভীর চিন্তার আহ্বান জানায়। আমি সেই চিহ্নগুলো অনুসরণ করি। আমি আলম, পাঠ্যের কাছে নম্র, বিশ্লেষণে কঠোর। লিখি নিজের বোধ থেকে; চূড়ান্ত জ্ঞান একমাত্র আল্লাহর কাছে।",
    "bio_en": "The Quran’s words and numbers invite deep thought. I trace those traces. I'm Alam, humble before the text, rigorous in analysis. I write from my understanding; only ALLAH knows best.",
    "image_url": "https://res.cloudinary.com/coindyna/image/upload/i_am_alam.webp"
  },
  "category": {
    "id": "9397b0e6-f196-47a1-80bd-fdfc98f82015",
    "name_bn": "কুরআনিক",
    "name_en": "Quranic",
    "slug": "quranic",
    "description_bn": "পবিত্র কুরআনের আয়াতভিত্তিক চিন্তাশীল আলোচনা, গভীর তাদাব্বুর ও জ্ঞান অন্বেষণ।",
    "description_en": "Quranic reflections, deep contemplation, and thematic explorations.",
    "sort_order": 2,
    "is_restricted": false,
    "show_in_menu": true
  }
},
    {
  "id": "0f6097fc-aab6-44ee-b037-76a64012494a",
  "slug": "unity-division-and-the-muslim-ummah-surah-ali-imran-103",
  "title_bn": "ঐক্য, বিভক্তি ও মুসলিম উম্মাহ: সূরা আলে-ইমরানের ১০৩ নম্বর আয়াতের আলোকে একটি পর্যালোচনা",
  "title_en": "Unity, Division, and the Muslim Ummah: An Analysis in Light of Surah Ali 'Imran 3:103",
  "excerpt_bn": "ইসলামের মূল বাণী তাওহীদ ও উম্মাহর ঐক্য সত্ত্বেও কেন মুসলিম বিশ্ব সুন্নি ও শিয়া ধারায় বিভক্ত হলো? সূরা আলে-ইমরান ৩:১০৩-এর শব্দভিত্তিক রুট অ্যানালাইসিস (اعْتَصِمُوا, حَبْلِ, تَفَرَّقُوا), সাকীফাহ, সিফফিনের যুদ্ধ, কারবালার ট্র্যাজেডি এবং আধুনিক উপদলীয় কাঠামোর গভীর ঐতিহাসিক, রাজনৈতিক ও কুরআনিক পর্যালোচনা। আলম এম.-এর বিশ্লেষণ।",
  "excerpt_en": "Despite the core message of Tawheed and unity, why did the Muslim world fracture into Sunni and Shia trajectories? A word-by-word linguistic root analysis of Surah Ali 'Imran 3:103 (I'tasimu, Habl, Tafarraqu), examining Saqifah, the Battle of Siffin, the tragedy of Karbala, and subsequent theological branches by Alam M.",
  "cover_image_url": null,
  "published": true,
  "published_at": "2026-09-29T23:55:00.000Z",
  "created_at": "2026-09-29T23:55:00.000Z",
  "updated_at": "2026-09-29T23:55:00.000Z",
  "author_id": "38aa28c8-3535-4a1b-ba06-3d1e2792a9c1",
  "category_id": "9397b0e6-f196-47a1-80bd-fdfc98f82015",
  "category_ids": [
    "9397b0e6-f196-47a1-80bd-fdfc98f82015",
    "e5a19d08-41fb-489d-905e-88c9f52a71b2",
    "a1b2c3d4-e5f6-7890-abcd-ef1234567890"
  ],
  "tags": [
    "কুরআনিক",
    "গবেষণা",
    "রাজনৈতিক",
    "উম্মাহর ঐক্য",
    "সুন্নি ও শিয়া",
    "৩:১০৩",
    "সিফফিন",
    "কারবালা",
    "মাযহাব",
    "আলম এম"
  ],
  "author": {
    "id": "38aa28c8-3535-4a1b-ba06-3d1e2792a9c1",
    "name_bn": "আলম এম.",
    "name_en": "Alam M",
    "bio_bn": "কুরআনের শব্দ ও সংখ্যা গভীর চিন্তার আহ্বান জানায়। আমি সেই চিহ্নগুলো অনুসরণ করি। আমি আলম, পাঠ্যের কাছে নম্র, বিশ্লেষণে কঠোর। লিখি নিজের বোধ থেকে; চূড়ান্ত জ্ঞান একমাত্র আল্লাহর কাছে।",
    "bio_en": "The Quran’s words and numbers invite deep thought. I trace those traces. I'm Alam, humble before the text, rigorous in analysis. I write from my understanding; only ALLAH knows best.",
    "image_url": "https://res.cloudinary.com/coindyna/image/upload/i_am_alam.webp"
  },
  "category": {
    "id": "9397b0e6-f196-47a1-80bd-fdfc98f82015",
    "name_bn": "কুরআনিক",
    "name_en": "Quranic",
    "slug": "quranic",
    "description_bn": "পবিত্র কুরআনের আয়াতভিত্তিক চিন্তাশীল আলোচনা, গভীর তাদাব্বুর ও জ্ঞান অন্বেষণ।",
    "description_en": "Quranic reflections, deep contemplation, and thematic explorations.",
    "sort_order": 2,
    "is_restricted": false,
    "show_in_menu": true
  }
},
  {
  "id": "bdf78e04-7b03-4a9a-8996-72bc435badd8",
  "slug": "i-am-corrupt-yet-want-angels-to-govern",
  "title_bn": "আমি চোর, ভেজালকারী, প্রতারক, অথচ চাই দেশ চালাক মালাইকা",
  "title_en": "I Am a Thief, an Adulterator, a Fraud, Yet I Expect Angels to Rule the Nation",
  "excerpt_bn": "আমি ওজনে কম দিই, খাবারে ভেজাল মেশাই, নকল ওষুধ বিক্রি করি, অন্যের হক নষ্ট করি—অথচ স্বপ্ন দেখি দুর্নীতিমুক্ত রাষ্ট্রের যেখানে শাসন করবে মালাইকা! সূরা বাকারা ২:৩০, আর-রূম ৩০:৪১, আন-নাহল ১৬:৪৯, আনফাল ৮:৫৩, আস-সাফ ৬১:২-৩ ও আত-তূর ৫২:২১-এর আলোকে মানুষের সামষ্টিক দ্বিচারিতা, জীনগত মিথ্যা প্রত্যাশা এবং আত্ম-জবাবদিহির এক কঠোর রাজনৈতিক ও কুরআনিক ব্যবচ্ছেদ। আলম এম.-এর বিশ্লেষণ।",
  "excerpt_en": "I cheat weights, adulterate food, sell counterfeit medicine, and trample human rights—yet fantasize about an incorruptible utopia governed by angels! An unsparing Quranic, sociological, and political critique analyzing Surahs 2:30, 30:41, 16:49, 8:53, 61:2-3, and 52:21 — probing collective hypocrisy, behavioral inheritance, and systemic transformation by Alam M.",
  "cover_image_url": null,
  "published": true,
  "published_at": "2026-09-29T15:25:00.000Z",
  "created_at": "2026-09-29T15:25:00.000Z",
  "updated_at": "2026-09-29T15:25:00.000Z",
  "author_id": "38aa28c8-3535-4a1b-ba06-3d1e2792a9c1",
  "category_id": "9397b0e6-f196-47a1-80bd-fdfc98f82015",
  "category_ids": [
    "9397b0e6-f196-47a1-80bd-fdfc98f82015",
    "e5a19d08-41fb-489d-905e-88c9f52a71b2",
    "a1b2c3d4-e5f6-7890-abcd-ef1234567890"
  ],
  "tags": [
    "কুরআনিক",
    "গবেষণা",
    "রাজনৈতিক",
    "রাজনীতি",
    "মালাইকা",
    "খলিফাহ",
    "ফাসাদ",
    "আত্ম-জবাবদিহি",
    "সমাজ সংস্কার",
    "আলম এম"
  ],
  "author": {
    "id": "38aa28c8-3535-4a1b-ba06-3d1e2792a9c1",
    "name_bn": "আলম এম.",
    "name_en": "Alam M",
    "bio_bn": "কুরআনের শব্দ ও সংখ্যা গভীর চিন্তার আহ্বান জানায়। আমি সেই চিহ্নগুলো অনুসরণ করি। আমি আলম, পাঠ্যের কাছে নম্র, বিশ্লেষণে কঠোর। লিখি নিজের বোধ থেকে; চূড়ান্ত জ্ঞান একমাত্র আল্লাহর কাছে।",
    "bio_en": "The Quran’s words and numbers invite deep thought. I trace those traces. I'm Alam, humble before the text, rigorous in analysis. I write from my understanding; only ALLAH knows best.",
    "image_url": "https://res.cloudinary.com/coindyna/image/upload/i_am_alam.webp"
  },
  "category": {
    "id": "9397b0e6-f196-47a1-80bd-fdfc98f82015",
    "name_bn": "কুরআনিক",
    "name_en": "Quranic",
    "slug": "quranic",
    "description_bn": "পবিত্র কুরআনের আয়াতভিত্তিক চিন্তাশীল আলোচনা, গভীর তাদাব্বুর ও জ্ঞান অন্বেষণ।",
    "description_en": "Quranic reflections, deep contemplation, and thematic explorations.",
    "sort_order": 2,
    "is_restricted": false,
    "show_in_menu": true
  }
},
  {
  "id": "cc5a8d61-2f4e-40b0-bea9-7164c9b7e9f8",
  "slug": "deen-religion-or-comprehensive-framework-of-accountability",
  "title_bn": "দীন কি শুধু ধর্ম, নাকি দায়বদ্ধতার একটি পূর্ণাঙ্গ কাঠামো?",
  "title_en": "Is Deen Merely Religion, or a Comprehensive Framework of Accountability?",
  "excerpt_bn": "কুরআনের ভাষায় 'দীন' শব্দটিকে কেবল প্রথাগত ধর্ম হিসেবে অনুবাদ করলে এর মৌলিক অর্থক্ষেত্র আড়ালে থেকে যায়। শব্দমূল د ي ن, س ل م, أ م ن, ص ل ح ও د ب ر-এর ভাষাতাত্ত্বিক বিশ্লেষণ, ১:৪, ৩:১৯, ৩৩:৭২, ৭:৫৬, ৬৭:২ ও ৪:৮২ আয়াতের আলোকে দায়বদ্ধতা, হিসাব, প্রতিদান, পরিবেশ ও মানব কল্যাণের এক সামগ্রিক গবেষণামূলক পাঠ। এম. লিয়াকত-এর বিশ্লেষণ।",
  "excerpt_en": "Translating 'Deen' merely as ritual religion obscures its profound Quranic semantic field. An exhaustive linguistic and systemic inquiry analyzing root semantics (D-Y-N, S-L-M, A-M-N, S-L-H, D-B-R) across Surahs 1:4, 3:19, 33:72, 7:56, 67:2, and the 4:82 criterion — examining accountability, interpersonal justice, ecological stewardship, and ultimate recompense by Md Liakat.",
  "cover_image_url": null,
  "published": true,
  "published_at": "2026-09-29T08:20:00.000Z",
  "created_at": "2026-09-29T08:20:00.000Z",
  "updated_at": "2026-09-29T08:20:00.000Z",
  "author_id": "36db4dd6-c85d-472c-9685-66488486c8b8",
  "category_id": "9397b0e6-f196-47a1-80bd-fdfc98f82015",
  "category_ids": [
    "9397b0e6-f196-47a1-80bd-fdfc98f82015",
    "e5a19d08-41fb-489d-905e-88c9f52a71b2"
  ],
  "tags": [
    "কুরআনিক",
    "গবেষণা",
    "দীন",
    "ইসলাম",
    "দায়বদ্ধতা",
    "হিসাব",
    "আমানত",
    "সালিহাত",
    "১:৪",
    "এম. লিয়াকত"
  ],
  "author": {
    "id": "36db4dd6-c85d-472c-9685-66488486c8b8",
    "name_bn": "এম. লিয়াকত",
    "name_en": "Md Liakat",
    "bio_bn": "পার্থিব জীবনে কর্মব্যস্ত আর আত্মিক জীবনে 'মুফলিহুন' বা সফলতার সন্ধানী। পেশাগত দায়িত্ব পালনের পাশাপাশি রাতের নীরবতায় মহান স্রষ্টার সান্নিধ্য ও প্রার্থনায় প্রশান্তি খোঁজার এক সাধারণ পথিক।",
    "bio_en": "Busy with worldly duties by day, and a seeker of ultimate success as a 'Muflihun' by night. A simple traveler who balances professional responsibilities with finding peace through prayer and closeness to the Almighty in the silence of the night.",
    "image_url": "https://res.cloudinary.com/coindyna/image/upload/v1790221446/liakat.jpg"
  },
  "category": {
    "id": "9397b0e6-f196-47a1-80bd-fdfc98f82015",
    "name_bn": "কুরআনিক",
    "name_en": "Quranic",
    "slug": "quranic",
    "description_bn": "পবিত্র কুরআনের আয়াতভিত্তিক চিন্তাশীল আলোচনা, গভীর তাদাব্বুর ও জ্ঞান অন্বেষণ।",
    "description_en": "Quranic reflections, deep contemplation, and thematic explorations.",
    "sort_order": 2,
    "is_restricted": false,
    "show_in_menu": true
  }
},
  {
  "id": "df1ed0cc-aad5-4616-84a0-a7ff66408e2b",
  "slug": "where-is-allah-why-suffering-why-islam",
  "title_bn": "আল্লাহ কোথায়, পৃথিবীতে এত কষ্ট কেন, আর ইসলাম কেন?",
  "title_en": "Where is Allah, Why is There Suffering in the World, and Why Islam? A Quranic & Rational Inquiry",
  "excerpt_bn": "ইসলাম গ্রহণের পূর্বে একজন জিজ্ঞাসুর তিনটি মৌলিক প্রশ্ন: আল্লাহ কোথায় ও তাঁকে দেখা যায় না কেন? পরম দয়ালু আল্লাহর পৃথিবীতে এত দুঃখ-কষ্ট কেন? এবং এত ধর্মের ভিড়ে ইসলাম কেন? বাহ্যিক কোনো মতবাদ নয়, সরাসরি কুরআনের নিজস্ব ভাষা, শব্দমূল ও যৌক্তিক অবৈপরীত্যের আলোকে এক গভীর অনুসন্ধান।",
  "excerpt_en": "Three foundational inquiries raised before embracing Islam: Where is Allah and why can't He be seen? Why is there suffering and injustice if Allah is all-merciful? And why choose Islam among countless religions? An exhaustive, coherent examination through the Quran’s own linguistic, root-level, and rational framework.",
  "cover_image_url": null,
  "published": true,
  "published_at": "2026-09-28T23:10:00.000Z",
  "created_at": "2026-09-28T23:10:00.000Z",
  "updated_at": "2026-09-28T23:10:00.000Z",
  "author_id": "38aa28c8-3535-4a1b-ba06-3d1e2792a9c1",
  "category_id": "9397b0e6-f196-47a1-80bd-fdfc98f82015",
  "category_ids": [
    "9397b0e6-f196-47a1-80bd-fdfc98f82015",
    "e5a19d08-41fb-489d-905e-88c9f52a71b2"
  ],
  "tags": [
    "কুরআনিক",
    "গবেষণা",
    "আল্লাহ কোথায়",
    "কষ্ট ও দুর্ভোগ",
    "কেন ইসলাম",
    "বুরহান",
    "তাদাব্বুর",
    "তাওহীদ",
    "সুন্নাতুল্লাহ",
    "আলম এম."
  ],
  "author": {
    "id": "38aa28c8-3535-4a1b-ba06-3d1e2792a9c1",
    "name_bn": "আলম এম.",
    "name_en": "Alam M",
    "bio_bn": "কুরআনের শব্দ ও সংখ্যা গভীর চিন্তার আহ্বান জানায়। আমি সেই চিহ্নগুলো অনুসরণ করি। আমি আলম, পাঠ্যের কাছে নম্র, বিশ্লেষণে কঠোর। লিখি নিজের বোধ থেকে; চূড়ান্ত জ্ঞান একমাত্র আল্লাহর কাছে।",
    "bio_en": "The Quran’s words and numbers invite deep thought. I trace those traces. I'm Alam, humble before the text, rigorous in analysis. I write from my understanding; only ALLAH knows best.",
    "image_url": "https://res.cloudinary.com/coindyna/image/upload/i_am_alam.webp"
  },
  "category": {
    "id": "9397b0e6-f196-47a1-80bd-fdfc98f82015",
    "name_bn": "কুরআনিক",
    "name_en": "Quranic",
    "slug": "quranic"
  },
  "categories": [
    {
      "id": "9397b0e6-f196-47a1-80bd-fdfc98f82015",
      "name_bn": "কুরআনিক",
      "name_en": "Quranic",
      "slug": "quranic"
    },
    {
      "id": "e5a19d08-41fb-489d-905e-88c9f52a71b2",
      "name_bn": "গবেষণা",
      "name_en": "Research",
      "slug": "research"
    }
  ]
},
  {
  "id": "9826463c-8df1-4b3b-b3b6-d3ffe50d6c60",
  "slug": "literal-translation-pitfalls-and-quranic-coherence",
  "title_bn": "আক্ষরিক অনুবাদের বিভ্রান্তি ও কুরআনের অলৌকিক অবৈপরীত্য: একটি মনস্তাত্ত্বিক ও আধ্যাত্মিক পুনর্পাঠ",
  "title_en": "The Pitfalls of Literal Translation and the Quran’s Miraculous Incoherence-Free Structure: A Psychological and Spiritual Re-reading",
  "excerpt_bn": "সূরা আত-তাওবাহর ৯:৫ আয়াতের আক্ষরিক অনুবাদের বিভ্রান্তি নিরসনে ৯:১-৪ আয়াতের মনস্তাত্ত্বিক বিশ্লেষণ, আল্লাহর হাত ও চেহারার রূপক ভাষা এবং ৪:৮২ ফিল্টারের আলোকে এক অনন্য অবৈপরীত্যহীন পুনর্পাঠ।",
  "excerpt_en": "Resolving the literalist pitfalls of Surah At-Tawbah 9:5 through a psychological re-reading of verses 9:1-4, metaphorical language (Hand & Face of Allah), and the universal coherence filter of 4:82.",
  "cover_image_url": null,
  "published": true,
  "published_at": "2026-09-28T19:10:00.000Z",
  "created_at": "2026-09-28T19:10:00.000Z",
  "updated_at": "2026-09-28T19:33:56.977Z",
  "author_id": "38aa28c8-3535-4a1b-ba06-3d1e2792a9c1",
  "category_id": "9397b0e6-f196-47a1-80bd-fdfc98f82015",
  "category_ids": [
    "9397b0e6-f196-47a1-80bd-fdfc98f82015",
    "e5a19d08-41fb-489d-905e-88c9f52a71b2"
  ],
  "tags": [
    "কুরআনিক",
    "গবেষণা",
    "আক্ষরিক অনুবাদ",
    "অবৈপরীত্য",
    "সূরা তাওবাহ",
    "৯:৫",
    "৯:১-৪",
    "৪:৮২",
    "তাওহীদ",
    "স্বাধীনতা",
    "আলম এম."
  ],
  "author": {
    "id": "38aa28c8-3535-4a1b-ba06-3d1e2792a9c1",
    "name_bn": "আলম এম.",
    "name_en": "Alam M",
    "bio_bn": "কুরআনের শব্দ ও সংখ্যা গভীর চিন্তার আহ্বান জানায়। আমি সেই চিহ্নগুলো অনুসরণ করি। আমি আলম, পাঠ্যের কাছে নম্র, বিশ্লেষণে কঠোর। লিখি নিজের বোধ থেকে; চূড়ান্ত জ্ঞান একমাত্র আল্লাহর কাছে।",
    "bio_en": "The Quran’s words and numbers invite deep thought. I trace those traces. I'm Alam, humble before the text, rigorous in analysis. I write from my understanding; only ALLAH knows best.",
    "image_url": "https://res.cloudinary.com/coindyna/image/upload/i_am_alam.webp"
  },
  "category": {
    "id": "9397b0e6-f196-47a1-80bd-fdfc98f82015",
    "name_bn": "কুরআনিক",
    "name_en": "Quranic",
    "slug": "quranic"
  },
  "categories": [
    {
      "id": "9397b0e6-f196-47a1-80bd-fdfc98f82015",
      "name_bn": "কুরআনিক",
      "name_en": "Quranic",
      "slug": "quranic"
    },
    {
      "id": "e5a19d08-41fb-489d-905e-88c9f52a71b2",
      "name_bn": "গবেষণা",
      "name_en": "Research",
      "slug": "research"
    }
  ]
},
  {
  "id": "c9e4b7a1-5f28-4893-b6d1-827364501a9f",
  "slug": "quran-preservation-or-dhikr-preservation",
  "title_bn": "কুরআন হেফাজত, না যিকর হেফাজত?",
  "title_en": "Preservation of the Quran or Preservation of Dhikr? A Reflection on Surah Al-Hijr 15:9",
  "excerpt_bn": "কুরআন সম্পর্কে প্রচলিত ধারণা হলো আল্লাহ কুরআন সংরক্ষণের প্রতিশ্রুতি দিয়েছেন। কিন্তু ১৫:৯ আয়াতে “কুরআন” নয়, এসেছে “আয-যিকর”। যিকর কি শুধুই একটি গ্রন্থ, নাকি সমগ্র মহাবিশ্ব, ফিতরাহ, কদর ও মানবসত্তার গভীরে স্থাপিত এক জীবন্ত স্মারক? সূরা হিজর ১৫:৯, ফুসসিলাত ৪১:৫৩ ও অন্যান্য আয়াতের আলোকে এক গভীর অনুসন্ধান।",
  "excerpt_en": "A widely held belief is that Allah promised to protect the Quran. But in 15:9, the word used is not 'Quran', but 'Adh-Dhikr'. Is Dhikr merely a book, or an all-encompassing reality spanning the cosmos, human fitrah, divine qadar, and living remembrance? An in-depth inquiry into 15:9, 41:53, and the cosmic expanse of divine guidance.",
  "cover_image_url": null,
  "published": true,
  "published_at": "2026-09-28T13:40:00.000Z",
  "created_at": "2026-09-28T13:40:00.000Z",
  "updated_at": "2026-09-28T13:40:00.000Z",
  "author_id": "36db4dd6-c85d-472c-9685-66488486c8b8",
  "category_id": "9397b0e6-f196-47a1-80bd-fdfc98f82015",
  "category_ids": [
    "9397b0e6-f196-47a1-80bd-fdfc98f82015",
    "e5a19d08-41fb-489d-905e-88c9f52a71b2"
  ],
  "tags": [
    "কুরআনিক",
    "গবেষণা",
    "যিকর",
    "কুরআন",
    "হেফাজত",
    "কদর",
    "ফিতরাহ",
    "সুন্নাতুল্লাহ",
    "১৫:৯",
    "এম. লিয়াকত"
  ],
  "author": {
    "id": "36db4dd6-c85d-472c-9685-66488486c8b8",
    "name_bn": "এম. লিয়াকত",
    "name_en": "Md Liakat",
    "bio_bn": "পার্থিব জীবনে কর্মব্যস্ত আর আত্মিক জীবনে 'মুফলিহুন' বা সফলতার সন্ধানী। পেশাগত দায়িত্ব পালনের পাশাপাশি রাতের নীরবতায় মহান স্রষ্টার সান্নিধ্য ও প্রার্থনায় প্রশান্তি খোঁজার এক সাধারণ পথিক।",
    "bio_en": "Busy with worldly duties by day, and a seeker of ultimate success as a 'Muflihun' by night. A simple traveler who balances professional responsibilities with finding peace through prayer and closeness to the Almighty in the silence of the night.",
    "image_url": "https://res.cloudinary.com/coindyna/image/upload/v1790221446/liakat.jpg"
  },
  "category": {
    "id": "9397b0e6-f196-47a1-80bd-fdfc98f82015",
    "name_bn": "কুরআনিক",
    "name_en": "Quranic",
    "slug": "quranic",
    "description_bn": "পবিত্র কুরআনের আয়াতভিত্তিক চিন্তাশীল আলোচনা, গভীর তাদাব্বুর ও জ্ঞান অন্বেষণ।",
    "description_en": "Quranic reflections, deep contemplation, and thematic explorations.",
    "sort_order": 2,
    "is_restricted": false,
    "show_in_menu": true
  }
},
  {
  "id": "7f1e9482-1c4b-4b36-9b12-9c37de8a9042",
  "slug": "does-wa-mean-two-distinct-entities",
  "title_bn": "‘ওয়া’ মানেই কি দুটি স্বতন্ত্র সত্তা? — কুরআনের ভাষায় وَ (ওয়া)-এর অর্থ ও “আল্লাহ ও তাঁর রাসূল”, “আল্লাহ ও তাঁর মালাইকা” প্রসঙ্গ",
  "title_en": "Does 'Wa' Imply Two Independent Entities? — Semantic Conjunction vs Ontological Independence in the Quranic Discourse",
  "excerpt_bn": "আরবি অব্যয় وَ (ওয়া) কেবল দুটি পদকে সংযুক্ত করে, তাদের সত্তাগত স্বাধীনতা বা দ্বৈত কর্তৃত্ব প্রমাণ করে না। ৪:৫৯, ৬৪:১২, ৩৩:৫৬ এবং ৩৩:৪৩ আয়াতের আলোকে “আল্লাহ ও তাঁর রাসূল” এবং “আল্লাহ ও তাঁর মালাইকা” বাক্যাংশের এক গভীর ভাষাতাত্ত্বিক ও তাত্ত্বিক ব্যবচ্ছেদ।",
  "excerpt_en": "The Arabic conjunction 'wa' connects syntactic elements without inherently declaring ontological independence or parallel authority. An analytical inquiry into 'Allah and His Messenger' and 'Allah and His Malaikah' across Surahs 4:59, 64:12, 33:56, and 33:43.",
  "cover_image_url": null,
  "published": true,
  "published_at": "2026-09-28T11:20:00.000Z",
  "created_at": "2026-09-28T11:20:00.000Z",
  "updated_at": "2026-09-28T11:20:00.000Z",
  "author_id": "38aa28c8-3535-4a1b-ba06-3d1e2792a9c1",
  "category_id": "9397b0e6-f196-47a1-80bd-fdfc98f82015",
  "category_ids": [
    "9397b0e6-f196-47a1-80bd-fdfc98f82015",
    "e5a19d08-41fb-489d-905e-88c9f52a71b2"
  ],
  "tags": [
    "কুরআনিক",
    "গবেষণা",
    "ভাষাতত্ত্ব ও শব্দমূল",
    "ওয়া অব্যয়",
    "আল্লাহ ও তাঁর রাসূল",
    "আল্লাহ ও তাঁর মালাইকা",
    "৪:৫৯",
    "৩৩:৫৬",
    "৬৪:১২",
    "আলম এম."
  ],
  "author": {
    "id": "38aa28c8-3535-4a1b-ba06-3d1e2792a9c1",
    "name_bn": "আলম এম.",
    "name_en": "Alam M",
    "bio_bn": "কুরআনের শব্দ ও সংখ্যা গভীর চিন্তার আহ্বান জানায়। আমি সেই চিহ্নগুলো পর্যবেক্ষণ করি, হিসাব মেলাই, আর বিস্ময়ে নীরব হই।",
    "bio_en": "The words and numbers of the Quran invite deep thought. I follow those signs, compute the patterns, and marvel in silence.",
    "image_url": "https://res.cloudinary.com/coindyna/image/upload/v1790221447/alam.jpg"
  },
  "category": {
    "id": "9397b0e6-f196-47a1-80bd-fdfc98f82015",
    "name_bn": "কুরআনিক",
    "name_en": "Quranic",
    "slug": "quranic",
    "is_restricted": false
  }
},
  {
  "id": "e937a085-9a37-4b37-9e37-da7ab37e9037",
  "slug": "an-nasi-quran-9-37-lexical-research",
  "title_bn": "'নাসি' (ٱلنَّسِيٓءُ) ও ৯:৩৭ এর স্বরূপ: ৩৩টি পদের ব্যুৎপত্তি, শব্দমূল ও পারমুটেশনভিত্তিক গবেষণা",
  "title_en": "An-Nasi' (Surah At-Tawbah 9:37): 33-Word Root Lexical Breakdown and Permutation-Based Research",
  "excerpt_bn": "সূরা আত-তাওবাহর ৩৭ নম্বর আয়াতে উল্লিখিত 'নাসি' (ٱلنَّسِيٓءُ) কেন কুফরির বৃদ্ধি? ৩৩টি শব্দের মূল ধাতু (Roots), পুঙ্খানুপুঙ্খ শব্দার্থ, তিন ভিন্ন পারমুটেশনভিত্তিক অনুবাদ এবং জাহেলি ক্যালেন্ডার সংস্কারের তাত্ত্বিক ও পদ্ধতিগত বিশ্লেষণ।",
  "excerpt_en": "Why is 'An-Nasi'' (9:37) declared an increase in disbelief? A rigorous root-word breakdown of all 33 words, permutation translations, and a structural analysis of calendar manipulation versus divine cosmic order.",
  "cover_image_url": null,
  "published": true,
  "published_at": "2026-09-27T19:30:00.000Z",
  "created_at": "2026-09-27T19:30:00.000Z",
  "updated_at": "2026-09-27T19:30:00.000Z",
  "author_id": "38aa28c8-3535-4a1b-ba06-3d1e2792a9c1",
  "category_id": "9397b0e6-f196-47a1-80bd-fdfc98f82015",
  "category_ids": [
    "9397b0e6-f196-47a1-80bd-fdfc98f82015",
    "e5a19d08-41fb-489d-905e-88c9f52a71b2"
  ],
  "tags": [
    "কুরআনিক",
    "গবেষণা",
    "নাসি",
    "সূরা আত-তাওবাহ",
    "আয়াত ৯:৩৭",
    "শব্দার্থ ও শব্দমূল",
    "পারমুটেশন",
    "আলম এম."
  ],
  "author": {
    "id": "38aa28c8-3535-4a1b-ba06-3d1e2792a9c1",
    "name_bn": "আলম এম.",
    "name_en": "Alam M",
    "bio_bn": "কুরআনের শব্দ ও সংখ্যা গভীর চিন্তার আহ্বান জানায়। আমি সেই চিহ্নগুলো পর্যবেক্ষণ করি, হিসাব মেলাই, আর বিস্ময়ে নীরব হই।",
    "bio_en": "The words and numbers of the Quran invite deep thought. I follow those signs, compute the patterns, and marvel in silence.",
    "image_url": "https://res.cloudinary.com/coindyna/image/upload/v1790221447/alam.jpg"
  },
  "category": {
    "id": "9397b0e6-f196-47a1-80bd-fdfc98f82015",
    "name_bn": "কুরআনিক",
    "name_en": "Quranic",
    "slug": "quranic",
    "is_restricted": false
  }
},
  {
    "id": "130fccad-394b-4817-b46c-dddc768d50ce",
    "slug": "why-only-obey-quran",
    "title_bn": "কেন শুধুই কুরআন মানতে হবে? — ঐশী মানদণ্ড বনাম মানবীয় অনুপ্রবেশ",
    "title_en": "Why Must We Obey the Quran Alone? — Divine Criterion vs Human Infiltration",
    "excerpt_bn": "আল্লাহ যখন দ্বীনকে পূর্ণাঙ্গ এবং কিতাবকে বিশদ ব্যাখ্যাকৃত ও স্বয়ংসম্পূর্ণ ঘোষণা করেছেন, তখন কি অন্য কোনো মানবীয় বয়ান বা সমান্তরাল পথপ্রদর্শকের মুখাপেক্ষী হওয়ার অবকাশ থাকে? সূরা বাকারা, আম্বিয়া, মুমিনূন, কাসাস, ক্বাফ ও হূদের অকাট্য দলিলের আলোকে এক গভীর তাত্ত্বিক পাঠ।",
    "excerpt_en": "When Allah has decreed the religion complete and His Scripture fully detailed, self-explanatory, and free of doubt, can there be any need for parallel human texts? An in-depth scriptural inquiry analyzing Surahs Al-Baqarah, Al-Anbiya, Al-Mu'minun, Al-Qasas, Qaf, and Hud.",
    "cover_image_url": null,
    "published": true,
    "published_at": "2026-08-28T14:30:20.980Z",
    "created_at": "2026-08-26T13:48:31.642Z",
    "updated_at": "2026-09-27T12:42:10.625Z",
    "author_id": "38aa28c8-3535-4a1b-ba06-3d1e2792a9c1",
    "category_id": "9397b0e6-f196-47a1-80bd-fdfc98f82015",
    "tags": [
      "কুরআন",
      "হাদিস",
      "হিদায়াত",
      "তাদাব্বুর",
      "ইসলাম",
      "শরীয়াহ",
      "ঐশী কিতাব",
      "Quran Alone"
    ],
    "author": {
      "id": "38aa28c8-3535-4a1b-ba06-3d1e2792a9c1",
      "name_bn": "আলম এম.",
      "name_en": "Alam M",
      "bio_bn": "কুরআনের শব্দ ও সংখ্যা গভীর চিন্তার আহ্বান জানায়। আমি সেই চিহ্নগুলো অনুসরণ করি। আমি আলম, পাঠ্যের কাছে নম্র, বিশ্লেষণে কঠোর। লিখি নিজের বোধ থেকে; চূড়ান্ত জ্ঞান একমাত্র আল্লাহর কাছে।",
      "bio_en": "The Quran’s words and numbers invite deep thought. I trace those traces. I'm Alam, humble before the text, rigorous in analysis. I write from my understanding; only ALLAH knows best.",
      "image_url": "https://res.cloudinary.com/coindyna/image/upload/i_am_alam.webp"
    },
    "category": {
      "id": "9397b0e6-f196-47a1-80bd-fdfc98f82015",
      "name_bn": "কুরআনিক",
      "name_en": "Quranic",
      "slug": "quranic",
      "description_bn": "পবিত্র কুরআনের আয়াতভিত্তিক চিন্তাশীল আলোচনা, গভীর তাদাব্বুর ও জ্ঞান অন্বেষণ।",
      "description_en": "Quranic reflections, deep contemplation, and thematic explorations.",
      "sort_order": 2,
      "is_restricted": false,
      "show_in_menu": true
    }
  },
  {
    "id": "e6f7c8d9-1234-4567-89ab-cdef01234567",
    "slug": "surah-al-kawthar-abundance-endowments-development",
    "title_bn": "সূরা আল-কাউসার: প্রাচুর্য, প্রাপ্তি ও তার বিকাশ",
    "title_en": "Surah Al-Kawthar: Abundance, Endowments, and Their Development",
    "excerpt_bn": "সূরা আল-কাউসারের ৩টি আয়াত কেবল সংক্ষিপ্ত একটি সূরা নয়, বরং প্রাপ্তি শনাক্তকরণ ও মানব সক্ষমতার বিকাশের এক গভীর কসমিক নকশা। কাউসার (الكوثر), সালাত (الصلاة), নাহর (وانحر), শানী (شانئ) ও আবতার (الأবتر)—শব্দমূলের ভাষাতাত্ত্বিক বিশ্লেষণ ও জীবনমুখী প্রয়োগ। আলম এম.-এর এক অনুসন্ধানী পাঠ।",
    "excerpt_en": "Surah Al-Kawthar’s three concise verses offer a profound framework of divine endowment, purposeful action, and human development. A root-level linguistic study of Al-Kawthar, Salat, Nahar, Shani, and Al-Abtar by Alam M, deconstructing conventional limits.",
    "cover_image_url": null,
    "published": true,
    "published_at": "2026-09-27T06:16:39.529Z",
    "created_at": "2026-09-27T06:16:39.529Z",
    "updated_at": "2026-09-27T06:16:39.529Z",
    "author_id": "38aa28c8-3535-4a1b-ba06-3d1e2792a9c1",
    "category_id": "9397b0e6-f196-47a1-80bd-fdfc98f82015",
    "tags": [
      "কুরআনিক",
      "গবেষণা",
      "সূরা আল-কাউসার",
      "কাউসার",
      "সালাত",
      "নাহর",
      "আবতার",
      "ভাষাতত্ত্ব",
      "আলম এম."
    ],
    "author": {
      "id": "38aa28c8-3535-4a1b-ba06-3d1e2792a9c1",
      "name_bn": "আলম এম.",
      "name_en": "Alam M",
      "bio_bn": "কুরআনের শব্দ ও সংখ্যা গভীর চিন্তার আহ্বান জানায়। আমি সেই চিহ্নগুলো অনুসরণ করি। আমি আলম, পাঠ্যের কাছে নম্র, বিশ্লেষণে কঠোর। লিখি নিজের বোধ থেকে; চূড়ান্ত জ্ঞান একমাত্র আল্লাহর কাছে।",
      "bio_en": "The Quran’s words and numbers invite deep thought. I trace those traces. I'm Alam, humble before the text, rigorous in analysis. I write from my understanding; only ALLAH knows best.",
      "image_url": "https://res.cloudinary.com/coindyna/image/upload/i_am_alam.webp"
    },
    "category": {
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
    "categories": [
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
        "id": "e5a19d08-41fb-489d-905e-88c9f52a71b2",
        "name_bn": "গবেষণা",
        "name_en": "Research",
        "slug": "research",
        "description_bn": "পবিত্র কুরআনের মূল শব্দতত্ত্ব, কসমিক ওওএস ফ্রেমওয়ার্ক এবং ৪:৮২ ফিল্টারের আলোকে মৌলিক গবেষণা ও বিশ্লেষণ।",
        "description_en": "Root-level linguistic, systemic, and philosophical Quranic research by Alam M.",
        "sort_order": 4,
        "is_restricted": false,
        "show_in_menu": true
      }
    ],
    "category_ids": [
      "9397b0e6-f196-47a1-80bd-fdfc98f82015",
      "e5a19d08-41fb-489d-905e-88c9f52a71b2"
    ]
  },
{
    "id": "d8b54150-8a67-4ec9-b4f5-901234567ef5",
    "slug": "circumcision-and-the-quran-creation-structure-divine-permission",
    "title_bn": "খতনা ও কুরআন: সৃষ্টি, গঠন এবং আল্লাহর অনুমতির আলোকে একটি পাঠ",
    "title_en": "Circumcision and the Quran: A Reading in Light of Creation, Structure, and Divine Permission",
    "excerpt_bn": "খতনা বা খিতান কি কুরআনিক বিধান নাকি সামাজিক-সাংস্কৃতিক প্রথা? আহসান ও তাকওয়ীম (৯৫:৪), খালক ও হুসন (৩২:৭), সুরত ও তাদীল (৪০:৬৪, ৮২:৭-৮), সৃষ্টি পরিবর্তন (৪:১১৯) এবং দ্বীনের বিধানে আল্লাহর অনুমতি (৪২:২১)—কুরআনের অকাট্য আয়াতসমূহের গভীর ভাষাতাত্ত্বিক ও পদ্ধতিগত বিশ্লেষণ। আলম এম.-এর এক তাত্ত্বিক পাঠ।",
    "excerpt_en": "Is circumcision (Khitan) a divine Quranic injunction or a cultural-historical custom? A deep linguistic and theological inquiry by Alam M analyzing Ahsan Taqwim (95:4), Khalq (32:7), Surah (40:64), Taswiyah & 'Adl (82:7-8), alteration of creation (4:119), and divine legislative authority (42:21).",
    "cover_image_url": null,
    "published": true,
    "published_at": "2026-09-27T05:29:58.019Z",
    "created_at": "2026-09-27T05:29:58.019Z",
    "updated_at": "2026-09-27T05:29:58.019Z",
    "author_id": "38aa28c8-3535-4a1b-ba06-3d1e2792a9c1",
    "category_id": "e5a19d08-41fb-489d-905e-88c9f52a71b2",
    "category_ids": [
      "e5a19d08-41fb-489d-905e-88c9f52a71b2",
      "9397b0e6-f196-47a1-80bd-fdfc98f82015"
    ],
    "tags": [
      "কুরআনিক",
      "গবেষণা",
      "খতনা",
      "খিতান",
      "সৃষ্টির গঠন",
      "আহসানি তাকওয়ীম",
      "আল্লাহর অনুমতি",
      "ভাষাতত্ত্ব",
      "আলম এম."
    ],
    "author": {
      "id": "38aa28c8-3535-4a1b-ba06-3d1e2792a9c1",
      "name_bn": "আলম এম.",
      "name_en": "Alam M",
      "bio_bn": "কুরআনের শব্দ ও সংখ্যা গভীর চিন্তার আহ্বান জানায়। আমি সেই চিহ্নগুলো অনুসরণ করি। আমি আলম, পাঠ্যের কাছে নম্র, বিশ্লেষণে কঠোর। লিখি নিজের বোধ থেকে; চূড়ান্ত জ্ঞান একমাত্র আল্লাহর কাছে।",
      "bio_en": "The Quran’s words and numbers invite deep thought. I trace those traces. I'm Alam, humble before the text, rigorous in analysis. I write from my understanding; only ALLAH knows best.",
      "image_url": "https://res.cloudinary.com/coindyna/image/upload/i_am_alam.webp"
    },
    "category": {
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
    "categories": [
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
        "id": "9397b0e6-f196-47a1-80bd-fdfc98f82015",
        "name_bn": "কুরআনিক",
        "name_en": "quranic",
        "slug": "quranic",
        "description_bn": "পবিত্র কুরআনের আয়াতভিত্তিক সরাসরি বিশ্লেষণ ও তাদাব্বুর।",
        "description_en": "Direct verse-by-verse Quranic study and reflection.",
        "sort_order": 1,
        "is_restricted": false,
        "show_in_menu": true
      }
    ]
  },
{
    "id": "c7a45140-9e57-4db8-a4f3-901234567de4",
    "slug": "surah-nisa-101-103-salat-qasr-sajdah-linguistic-perspective",
    "title_bn": "সূরা নিসা ১০১–১০৩: সালাত, কসর ও সিজদার প্রচলিত পাঠের বাইরে একটি ভাষাতাত্ত্বিক পাঠ",
    "title_en": "Surah An-Nisa 101–103: A Linguistic Inquiry Beyond the Conventional Reading of Salat, Qasr, and Sajdah",
    "excerpt_bn": "সূরা নিসার ১০১ থেকে ১০৩ নম্বর আয়াতে সফর, সালাত কসর, যুদ্ধাবস্থার সালাত ও সিজদা—এগুলো কি কেবল খণ্ডকালীন শারীরিক আচার ও যুদ্ধক্ষেত্রের দৃশ্য, নাকি বহুমাত্রিক বুদ্ধিবৃত্তিক ও আদর্শিক সংযোগের এক শাশ্বত রূপরেখা? আলম এম.-এর এক গভীর ভাষাতাত্ত্বিক বিশ্লেষণ।",
    "excerpt_en": "A profound linguistic inquiry by Alam M analyzing Surah An-Nisa 101–103, exploring whether Salat, Qasr, Aslihah, and Sajdah represent mere temporary physical combat rituals or an invariant framework for intellectual and systemic connection.",
    "cover_image_url": null,
    "published": true,
    "published_at": "2026-09-27T02:07:44.828Z",
    "created_at": "2026-09-27T02:07:44.828Z",
    "updated_at": "2026-09-27T02:07:44.828Z",
    "author_id": "38aa28c8-3535-4a1b-ba06-3d1e2792a9c1",
    "category_id": "e5a19d08-41fb-489d-905e-88c9f52a71b2",
    "category_ids": [
      "e5a19d08-41fb-489d-905e-88c9f52a71b2",
      "9397b0e6-f196-47a1-80bd-fdfc98f82015"
    ],
    "tags": [
      "কুরআনিক",
      "গবেষণা",
      "সূরা নিসা",
      "সালাত",
      "কসর",
      "সিজদা",
      "মালাইকা",
      "শব্দতত্ত্ব",
      "আলম এম."
    ],
    "author": {
      "id": "38aa28c8-3535-4a1b-ba06-3d1e2792a9c1",
      "name_bn": "আলম এম.",
      "name_en": "Alam M",
      "bio_bn": "কুরআনের শব্দ ও সংখ্যা গভীর চিন্তার আহ্বান জানায়। আমি সেই চিহ্নগুলো অনুসরণ করি। আমি আলম, পাঠ্যের কাছে নম্র, বিশ্লেষণে কঠোর। লিখি নিজের বোধ থেকে; চূড়ান্ত জ্ঞান একমাত্র আল্লাহর কাছে।",
      "bio_en": "The Quran’s words and numbers invite deep thought. I trace those traces. I'm Alam, humble before the text, rigorous in analysis. I write from my understanding; only ALLAH knows best.",
      "image_url": "https://res.cloudinary.com/coindyna/image/upload/i_am_alam.webp"
    },
    "category": {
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
    "categories": [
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
        "id": "9397b0e6-f196-47a1-80bd-fdfc98f82015",
        "name_bn": "কুরআনিক",
        "name_en": "quranic",
        "slug": "quranic",
        "description_bn": "পবিত্র কুরআনের আয়াতভিত্তিক সরাসরি বিশ্লেষণ ও তাদাব্বুর।",
        "description_en": "Direct verse-by-verse Quranic study and reflection.",
        "sort_order": 1,
        "is_restricted": false,
        "show_in_menu": true
      }
    ]
  },
{
    "id": "b9c45130-8d46-4cb7-93e2-890123456cd3",
    "slug": "for-allah-pleasure-and-wrath-what-is-lost-in-translation",
    "title_bn": "আল্লাহর জন্য, আল্লাহর সন্তুষ্টি, আল্লাহর রাগ: অনুবাদের আড়ালে কী হারিয়ে যায়?",
    "title_en": "For Allah, Allah's Pleasure, and Allah's Wrath: What is Lost Behind the Translations?",
    "excerpt_bn": "কুরআনের প্রচলিত অনুবাদে ‘আল্লাহর জন্য’, ‘আল্লাহর সন্তুষ্টি’ কিংবা ‘আল্লাহর রাগ’ পড়তে গিয়ে কি আমরা আল্লাহকে মানুষের মতো আবেগপ্রবণ ও মুখাপেক্ষী সত্তা ভেবে ভুল করি? ‘আল-গণিয়্য’, ‘রিদওয়ান’, ‘গাদাব’ ও ‘লিল্লাহ’-এর গভীর কুরআনিক শব্দতাত্ত্বিক পাঠ।",
    "excerpt_en": "Do conventional translations of 'For Allah', 'Allah's pleasure', or 'Allah's anger' mistakenly anthropomorphize the Divine as emotionally needy? A profound linguistic inquiry by Alam M analyzing Al-Ghaniyy, Ridwan, Ghadab, and Lillahi.",
    "cover_image_url": null,
    "published": true,
    "published_at": "2026-09-26T17:08:57.127Z",
    "created_at": "2026-09-26T17:08:57.127Z",
    "updated_at": "2026-09-26T17:08:57.127Z",
    "author_id": "38aa28c8-3535-4a1b-ba06-3d1e2792a9c1",
    "category_id": "e5a19d08-41fb-489d-905e-88c9f52a71b2",
    "category_ids": [
      "e5a19d08-41fb-489d-905e-88c9f52a71b2",
      "9397b0e6-f196-47a1-80bd-fdfc98f82015"
    ],
    "tags": [
      "কুরআনিক",
      "গবেষণা",
      "শব্দতত্ত্ব",
      "আল-গণিয়্য",
      "রিদওয়ান",
      "গাদাব",
      "অনুবাদ সংকট",
      "আলম এম."
    ],
    "author": {
      "id": "38aa28c8-3535-4a1b-ba06-3d1e2792a9c1",
      "name_bn": "আলম এম.",
      "name_en": "Alam M",
      "bio_bn": "কুরআনের শব্দ ও সংখ্যা গভীর চিন্তার আহ্বান জানায়। আমি সেই চিহ্নগুলো অনুসরণ করি। আমি আলম, পাঠ্যের কাছে নম্র, বিশ্লেষণে কঠোর। লিখি নিজের বোধ থেকে; চূড়ান্ত জ্ঞান একমাত্র আল্লাহর কাছে।",
      "bio_en": "The Quran’s words and numbers invite deep thought. I trace those traces. I'm Alam, humble before the text, rigorous in analysis. I write from my understanding; only ALLAH knows best.",
      "image_url": "https://res.cloudinary.com/coindyna/image/upload/i_am_alam.webp"
    },
    "category": {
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
    "categories": [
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
        "id": "9397b0e6-f196-47a1-80bd-fdfc98f82015",
        "name_bn": "কুরআনিক",
        "name_en": "quranic",
        "slug": "quranic",
        "description_bn": "পবিত্র কুরআনের আয়াতভিত্তিক সরাসরি বিশ্লেষণ ও তাদাব্বুর।",
        "description_en": "Direct verse-by-verse Quranic study and reflection.",
        "sort_order": 1,
        "is_restricted": false,
        "show_in_menu": true
      }
    ]
  },
{
    "id": "f2b84120-7a35-4cb6-92d1-789012345bc2",
    "slug": "slavery-war-captives-and-human-dignity-quranic-perspective",
    "title_bn": "কুরআনের আলোকে দাসত্ব, যুদ্ধবন্দী ও মানবমর্যাদা",
    "title_en": "Slavery, War Captives, and Human Dignity in Light of the Quran",
    "excerpt_bn": "ইসলামের নামে দাসত্ব, যুদ্ধবন্দী নারী ও যৌনদাসত্বের বৈধতা নিয়ে যে প্রশ্নগুলো ওঠে—কুরআনের নিজস্ব ভাষা, সূরা মুহাম্মদ ৪৭:৪-এর বিধান, মানবমর্যাদা (১৭:৭০) এবং ৪:৮২ ফিল্টারের সামগ্রিক সামঞ্জস্যের আলোকে আলম এম.-এর এক গভীর গবেষণা।",
    "excerpt_en": "A comprehensive linguistic and contextual Quranic research by Alam M on slavery, war captives, and human dignity, analyzing Surah Muhammad 47:4, human inviolability in 17:70, and the systematic coherence of the Quran.",
    "cover_image_url": null,
    "published": true,
    "published_at": "2026-09-26T16:53:55.089Z",
    "created_at": "2026-09-26T16:53:55.089Z",
    "updated_at": "2026-09-26T16:53:55.089Z",
    "author_id": "38aa28c8-3535-4a1b-ba06-3d1e2792a9c1",
    "category_id": "e5a19d08-41fb-489d-905e-88c9f52a71b2",
    "category_ids": [
      "e5a19d08-41fb-489d-905e-88c9f52a71b2",
      "9397b0e6-f196-47a1-80bd-fdfc98f82015"
    ],
    "tags": [
      "কুরআনিক",
      "গবেষণা",
      "দাসত্ব",
      "যুদ্ধবন্দী",
      "মানবমর্যাদা",
      "সূরা মুহাম্মদ ৪৭:৪",
      "শব্দতত্ত্ব",
      "আলম এম."
    ],
    "author": {
      "id": "38aa28c8-3535-4a1b-ba06-3d1e2792a9c1",
      "name_bn": "আলম এম.",
      "name_en": "Alam M",
      "bio_bn": "কুরআনের শব্দ ও সংখ্যা গভীর চিন্তার আহ্বান জানায়। আমি সেই চিহ্নগুলো অনুসরণ করি। আমি আলম, পাঠ্যের কাছে নম্র, বিশ্লেষণে কঠোর। লিখি নিজের বোধ থেকে; চূড়ান্ত জ্ঞান একমাত্র আল্লাহর কাছে।",
      "bio_en": "The Quran’s words and numbers invite deep thought. I trace those traces. I'm Alam, humble before the text, rigorous in analysis. I write from my understanding; only ALLAH knows best.",
      "image_url": "https://res.cloudinary.com/coindyna/image/upload/i_am_alam.webp"
    },
    "category": {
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
    "categories": [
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
        "id": "9397b0e6-f196-47a1-80bd-fdfc98f82015",
        "name_bn": "কুরআনিক",
        "name_en": "quranic",
        "slug": "quranic",
        "description_bn": "পবিত্র কুরআনের আয়াতভিত্তিক সরাসরি বিশ্লেষণ ও তাদাব্বুর।",
        "description_en": "Direct verse-by-verse Quranic study and reflection.",
        "sort_order": 1,
        "is_restricted": false,
        "show_in_menu": true
      }
    ]
  },
{
    "id": "e8a93140-5c62-4f87-99d0-67890abcdef1",
    "slug": "quran-kitab-arabi-linguistic-analysis-beyond-conventional-views",
    "title_bn": "কুরআন, কিতাব ও ‘আরবি’: প্রচলিত ধারণার বাইরে কুরআনিক শব্দতত্ত্বের আলোকে এক গভীর অনুসন্ধান",
    "title_en": "Quran, Kitab, and 'Arabi': A Deep Inquiry Beyond Conventional Views in Light of Quranic Lexicology",
    "excerpt_bn": "কুরআন কি কেবল ১১৪ সূরার বাঁধাই করা একটি প্রাচীন আরবি বই, নাকি মানুষের অন্তর্জাগতিক চেতনা ও প্রতিটি জাতির বোধগম্য ভাষায় প্রকাশিত এক জীবন্ত নির্দেশিকা? সূরা ইউসুফ, নাহল, কিয়ামাহ ও ইব্রাহীমের আলোকে ‘আরবি’, ‘আ‘জামী’, ‘কিতাব’ ও ‘কুরআন’-এর ভাষাতাত্ত্বিক গবেষণা।",
    "excerpt_en": "Is the Quran merely a bound historical Arabic book of 114 surahs, or an active manifestation of internal human consciousness and lucid guidance in every people's tongue? A linguistic and theological study by Alam M analyzing 'Arabi', 'A'jami', 'Kitab', and 'Quran'.",
    "cover_image_url": null,
    "published": true,
    "published_at": "2026-09-26T15:57:39.636Z",
    "created_at": "2026-09-26T15:57:39.636Z",
    "updated_at": "2026-09-26T15:57:39.636Z",
    "author_id": "38aa28c8-3535-4a1b-ba06-3d1e2792a9c1",
    "category_id": "e5a19d08-41fb-489d-905e-88c9f52a71b2",
    "category_ids": [
      "e5a19d08-41fb-489d-905e-88c9f52a71b2",
      "9397b0e6-f196-47a1-80bd-fdfc98f82015"
    ],
    "tags": [
      "কুরআনিক",
      "গবেষণা",
      "আরবি শব্দতত্ত্ব",
      "কিতাবুল মুবীন",
      "আ‘জামী",
      "উম্মুল কিতাব",
      "তাদাব্বুর",
      "আলম এম."
    ],
    "author": {
      "id": "38aa28c8-3535-4a1b-ba06-3d1e2792a9c1",
      "name_bn": "আলম এম.",
      "name_en": "Alam M",
      "bio_bn": "কুরআনের শব্দ ও সংখ্যা গভীর চিন্তার আহ্বান জানায়। আমি সেই চিহ্নগুলো অনুসরণ করি। আমি আলম, পাঠ্যের কাছে নম্র, বিশ্লেষণে কঠোর। লিখি নিজের বোধ থেকে; চূড়ান্ত জ্ঞান একমাত্র আল্লাহর কাছে।",
      "bio_en": "The Quran’s words and numbers invite deep thought. I trace those traces. I'm Alam, humble before the text, rigorous in analysis. I write from my understanding; only ALLAH knows best.",
      "image_url": "https://res.cloudinary.com/coindyna/image/upload/i_am_alam.webp"
    },
    "category": {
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
    "categories": [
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
        "id": "9397b0e6-f196-47a1-80bd-fdfc98f82015",
        "name_bn": "কুরআনিক",
        "name_en": "quranic",
        "slug": "quranic",
        "description_bn": "পবিত্র কুরআনের আয়াতভিত্তিক সরাসরি বিশ্লেষণ ও তাদাব্বুর।",
        "description_en": "Direct verse-by-verse Quranic study and reflection.",
        "sort_order": 1,
        "is_restricted": false,
        "show_in_menu": true
      }
    ]
  },
{
    "id": "a7f92034-4b51-4e76-88c9-56789abcdef0",
    "slug": "quranic-language-external-reality-or-inner-mirror",
    "title_bn": "কুরআনের ভাষা: বাহ্যিক বাস্তবতা, নাকি অন্তর্জজগতেরও এক আয়না?",
    "title_en": "The Language of the Quran: External Reality or a Mirror of the Inner Realm?",
    "excerpt_bn": "কুরআনের শব্দাবলি কি শুধুই বাহ্যিক ভৌত জগতের বিবরণ, নাকি মানুষের আত্মিক ও মনস্তাত্ত্বিক অন্তর্জজগতেরও এক গভীর আয়না? খালাকা বনাম জা‘আলা, নৈকট্য, ফাসাদ, গায়েব ও তাদাব্বুরের কুরআনিক ভাষাতাত্ত্বিক অনুসন্ধান।",
    "excerpt_en": "A profound linguistic inquiry by Alam M exploring whether Quranic expressions describe physical external realities or reflect the inner psychological landscape—analyzing Khalaqa vs Ja'ala, Divine proximity, fasad, ghayb, and tadabbur.",
    "cover_image_url": null,
    "published": true,
    "published_at": "2026-09-26T15:40:06.917Z",
    "created_at": "2026-09-26T15:40:06.917Z",
    "updated_at": "2026-09-26T15:40:06.917Z",
    "author_id": "38aa28c8-3535-4a1b-ba06-3d1e2792a9c1",
    "category_id": "e5a19d08-41fb-489d-905e-88c9f52a71b2",
    "category_ids": [
      "e5a19d08-41fb-489d-905e-88c9f52a71b2",
      "9397b0e6-f196-47a1-80bd-fdfc98f82015"
    ],
    "tags": [
      "কুরআনিক",
      "গবেষণা",
      "কুরআনের ভাষা",
      "খলক ও জাল",
      "নৈকট্য",
      "গায়েব",
      "তাদাব্বুর",
      "আলম এম."
    ],
    "author": {
      "id": "38aa28c8-3535-4a1b-ba06-3d1e2792a9c1",
      "name_bn": "আলম এম.",
      "name_en": "Alam M",
      "bio_bn": "কুরআনের শব্দ ও সংখ্যা গভীর চিন্তার আহ্বান জানায়। আমি সেই চিহ্নগুলো অনুসরণ করি। আমি আলম, পাঠ্যের কাছে নম্র, বিশ্লেষণে কঠোর। লিখি নিজের বোধ থেকে; চূড়ান্ত জ্ঞান একমাত্র আল্লাহর কাছে।",
      "bio_en": "The Quran’s words and numbers invite deep thought. I trace those traces. I'm Alam, humble before the text, rigorous in analysis. I write from my understanding; only ALLAH knows best.",
      "image_url": "https://res.cloudinary.com/coindyna/image/upload/i_am_alam.webp"
    },
    "category": {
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
    "categories": [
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
        "id": "9397b0e6-f196-47a1-80bd-fdfc98f82015",
        "name_bn": "কুরআনিক",
        "name_en": "quranic",
        "slug": "quranic",
        "description_bn": "পবিত্র কুরআনের আয়াতভিত্তিক সরাসরি বিশ্লেষণ ও তাদাব্বুর।",
        "description_en": "Direct verse-by-verse Quranic study and reflection.",
        "sort_order": 1,
        "is_restricted": false,
        "show_in_menu": true
      }
    ]
  },
{
    "id": "b8c54120-7f28-4da6-9f43-123456789abc",
    "slug": "is-maidah-merely-a-dining-table-quran-5-112-114",
    "title_bn": "মাইদা কি শুধু খাবারের দস্তরখান? সূরা আল-মায়িদা ৫:১১২–১১৪-এর আলোকে বিশ্লেষণ",
    "title_en": "Is Ma'idah Merely a Dining Table? A Quranic Linguistic Analysis of 5:112–114",
    "excerpt_bn": "কুরআনে বর্ণিত ঈসা (আ.)-এর হাওয়ারিয়্যুনদের আসমান থেকে ‘মাইদা’ নাযিলের আবেদন—এটি কি কেবল নিছক খাবারের দস্তরখান, নাকি খাদ্য, রিযিক, ঐশী নিদর্শন, জ্ঞান, অন্তরের প্রশান্তি ও সাক্ষ্যের এক সমন্বিত কুরআনিক ব্যবস্থা? সূরা আল-মায়িদা ৫:১১২–১১৪-এর ভাষাতাত্ত্বিক পাঠ।",
    "excerpt_en": "A deep linguistic inquiry by Alam M into Surah Al-Ma'idah 5:112–114, examining whether the heavenly Ma'idah was merely a spread of food or a profound synthesis of sustenance, divine signs, inner tranquility, and prophetic testimony.",
    "cover_image_url": null,
    "published": true,
    "published_at": "2026-09-26T15:22:52.413Z",
    "created_at": "2026-09-26T15:22:52.413Z",
    "updated_at": "2026-09-26T15:22:52.413Z",
    "author_id": "38aa28c8-3535-4a1b-ba06-3d1e2792a9c1",
    "category_id": "e5a19d08-41fb-489d-905e-88c9f52a71b2",
    "category_ids": [
      "e5a19d08-41fb-489d-905e-88c9f52a71b2",
      "9397b0e6-f196-47a1-80bd-fdfc98f82015"
    ],
    "tags": [
      "কুরআনিক",
      "গবেষণা",
      "মাইদা",
      "সূরা আল-মায়িদা",
      "৫:১১২-১১৪",
      "ঈসা (আ.)",
      "শব্দতত্ত্ব",
      "আলম এম."
    ],
    "author": {
      "id": "38aa28c8-3535-4a1b-ba06-3d1e2792a9c1",
      "name_bn": "আলম এম.",
      "name_en": "Alam M",
      "bio_bn": "কুরআনের শব্দ ও সংখ্যা গভীর চিন্তার আহ্বান জানায়। আমি সেই চিহ্নগুলো অনুসরণ করি। আমি আলম, পাঠ্যের কাছে নম্র, বিশ্লেষণে কঠোর। লিখি নিজের বোধ থেকে; চূড়ান্ত জ্ঞান একমাত্র আল্লাহর কাছে।",
      "bio_en": "The Quran’s words and numbers invite deep thought. I trace those traces. I'm Alam, humble before the text, rigorous in analysis. I write from my understanding; only ALLAH knows best.",
      "image_url": "https://res.cloudinary.com/coindyna/image/upload/i_am_alam.webp"
    },
    "category": {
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
    "categories": [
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
        "id": "9397b0e6-f196-47a1-80bd-fdfc98f82015",
        "name_bn": "কুরআনিক",
        "name_en": "quranic",
        "slug": "quranic",
        "description_bn": "পবিত্র কুরআনের আয়াতভিত্তিক সরাসরি বিশ্লেষণ ও তাদাব্বুর।",
        "description_en": "Direct verse-by-verse Quranic study and reflection.",
        "sort_order": 1,
        "is_restricted": false,
        "show_in_menu": true
      }
    ]
  },
{
    "id": "f1a84210-b994-4c87-92e1-456789abcdef",
    "slug": "what-losing-salah-means-quran-19-59-children-of-israel",
    "title_bn": "সালাত নষ্ট করা বলতে কী বোঝায়: বনী ইসরাইলের প্রসঙ্গে কুরআন ১৯:৫৯",
    "title_en": "What Does 'Losing the Salah' Mean: Quran 19:59 in the Context of the Children of Israel",
    "excerpt_bn": "সূরা মারইয়াম ১৯:৫৯-এ ব্যবহৃত ‘আদাউস সালাতা’ (أَضَاعُوا الصَّلَاةَ) বাক্যাংশের ভাষাতাত্ত্বিক বিশ্লেষণ, বনী ইসরাইলের ধর্মীয় পরিবর্তন, শাহারিত-মিনহা-মারিভ প্রার্থনা ও শেমা ইসরায়েল এবং সালাতের সঙ্গে প্রবৃত্তির অনুসরণের সম্পর্ক নিয়ে আলম এম.-এর গভীর গবেষণা।",
    "excerpt_en": "A profound linguistic and theological research by Alam M on Surah Maryam 19:59, analyzing 'ada'u as-salata' (losing the prayer), the religious transformations of the Children of Israel, and the intrinsic link between Salah and overcoming desires.",
    "cover_image_url": null,
    "published": true,
    "published_at": "2026-09-26T13:09:46.120Z",
    "created_at": "2026-09-26T13:09:46.120Z",
    "updated_at": "2026-09-26T13:09:46.120Z",
    "author_id": "38aa28c8-3535-4a1b-ba06-3d1e2792a9c1",
    "category_id": "e5a19d08-41fb-489d-905e-88c9f52a71b2",
    "category_ids": [
      "e5a19d08-41fb-489d-905e-88c9f52a71b2",
      "9397b0e6-f196-47a1-80bd-fdfc98f82015"
    ],
    "tags": [
      "কুরআনিক",
      "গবেষণা",
      "সালাত",
      "সূরা মারইয়াম",
      "১৯:৫৯",
      "বনী ইসরাইল",
      "শব্দতত্ত্ব",
      "আলম এম."
    ],
    "author": {
      "id": "38aa28c8-3535-4a1b-ba06-3d1e2792a9c1",
      "name_bn": "আলম এম.",
      "name_en": "Alam M",
      "bio_bn": "কুরআনের শব্দ ও সংখ্যা গভীর চিন্তার আহ্বান জানায়। আমি সেই চিহ্নগুলো অনুসরণ করি। আমি আলম, পাঠ্যের কাছে নম্র, বিশ্লেষণে কঠোর। লিখি নিজের বোধ থেকে; চূড়ান্ত জ্ঞান একমাত্র আল্লাহর কাছে।",
      "bio_en": "The Quran’s words and numbers invite deep thought. I trace those traces. I'm Alam, humble before the text, rigorous in analysis. I write from my understanding; only ALLAH knows best.",
      "image_url": "https://res.cloudinary.com/coindyna/image/upload/i_am_alam.webp"
    },
    "category": {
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
    "categories": [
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
        "id": "9397b0e6-f196-47a1-80bd-fdfc98f82015",
        "name_bn": "কুরআনিক",
        "name_en": "quranic",
        "slug": "quranic",
        "description_bn": "পবিত্র কুরআনের আয়াতভিত্তিক সরাসরি বিশ্লেষণ ও তাদাব্বুর।",
        "description_en": "Direct verse-by-verse Quranic study and reflection.",
        "sort_order": 1,
        "is_restricted": false,
        "show_in_menu": true
      }
    ]
  },
{
    "id": "e7b93150-a335-4f76-88a2-f6789b142026",
    "slug": "surah-an-nisa-22-26-beyond-conventional-translations",
    "title_bn": "সূরা আন-নিসা ২২–২৬: প্রচলিত অনুবাদের বাইরে কিছু প্রশ্ন",
    "title_en": "Surah An-Nisa 22–26: Questions Beyond Conventional Translations",
    "excerpt_bn": "সূরা আন-নিসার ২২ থেকে ২৬ নম্বর আয়াত নারীদের সঙ্গে সম্পর্ক, বিবাহ ও পারিবারিক বিধান নিয়ে যে মৌলিক প্রশ্নগুলোর সামনে দাঁড় করায়—মূল আরবি শব্দতত্ত্ব, সামাজিক প্রথা এবং কুরআনিক সামগ্রিক বক্তব্যের আলোকে আলম এম.-এর এক গভীর গবেষণা।",
    "excerpt_en": "A deep linguistic and structural examination of Surah An-Nisa verses 22–26 by Alam M, investigating prohibited relationships, guardianship, mutual consent, and questions beyond traditional translations.",
    "cover_image_url": null,
    "published": true,
    "published_at": "2026-09-26T12:01:38.191Z",
    "created_at": "2026-09-26T12:01:38.191Z",
    "updated_at": "2026-09-26T12:01:38.191Z",
    "author_id": "38aa28c8-3535-4a1b-ba06-3d1e2792a9c1",
    "category_id": "e5a19d08-41fb-489d-905e-88c9f52a71b2",
    "category_ids": [
      "e5a19d08-41fb-489d-905e-88c9f52a71b2",
      "9397b0e6-f196-47a1-80bd-fdfc98f82015"
    ],
    "tags": [
      "কুরআনিক",
      "গবেষণা",
      "সূরা আন-নিসা",
      "২২-২৬",
      "শব্দতত্ত্ব",
      "পারিবারিক বিধান",
      "বিবাহ",
      "আলম এম."
    ],
    "author": {
      "id": "38aa28c8-3535-4a1b-ba06-3d1e2792a9c1",
      "name_bn": "আলম এম.",
      "name_en": "Alam M",
      "bio_bn": "কুরআনের শব্দ ও সংখ্যা গভীর চিন্তার আহ্বান জানায়। আমি সেই চিহ্নগুলো অনুসরণ করি। আমি আলম, পাঠ্যের কাছে নম্র, বিশ্লেষণে কঠোর। লিখি নিজের বোধ থেকে; চূড়ান্ত জ্ঞান একমাত্র আল্লাহর কাছে।",
      "bio_en": "The Quran’s words and numbers invite deep thought. I trace those traces. I'm Alam, humble before the text, rigorous in analysis. I write from my understanding; only ALLAH knows best.",
      "image_url": "https://res.cloudinary.com/coindyna/image/upload/i_am_alam.webp"
    },
    "category": {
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
    "categories": [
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
        "id": "9397b0e6-f196-47a1-80bd-fdfc98f82015",
        "name_bn": "কুরআনিক",
        "name_en": "quranic",
        "slug": "quranic",
        "description_bn": "পবিত্র কুরআনের আয়াতভিত্তিক সরাসরি বিশ্লেষণ ও তাদাব্বুর।",
        "description_en": "Direct verse-by-verse Quranic study and reflection.",
        "sort_order": 1,
        "is_restricted": false,
        "show_in_menu": true
      }
    ]
  },
{
    "id": "ca2679a5-74b5-4f00-af3f-041a33bfedaf",
    "slug": "quran-mahr-saduqat-surah-4-4-linguistic-reading",
    "title_bn": "কুরআনে ‘মহর’: প্রচলিত ধারণা, صَدُقَات (ṣaduqāt) এবং ৪:৪-এর ভাষাগত পাঠ",
    "title_en": "The Concept of 'Mahr' in the Quran: Conventional Perceptions, Saduqat, and a Linguistic Reading of 4:4",
    "excerpt_bn": "কুরআনে কি ‘মহর’ (مَهْر) শব্দটি আদৌ আছে? সূরা আন-নিসা ৪:৪-এ ব্যবহৃত ছাদুক্বাত (صَدُقَات), নিহলাহ (نِحْلَة), উজূর (أُجُور) ও ফারিদাহ (فَرِيضَة) পরিভাষাসমূহের গভীর শব্দতাত্ত্বিক বিশ্লেষণ এবং ৪:৮২ মূলনীতির আলোকে বিবাহের আর্থিক প্রদানের স্বরূপ অন্বেষণ।",
    "excerpt_en": "A deep linguistic analysis of Surah An-Nisa 4:4 and marital giving in the Quran by Alam M, examining Saduqat, Nihlah, Ujur, and Faridah, and exploring whether 'Mahr' is a Quranic word or a subsequent jurisprudential construct.",
    "cover_image_url": null,
    "published": true,
    "published_at": "2026-09-26T00:30:00.000Z",
    "created_at": "2026-09-26T00:30:00.000Z",
    "updated_at": "2026-09-26T00:30:00.000Z",
    "author_id": "38aa28c8-3535-4a1b-ba06-3d1e2792a9c1",
    "category_id": "e5a19d08-41fb-489d-905e-88c9f52a71b2",
    "category_ids": [
      "e5a19d08-41fb-489d-905e-88c9f52a71b2",
      "9397b0e6-f196-47a1-80bd-fdfc98f82015"
    ],
    "tags": [
      "গবেষণা",
      "কুরআনিক",
      "সূরা আন-নিসা",
      "৪:৪",
      "মহর",
      "ছাদুক্বাত",
      "শব্দতত্ত্ব",
      "৪:৮২",
      "বিবাহ",
      "নারী অধিকার",
      "আলম এম."
    ],
    "author": {
      "id": "38aa28c8-3535-4a1b-ba06-3d1e2792a9c1",
      "name_bn": "আলম এম.",
      "name_en": "Alam M",
      "bio_bn": "কুরআনের শব্দ ও সংখ্যা গভীর চিন্তার আহ্বান জানায়। আমি সেই চিহ্নগুলো অনুসরণ করি। আমি আলম, পাঠ্যের কাছে নম্র, বিশ্লেষণে কঠোর। লিখি নিজের বোধ থেকে; চূড়ান্ত জ্ঞান একমাত্র আল্লাহর কাছে।",
      "bio_en": "The Quran’s words and numbers invite deep thought. I trace those traces. I'm Alam, humble before the text, rigorous in analysis. I write from my understanding; only ALLAH knows best.",
      "image_url": "https://res.cloudinary.com/coindyna/image/upload/i_am_alam.webp"
    },
    "category": {
      "id": "e5a19d08-41fb-489d-905e-88c9f52a71b2",
      "name_bn": "গবেষণা",
      "name_en": "Research",
      "slug": "research",
      "description_bn": "পবিত্র কুরআনের মূল শব্দতত্ত্ব, কসমিক ওওএস ফ্রেমওয়ার্ক এবং ৪:৮২ ফিল্টারের আলোকে মৌলিক গবেষণা ও বিশ্লেষণ।",
      "description_en": "Root-level linguistic, systemic, and philosophical Quranic research by Alam M.",
      "sort_order": 4,
      "is_restricted": false,
      "show_in_menu": true
    }
  },
{
    "id": "5dd42897-9052-4d82-bc23-66fd58b1f2f9",
    "slug": "surah-ar-rum-30-39-amwal-not-just-money",
    "title_bn": "সূরা আর-রূম ৩০:৩৯ — ‘মানুষের সম্পদ’ কি শুধু অর্থ-সম্পদ?",
    "title_en": "Surah Ar-Rum 30:39 — Is 'People\\'s Wealth' (Amwal) Merely Monetary Assets?",
    "excerpt_bn": "সূরা আর-রূম ৩০:৩৯ আয়াতে রিবন (رِبًا), ইয়ারবূ (يَرْبُو), আমওয়াল (أَمْوَال) ও যাকাত (زَكَوٰة) শব্দসমূহের গভীর শব্দতাত্ত্বিক বিশ্লেষণ। মানুষের সম্পদ বলতে কি কেবল নগদ অর্থ, নাকি অধিকার ও মূল্যমানের বৃহত্তর পরিসর? ৪:৮২ মূলনীতির আলোকে একটি প্রামাণ্য ভাষাগত ও পদ্ধতিগত গবেষণা।",
    "excerpt_en": "A comprehensive root-level linguistic and conceptual research on Surah Ar-Rum 30:39 by Alam M, examining whether 'Amwal an-Nas' denotes exclusively cash wealth or a broader scope of human value and rights under the 4:82 Quranic consistency framework.",
    "cover_image_url": null,
    "published": true,
    "published_at": "2026-09-26T00:15:00.000Z",
    "created_at": "2026-09-26T00:15:00.000Z",
    "updated_at": "2026-09-26T00:15:00.000Z",
    "author_id": "38aa28c8-3535-4a1b-ba06-3d1e2792a9c1",
    "category_id": "e5a19d08-41fb-489d-905e-88c9f52a71b2",
    "category_ids": [
      "e5a19d08-41fb-489d-905e-88c9f52a71b2",
      "9397b0e6-f196-47a1-80bd-fdfc98f82015"
    ],
    "tags": [
      "গবেষণা",
      "কুরআনিক",
      "সূরা আর-রূম",
      "৩০:৩৯",
      "আমওয়াল",
      "রিবা",
      "যাকাত",
      "শব্দতত্ত্ব",
      "৪:৮২",
      "অর্থনীতি",
      "ভাষাতত্ত্ব",
      "আলম এম."
    ],
    "author": {
      "id": "38aa28c8-3535-4a1b-ba06-3d1e2792a9c1",
      "name_bn": "আলম এম.",
      "name_en": "Alam M",
      "bio_bn": "কুরআনের শব্দ ও সংখ্যা গভীর চিন্তার আহ্বান জানায়। আমি সেই চিহ্নগুলো অনুসরণ করি। আমি আলম, পাঠ্যের কাছে নম্র, বিশ্লেষণে কঠোর। লিখি নিজের বোধ থেকে; চূড়ান্ত জ্ঞান একমাত্র আল্লাহর কাছে।",
      "bio_en": "The Quran’s words and numbers invite deep thought. I trace those traces. I'm Alam, humble before the text, rigorous in analysis. I write from my understanding; only ALLAH knows best.",
      "image_url": "https://res.cloudinary.com/coindyna/image/upload/i_am_alam.webp"
    },
    "category": {
      "id": "e5a19d08-41fb-489d-905e-88c9f52a71b2",
      "name_bn": "গবেষণা",
      "name_en": "Research",
      "slug": "research",
      "description_bn": "পবিত্র কুরআনের মূল শব্দতত্ত্ব, কসমিক ওওএস ফ্রেমওয়ার্ক এবং ৪:৮২ ফিল্টারের আলোকে মৌলিক গবেষণা ও বিশ্লেষণ।",
      "description_en": "Root-level linguistic, systemic, and philosophical Quranic research by Alam M.",
      "sort_order": 4,
      "is_restricted": false,
      "show_in_menu": true
    }
  },
{
    "id": "bf6dc420-df45-4f04-96aa-c5e390e3ef69",
    "slug": "house-face-hand-of-allah-quranic-language-literal-vs-semantic",
    "title_bn": "কুরআনের ভাষায় ‘আল্লাহর ঘর’, ‘আল্লাহর চেহারা’, ‘আল্লাহর হাত’: আক্ষরিক অনুবাদ কি সবসময় কুরআনিক অর্থ বহন করে?",
    "title_en": "Allah's House, Face, and Hand in Quranic Language: Does Literal Translation Always Convey Authentic Meaning?",
    "excerpt_bn": "কুরআনের বাংলা অনুবাদে ‘আল্লাহর ঘর’, ‘আল্লাহর চেহারা’, ‘আল্লাহর হাত’, ‘আল্লাহর চোখ’ কিংবা ‘আরশে সমাসীন’ পাঠ করে আল্লাহকে দেহধারী বা মানবীয় গুণসম্পন্ন সত্ত্বা মনে করার বিভ্রান্তি তৈরি হয় কেন? ৪:৮২ ফিল্টার, ৪২:১১-এর সেমান্টিক বাউন্ডারি ও ৩:৭-এর মুহকামাত-মুতাশাবিহাত কাঠামোর আলোকে একটি প্রামাণ্য শব্দতাত্ত্বিক ও গভীর পদ্ধতিগত গবেষণা।",
    "excerpt_en": "A comprehensive linguistic and methodological Quranic research by Alam M on divine anthropomorphic expressions: Bayt, Wajh, Yad, Ayn, Istawa, and Nasiya under the 4:82 consistency framework, 42:11 boundary, and 3:7 principles.",
    "cover_image_url": null,
    "published": true,
    "published_at": "2026-09-25T03:43:23.284Z",
    "created_at": "2026-09-25T03:43:23.284Z",
    "updated_at": "2026-09-25T03:43:23.284Z",
    "author_id": "38aa28c8-3535-4a1b-ba06-3d1e2792a9c1",
    "category_id": "9397b0e6-f196-47a1-80bd-fdfc98f82015",
    "category_ids": [
      "9397b0e6-f196-47a1-80bd-fdfc98f82015",
      "e5a19d08-41fb-489d-905e-88c9f52a71b2"
    ],
    "tags": [
      "কুরআনিক",
      "গবেষণা",
      "শব্দতত্ত্ব",
      "আক্ষরিক অনুবাদ",
      "আল্লাহর হাত",
      "আল্লাহর চেহারা",
      "আল্লাহর ঘর",
      "মুহকামাত",
      "মুতাশাবিহাত",
      "তাদাব্বুর",
      "আলম এম."
    ],
    "author": {
      "id": "38aa28c8-3535-4a1b-ba06-3d1e2792a9c1",
      "name_bn": "আলম এম.",
      "name_en": "Alam M",
      "bio_bn": "কুরআনের শব্দ ও সংখ্যা গভীর চিন্তার আহ্বান জানায়। আমি সেই চিহ্নগুলো অনুসরণ করি। আমি আলম, পাঠ্যের কাছে নম্র, বিশ্লেষণে কঠোর। লিখি নিজের বোধ থেকে; চূড়ান্ত জ্ঞান একমাত্র আল্লাহর কাছে।",
      "bio_en": "The Quran’s words and numbers invite deep thought. I trace those traces. I'm Alam, humble before the text, rigorous in analysis. I write from my understanding; only ALLAH knows best.",
      "image_url": "https://res.cloudinary.com/coindyna/image/upload/i_am_alam.webp"
    },
    "category": {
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
    "categories": [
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
        "id": "e5a19d08-41fb-489d-905e-88c9f52a71b2",
        "name_bn": "গবেষণা",
        "name_en": "Research",
        "slug": "research",
        "description_bn": "পবিত্র কুরআনের মূল শব্দতত্ত্ব, কসমিক ওওএস ফ্রেমওয়ার্ক এবং ৪:৮২ ফিল্টারের আলোকে মৌলিক গবেষণা ও বিশ্লেষণ।",
        "description_en": "Root-level linguistic, systemic, and philosophical Quranic research by Alam M.",
        "sort_order": 4,
        "is_restricted": false,
        "show_in_menu": true
      }
    ]
  },
  {
      "id": "c8d9e0f1-a2b3-44c5-9d6e-7f8a9b0c1d2e",
      "slug": "children-of-adam-primordial-covenant-alastu-bi-rabbikum",
      "title_bn": "বনী আদম ও আদি অঙ্গীকার: কুরআনের আলোকে ‘আলাস্তু বিরাব্বিকুম’",
      "title_en": "Children of Adam and the Primordial Covenant: 'Alastu Bi-Rabbikum' in Light of the Quran",
      "excerpt_bn": "সূরা আল-আ‘রাফ ৭:১৭২-এর ‘আলাস্তু বিরাব্বিকুম’ (আমি কি তোমাদের রব নই?) এবং ‘বালা শাহিদনা’ (হ্যাঁ, আমরা সাক্ষ্য দিলাম)—আদি অঙ্গীকারের ভাষাতাত্ত্বিক বিশ্লেষণ, রূহের জগতের ধারণা বনাম কুরআনের প্রত্যক্ষ বক্তব্য এবং মানুষের মৌলিক দায়বদ্ধতার এক গভীর নির্মোহ গবেষণা।",
      "excerpt_en": "An in-depth linguistic and Quranic investigation into Surah Al-A'raf 7:172 ('Alastu bi-rabbikum' - Am I not your Lord?), the root analysis of Bala, Shahidna, and Ahd, contrasting traditional interpretations with the direct Quranic text on human accountability.",
      "cover_image_url": null,
      "published": true,
      "published_at": "2026-09-24T13:30:00.000Z",
      "created_at": "2026-09-24T13:30:00.000Z",
      "updated_at": "2026-09-24T13:30:00.000Z",
      "author_id": "38aa28c8-3535-4a1b-ba06-3d1e2792a9c1",
      "category_id": "9397b0e6-f196-47a1-80bd-fdfc98f82015",
      "category_ids": [
          "9397b0e6-f196-47a1-80bd-fdfc98f82015",
          "e5a19d08-41fb-489d-905e-88c9f52a71b2"
      ],
      "tags": [
          "কুরআনিক",
          "গবেষণা",
          "বনী আদম",
          "আলাস্তু বিরাব্বিকুম",
          "আহদে আলাস্ত",
          "মীসাক",
          "ফিতরাত",
          "শাহাদাহ",
          "শব্দতত্ত্ব",
          "আলম এম."
      ],
      "author": {
          "id": "38aa28c8-3535-4a1b-ba06-3d1e2792a9c1",
          "name_bn": "আলম এম.",
          "name_en": "Alam M",
          "bio_bn": "কুরআনের শব্দ ও সংখ্যা গভীর চিন্তার আহ্বান জানায়। আমি সেই চিহ্নগুলো অনুসরণ করি। আমি আলম, পাঠ্যের কাছে নম্র, বিশ্লেষণে কঠোর। লিখি নিজের বোধ থেকে; চূড়ান্ত জ্ঞান একমাত্র আল্লাহর কাছে।",
          "bio_en": "The Quran’s words and numbers invite deep thought. I trace those traces. I'm Alam, humble before the text, rigorous in analysis. I write from my understanding; only ALLAH knows best.",
          "image_url": "https://res.cloudinary.com/coindyna/image/upload/i_am_alam.webp"
      },
      "category": {
          "id": "9397b0e6-f196-47a1-80bd-fdfc98f82015",
          "name_bn": "কুরআনিক",
          "name_en": "Quranic",
          "slug": "quranic",
          "description_bn": "পবিত্র কুরআনের আয়াতভিত্তিক চিন্তাশীল আলোচনা, গভীর তাদাব্বুর ও জ্ঞান অন্বেষণ।",
          "description_en": "Quranic reflections, deep contemplation, and thematic explorations.",
          "sort_order": 2,
          "is_restricted": false
      },
      "categories": [
          {
              "id": "9397b0e6-f196-47a1-80bd-fdfc98f82015",
              "name_bn": "কুরআনিক",
              "name_en": "Quranic",
              "slug": "quranic",
              "description_bn": "পবিত্র কুরআনের আয়াতভিত্তিক চিন্তাশীল আলোচনা, গভীর তাদাব্বুর ও জ্ঞান অন্বেষণ।",
              "description_en": "Quranic reflections, deep contemplation, and thematic explorations.",
              "sort_order": 2,
              "is_restricted": false
          },
          {
              "id": "e5a19d08-41fb-489d-905e-88c9f52a71b2",
              "name_bn": "গবেষণা",
              "name_en": "Research",
              "slug": "research",
              "description_bn": "পবিত্র কুরআনের মূল শব্দতত্ত্ব, কসমিক ওওএস ফ্রেমওয়ার্ক এবং ৪:৮২ ফিল্টারের আলোকে মৌলিক গবেষণা ও বিশ্লেষণ।",
              "description_en": "Root-level linguistic, systemic, and philosophical Quranic research by Alam M.",
              "sort_order": 4,
              "is_restricted": false
          }
      ]
  },
  {
      "id": "b7c8d9e0-f1a2-43b4-8c5d-6e7f8a9b0c1d",
      "slug": "system-nature-consciousness-or-creator",
      "title_bn": "সিস্টেম, প্রকৃতি, চেতনা নাকি স্রষ্টা?",
      "title_en": "System, Nature, Consciousness, or the Creator? The Origin of Life, Evolution, and God in the Quran",
      "excerpt_bn": "“সিস্টেমই আল্লাহ” কিংবা “চেতনাই স্রষ্টা”—এ ধরনের ধারণা কি স্রষ্টা ও সৃষ্টির পার্থক্য মুছে দেয়? প্রাণের উৎপত্তি, DNA-র জটিল তথ্যব্যবস্থা, Abiogenesis ও বিবর্তনের দার্শনিক ও বৈজ্ঞানিক সীমানা এবং কুরআনের তাওহীদভিত্তিক বিশ্বদৃষ্টির এক গভীর নির্মোহ বিশ্লেষণ।",
      "excerpt_en": "Does equating God with a 'System' or 'Consciousness' erase the line between Creator and creation? A critical analysis of the origin of life, genetic information, abiogenesis, evolution, and the Quranic worldview on God's transcendent identity.",
      "cover_image_url": null,
      "published": true,
      "published_at": "2026-09-24T03:52:00.000Z",
      "created_at": "2026-09-24T03:52:00.000Z",
      "updated_at": "2026-09-24T03:52:00.000Z",
      "author_id": "36db4dd6-c85d-472c-9685-66488486c8b8",
      "category_id": "9046c108-9d88-46bc-a84b-2e563b7527d1",
      "category_ids": [
          "9046c108-9d88-46bc-a84b-2e563b7527d1"
      ],
      "tags": [
          "কুরআন ও বিজ্ঞান",
          "স্রষ্টা ও সৃষ্টি",
          "প্রাণের উৎপত্তি",
          "DNA",
          "Abiogenesis",
          "বিবর্তন",
          "তাওহীদ",
          "ফিতরাত",
          "এম. লিয়াকত"
      ],
      "author": {
          "id": "36db4dd6-c85d-472c-9685-66488486c8b8",
          "name_bn": "এম. লিয়াকত",
          "name_en": "Md Liakat",
          "bio_bn": "পার্থিব জীবনে কর্মব্যস্ত আর আত্মিক জীবনে 'মুফলিহুন' বা সফলতার সন্ধানী। পেশাগত দায়িত্ব পালনের পাশাপাশি রাতের নীরবতায় মহান স্রষ্টার সান্নিধ্য ও প্রার্থনায় প্রশান্তি খোঁজার এক সাধারণ পথিক।",
          "bio_en": "Busy with worldly duties by day, and a seeker of ultimate success as a 'Muflihun' by night. A simple traveler who balances professional responsibilities with finding peace through prayer and closeness to the Almighty in the silence of the night.",
          "image_url": "https://res.cloudinary.com/coindyna/image/upload/v1790221446/liakat.jpg"
      },
      "category": {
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
      "categories": [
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
          }
      ]
  },
  {
      "id": "f6a7b8c9-d0e1-42f3-b4c5-6d7e8f9a0b1c",
      "slug": "allah-nabi-and-rasul-three-concepts-quranic-language",
      "title_bn": "আল্লাহ, নবী ও রাসূল: কুরআনের ভাষায় তিনটি ধারণার সম্পর্ক",
      "title_en": "Allah, Nabi and Rasul: The Quranic Relationship Between Three Concepts",
      "excerpt_bn": "কুরআনে আল্লাহ, নবী ও রাসূল শব্দ তিনটি একই প্রসঙ্গে এলেও তাদের কি আলাদা পরিচয় ও কার্যগত তাৎপর্য রয়েছে? মালাইকার রাসূল নির্বাচন, বালাগ ও বয়ান, নবী ও রাসূলের রুট বিশ্লেষণ এবং মানবিক সিদ্ধান্তের কুরআনিক সমন্বয়ের এক গভীর শব্দতাত্ত্বিক পাঠ।",
      "excerpt_en": "Do Allah, Nabi, and Rasul denote identical or distinct functions in the Quran? A deep linguistic study examining angels as messengers (22:75), root analyses (r-s-l, n-b-a), Balagh, Bayan, and human dimensions.",
      "cover_image_url": null,
      "published": true,
      "published_at": "2026-09-24T00:50:00.000Z",
      "created_at": "2026-09-24T00:50:00.000Z",
      "updated_at": "2026-09-24T00:50:00.000Z",
      "author_id": "38aa28c8-3535-4a1b-ba06-3d1e2792a9c1",
      "category_id": "9397b0e6-f196-47a1-80bd-fdfc98f82015",
      "category_ids": [
          "9397b0e6-f196-47a1-80bd-fdfc98f82015"
      ],
      "tags": [
          "কুরআনিক",
          "আল্লাহ",
          "নবী",
          "রাসূল",
          "মালাইকা",
          "বালাগ",
          "বয়ান",
          "শব্দতত্ত্ব",
          "তাদাব্বুর",
          "আলম এম."
      ],
      "author": {
          "id": "38aa28c8-3535-4a1b-ba06-3d1e2792a9c1",
          "name_bn": "আলম এম.",
          "name_en": "Alam M",
          "bio_bn": "কুরআনের শব্দ ও সংখ্যা গভীর চিন্তার আহ্বান জানায়। আমি সেই চিহ্নগুলো অনুসরণ করি। আমি আলম, পাঠ্যের কাছে নম্র, বিশ্লেষণে কঠোর। লিখি নিজের বোধ থেকে; চূড়ান্ত জ্ঞান একমাত্র আল্লাহর কাছে।",
          "bio_en": "The Quran’s words and numbers invite deep thought. I trace those traces. I'm Alam, humble before the text, rigorous in analysis. I write from my understanding; only ALLAH knows best.",
          "image_url": "https://res.cloudinary.com/coindyna/image/upload/i_am_alam.webp"
      },
      "category": {
          "id": "9397b0e6-f196-47a1-80bd-fdfc98f82015",
          "name_bn": "কুরআনিক",
          "name_en": "Quranic",
          "slug": "quranic",
          "description_bn": "পবিত্র কুরআনের আয়াতভিত্তিক চিন্তাশীল আলোচনা, গভীর তাদাব্বুর ও জ্ঞান অন্বেষণ।",
          "description_en": "Quranic reflections, deep contemplation, and thematic explorations.",
          "sort_order": 2,
          "is_restricted": false
      },
      "categories": [
          {
              "id": "9397b0e6-f196-47a1-80bd-fdfc98f82015",
              "name_bn": "কুরআনিক",
              "name_en": "Quranic",
              "slug": "quranic",
              "description_bn": "পবিত্র কুরআনের আয়াতভিত্তিক চিন্তাশীল আলোচনা, গভীর তাদাব্বুর ও জ্ঞান অন্বেষণ।",
              "description_en": "Quranic reflections, deep contemplation, and thematic explorations.",
              "sort_order": 2,
              "is_restricted": false
          }
      ]
  },
  {
    "id": "e5f6a7b8-c9d0-41e2-af3a-4b5c6d7e8f9a",
    "slug": "nafs-vs-ruh-battle-two-spiritual-entities-islamic-philosophy",
    "title_bn": "নফস ও রূহের লড়াই: ইসলামিক দর্শনে দুই আত্মিক সত্ত্বার খোঁজে",
    "title_en": "The Battle Between Nafs and Ruh: In Search of Two Spiritual Entities in Islamic Philosophy",
    "excerpt_bn": "নফস ও রূহ কি সমার্থক নাকি সম্পূর্ণ ভিন্ন? নফসে আম্মারা, লাওওয়ামা ও মুতমায়িন্নাহর কুরআনিক রূপান্তর, রূহের স্বর্গীয় নূর এবং মানবজীবনের অভ্যন্তরীণ আধ্যাত্মিক দ্বন্দ্বের শব্দতাত্ত্বিক ও দার্শনিক বিশ্লেষণ।",
    "excerpt_en": "Are Nafs and Ruh synonymous or fundamentally distinct? A Quranic and linguistic exploration of the 3 stages of Nafs (Ammarah, Lawwamah, Mutma'innah), the celestial Ruh (17:85), and their internal struggle.",
    "cover_image_url": null,
    "published": true,
    "published_at": "2026-09-23T14:38:27.000Z",
    "created_at": "2026-09-23T14:38:27.000Z",
    "updated_at": "2026-09-23T14:38:27.000Z",
    "author_id": "38aa28c8-3535-4a1b-ba06-3d1e2792a9c1",
    "category_id": "9397b0e6-f196-47a1-80bd-fdfc98f82015",
    "category_ids": [
        "9397b0e6-f196-47a1-80bd-fdfc98f82015"
    ],
    "tags": [
        "কুরআনিক",
        "নফস",
        "রূহ",
        "নফসে মুতমায়িন্নাহ",
        "তাসাউফ",
        "আত্মশুদ্ধি",
        "তাদাব্বুর",
        "আলম এম."
    ],
    "author": {
        "id": "38aa28c8-3535-4a1b-ba06-3d1e2792a9c1",
        "name_bn": "আলম এম.",
        "name_en": "Alam M",
        "bio_bn": "কুরআনের শব্দ ও সংখ্যা গভীর চিন্তার আহ্বান জানায়। আমি সেই চিহ্নগুলো অনুসরণ করি। আমি আলম, পাঠ্যের কাছে নম্র, বিশ্লেষণে কঠোর। লিখি নিজের বোধ থেকে; চূড়ান্ত জ্ঞান একমাত্র আল্লাহর কাছে।",
        "bio_en": "The Quran’s words and numbers invite deep thought. I trace those traces. I'm Alam, humble before the text, rigorous in analysis. I write from my understanding; only ALLAH knows best.",
        "image_url": "https://res.cloudinary.com/coindyna/image/upload/i_am_alam.webp"
    },
    "category": {
        "id": "9397b0e6-f196-47a1-80bd-fdfc98f82015",
        "name_bn": "কুরআনিক",
        "name_en": "Quranic",
        "slug": "quranic",
        "description_bn": "পবিত্র কুরআনের আয়াতভিত্তিক চিন্তাশীল আলোচনা, গভীর তাদাব্বুর ও জ্ঞান অন্বেষণ।",
        "description_en": "Quranic reflections, deep contemplation, and thematic explorations.",
        "sort_order": 2,
        "is_restricted": false
    },
    "categories": [
        {
            "id": "9397b0e6-f196-47a1-80bd-fdfc98f82015",
            "name_bn": "কুরআনিক",
            "name_en": "Quranic",
            "slug": "quranic",
            "description_bn": "পবিত্র কুরআনের আয়াতভিত্তিক চিন্তাশীল আলোচনা, গভীর তাদাব্বুর ও জ্ঞান অন্বেষণ।",
            "description_en": "Quranic reflections, deep contemplation, and thematic explorations.",
            "sort_order": 2,
            "is_restricted": false
        }
    ]
},
  {
    "id": "d4e5f6a7-b8c9-40d1-9e2f-3a4b5c6d7e8f",
    "slug": "the-moon-has-split-linguistic-past-tense-future",
    "title_bn": "চাঁদ বিদীর্ণ হয়েছে: অতীত কালের ভাষা ও নিশ্চিত ভবিষ্যৎ",
    "title_en": "The Moon Has Split: Linguistic Significance of Past Tense and the Inevitable Future",
    "excerpt_bn": "“وَٱنشَقَّ ٱلْقَمَرُ” (চাঁদ বিদীর্ণ হয়েছে)—কেন এটি অতীত কালে বলা হলো? আরবি ব্যাকরণে মাযী (ماضي) বা অতীত কালের মাধ্যমে অবধারিত ভবিষ্যতের নিশ্চয়তা, দৃশ্যমান চিত্রের নির্মাণ ও ৪:৮২-এর আলোকে ১৬:১, ১৮:৯৯ ও ৮৪:১-এর তুলনামূলক শব্দতাত্ত্বিক পাঠ।",
    "excerpt_en": "A deep linguistic analysis of Surah Al-Qamar 54:1 (Inshaqqa al-Qamar). Why did the Quran use the past tense (Maadi) to depict an inevitable future event? Comparative study with 16:1, 18:99, and 84:1 in light of 4:82.",
    "cover_image_url": null,
    "published": true,
    "published_at": "2026-09-23T07:53:38.000Z",
    "created_at": "2026-09-23T07:53:38.000Z",
    "updated_at": "2026-09-23T07:53:38.000Z",
    "author_id": "38aa28c8-3535-4a1b-ba06-3d1e2792a9c1",
    "category_id": "9397b0e6-f196-47a1-80bd-fdfc98f82015",
    "category_ids": [
        "9397b0e6-f196-47a1-80bd-fdfc98f82015"
    ],
    "tags": [
        "কুরআনিক",
        "চাঁদ বিদীর্ণ",
        "ভাষাতত্ত্ব",
        "বালাগাত",
        "তাদাব্বুর",
        "কুরআনের অলংকার",
        "মাযী",
        "আলম এম."
    ],
    "author": {
        "id": "38aa28c8-3535-4a1b-ba06-3d1e2792a9c1",
        "name_bn": "আলম এম.",
        "name_en": "Alam M",
        "bio_bn": "কুরআনের শব্দ ও সংখ্যা গভীর চিন্তার আহ্বান জানায়। আমি সেই চিহ্নগুলো অনুসরণ করি। আমি আলম, পাঠ্যের কাছে নম্র, বিশ্লেষণে কঠোর। লিখি নিজের বোধ থেকে; চূড়ান্ত জ্ঞান একমাত্র আল্লাহর কাছে।",
        "bio_en": "The Quran’s words and numbers invite deep thought. I trace those traces. I'm Alam, humble before the text, rigorous in analysis. I write from my understanding; only ALLAH knows best.",
        "image_url": "https://res.cloudinary.com/coindyna/image/upload/i_am_alam.webp"
    },
    "category": {
        "id": "9397b0e6-f196-47a1-80bd-fdfc98f82015",
        "name_bn": "কুরআনিক",
        "name_en": "Quranic",
        "slug": "quranic",
        "description_bn": "পবিত্র কুরআনের আয়াতভিত্তিক চিন্তাশীল আলোচনা, গভীর তাদাব্বুর ও জ্ঞান অন্বেষণ।",
        "description_en": "Quranic reflections, deep contemplation, and thematic explorations.",
        "sort_order": 2,
        "is_restricted": false
    },
    "categories": [
        {
            "id": "9397b0e6-f196-47a1-80bd-fdfc98f82015",
            "name_bn": "কুরআনিক",
            "name_en": "Quranic",
            "slug": "quranic",
            "description_bn": "পবিত্র কুরআনের আয়াতভিত্তিক চিন্তাশীল আলোচনা, গভীর তাদাব্বুর ও জ্ঞান অন্বেষণ।",
            "description_en": "Quranic reflections, deep contemplation, and thematic explorations.",
            "sort_order": 2,
            "is_restricted": false
        }
    ]
},
  {
    "id": "c3d4e5f6-a7b8-49c0-8d1e-2f3a4b5c6d7e",
    "slug": "breach-of-promise-rulers-quran-covenant-accountability",
    "title_bn": "শাসক ও দায়িত্বশীলদের প্রতিশ্রুতি ভঙ্গ: কুরআনের আয়নায় অঙ্গীকার, ক্ষমতা ও জবাবদিহি",
    "title_en": "Breach of Promise by Rulers and Leaders: Covenants, Power, and Accountability in the Mirror of the Quran",
    "excerpt_bn": "রাষ্ট্র ও সমাজের দায়িত্বশীলদের প্রতিশ্রুতি ভঙ্গ, শপথকে প্রতারণার হাতিয়ার বানানো এবং স্বার্থের বিনিময়ে অঙ্গীকার বিসর্জনের বিরুদ্ধে কুরআনের অকাট্য দিকনির্দেশনা। ৯:১২, ১৬:৯৪-৯৫, ৯:৭৫-৭৬, ১৭:৩৪, ৪:৫৮ ও ৬১:২-৩-এর শব্দতাত্ত্বিক ও সামাজিক বিশ্লেষণ।",
    "excerpt_en": "A profound Quranic examination of broken pledges by leaders, using oaths for deception, betrayal of trust (Amanah), and ethical governance in light of 9:12, 16:94-95, 17:34, 4:58, and 61:2-3.",
    "cover_image_url": null,
    "published": true,
    "published_at": "2026-09-23T06:55:11.000Z",
    "created_at": "2026-09-23T06:55:11.000Z",
    "updated_at": "2026-09-23T06:55:11.000Z",
    "author_id": "38aa28c8-3535-4a1b-ba06-3d1e2792a9c1",
    "category_id": "9397b0e6-f196-47a1-80bd-fdfc98f82015",
    "category_ids": [
        "9397b0e6-f196-47a1-80bd-fdfc98f82015"
    ],
    "tags": [
        "কুরআনিক",
        "অঙ্গীকার",
        "দায়িত্বশীল",
        "আমানত",
        "জবাবদিহি",
        "তাদাব্বুর",
        "শাসক",
        "আলম এম."
    ],
    "author": {
        "id": "38aa28c8-3535-4a1b-ba06-3d1e2792a9c1",
        "name_bn": "আলম এম.",
        "name_en": "Alam M",
        "bio_bn": "কুরআনের শব্দ ও সংখ্যা গভীর চিন্তার আহ্বান জানায়। আমি সেই চিহ্নগুলো অনুসরণ করি। আমি আলম, পাঠ্যের কাছে নম্র, বিশ্লেষণে কঠোর। লিখি নিজের বোধ থেকে; চূড়ান্ত জ্ঞান একমাত্র আল্লাহর কাছে।",
        "bio_en": "The Quran’s words and numbers invite deep thought. I trace those traces. I'm Alam, humble before the text, rigorous in analysis. I write from my understanding; only ALLAH knows best.",
        "image_url": "https://res.cloudinary.com/coindyna/image/upload/i_am_alam.webp"
    },
    "category": {
        "id": "9397b0e6-f196-47a1-80bd-fdfc98f82015",
        "name_bn": "কুরআনিক",
        "name_en": "Quranic",
        "slug": "quranic",
        "description_bn": "পবিত্র কুরআনের আয়াতভিত্তিক চিন্তাশীল আলোচনা, গভীর তাদাব্বুর ও জ্ঞান অন্বেষণ।",
        "description_en": "Quranic reflections, deep contemplation, and thematic explorations.",
        "sort_order": 2,
        "is_restricted": false
    },
    "categories": [
        {
            "id": "9397b0e6-f196-47a1-80bd-fdfc98f82015",
            "name_bn": "কুরআনিক",
            "name_en": "Quranic",
            "slug": "quranic",
            "description_bn": "পবিত্র কুরআনের আয়াতভিত্তিক চিন্তাশীল আলোচনা, গভীর তাদাব্বুর ও জ্ঞান অন্বেষণ।",
            "description_en": "Quranic reflections, deep contemplation, and thematic explorations.",
            "sort_order": 2,
            "is_restricted": false
        }
    ]
},
  {
    "id": "b2c3d4e5-f6a7-48b9-9c0d-1e2f3a4b5c6d",
    "slug": "dna-heredity-and-quranic-creation",
    "title_bn": "জীবনের অদৃশ্য নকশা: DNA, বংশধারা ও কুরআনের সৃষ্টিতত্ত্ব",
    "title_en": "The Invisible Blueprint of Life: DNA, Heredity, and the Quranic Cosmology of Creation",
    "excerpt_bn": "DNA-এর চারটি বেস, জেনেটিক কোড ও বংশধারার জৈবিক তথ্যের সাথে কুরআনের ‘খালক’, ‘নুতফাহ আমশাজ’, ‘আজওয়াজ’, ‘তাকদীর’ ও ‘কিতাব’ ধারণার এক বস্তুনিষ্ঠ, সতর্ক ও তুলনামূলক অনুসন্ধান।",
    "excerpt_en": "A rigorous, linguistically cautious comparative study between modern molecular genetics (DNA, heredity, CRISPR) and the Quranic concepts of Khalq, Nutfah Amshaj, Azwaj, and Taqdīr.",
    "cover_image_url": null,
    "published": true,
    "published_at": "2026-09-23T01:13:32.000Z",
    "created_at": "2026-09-23T01:13:32.000Z",
    "updated_at": "2026-09-23T01:13:32.000Z",
    "author_id": "38aa28c8-3535-4a1b-ba06-3d1e2792a9c1",
    "category_id": "9046c108-9d88-46bc-a84b-2e563b7527d1",
    "category_ids": [
        "9046c108-9d88-46bc-a84b-2e563b7527d1"
    ],
    "tags": [
        "কুরআন ও বিজ্ঞান",
        "DNA",
        "বংশধারা",
        "সৃষ্টিতত্ত্ব",
        "নুতফাহ",
        "তাদাব্বুর",
        "জিনতত্ত্ব",
        "আলম এম."
    ],
    "author": {
        "id": "38aa28c8-3535-4a1b-ba06-3d1e2792a9c1",
        "name_bn": "আলম এম.",
        "name_en": "Alam M",
        "bio_bn": "কুরআনের শব্দ ও সংখ্যা গভীর চিন্তার আহ্বান জানায়। আমি সেই চিহ্নগুলো অনুসরণ করি। আমি আলম, পাঠ্যের কাছে নম্র, বিশ্লেষণে কঠোর। লিখি নিজের বোধ থেকে; চূড়ান্ত জ্ঞান একমাত্র আল্লাহর কাছে।",
        "bio_en": "The Quran’s words and numbers invite deep thought. I trace those traces. I'm Alam, humble before the text, rigorous in analysis. I write from my understanding; only ALLAH knows best.",
        "image_url": "https://res.cloudinary.com/coindyna/image/upload/i_am_alam.webp"
    },
    "category": {
        "id": "9046c108-9d88-46bc-a84b-2e563b7527d1",
        "name_bn": "কুরআন ও বিজ্ঞান",
        "name_en": "Qur'an and Science",
        "slug": "quran-and-science",
        "description_bn": "পবিত্র কুরআন ও আধুনিক বিজ্ঞানের তুলনামূলক ও চিন্তাশীল অনুসন্ধান, জীববিজ্ঞানের বিস্ময় ও আত্মিক নিদর্শন।",
        "description_en": "Quranic signs in modern science, biological marvels, genetics, and reflective contemplation.",
        "sort_order": 3,
        "is_restricted": false
    },
    "categories": [
        {
            "id": "9046c108-9d88-46bc-a84b-2e563b7527d1",
            "name_bn": "কুরআন ও বিজ্ঞান",
            "name_en": "Qur'an and Science",
            "slug": "quran-and-science",
            "description_bn": "পবিত্র কুরআন ও আধুনিক বিজ্ঞানের তুলনামূলক ও চিন্তাশীল অনুসন্ধান, জীববিজ্ঞানের বিস্ময় ও আত্মিক নিদর্শন।",
            "description_en": "Quranic signs in modern science, biological marvels, genetics, and reflective contemplation.",
            "sort_order": 3,
            "is_restricted": false
        }
    ]
},
  {
      "id": "a1b2c3d4-e5f6-4a7b-8c9d-0e1f2a3b4c5d",
      "slug": "is-belief-the-first-condition-of-islam-quran-analysis",
      "title_bn": "“ইসলামের প্রথম শর্ত বিশ্বাস, তাই ইসলাম মিথ্যা”—কুরআন কি তা বলে?",
      "title_en": "\"Belief is the First Condition of Islam, Hence Islam is False\" — Does the Quran Say So?",
      "excerpt_bn": "“সত্যকে কেউ বিশ্বাস করতে বলে না, শুধু মিথ্যাকে বিশ্বাস করতে বলে। ইসলামের প্রথম শর্তই হলো বিশ্বাস”—এই প্রচলিত অভিযোগের বিপরীতে কুরআনের জ্ঞানতাত্ত্বিক অবস্থান কী? ১৬:৪৩, ১৭:৩৬, ৪:৮২, ২:১১১, ২:১৩১ ও ৩:১৯০-এর আলোকে শব্দতাত্ত্বিক ও যৌক্তিক বিশ্লেষণ।",
      "excerpt_en": "Does Islam demand blind belief without evidence? A semantic and epistemological analysis of Iman, Kufr, Islam, Burhan, Ta'aqqul, and Tadabbur in the Quran against common skeptic arguments.",
      "cover_image_url": null,
      "published": true,
      "published_at": "2026-09-23T00:26:48.000Z",
      "created_at": "2026-09-23T00:26:48.000Z",
      "updated_at": "2026-09-23T00:26:48.000Z",
      "author_id": "38aa28c8-3535-4a1b-ba06-3d1e2792a9c1",
      "category_id": "9397b0e6-f196-47a1-80bd-fdfc98f82015",
      "category_ids": [
          "9397b0e6-f196-47a1-80bd-fdfc98f82015"
      ],
      "tags": [
          "কুরআনিক",
          "ঈমান",
          "ইসলাম",
          "তাদাব্বুর",
          "যুক্তিবাদ",
          "কুরআন গবেষণা",
          "বুরহান",
          "আলম এম."
      ],
      "author": {
          "id": "38aa28c8-3535-4a1b-ba06-3d1e2792a9c1",
          "name_bn": "আলম এম.",
          "name_en": "Alam M",
          "bio_bn": "কুরআনের শব্দ ও সংখ্যা গভীর চিন্তার আহ্বান জানায়। আমি সেই চিহ্নগুলো অনুসরণ করি। আমি আলম, পাঠ্যের কাছে নম্র, বিশ্লেষণে কঠোর। লিখি নিজের বোধ থেকে; চূড়ান্ত জ্ঞান একমাত্র আল্লাহর কাছে।",
          "bio_en": "The Quran’s words and numbers invite deep thought. I trace those traces. I'm Alam, humble before the text, rigorous in analysis. I write from my understanding; only ALLAH knows best.",
          "image_url": "https://res.cloudinary.com/coindyna/image/upload/i_am_alam.webp"
      },
      "category": {
          "id": "9397b0e6-f196-47a1-80bd-fdfc98f82015",
          "name_bn": "কুরআনিক",
          "name_en": "Quranic",
          "slug": "quranic",
          "description_bn": "পবিত্র কুরআনের আয়াতভিত্তিক চিন্তাশীল আলোচনা, গভীর তাদাব্বুর ও জ্ঞান অন্বেষণ।",
          "description_en": "Quranic reflections, deep contemplation, and thematic explorations.",
          "sort_order": 2,
          "is_restricted": false
      },
      "categories": [
          {
              "id": "9397b0e6-f196-47a1-80bd-fdfc98f82015",
              "name_bn": "কুরআনিক",
              "name_en": "Quranic",
              "slug": "quranic",
              "description_bn": "পবিত্র কুরআনের আয়াতভিত্তিক চিন্তাশীল আলোচনা, গভীর তাদাব্বুর ও জ্ঞান অন্বেষণ।",
              "description_en": "Quranic reflections, deep contemplation, and thematic explorations.",
              "sort_order": 2,
              "is_restricted": false
          }
      ]
  },
  {
    "id": "e9a0b1c2-d3e4-4f5a-8b9c-0d1e2f3a4b5c",
    "slug": "hajj-geographical-pilgrimage-or-global-intellectual-process",
    "title_bn": "হজ: ভৌগোলিক সফর, নাকি মানবজাতির জন্য এক বৈশ্বিক বুদ্ধিবৃত্তিক প্রক্রিয়া?",
    "title_en": "Hajj: A Geographical Pilgrimage, or a Global Intellectual Process for Humanity?",
    "excerpt_bn": "কুরআনে ‘হজ’ কি কেবল একটি নির্দিষ্ট ভৌগোলিক স্থানে সম্পাদিত আচার, নাকি এর মধ্যে মানবজাতির সামগ্রিক কল্যাণ ও যুক্তিনির্ভর সংলাপের বৈশ্বিক বুদ্ধিবৃত্তিক প্রক্রিয়া নিহিত? ২২টি সুনির্দিষ্ট পরিচ্ছেদে শব্দতাত্ত্বিক ও আন্তঃআয়াতিক পূর্ণাঙ্গ বিশ্লেষণ।",
    "excerpt_en": "A linguistic and thematic analysis of Hajj, Bayt, Sabil, Manafi', and Jidal in the Quran. Is Hajj merely a geographical ritual, or a global intellectual and socio-ethical process for humanity?",
    "cover_image_url": null,
    "published": true,
    "published_at": "2026-09-22T09:51:31.401Z",
    "created_at": "2026-09-22T09:51:31.420Z",
    "updated_at": "2026-09-22T09:51:31.420Z",
    "author_id": "38aa28c8-3535-4a1b-ba06-3d1e2792a9c1",
    "category_id": "9397b0e6-f196-47a1-80bd-fdfc98f82015",
    "category_ids": [
      "9397b0e6-f196-47a1-80bd-fdfc98f82015"
    ],
    "tags": [
      "কুরআনিক",
      "হজ",
      "হজের স্বরূপ",
      "শব্দতত্ত্ব",
      "তাদাব্বুর",
      "কুরআন গবেষণা",
      "মানাফি",
      "আলম এম."
    ],
    "author": {
      "id": "38aa28c8-3535-4a1b-ba06-3d1e2792a9c1",
      "name_bn": "আলম এম.",
      "name_en": "Alam M",
      "bio_bn": "কুরআনের শব্দ ও সংখ্যা গভীর চিন্তার আহ্বান জানায়। আমি সেই চিহ্নগুলো অনুসরণ করি। আমি আলম, পাঠ্যের কাছে নম্র, বিশ্লেষণে কঠোর। লিখি নিজের বোধ থেকে; চূড়ান্ত জ্ঞান একমাত্র আল্লাহর কাছে।",
      "bio_en": "The Quran’s words and numbers invite deep thought. I trace those traces. I'm Alam, humble before the text, rigorous in analysis. I write from my understanding; only ALLAH knows best.",
      "image_url": "https://res.cloudinary.com/coindyna/image/upload/i_am_alam.webp"
    },
    "category": {
      "id": "9397b0e6-f196-47a1-80bd-fdfc98f82015",
      "name_bn": "কুরআনিক",
      "name_en": "Quranic",
      "slug": "quranic",
      "description_bn": "পবিত্র কুরআনের আয়াতভিত্তিক চিন্তাশীল আলোচনা, গভীর তাদাব্বুর ও জ্ঞান অন্বেষণ।",
      "description_en": "Quranic reflections, deep contemplation, and thematic explorations.",
      "sort_order": 2,
      "is_restricted": false
    },
    "categories": [
      {
        "id": "9397b0e6-f196-47a1-80bd-fdfc98f82015",
        "name_bn": "কুরআনিক",
        "name_en": "Quranic",
        "slug": "quranic",
        "description_bn": "পবিত্র কুরআনের আয়াতভিত্তিক চিন্তাশীল আলোচনা, গভীর তাদাব্বুর ও জ্ঞান অন্বেষণ।",
        "description_en": "Quranic reflections, deep contemplation, and thematic explorations.",
        "sort_order": 2,
        "is_restricted": false
      }
    ]
  },
  {
    "id": "d8e9f0a1-b2c3-4d4e-9f01-2a3b4c5d6e7f",
    "slug": "salat-ki-namaz-quranic-shorup-semantic-study",
    "title_bn": "সালাত কি নামায? কুরআনে সালাতের স্বরূপ, দৈহিক প্রকাশ ও অর্থগত অনুসন্ধান",
    "title_en": "Is Salat Namaz? The Nature of Salat, Physical Embodiment, and Semantic Inquiry in the Quran",
    "excerpt_bn": "কুরআনে বারবার আসা 'সালাত' (الصلاة) কি শুধুই পরবর্তীকালের রাকাআতভিত্তিক নামায? সূরা হূদ, আল-আহযাব, আন-নূর, আত-তাওবা ও আল-বাকারার আলোকে সালাতের অর্থগত বৈচিত্র্য, আল্লাহর সালাত, সৃষ্টিজগতের সালাত এবং দৈহিক প্রকাশের একটি প্রামাণ্য ও তুলনামূলক পর্যালোচনা।",
    "excerpt_en": "Is the Quranic 'Salat' merely identical to the post-Quranic structured ritual of Namaz? An analytical inquiry into the semantics of Salat, divine Salat, cosmic Salat, and physical embodiment across key Quranic verses.",
    "cover_image_url": null,
    "published": true,
    "published_at": "2026-09-21T16:19:49.864Z",
    "created_at": "2026-09-21T16:19:49.884Z",
    "updated_at": "2026-09-21T16:19:49.884Z",
    "author_id": "38aa28c8-3535-4a1b-ba06-3d1e2792a9c1",
    "category_id": "9397b0e6-f196-47a1-80bd-fdfc98f82015",
    "category_ids": [
      "9397b0e6-f196-47a1-80bd-fdfc98f82015"
    ],
    "tags": [
      "কুরআনিক",
      "সালাত",
      "নামায",
      "সালাতের স্বরূপ",
      "কুরআন গবেষণা",
      "তাদাব্বুর",
      "শব্দতত্ত্ব",
      "আলম এম."
    ],
    "author": {
      "id": "38aa28c8-3535-4a1b-ba06-3d1e2792a9c1",
      "name_bn": "আলম এম.",
      "name_en": "Alam M",
      "bio_bn": "কুরআনের শব্দ ও সংখ্যা গভীর চিন্তার আহ্বান জানায়। আমি সেই চিহ্নগুলো অনুসরণ করি। আমি আলম, পাঠ্যের কাছে নম্র, বিশ্লেষণে কঠোর। লিখি নিজের বোধ থেকে; চূড়ান্ত জ্ঞান একমাত্র আল্লাহর কাছে।",
      "bio_en": "The Quran’s words and numbers invite deep thought. I trace those traces. I'm Alam, humble before the text, rigorous in analysis. I write from my understanding; only ALLAH knows best.",
      "image_url": "https://res.cloudinary.com/coindyna/image/upload/i_am_alam.webp"
    },
    "category": {
      "id": "9397b0e6-f196-47a1-80bd-fdfc98f82015",
      "name_bn": "কুরআনিক",
      "name_en": "Quranic",
      "slug": "quranic",
      "description_bn": "পবিত্র কুরআনের আয়াতভিত্তিক চিন্তাশীল আলোচনা, গভীর তাদাব্বুর ও জ্ঞান অন্বেষণ।",
      "description_en": "Quranic reflections, deep contemplation, and thematic explorations.",
      "sort_order": 2,
      "is_restricted": false
    },
    "categories": [
      {
        "id": "9397b0e6-f196-47a1-80bd-fdfc98f82015",
        "name_bn": "কুরআনিক",
        "name_en": "Quranic",
        "slug": "quranic",
        "description_bn": "পবিত্র কুরআনের আয়াতভিত্তিক চিন্তাশীল আলোচনা, গভীর তাদাব্বুর ও জ্ঞান অন্বেষণ।",
        "description_en": "Quranic reflections, deep contemplation, and thematic explorations.",
        "sort_order": 2,
        "is_restricted": false
      }
    ]
  },
  {
    "id": "e7f1c2d3-b4a5-4890-8765-1c2d3e4f5a6b",
    "slug": "az-zumar-39-75-malaikah-arsh-linguistic-study",
    "title_bn": "আয-যুমার ৩৯:৭৫ — ‘মালায়িকা’ ও ‘আরশ’: একটি কুরআনকেন্দ্রিক শব্দতাত্ত্বিক পাঠ",
    "title_en": "Az-Zumar 39:75 — ‘Mala'ikah’ and ‘Arsh’: A Quran-Centric Linguistic Analysis",
    "excerpt_bn": "সূরা আয-যুমার ৩৯:৭৫ আয়াতের আলোকে মালায়িকা, আরশ, তাসবীহ, হামদ ও রব্বুল আলামীনের মূল শব্দতত্ত্ব, রূপতত্ত্ব ও বাক্যতাত্ত্বিক বিশ্লেষণ। প্রচলিত অনুবাদ পুনর্বিবেচনা ও গভীর কুরআনকেন্দ্রিক পুনঃপাঠ।",
    "excerpt_en": "A root-level linguistic, morphological, and structural study of Az-Zumar 39:75. Re-examining the conventional renderings of 'Mala'ikah' and 'Arsh' in light of Quranic semantics.",
    "cover_image_url": null,
    "published": true,
    "published_at": "2026-09-20T23:42:32.874Z",
    "created_at": "2026-09-20T23:42:32.876Z",
    "updated_at": "2026-09-20T23:42:32.876Z",
    "author_id": "38aa28c8-3535-4a1b-ba06-3d1e2792a9c1",
    "category_id": "9397b0e6-f196-47a1-80bd-fdfc98f82015",
    "category_ids": [
      "9397b0e6-f196-47a1-80bd-fdfc98f82015"
    ],
    "tags": [
      "কুরআনিক",
      "আয-যুমার",
      "মালায়িকা",
      "আরশ",
      "শব্দতত্ত্ব",
      "তাদাব্বুর",
      "কুরআন গবেষণা",
      "অনুবাদ তত্ত্ব",
      "আলম এম."
    ],
    "author": {
      "id": "38aa28c8-3535-4a1b-ba06-3d1e2792a9c1",
      "name_bn": "আলম এম.",
      "name_en": "Alam M",
      "bio_bn": "কুরআনের শব্দ ও সংখ্যা গভীর চিন্তার আহ্বান জানায়। আমি সেই চিহ্নগুলো অনুসরণ করি। আমি আলম, পাঠ্যের কাছে নম্র, বিশ্লেষণে কঠোর। লিখি নিজের বোধ থেকে; চূড়ান্ত জ্ঞান একমাত্র আল্লাহর কাছে।",
      "bio_en": "The Quran’s words and numbers invite deep thought. I trace those traces. I'm Alam, humble before the text, rigorous in analysis. I write from my understanding; only ALLAH knows best.",
      "image_url": "https://res.cloudinary.com/coindyna/image/upload/i_am_alam.webp"
    },
    "category": {
      "id": "9397b0e6-f196-47a1-80bd-fdfc98f82015",
      "name_bn": "কুরআনিক",
      "name_en": "Quranic",
      "slug": "quranic",
      "description_bn": "পবিত্র কুরআনের আয়াতভিত্তিক চিন্তাশীল আলোচনা, গভীর তাদাব্বুর ও জ্ঞান অন্বেষণ।",
      "description_en": "Quranic reflections, deep contemplation, and thematic explorations.",
      "sort_order": 2,
      "is_restricted": false
    },
    "categories": [
      {
        "id": "9397b0e6-f196-47a1-80bd-fdfc98f82015",
        "name_bn": "কুরআনিক",
        "name_en": "Quranic",
        "slug": "quranic",
        "description_bn": "পবিত্র কুরআনের আয়াতভিত্তিক চিন্তাশীল আলোচনা, গভীর তাদাব্বুর ও জ্ঞান অন্বেষণ।",
        "description_en": "Quranic reflections, deep contemplation, and thematic explorations.",
        "sort_order": 2,
        "is_restricted": false
      }
    ]
  },
  {
    "id": "a9b8c7d6-e5f4-4321-8765-0fedcba98765",
    "slug": "chronology-25-prophets-quran",
    "title_bn": "কুরআনে বর্ণিত নবীগণের আগমনক্রম, ২৫ জন নবীর পূর্ণাঙ্গ তালিকা ও তাঁদের প্রচার অঞ্চল",
    "title_en": "Chronological Sequence of Prophets in the Quran: Complete List of 25 Prophets and Their Regions of Ministry",
    "excerpt_bn": "কুরআনে কীভাবে নবীগণের আগমনক্রম ও সময়কাল নির্দেশিত হয়েছে? আদম (আ.) থেকে মুহাম্মদ ﷺ পর্যন্ত নামোল্লিখিত ২৫ জন নবীর কালানুক্রমিক ধারা, তাঁদের প্রচার অঞ্চল, কুরআনিক প্রমাণসূত্র ও ঐতিহাসিক প্রেক্ষাপটের একটি সমৃদ্ধ সারণি ও বিশ্লেষণ।",
    "excerpt_en": "How the Quran indicates the relative chronology and succession of prophets. A comprehensive analytical guide and structured reference table of the 25 prophets named in the Quran and their geographic regions.",
    "cover_image_url": null,
    "published": true,
    "published_at": "2026-09-20T22:05:00.000Z",
    "created_at": "2026-09-20T22:05:00.000Z",
    "updated_at": "2026-09-21T00:00:00.000Z",
    "author_id": "38aa28c8-3535-4a1b-ba06-3d1e2792a9c1",
    "category_id": "9397b0e6-f196-47a1-80bd-fdfc98f82015",
    "category_ids": [
      "9397b0e6-f196-47a1-80bd-fdfc98f82015"
    ],
    "tags": [
      "কুরআনিক",
      "নবীগণের তালিকা",
      "নবীগণের আগমনক্রম",
      "২৫ জন নবী",
      "প্রচার অঞ্চল",
      "তাদাব্বুর",
      "কুরআন গবেষণা",
      "আলম এম."
    ],
    "author": {
      "id": "38aa28c8-3535-4a1b-ba06-3d1e2792a9c1",
      "name_bn": "আলম এম.",
      "name_en": "Alam M",
      "bio_bn": "কুরআনের শব্দ ও সংখ্যা গভীর চিন্তার আহ্বান জানায়। আমি সেই চিহ্নগুলো অনুসরণ করি। আমি আলম, পাঠ্যের কাছে নম্র, বিশ্লেষণে কঠোর। লিখি নিজের বোধ থেকে; চূড়ান্ত জ্ঞান একমাত্র আল্লাহর কাছে।",
      "bio_en": "The Quran’s words and numbers invite deep thought. I trace those traces. I'm Alam, humble before the text, rigorous in analysis. I write from my understanding; only ALLAH knows best.",
      "image_url": "https://res.cloudinary.com/coindyna/image/upload/i_am_alam.webp"
    },
    "category": {
      "id": "9397b0e6-f196-47a1-80bd-fdfc98f82015",
      "name_bn": "কুরআনিক",
      "name_en": "Quranic",
      "slug": "quranic",
      "description_bn": "পবিত্র কুরআনের আয়াতভিত্তিক চিন্তাশীল আলোচনা, গভীর তাদাব্বুর ও জ্ঞান অন্বেষণ।",
      "description_en": "Quranic reflections, deep contemplation, and thematic explorations.",
      "sort_order": 2,
      "is_restricted": false
    },
    "categories": [
      {
        "id": "9397b0e6-f196-47a1-80bd-fdfc98f82015",
        "name_bn": "কুরআনিক",
        "name_en": "Quranic",
        "slug": "quranic",
        "description_bn": "পবিত্র কুরআনের আয়াতভিত্তিক চিন্তাশীল আলোচনা, গভীর তাদাব্বুর ও জ্ঞান অন্বেষণ।",
        "description_en": "Quranic reflections, deep contemplation, and thematic explorations.",
        "sort_order": 2,
        "is_restricted": false
      }
    ]
  },
  {
    "id": "b8c7d6e5-4f3a-4210-9876-1a2b3c4d5e6f",
    "slug": "fala-uqsimu-la-uqsimu-quran",
    "title_bn": "কুরআনে 'ফালা উকসিমু' ও 'লা উকসিমু': শপথ নয়, বরং সৃষ্টিজগতের প্রতি গভীর দৃষ্টি আকর্ষণ",
    "title_en": "'Fala Uqsimu' & 'La Uqsimu' in the Quran: Not Oaths, but Directing Vision — A Contemplative Re-translation of 9 Key Verses",
    "excerpt_bn": "পবিত্র কুরআনে ব্যবহৃত 'فَلَا أُقْسِمُ' এবং 'لَا أُقْسِمُ'-এর প্রচলিত অনুবাদে 'আমি শপথ করছি' বলা হলেও সার্বভৌম স্রষ্টা কেন নিজের সৃষ্টির শপথ করবেন? সূরা আল-ওয়াকিয়া, আল-হাক্কাহ, আল-মাআরিজ, আল-কিয়ামাহ, আত-তাকভীর, আল-ইনশিকাক ও আল-বালাদের ৯টি আয়াতের আলোকে 'দৃষ্টি দাও / লক্ষ্য করো' ভিত্তিক এক যুক্তিগ্রাহ্য ও মননশীল পুনঃপাঠ।",
    "excerpt_en": "A linguistic and contemplative study on the Quranic expressions 'Fala Uqsimu' and 'La Uqsimu'. Challenging conventional oath translations, this article shows how they represent divine calls to direct our intellect and gaze towards cosmic and inner realities.",
    "cover_image_url": null,
    "published": true,
    "published_at": "2026-09-20T07:22:00.000Z",
    "created_at": "2026-09-20T07:22:00.000Z",
    "updated_at": "2026-09-21T00:00:00.000Z",
    "author_id": "38aa28c8-3535-4a1b-ba06-3d1e2792a9c1",
    "category_id": "9397b0e6-f196-47a1-80bd-fdfc98f82015",
    "category_ids": [
      "9397b0e6-f196-47a1-80bd-fdfc98f82015"
    ],
    "tags": [
      "কুরআনিক",
      "ফালা উকসিমু",
      "লা উকসিমু",
      "শপথ নয় দৃষ্টি দাও",
      "তাদাব্বুর",
      "কুরআন গবেষণা",
      "অনুবাদ তত্ত্ব",
      "আলম এম."
    ],
    "author": {
      "id": "38aa28c8-3535-4a1b-ba06-3d1e2792a9c1",
      "name_bn": "আলম এম.",
      "name_en": "Alam M",
      "bio_bn": "কুরআনের শব্দ ও সংখ্যা গভীর চিন্তার আহ্বান জানায়। আমি সেই চিহ্নগুলো অনুসরণ করি। আমি আলম, পাঠ্যের কাছে নম্র, বিশ্লেষণে কঠোর। লিখি নিজের বোধ থেকে; চূড়ান্ত জ্ঞান একমাত্র আল্লাহর কাছে।",
      "bio_en": "The Quran’s words and numbers invite deep thought. I trace those traces. I'm Alam, humble before the text, rigorous in analysis. I write from my understanding; only ALLAH knows best.",
      "image_url": "https://res.cloudinary.com/coindyna/image/upload/i_am_alam.webp"
    },
    "category": {
      "id": "9397b0e6-f196-47a1-80bd-fdfc98f82015",
      "name_bn": "কুরআনিক",
      "name_en": "Quranic",
      "slug": "quranic",
      "description_bn": "পবিত্র কুরআনের আয়াতভিত্তিক চিন্তাশীল আলোচনা, গভীর তাদাব্বুর ও জ্ঞান অন্বেষণ।",
      "description_en": "Quranic reflections, deep contemplation, and thematic explorations.",
      "sort_order": 2,
      "is_restricted": false
    },
    "categories": [
      {
        "id": "9397b0e6-f196-47a1-80bd-fdfc98f82015",
        "name_bn": "কুরআনিক",
        "name_en": "Quranic",
        "slug": "quranic",
        "description_bn": "পবিত্র কুরআনের আয়াতভিত্তিক চিন্তাশীল আলোচনা, গভীর তাদাব্বুর ও জ্ঞান অন্বেষণ।",
        "description_en": "Quranic reflections, deep contemplation, and thematic explorations.",
        "sort_order": 2,
        "is_restricted": false
      }
    ]
  },
  {
    "id": "c4b3a2d1-e0f9-4876-b5a4-9c8d7e6f5a4b",
    "slug": "7-questions-self-reflection-quran",
    "title_bn": "কখনো কি আমরা একটু থেমে নিজেদের দিকে তাকাই? কুরআনের আলোকে ৭টি আত্মজিজ্ঞাসা",
    "title_en": "Do We Ever Pause and Look at Ourselves? 7 Self-Reflective Questions in Light of the Quran",
    "excerpt_bn": "অন্যের ভুল ধরা সহজ, কিন্তু নিজের অন্তরের দিকে তাকাই কতবার? সূরা আন-নিসা, আল-মুমিনুন, আল-কিয়ামাহ, আল-হাশর, আন-নাহল, আল-বাকারা ও আলে ইমরানের আলোকে আত্মসমালোচনা, আত্মশুদ্ধি ও পরকালের প্রস্তুতির ৭টি অপরিহার্য কুরআন-কেন্দ্রিক আত্মজিজ্ঞাসা।",
    "excerpt_en": "It is easy to find faults in others, but how often do we examine our own hearts? Seven foundational self-reflective questions from the Holy Quran on human origin, purpose of existence, conscience, afterlife preparation, and sincere gratitude.",
    "cover_image_url": null,
    "published": true,
    "published_at": "2026-09-20T05:45:00.000Z",
    "created_at": "2026-09-20T05:45:00.000Z",
    "updated_at": "2026-09-21T00:00:00.000Z",
    "author_id": "38aa28c8-3535-4a1b-ba06-3d1e2792a9c1",
    "category_id": "9397b0e6-f196-47a1-80bd-fdfc98f82015",
    "category_ids": [
      "9397b0e6-f196-47a1-80bd-fdfc98f82015"
    ],
    "tags": [
      "কুরআনিক",
      "আত্মজিজ্ঞাসা",
      "আত্মশুদ্ধি",
      "তাদাব্বুর",
      "পরকাল ও আমল",
      "আল্লাহর নিয়ামত",
      "আত্মসমালোচনা",
      "আলম এম."
    ],
    "author": {
      "id": "38aa28c8-3535-4a1b-ba06-3d1e2792a9c1",
      "name_bn": "আলম এম.",
      "name_en": "Alam M",
      "bio_bn": "কুরআনের শব্দ ও সংখ্যা গভীর চিন্তার আহ্বান জানায়। আমি সেই চিহ্নগুলো অনুসরণ করি। আমি আলম, পাঠ্যের কাছে নম্র, বিশ্লেষণে কঠোর। লিখি নিজের বোধ থেকে; চূড়ান্ত জ্ঞান একমাত্র আল্লাহর কাছে।",
      "bio_en": "The Quran’s words and numbers invite deep thought. I trace those traces. I'm Alam, humble before the text, rigorous in analysis. I write from my understanding; only ALLAH knows best.",
      "image_url": "https://res.cloudinary.com/coindyna/image/upload/i_am_alam.webp"
    },
    "category": {
      "id": "9397b0e6-f196-47a1-80bd-fdfc98f82015",
      "name_bn": "কুরআনিক",
      "name_en": "Quranic",
      "slug": "quranic",
      "description_bn": "পবিত্র কুরআনের আয়াতভিত্তিক চিন্তাশীল আলোচনা, গভীর তাদাব্বুর ও জ্ঞান অন্বেষণ।",
      "description_en": "Quranic reflections, deep contemplation, and thematic explorations.",
      "sort_order": 2,
      "is_restricted": false
    },
    "categories": [
      {
        "id": "9397b0e6-f196-47a1-80bd-fdfc98f82015",
        "name_bn": "কুরআনিক",
        "name_en": "Quranic",
        "slug": "quranic",
        "description_bn": "পবিত্র কুরআনের আয়াতভিত্তিক চিন্তাশীল আলোচনা, গভীর তাদাব্বুর ও জ্ঞান অন্বেষণ।",
        "description_en": "Quranic reflections, deep contemplation, and thematic explorations.",
        "sort_order": 2,
        "is_restricted": false
      }
    ]
  },
  {
    "id": "f7e6d5c4-b3a2-4190-8765-43210fedcba9",
    "slug": "surah-mulk-67-2-death-life",
    "title_bn": "মৃত্যু ও জীবন: সূরা মুলক (৬৭:২) আয়াতের একটি ব্যক্তিগত উপলব্ধি — মহাশূন্য, শূন্যতা ও সৃষ্টির বিকাশ",
    "title_en": "Death and Life: A Personal Reflection on Surah Al-Mulk (67:2) — Vacuum, The Void, and the Emergence of Creation",
    "excerpt_bn": "সাধারণত আমরা জীবনকে আগে এবং মৃত্যুকে পরে ভাবি। কিন্তু সূরা আল-মুলক (৬৭:২) আয়াতে কেন আল্লাহ প্রথমে 'মৃত্যু' (الْمَوْتَ) এবং পরে 'জীবন' (الْحَيَاةَ) সৃষ্টির কথা বললেন? মহাশূন্যের শূন্যতা (Nothingness/Vacuum) কীভাবে সমস্ত বস্তুজগৎ ও প্রাণের পূর্বশর্ত, এবং ২:২৮ ও ৭৬:১-এর আলোকে তাদাব্বুরের এক গভীর ব্যক্তিগত উপলব্ধি।",
    "excerpt_en": "Why did the Quran mention the creation of 'Death' before 'Life' in Surah Al-Mulk (67:2)? A profound contemplative reflection on the cosmic vacuum as the foundational canvas for the emergence of all matter and conscious life.",
    "cover_image_url": null,
    "published": true,
    "published_at": "2026-09-19T12:06:00.000Z",
    "created_at": "2026-09-19T12:06:00.000Z",
    "updated_at": "2026-09-20T00:00:00.000Z",
    "author_id": "38aa28c8-3535-4a1b-ba06-3d1e2792a9c1",
    "category_id": "e5a19d08-41fb-489d-905e-88c9f52a71b2",
    "category_ids": [
      "e5a19d08-41fb-489d-905e-88c9f52a71b2",
      "9397b0e6-f196-47a1-80bd-fdfc98f82015"
    ],
    "tags": [
      "গবেষণা",
      "কুরআনিক",
      "সূরা মুলক ৬৭:২",
      "মৃত্যু ও জীবন",
      "মহাশূন্য ও শূন্যতা",
      "তাদাব্বুর",
      "সূরা মুহাম্মদ ৪৭:২৪",
      "আলম এম."
    ],
    "author": {
      "id": "38aa28c8-3535-4a1b-ba06-3d1e2792a9c1",
      "name_bn": "আলম এম.",
      "name_en": "Alam M",
      "bio_bn": "কুরআনের শব্দ ও সংখ্যা গভীর চিন্তার আহ্বান জানায়। আমি সেই চিহ্নগুলো অনুসরণ করি। আমি আলম, পাঠ্যের কাছে নম্র, বিশ্লেষণে কঠোর। লিখি নিজের বোধ থেকে; চূড়ান্ত জ্ঞান একমাত্র আল্লাহর কাছে।",
      "bio_en": "The Quran’s words and numbers invite deep thought. I trace those traces. I'm Alam, humble before the text, rigorous in analysis. I write from my understanding; only ALLAH knows best.",
      "image_url": "https://res.cloudinary.com/coindyna/image/upload/i_am_alam.webp"
    },
    "category": {
      "id": "e5a19d08-41fb-489d-905e-88c9f52a71b2",
      "name_bn": "গবেষণা",
      "name_en": "Research",
      "slug": "research",
      "description_bn": "পবিত্র কুরআনের মূল শব্দতত্ত্ব, কসমিক ওওএস ফ্রেমওয়ার্ক এবং ৪:৮২ ফিল্টারের আলোকে মৌলিক গবেষণা ও বিশ্লেষণ।",
      "description_en": "Root-level linguistic, systemic, and philosophical Quranic research by Alam M.",
      "sort_order": 4,
      "is_restricted": false
    },
    "categories": [
      {
        "id": "e5a19d08-41fb-489d-905e-88c9f52a71b2",
        "name_bn": "গবেষণা",
        "name_en": "Research",
        "slug": "research",
        "description_bn": "পবিত্র কুরআনের মূল শব্দতত্ত্ব, কসমিক ওওএস ফ্রেমওয়ার্ক এবং ৪:৮২ ফিল্টারের আলোকে মৌলিক গবেষণা ও বিশ্লেষণ।",
        "description_en": "Root-level linguistic, systemic, and philosophical Quranic research by Alam M.",
        "sort_order": 4,
        "is_restricted": false
      },
      {
        "id": "9397b0e6-f196-47a1-80bd-fdfc98f82015",
        "name_bn": "কুরআনিক",
        "name_en": "Quranic",
        "slug": "quranic",
        "description_bn": "পবিত্র কুরআনের আয়াতভিত্তিক চিন্তাশীল আলোচনা, গভীর তাদাব্বুর ও জ্ঞান অন্বেষণ।",
        "description_en": "Quranic reflections, deep contemplation, and thematic explorations.",
        "sort_order": 2,
        "is_restricted": false
      }
    ]
  },
  {
    "id": "e5c4b3a2-1d0e-4f9a-8b7c-6d5e4f3a2b1c",
    "slug": "quranic-oaths-re-reading",
    "title_bn": "কুরআনে 'শপথ' নয়, বরং 'দেখো / দৃষ্টি দাও': প্রচলিত শপথবাচক আয়াতসমূহের সংকলন ও কুরআনকেন্দ্রিক পুনঃপাঠ",
    "title_en": "Not 'Oaths' but 'Behold / Direct Your Vision': A Quranic Compilation and Re-reading of Alleged Oath Verses",
    "excerpt_bn": "পরম স্রষ্টা কি তাঁর নিজের নশ্বর সৃষ্টির শপথ করার মুখাপেক্ষী? প্রচলিত অনুবাদে ব্যবহৃত 'শপথ/কসম'-এর সংকট উন্মোচন করে কুরআনের ২০টিরও বেশি সূরার প্রারম্ভিক আয়াতকে (সূর্য, চন্দ্র, নক্ষত্র, মহাকাল, প্রভাত, রজনী, বায়ুপ্রবাহ, পর্বতমালা ও মানবচেতনা) একত্র সংকলন এবং 'দেখো / দৃষ্টি দাও' (واو الاستدلال والتنبيه)-এর আলোয় বিশুদ্ধ কুরআনকেন্দ্রিক বোধের রূপরেখা।",
    "excerpt_en": "Does the Absolute Creator swear human-style oaths by His own mortal creations? Resolving the conventional 'oath' translation dilemma across 20+ Quranic surahs by interpreting the introductory 'Waw' as 'Behold / Direct your vision' (Waw al-Istidlal).",
    "cover_image_url": null,
    "published": true,
    "published_at": "2026-09-19T09:15:00.000Z",
    "created_at": "2026-09-19T09:15:00.000Z",
    "updated_at": "2026-09-20T00:00:00.000Z",
    "author_id": "38aa28c8-3535-4a1b-ba06-3d1e2792a9c1",
    "category_id": "9397b0e6-f196-47a1-80bd-fdfc98f82015",
    "category_ids": [
      "9397b0e6-f196-47a1-80bd-fdfc98f82015"
    ],
    "tags": [
      "কুরআনিক",
      "শপথ নয় দৃষ্টি দাও",
      "ওয়াও আল-ইস্তিদলাল",
      "লা উকসিমু",
      "মহাজাগতিক নিদর্শন",
      "তাদাব্বুর",
      "সূরা আশ-শামস",
      "সূরা আল-আসর",
      "সূরা আত-তারিক",
      "আলম এম."
    ],
    "author": {
      "id": "38aa28c8-3535-4a1b-ba06-3d1e2792a9c1",
      "name_bn": "আলম এম.",
      "name_en": "Alam M",
      "bio_bn": "কুরআনের শব্দ ও সংখ্যা গভীর চিন্তার আহ্বান জানায়। আমি সেই চিহ্নগুলো অনুসরণ করি। আমি আলম, পাঠ্যের কাছে নম্র, বিশ্লেষণে কঠোর। লিখি নিজের বোধ থেকে; চূড়ান্ত জ্ঞান একমাত্র আল্লাহর কাছে।",
      "bio_en": "The Quran’s words and numbers invite deep thought. I trace those traces. I'm Alam, humble before the text, rigorous in analysis. I write from my understanding; only ALLAH knows best.",
      "image_url": "https://res.cloudinary.com/coindyna/image/upload/i_am_alam.webp"
    },
    "category": {
      "id": "9397b0e6-f196-47a1-80bd-fdfc98f82015",
      "name_bn": "কুরআনিক",
      "name_en": "Quranic",
      "slug": "quranic",
      "description_bn": "পবিত্র কুরআনের আয়াতভিত্তিক চিন্তাশীল আলোচনা, গভীর তাদাব্বুর ও জ্ঞান অন্বেষণ।",
      "description_en": "Quranic reflections, deep contemplation, and thematic explorations.",
      "sort_order": 2,
      "is_restricted": false
    },
    "categories": [
      {
        "id": "9397b0e6-f196-47a1-80bd-fdfc98f82015",
        "name_bn": "কুরআনিক",
        "name_en": "Quranic",
        "slug": "quranic",
        "description_bn": "পবিত্র কুরআনের আয়াতভিত্তিক চিন্তাশীল আলোচনা, গভীর তাদাব্বুর ও জ্ঞান অন্বেষণ।",
        "description_en": "Quranic reflections, deep contemplation, and thematic explorations.",
        "sort_order": 2,
        "is_restricted": false
      }
    ]
  },
  {
    "id": "a8b9c0d1-e2f3-4a5b-6c7d-8e9f0a1b2c3d",
    "slug": "malaikah-cosmic-forces",
    "title_bn": "মালাইকা কি পৌরাণিক অবয়ব, নাকি মহাজাগতিক নির্বাহী বল? কুরআনের আলোয় মালাক ধারণার ভাষাতাত্ত্বিক ও বৈজ্ঞানিক পুনঃপাঠ",
    "title_en": "Are Mala'ikah Mythological Forms or Cosmic Executive Forces? A Linguistic and Scientific Re-reading of the Quranic Malak",
    "excerpt_bn": "কুরআনে مَلَائِكَة (মালাইকা) কি শুধুই ডানাওয়ালা মানুষরূপী পৌরাণিক অবয়ব, নাকি সৃষ্টির বাস্তবতায় আল্লাহর আদেশ কার্যকরকারী ‘মহাজাগতিক নির্বাহী বল’? ৩৫:১, ৬৬:৬, ৭০:৪, ৭৯:১–৫, ২:৩০–৩৪ ও ৪১:৩০-এর শব্দমূল, প্রাকৃতিক নিয়মের অপরিবর্তনীয়তা এবং আধুনিক পদার্থবিজ্ঞান ও কসমিক অপারেটিং সিস্টেমের আলোকে একটি গভীর সমন্বিত গবেষণা।",
    "excerpt_en": "Are Mala'ikah merely winged anthropomorphic mythologies, or the fundamental cosmic executive forces enforcing divine laws in the universe? An exhaustive Quranic and scientific investigation across Surah 35:1, 66:6, 70:4, 79:1-5, and 2:30-34.",
    "cover_image_url": null,
    "published": true,
    "published_at": "2026-09-19T08:35:00.000Z",
    "created_at": "2026-09-19T08:35:00.000Z",
    "updated_at": "2026-09-20T00:00:00.000Z",
    "author_id": "38aa28c8-3535-4a1b-ba06-3d1e2792a9c1",
    "category_id": "7f3d2a1b-4c5e-4689-a012-3456789abcde",
    "category_ids": [
      "7f3d2a1b-4c5e-4689-a012-3456789abcde",
      "9397b0e6-f196-47a1-80bd-fdfc98f82015"
    ],
    "tags": [
      "বিজ্ঞানভিত্তিক",
      "কুরআনিক",
      "মালাইকা",
      "মহাজাগতিক নির্বাহী বল",
      "সূরা ফাতির ৩৫:১",
      "সূরা তাহরীম ৬৬:৬",
      "সূরা মায়ারিজ ৭০:৪",
      "প্রকৃতির নিয়ম",
      "কসমিক ওওএস",
      "তাদাব্বুর",
      "আলম এম."
    ],
    "author": {
      "id": "38aa28c8-3535-4a1b-ba06-3d1e2792a9c1",
      "name_bn": "আলম এম.",
      "name_en": "Alam M",
      "bio_bn": "কুরআনের শব্দ ও সংখ্যা গভীর চিন্তার আহ্বান জানায়। আমি সেই চিহ্নগুলো অনুসরণ করি। আমি আলম, পাঠ্যের কাছে নম্র, বিশ্লেষণে কঠোর। লিখি নিজের বোধ থেকে; চূড়ান্ত জ্ঞান একমাত্র আল্লাহর কাছে।",
      "bio_en": "The Quran’s words and numbers invite deep thought. I trace those traces. I'm Alam, humble before the text, rigorous in analysis. I write from my understanding; only ALLAH knows best.",
      "image_url": "https://res.cloudinary.com/coindyna/image/upload/i_am_alam.webp"
    },
    "category": {
      "id": "7f3d2a1b-4c5e-4689-a012-3456789abcde",
      "name_bn": "বিজ্ঞানভিত্তিক",
      "name_en": "Scientific",
      "slug": "scientific",
      "description_bn": "পবিত্র কুরআনের আয়াতভিত্তিক বৈজ্ঞানিক বিশ্লেষণ, ইনফরমেশন থিওরি ও মহাজাগতিক অপারেটিং সিস্টেম ফ্রেমওয়ার্ক।",
      "description_en": "Scientific verse analysis, information theory, and Cosmic Operating System frameworks of the Holy Quran.",
      "sort_order": 1,
      "is_restricted": false
    },
    "categories": [
      {
        "id": "7f3d2a1b-4c5e-4689-a012-3456789abcde",
        "name_bn": "বিজ্ঞানভিত্তিক",
        "name_en": "Scientific",
        "slug": "scientific",
        "description_bn": "পবিত্র কুরআনের আয়াতভিত্তিক বৈজ্ঞানিক বিশ্লেষণ, ইনফরমেশন থিওরি ও মহাজাগতিক অপারেটিং সিস্টেম ফ্রেমওয়ার্ক।",
        "description_en": "Scientific verse analysis, information theory, and Cosmic Operating System frameworks of the Holy Quran.",
        "sort_order": 1,
        "is_restricted": false
      },
      {
        "id": "9397b0e6-f196-47a1-80bd-fdfc98f82015",
        "name_bn": "কুরআনিক",
        "name_en": "Quranic",
        "slug": "quranic",
        "description_bn": "পবিত্র কুরআনের আয়াতভিত্তিক চিন্তাশীল আলোচনা, গভীর তাদাব্বুর ও জ্ঞান অন্বেষণ।",
        "description_en": "Quranic reflections, deep contemplation, and thematic explorations.",
        "sort_order": 2,
        "is_restricted": false
      }
    ]
  },
  {
    "id": "f1b8c3d2-45e6-47a9-82c1-3d4e5f6a7b89",
    "slug": "bakkah-qiblah-tawaf-ruku-sajdah",
    "title_bn": "বাইত কি শুধু ঘর? বাক্কাহ, কিবলা, তাওয়াফ, রুকূ, সিজদা এবং ইবরাহিমের উন্নীত করা ভিত্তি",
    "title_en": "Is Bayt Merely a House? Bakkah, Qiblah, Tawaf, Ruku, Sajdah and the Raised Foundations of Ibrahim",
    "excerpt_bn": "কুরআনে بَيْت (bayt) কি সর্বত্র কেবল একটি ইট-পাথরের ভবন, নাকি এর বিস্তৃত কার্যগত অর্থ রয়েছে? ৩:৯৬–৯৭, ৪:৮২, ১০:৮৭, ৪৮:২৪, ২:১২৫–১২৯, ২২:২৬–২৯ ও ৫:৩-এর আলোকে বাক্কাহ, কিবলা, তাওয়াফ, রুকূ, সিজদা, কাওয়ায়িদ এবং বিশ্বজনীন হুদার একটি ভারসাম্যপূর্ণ ও তথ্যভিত্তিক কুরআনকেন্দ্রিক ভাষাতাত্ত্বিক অনুসন্ধান।",
    "excerpt_en": "Is 'Bayt' in the Quran merely a physical house, or does it embody a profound operational orientation? A deep linguistic and thematic exploration of Bakkah, Qiblah, Tawaf, Ruku, Sajdah, and Ibrahim's raised foundations across 3:96, 10:87, 2:125-129, 22:26-29, and 4:82.",
    "cover_image_url": null,
    "published": true,
    "published_at": "2026-09-19T06:35:00.000Z",
    "created_at": "2026-09-19T06:35:00.000Z",
    "updated_at": "2026-09-22T20:46:00.000Z",
    "author_id": "38aa28c8-3535-4a1b-ba06-3d1e2792a9c1",
    "category_id": "9397b0e6-f196-47a1-80bd-fdfc98f82015",
    "category_ids": [
      "9397b0e6-f196-47a1-80bd-fdfc98f82015",
      "e5a19d08-41fb-489d-905e-88c9f52a71b2"
    ],
    "tags": [
      "কুরআনিক",
      "গবেষণা",
      "বাইত",
      "বাক্কাহ ও মক্কা",
      "সূরা আলে ইমরান ৩:৯৬-৯৭",
      "সূরা আল-বাকারাহ ২:১২৫-১২৯",
      "সূরা ইউনুস ১০:৮৭",
      "সূরা আল-হাজ্জ ২২:২৬-২৯",
      "তাওয়াফ ও সিজদা",
      "কাওয়ায়িদ ও ভিত্তি",
      "কিবলা ও হুদা",
      "তাদাব্বুর",
      "আলম এম."
    ],
    "author": {
      "id": "38aa28c8-3535-4a1b-ba06-3d1e2792a9c1",
      "name_bn": "আলম এম.",
      "name_en": "Alam M",
      "bio_bn": "কুরআনের শব্দ ও সংখ্যা গভীর চিন্তার আহ্বান জানায়। আমি সেই চিহ্নগুলো অনুসরণ করি। আমি আলম, পাঠ্যের কাছে নম্র, বিশ্লেষণে কঠোর। লিখি নিজের বোধ থেকে; চূড়ান্ত জ্ঞান একমাত্র আল্লাহর কাছে।",
      "bio_en": "The Quran’s words and numbers invite deep thought. I trace those traces. I'm Alam, humble before the text, rigorous in analysis. I write from my understanding; only ALLAH knows best.",
      "image_url": "https://res.cloudinary.com/coindyna/image/upload/i_am_alam.webp"
    },
    "category": {
      "id": "9397b0e6-f196-47a1-80bd-fdfc98f82015",
      "name_bn": "কুরআনিক",
      "name_en": "Quranic",
      "slug": "quranic",
      "description_bn": "পবিত্র কুরআনের আয়াতভিত্তিক চিন্তাশীল আলোচনা, গভীর তাদাব্বুর ও জ্ঞান অন্বেষণ।",
      "description_en": "Quranic reflections, deep contemplation, and thematic explorations.",
      "sort_order": 2,
      "is_restricted": false
    },
    "categories": [
          {
                "id": "9397b0e6-f196-47a1-80bd-fdfc98f82015",
                "name_bn": "কুরআনিক",
                "name_en": "Quranic",
                "slug": "quranic",
                "description_bn": "পবিত্র কুরআনের আয়াতভিত্তিক চিন্তাশীল আলোচনা, গভীর তাদাব্বুর ও জ্ঞান অন্বেষণ।",
                "description_en": "Quranic reflections, deep contemplation, and thematic explorations.",
                "sort_order": 2,
                "is_restricted": false
          },
          {
                "id": "e5a19d08-41fb-489d-905e-88c9f52a71b2",
                "name_bn": "গবেষণা",
                "name_en": "Research",
                "slug": "research",
                "description_bn": "পবিত্র কুরআনের মূল শব্দতত্ত্ব, কসমিক ওওএস ফ্রেমওয়ার্ক এবং ৪:৮২ ফিল্টারের আলোকে মৌলিক গবেষণা ও বিশ্লেষণ।",
                "description_en": "Root-level linguistic, systemic, and philosophical Quranic research by Alam M.",
                "sort_order": 4,
                "is_restricted": false
          }
    ]
  },
  {
    "id": "e7d142f8-58bc-49e1-93c4-1a2b3c4d5e67",
    "slug": "durood-salat-33-56",
    "title_bn": "দরুদ, সালাত ও ৩৩:৫৬ — কুরআন আসলে কী নির্দেশ দিয়েছে?",
    "title_en": "Durood, Salat and 33:56 — What Did the Quran Actually Command?",
    "excerpt_bn": "৩৩:৫৬ আয়াতে মুমিনদের নবীর ওপর صَلُّوا عَلَيْهِ ও وَسَلِّمُوا تَسْلِيمًا-এর সরাসরি নির্দেশ রয়েছে। কিন্তু صَلَاة / يُصَلِّي / صَلُّوا-এর কুরআনিক অর্থ কী? ৩৩:৪৩, ৯:১০৩, ২:২৮৫, ৪৯:১৩ ও ৩৯:৪৫-এর আলোকে ৩৩:৫৬ কি পরবর্তী প্রচলিত নির্দিষ্ট দরুদে ইবরাহিমকে বাধ্যতামূলক করেছে, নাকি এর গভীরে রয়েছে সমর্থন, আনুগত্য ও সংযোগের এক সুদূরপ্রসারী কুরআনিক নির্দেশনা?",
    "excerpt_en": "Surah 33:56 commands believers to send Salah upon the Prophet and submit completely. What is the Quranic essence of Salah in 33:43, 9:103, and 33:56? Does it prescribe a rigid subsequent formula, or a profound orientation of commitment and support?",
    "cover_image_url": null,
    "published": true,
    "published_at": "2026-09-19T00:20:00.000Z",
    "created_at": "2026-09-19T00:20:00.000Z",
    "updated_at": "2026-09-20T00:00:00.000Z",
    "author_id": "38aa28c8-3535-4a1b-ba06-3d1e2792a9c1",
    "category_id": "9397b0e6-f196-47a1-80bd-fdfc98f82015",
    "tags": [
      "কুরআনিক",
      "দরুদ ও সালাত",
      "সূরা আল-আহযাব ৩৩:৫৬",
      "সূরা আল-আহযাব ৩৩:৪৩",
      "সূরা আত-তাওবা ৯:১০৩",
      "শব্দমূল অনুসন্ধান",
      "দরুদে ইবরাহিম",
      "তাদাব্বুর",
      "আলম এম."
    ],
    "author": {
      "id": "38aa28c8-3535-4a1b-ba06-3d1e2792a9c1",
      "name_bn": "আলম এম.",
      "name_en": "Alam M",
      "bio_bn": "কুরআনের শব্দ ও সংখ্যা গভীর চিন্তার আহ্বান জানায়। আমি সেই চিহ্নগুলো অনুসরণ করি। আমি আলম, পাঠ্যের কাছে নম্র, বিশ্লেষণে কঠোর। লিখি নিজের বোধ থেকে; চূড়ান্ত জ্ঞান একমাত্র আল্লাহর কাছে।",
      "bio_en": "The Quran’s words and numbers invite deep thought. I trace those traces. I'm Alam, humble before the text, rigorous in analysis. I write from my understanding; only ALLAH knows best.",
      "image_url": "https://res.cloudinary.com/coindyna/image/upload/i_am_alam.webp"
    },
    "category": {
      "id": "9397b0e6-f196-47a1-80bd-fdfc98f82015",
      "name_bn": "কুরআনিক",
      "name_en": "Quranic",
      "slug": "quranic",
      "description_bn": "পবিত্র কুরআনের আয়াতভিত্তিক চিন্তাশীল আলোচনা, গভীর তাদাব্বুর ও জ্ঞান অন্বেষণ।",
      "description_en": "Quranic reflections, deep contemplation, and thematic explorations.",
      "sort_order": 2,
      "is_restricted": false
    }
  },
  {
    "id": "d2b519e8-46c7-43a0-8e1f-7b91c3d05e21",
    "slug": "salat-travel-an-nisa-4",
    "title_bn": "সফরে কি সত্যিই সালাত অর্ধেক হয়ে যায়? সূরা আন-নিসা ৪:১০১–১০৩-এর একটি কুরআনকেন্দ্রিক পাঠ",
    "title_en": "Does Salat Really Get Halved During Travel? A Quran-Centric Reading of Surah An-Nisa 4:101-103",
    "excerpt_bn": "কুরআনে কি সালাতের 'রাকাত' নামে কোনো একক নির্ধারণ করা হয়েছে যার অর্ধেক করা সম্ভব? সূরা আন-নিসার ৪:৯৫–১০৫-এর সামগ্রিক প্রেক্ষাপটে قصر (কসর), صلاة (সালাত), سجد (সাজদা), ذكر (যিকর), أقام (ইক্বামাহ) ও موقوت (মাওকূত)-এর ভাষাতাত্ত্বিক, পদ্ধতিগত ও ধারাবাহিক অনুসন্ধান।",
    "excerpt_en": "Does the Quran define a unit called 'rak'ah' that can be halved? An in-depth Quranic and linguistic exploration of Qasr, Salah, Sajdah, Dhikr, and Mawqut across Surah An-Nisa 4:95-105.",
    "cover_image_url": null,
    "published": true,
    "published_at": "2026-09-19T00:15:00.000Z",
    "created_at": "2026-09-19T00:15:00.000Z",
    "updated_at": "2026-09-20T00:00:00.000Z",
    "author_id": "38aa28c8-3535-4a1b-ba06-3d1e2792a9c1",
    "category_id": "9397b0e6-f196-47a1-80bd-fdfc98f82015",
    "tags": [
      "কুরআনিক",
      "সালাত কসর",
      "সূরা আন-নিসা ৪:১০১-১০৩",
      "সালাতুল খাওফ",
      "কুরআনকেন্দ্রিক পাঠ",
      "শব্দমূল অনুসন্ধান",
      "যিকর ও সালাত",
      "মাওকূত",
      "তাদাব্বুর",
      "আলম এম."
    ],
    "author": {
      "id": "38aa28c8-3535-4a1b-ba06-3d1e2792a9c1",
      "name_bn": "আলম এম.",
      "name_en": "Alam M",
      "bio_bn": "কুরআনের শব্দ ও সংখ্যা গভীর চিন্তার আহ্বান জানায়। আমি সেই চিহ্নগুলো অনুসরণ করি। আমি আলম, পাঠ্যের কাছে নম্র, বিশ্লেষণে কঠোর। লিখি নিজের বোধ থেকে; চূড়ান্ত জ্ঞান একমাত্র আল্লাহর কাছে।",
      "bio_en": "The Quran’s words and numbers invite deep thought. I trace those traces. I'm Alam, humble before the text, rigorous in analysis. I write from my understanding; only ALLAH knows best.",
      "image_url": "https://res.cloudinary.com/coindyna/image/upload/i_am_alam.webp"
    },
    "category": {
      "id": "9397b0e6-f196-47a1-80bd-fdfc98f82015",
      "name_bn": "কুরআনিক",
      "name_en": "Quranic",
      "slug": "quranic",
      "description_bn": "পবিত্র কুরআনের আয়াতভিত্তিক চিন্তাশীল আলোচনা, গভীর তাদাব্বুর ও জ্ঞান অন্বেষণ।",
      "description_en": "Quranic reflections, deep contemplation, and thematic explorations.",
      "sort_order": 2,
      "is_restricted": false
    }
  },
  {
    "id": "b5e391c4-72a8-48b2-a4f6-8c9f0d1e3a45",
    "slug": "surah-fatihah-gateway-quran",
    "title_bn": "সূরা আল-ফাতিহা: শুধু পাঠ নয়, কুরআন বোঝার জন্য একটি বোধের দরজা",
    "title_en": "Surah Al-Fatiha: Beyond Recitation, A Gateway to Understanding the Quran",
    "excerpt_bn": "সূরা আল-ফাতিহা কি কেবল একটি বহুলপাঠ্য সূচনা, নাকি মানুষের চিন্তা, রব্বত্ব, রহমত, দীন, ইবাদত ও মুস্তাকীম পথ উপলব্ধির একটি সুসংহত প্রবেশদ্বার? ফা-তা-হা, ইসম, রহম, হামদ, রব, আলামীন, মালিক, দীন, আবদ, আওন, হাদা, কাওম এবং আক্বল ধাতুর আলোকে ৪:৮২ নীতির ভিত্তিতে গভীর তাত্ত্বিক ও শব্দতাত্ত্বিক অনুসন্ধান।",
    "excerpt_en": "Is Surah Al-Fatiha merely a recited preface or an intellectual and spiritual gateway to understanding the entire Quran? An in-depth linguistic and systemic exploration of its root concepts and transformative questions.",
    "cover_image_url": null,
    "published": true,
    "published_at": "2026-09-18T23:55:00.000Z",
    "created_at": "2026-09-18T23:55:00.000Z",
    "updated_at": "2026-09-20T00:00:00.000Z",
    "author_id": "38aa28c8-3535-4a1b-ba06-3d1e2792a9c1",
    "category_id": "9397b0e6-f196-47a1-80bd-fdfc98f82015",
    "tags": [
      "কুরআনিক",
      "সূরা আল-ফাতিহা",
      "শব্দমূল অনুসন্ধান",
      "উন্মোচন",
      "রব্বুল আলামীন",
      "আর-রহমান আর-রহীম",
      "ইয়্যা কা না'বুদু",
      "সিরাতাল মুস্তাকীম",
      "তাদাব্বুর",
      "আলম এম."
    ],
    "author": {
      "id": "38aa28c8-3535-4a1b-ba06-3d1e2792a9c1",
      "name_bn": "আলম এম.",
      "name_en": "Alam M",
      "bio_bn": "কুরআনের শব্দ ও সংখ্যা গভীর চিন্তার আহ্বান জানায়। আমি সেই চিহ্নগুলো অনুসরণ করি। আমি আলম, পাঠ্যের কাছে নম্র, বিশ্লেষণে কঠোর। লিখি নিজের বোধ থেকে; চূড়ান্ত জ্ঞান একমাত্র আল্লাহর কাছে।",
      "bio_en": "The Quran’s words and numbers invite deep thought. I trace those traces. I'm Alam, humble before the text, rigorous in analysis. I write from my understanding; only ALLAH knows best.",
      "image_url": "https://res.cloudinary.com/coindyna/image/upload/i_am_alam.webp"
    },
    "category": {
      "id": "9397b0e6-f196-47a1-80bd-fdfc98f82015",
      "name_bn": "কুরআনিক",
      "name_en": "Quranic",
      "slug": "quranic",
      "description_bn": "পবিত্র কুরআনের আয়াতভিত্তিক চিন্তাশীল আলোচনা, গভীর তাদাব্বুর ও জ্ঞান অন্বেষণ।",
      "description_en": "Quranic reflections, deep contemplation, and thematic explorations.",
      "sort_order": 2,
      "is_restricted": false
    }
  },
  {
    "id": "a87f4c1e-92d6-48b3-b1d5-8f6a9e2c4510",
    "slug": "quranic-salat-beyond-conventions",
    "title_bn": "কুরআনের ‘সালাত’: নামাজের প্রচলিত ধারণার বাইরে একটি কুরআনিক অনুসন্ধান",
    "title_en": "The Quranic 'Salat': A Quranic Exploration Beyond Conventional Notions of Namaz",
    "excerpt_bn": "কুরআনে সালাত (الصَّلَاة) একটি অত্যন্ত গুরুত্বপূর্ণ শব্দ। প্রচলিত ধারণা অনুযায়ী সালাত মানেই কি কেবল শারীরিক নামাজ? সংস্কৃত 'নমস + অজ' বনাম ফারসি 'নামাজ'-এর ব্যুৎপত্তি, ৩৩:৪৩-এ আল্লাহর সালাত ও অন্ধকার থেকে আলোতে উত্তরণ, যিকর, ফাহশা ও মুনকার নিবৃত্তি, মাউন ও মুনাফিকদের সালাত এবং ৪:৮২ নীতির আলোকে গভীর তাত্ত্বিক ও শব্দতাত্ত্বিক অনুসন্ধান।",
    "excerpt_en": "Is Quranic Salat identical to conventional Namaz? A linguistic and conceptual exploration of Salah, the etymology of 'Namaz', Allah's Salah in Surah 33:43, Dhikr, moral restraint, Surah Al-Ma'un, and Surah 4:82.",
    "cover_image_url": null,
    "published": true,
    "published_at": "2026-09-18T22:20:00.000Z",
    "created_at": "2026-09-18T22:20:00.000Z",
    "updated_at": "2026-09-20T00:00:00.000Z",
    "author_id": "38aa28c8-3535-4a1b-ba06-3d1e2792a9c1",
    "category_id": "9397b0e6-f196-47a1-80bd-fdfc98f82015",
    "tags": [
      "কুরআনিক",
      "সালাত",
      "নামাজ",
      "কুরআনিক সালাত",
      "শব্দমূল অনুসন্ধান",
      "সূরা আহযাব ৩৩:৪৩",
      "সূরা আনকাবূত ২৯:৪৫",
      "সূরা মাউন",
      "তাদাব্বুর",
      "আলম এম."
    ],
    "author": {
      "id": "38aa28c8-3535-4a1b-ba06-3d1e2792a9c1",
      "name_bn": "আলম এম.",
      "name_en": "Alam M",
      "bio_bn": "কুরআনের শব্দ ও সংখ্যা গভীর চিন্তার আহ্বান জানায়। আমি সেই চিহ্নগুলো অনুসরণ করি। আমি আলম, পাঠ্যের কাছে নম্র, বিশ্লেষণে কঠোর। লিখি নিজের বোধ থেকে; চূড়ান্ত জ্ঞান একমাত্র আল্লাহর কাছে।",
      "bio_en": "The Quran’s words and numbers invite deep thought. I trace those traces. I'm Alam, humble before the text, rigorous in analysis. I write from my understanding; only ALLAH knows best.",
      "image_url": "https://res.cloudinary.com/coindyna/image/upload/i_am_alam.webp"
    },
    "category": {
      "id": "9397b0e6-f196-47a1-80bd-fdfc98f82015",
      "name_bn": "কুরআনিক",
      "name_en": "Quranic",
      "slug": "quranic",
      "description_bn": "পবিত্র কুরআনের আয়াতভিত্তিক চিন্তাশীল আলোচনা, গভীর তাদাব্বুর ও জ্ঞান অন্বেষণ।",
      "description_en": "Quranic reflections, deep contemplation, and thematic explorations.",
      "sort_order": 2,
      "is_restricted": false
    }
  },
  {
    "id": "9c4b72ef-5f1e-4cb8-bdf4-f7b587e91d03",
    "slug": "quran-and-modern-science",
    "title_bn": "কুরআন ও আধুনিক বিজ্ঞান: বিরোধ, নাকি পাঠের ভুল?",
    "title_en": "The Quran and Modern Science: Conflict or Misreading?",
    "excerpt_bn": "কুরআন ও বিজ্ঞানের আপাত বিরোধ কি বাস্তব, নাকি অনুবাদ ও পাঠের ভুল? ছয় দিন বনাম ছয় পর্যায়, সাত আসমান, যুলকারনাইনের সূর্যের অস্তগমন এবং মহাজাগতিক গতিশীলতার প্রেক্ষাপটে সূরা নিসার ৪:৮২ নীতির আলোকে গভীর তাত্ত্বিক ও ভাষাতাত্ত্বিক অনুসন্ধান।",
    "excerpt_en": "Is the apparent conflict between the Quran and science real or a misreading of text and translation? An in-depth linguistic and systemic exploration of the Six Ayyam, Seven Heavens, and celestial motion through Surah An-Nisa 4:82.",
    "cover_image_url": null,
    "published": true,
    "published_at": "2026-09-18T01:30:00.000Z",
    "created_at": "2026-09-18T01:30:00.000Z",
    "updated_at": "2026-09-20T00:00:00.000Z",
    "author_id": "38aa28c8-3535-4a1b-ba06-3d1e2792a9c1",
    "category_id": "9397b0e6-f196-47a1-80bd-fdfc98f82015",
    "tags": [
      "কুরআনিক",
      "কুরআন ও আধুনিক বিজ্ঞান",
      "ছয় আয়্যাম",
      "সাত আসমান",
      "যুলকারনাইন",
      "মহাজাগতিক গতিশীলতা",
      "তাদাব্বুর",
      "সূরা নিসা ৪:৮২",
      "অনুবাদ বনাম পাঠ",
      "আলম এম."
    ],
    "author": {
      "id": "38aa28c8-3535-4a1b-ba06-3d1e2792a9c1",
      "name_bn": "আলম এম.",
      "name_en": "Alam M",
      "bio_bn": "কুরআনের শব্দ ও সংখ্যা গভীর চিন্তার আহ্বান জানায়। আমি সেই চিহ্নগুলো অনুসরণ করি। আমি আলম, পাঠ্যের কাছে নম্র, বিশ্লেষণে কঠোর। লিখি নিজের বোধ থেকে; চূড়ান্ত জ্ঞান একমাত্র আল্লাহর কাছে।",
      "bio_en": "The Quran’s words and numbers invite deep thought. I trace those traces. I'm Alam, humble before the text, rigorous in analysis. I write from my understanding; only ALLAH knows best.",
      "image_url": "https://res.cloudinary.com/coindyna/image/upload/i_am_alam.webp"
    },
    "category": {
      "id": "9397b0e6-f196-47a1-80bd-fdfc98f82015",
      "name_bn": "কুরআনিক",
      "name_en": "Quranic",
      "slug": "quranic",
      "description_bn": "পবিত্র কুরআনের আয়াতভিত্তিক চিন্তাশীল আলোচনা, গভীর তাদাব্বুর ও জ্ঞান অন্বেষণ।",
      "description_en": "Quranic reflections, deep contemplation, and thematic explorations.",
      "sort_order": 2,
      "is_restricted": false
    }
  },
  {
    "id": "16ccf181-b311-4060-b30e-208e1ee58543",
    "slug": "sujood-depth-surrender-life",
    "title_bn": "সিজদা: শব্দের গভীরতা থেকে জীবনের সমর্পণ",
    "title_en": "Sujood: From the Depth of the Word to the Surrender of Life",
    "excerpt_bn": "সিজদা কি কেবল মাটিতে কপাল রাখার একটি শারীরিক ভঙ্গি, নাকি এর ভেতরে লুকিয়ে আছে মানুষের অস্তিত্ব, চেতনা ও কর্মের সঙ্গে স্রষ্টার বিধানের এক গভীর সংযোগ? সাজাদা (سَجَدَ) ধাতুর অর্থ, সিজদার প্রকারভেদ, সূরা আর-রাদ (১৩:১৫) এবং সূরা নিসার (৪:১০২-১০৩) যুদ্ধক্ষেত্রে সালাতুল খাওফের প্রেক্ষাপটে সিজদার গভীর তাৎপর্য।",
    "excerpt_en": "Is Sujood merely a physical posture, or a profound submission of human existence, consciousness, and action to Divine Law? Exploring the linguistic root of Sajada, types of Sujood, Surah Ar-Ra'd 13:15, and the command in Surah An-Nisa 4:102-103 during battle.",
    "cover_image_url": null,
    "published": true,
    "published_at": "2026-09-18T00:15:00.000Z",
    "created_at": "2026-09-18T00:15:00.000Z",
    "updated_at": "2026-09-20T00:00:00.000Z",
    "author_id": "38aa28c8-3535-4a1b-ba06-3d1e2792a9c1",
    "category_id": "9397b0e6-f196-47a1-80bd-fdfc98f82015",
    "tags": [
      "কুরআনিক",
      "সিজদা",
      "শব্দের গভীরতা",
      "জীবনের সমর্পণ",
      "সাজাদা ধাতু",
      "সূরা নিসা ৪:১০২",
      "সালাতুল খাওফ",
      "সূরা আর-রাদ",
      "সিজদা তিলাওয়াত",
      "আলম এম."
    ],
    "author": {
      "id": "38aa28c8-3535-4a1b-ba06-3d1e2792a9c1",
      "name_bn": "আলম এম.",
      "name_en": "Alam M",
      "bio_bn": "কুরআনের শব্দ ও সংখ্যা গভীর চিন্তার আহ্বান জানায়। আমি সেই চিহ্নগুলো অনুসরণ করি। আমি আলম, পাঠ্যের কাছে নম্র, বিশ্লেষণে কঠোর। লিখি নিজের বোধ থেকে; চূড়ান্ত জ্ঞান একমাত্র আল্লাহর কাছে।",
      "bio_en": "The Quran’s words and numbers invite deep thought. I trace those traces. I'm Alam, humble before the text, rigorous in analysis. I write from my understanding; only ALLAH knows best.",
      "image_url": "https://res.cloudinary.com/coindyna/image/upload/i_am_alam.webp"
    },
    "category": {
      "id": "9397b0e6-f196-47a1-80bd-fdfc98f82015",
      "name_bn": "কুরআনিক",
      "name_en": "Quranic",
      "slug": "quranic",
      "description_bn": "পবিত্র কুরআনের আয়াতভিত্তিক চিন্তাশীল আলোচনা, গভীর তাদাব্বুর ও জ্ঞান অন্বেষণ।",
      "description_en": "Quranic reflections, deep contemplation, and thematic explorations.",
      "sort_order": 2,
      "is_restricted": false
    }
  },
{
    "id": "90aa858c-b44e-4263-a2cd-cdaaccb248f6",
    "slug": "qiblah-direction-or-quest",
    "title_bn": "কিবলা: কেবল দিক নয়, কেন্দ্রের সন্ধান",
    "title_en": "Qiblah: Not Merely a Direction, but the Quest for the Center",
    "excerpt_bn": "কিবলা কি কেবল একটি ভৌগোলিক দিক, নাকি চেতনার এক অভিন্ন কেন্দ্র? ইব্রাহিম (আ.), কাবার ভিত্তি, 'মিল্লাতে ইব্রাহিম', 'রুখ' (وجه) বা অভ্যন্তরীণ অভিমুখ, 'হানিফ', 'উম্মাহ' এবং কিবলা পরিবর্তনের গভীর তাত্ত্বিক, ভাষাতাত্ত্বিক ও প্রায়োগিক বিশ্লেষণ।",
    "excerpt_en": "Is Qiblah merely a geographic orientation or a unified center of consciousness? An in-depth Quranic exposition exploring Ibrahim, the foundations of the Ka'bah, Millat Ibrahim, the concept of 'Rukh' (Wajh/Orientation), Hanif, and the spiritual test of Qiblah.",
    "cover_image_url": null,
    "published": true,
    "published_at": "2026-09-17T16:45:00.000Z",
    "created_at": "2026-09-17T16:45:00.000Z",
    "updated_at": "2026-09-17T16:45:00.000Z",
    "author_id": "38aa28c8-3535-4a1b-ba06-3d1e2792a9c1",
    "category_id": "9397b0e6-f196-47a1-80bd-fdfc98f82015",
    "tags": [
      "কুরআনিক",
      "কিবলা",
      "রুখ ও অভিমুখ",
      "মিল্লাতে ইব্রাহিম",
      "সিরাতে মুস্তাকিম",
      "উম্মাতে ওয়াসাত",
      "কাবার ভিত্তি",
      "হানিফ",
      "সূরা আল-বাকারা",
      "আলম এম."
    ],
    "author": {
      "id": "38aa28c8-3535-4a1b-ba06-3d1e2792a9c1",
      "name_bn": "আলম এম.",
      "name_en": "Alam M",
      "bio_bn": "কুরআনের শব্দ ও সংখ্যা গভীর চিন্তার আহ্বান জানায়। আমি সেই চিহ্নগুলো অনুসরণ করি। আমি আলম, পাঠ্যের কাছে নম্র, বিশ্লেষণে কঠোর। লিখি নিজের বোধ থেকে; চূড়ান্ত জ্ঞান একমাত্র আল্লাহর কাছে।",
      "bio_en": "The Quran’s words and numbers invite deep thought. I trace those traces. I'm Alam, humble before the text, rigorous in analysis. I write from my understanding; only ALLAH knows best.",
      "image_url": "https://res.cloudinary.com/coindyna/image/upload/i_am_alam.webp"
    },
    "category": {
      "id": "9397b0e6-f196-47a1-80bd-fdfc98f82015",
      "name_bn": "কুরআনিক",
      "name_en": "Quranic",
      "slug": "quranic",
      "description_bn": "পবিত্র কুরআনের আয়াতভিত্তিক চিন্তাশীল আলোচনা, গভীর তাদাব্বুর ও জ্ঞান অন্বেষণ।",
      "description_en": "Quranic reflections, deep contemplation, and thematic explorations.",
      "sort_order": 2,
      "is_restricted": false
    }
  },
{
    "id": "fe55b30d-036c-4cd4-9ccd-23abca65856f",
    "slug": "quran-blueprint-inner-essence",
    "title_bn": "কুরআন: মানুষের অন্তর্গত সত্তাকে গড়ে তোলার জীবন-প্রণালী",
    "title_en": "The Quran: A Blueprint for Cultivating the Inner Human Essence",
    "excerpt_bn": "কুরআন কেবল পাঠের কোনো আচারগ্রন্থ নয়; এটি মানুষের চিন্তা, উপলব্ধি, বিবেক ও জীবন পরিচালনার এক সামগ্রিক জীবন-প্রণালী। সূরা আল-বাকারার আয়নায় গায়েব, সালাত, রিযক, আত্ম-সমালোচনা, পরীক্ষা ও প্রকৃতির নিখুঁত যোগসূত্রের এক গভীর তাত্ত্বিক ও প্রায়োগিক বিশ্লেষণ।",
    "excerpt_en": "Beyond ritualistic recitation: The Quran as a comprehensive methodology for human consciousness, ethical transformation, and cognitive development. An in-depth reflective exposition of guidance, prayer, rizq, self-critique, and cosmic observation through Surah Al-Baqarah.",
    "cover_image_url": null,
    "published": true,
    "published_at": "2026-09-17T04:55:00.000Z",
    "created_at": "2026-09-17T04:55:00.000Z",
    "updated_at": "2026-09-17T04:55:00.000Z",
    "author_id": "38aa28c8-3535-4a1b-ba06-3d1e2792a9c1",
    "category_id": "9397b0e6-f196-47a1-80bd-fdfc98f82015",
    "tags": [
      "কুরআনিক",
      "জীবন-প্রণালী",
      "অন্তর্গত সত্তা",
      "সূরা আল-বাকারা",
      "হুদান লিল মুত্তাকীন",
      "সালাত",
      "রিযক",
      "সবর",
      "আত্মসমালোচনা",
      "প্রকৃতি ও পর্যবেক্ষণ",
      "৪:৮২ ফিল্টার",
      "আলম এম."
    ],
    "author": {
      "id": "38aa28c8-3535-4a1b-ba06-3d1e2792a9c1",
      "name_bn": "আলম এম.",
      "name_en": "Alam M",
      "bio_bn": "কুরআনের শব্দ ও সংখ্যা গভীর চিন্তার আহ্বান জানায়। আমি সেই চিহ্নগুলো অনুসরণ করি। আমি আলম, পাঠ্যের কাছে নম্র, বিশ্লেষণে কঠোর। লিখি নিজের বোধ থেকে; চূড়ান্ত জ্ঞান একমাত্র আল্লাহর কাছে।",
      "bio_en": "The Quran’s words and numbers invite deep thought. I trace those traces. I'm Alam, humble before the text, rigorous in analysis. I write from my understanding; only ALLAH knows best.",
      "image_url": "https://res.cloudinary.com/coindyna/image/upload/i_am_alam.webp"
    },
    "category": {
      "id": "9397b0e6-f196-47a1-80bd-fdfc98f82015",
      "name_bn": "কুরআনিক",
      "name_en": "Quranic",
      "slug": "quranic",
      "description_bn": "পবিত্র কুরআনের আয়াতভিত্তিক চিন্তাশীল আলোচনা, গভীর তাদাব্বুর ও জ্ঞান অন্বেষণ।",
      "description_en": "Quranic reflections, deep contemplation, and thematic explorations.",
      "sort_order": 2,
      "is_restricted": false
    }
  },
{
    "id": "5a01108e-7f92-479f-99e7-86e16e167c6b",
    "slug": "sujud-ruku-dual-rules",
    "title_bn": "সিজদা বনাম রুকু: ওওএস (OOS) মেমরির দুই রুলস মেকানিজম",
    "title_en": "Sujud vs Ruku: The Dual Rules Mechanism of OOS Memory and Cognitive Processing",
    "excerpt_bn": "মাস্টার কার্নেল প্রম্পটের গ্লোবাল ডিকশনারি অনুযায়ী মানব চেতনার প্রসেসরে সিজদা (Zero-Resistance Grounding) ও রুকু (Network Coordination)-এর ইন্টারলকড চেইন রিঅ্যাকশন এবং 'যিনি প্রকৃত সিজদাকারী তিনিই গ্রিডের আসল রুকুকারী'—এর সিস্টেমিক ও গাণিতিক জাস্টিস প্রুফ।",
    "excerpt_en": "Decoding the neuro-cognitive processor through the Cosmic OS framework: analyzing Sujud as individual zero-resistance grounding and Ruku as collective network coordination, demonstrating why true personal surrender is the mathematical prerequisite for systemic social justice.",
    "cover_image_url": null,
    "published": true,
    "published_at": "2026-09-17T03:52:00.000Z",
    "created_at": "2026-09-17T03:52:00.000Z",
    "updated_at": "2026-09-17T03:52:00.000Z",
    "author_id": "38aa28c8-3535-4a1b-ba06-3d1e2792a9c1",
    "category_id": "9046c108-9d88-46bc-a84b-2e563b7527d1",
    "tags": [
      "কুরআন ও বিজ্ঞান",
      "সিজদা",
      "রুকু",
      "ওওএস মেমরি",
      "কসমিক ওওএস",
      "সিস্টেম ডায়নামিকস",
      "কগনিটিভ প্রসেসর",
      "নেটওয়ার্ক কোঅর্ডিনেশন",
      "৪:৮২ ফিল্টার",
      "আলম এম."
    ],
    "author": {
      "id": "38aa28c8-3535-4a1b-ba06-3d1e2792a9c1",
      "name_bn": "আলম এম.",
      "name_en": "Alam M",
      "bio_bn": "কুরআনের শব্দ ও সংখ্যা গভীর চিন্তার আহ্বান জানায়। আমি সেই চিহ্নগুলো অনুসরণ করি। আমি আলম, পাঠ্যের কাছে নম্র, বিশ্লেষণে কঠোর। লিখি নিজের বোধ থেকে; চূড়ান্ত জ্ঞান একমাত্র আল্লাহর কাছে।",
      "bio_en": "The Quran’s words and numbers invite deep thought. I trace those traces. I'm Alam, humble before the text, rigorous in analysis. I write from my understanding; only ALLAH knows best.",
      "image_url": "https://res.cloudinary.com/coindyna/image/upload/i_am_alam.webp"
    },
    "category": {
      "id": "9046c108-9d88-46bc-a84b-2e563b7527d1",
      "name_bn": "কুরআন ও বিজ্ঞান",
      "name_en": "Qur'an and Science",
      "slug": "quran-and-science",
      "description_bn": "পবিত্র কুরআন ও আধুনিক বিজ্ঞানের তুলনামূলক ও চিন্তাশীল অনুসন্ধান, জীববিজ্ঞানের বিস্ময় ও আত্মিক নিদর্শন।",
      "description_en": "Quranic signs in modern science, biological marvels, genetics, and reflective contemplation.",
      "sort_order": 3,
      "is_restricted": false
    }
  },
{
    "id": "fca8895e-5bb0-4b1e-8554-a9dc8934ff34",
    "slug": "zakat-distribution-loop-economy",
    "title_bn": "যাকাত: সামাজিক 'ডিস্ট্রিবিউশন লুপ' ও সুদের 'শোষণমূলক লুপ'-এর ম্যাক্রো-অর্থনৈতিক ও সিস্টেম ডায়নামিকস বিশ্লেষণ (৩০:৩৯)",
    "title_en": "Zakat as a Social Distribution Loop vs Riba: A Systems Dynamics Analysis of Surah 30:39",
    "excerpt_bn": "সুরা আর-রূমের ৩৯ নম্বর আয়াতের আলোকে যাকাতকে একটি সামাজিক 'ডিস্ট্রিবিউশন লুপ' এবং সুদকে একটি 'শোষণমূলক লুপ' হিসেবে উপস্থাপন। প্রচলিত অনুবাদ বনাম ম্যাক্রো-অর্থনৈতিক ও সিস্টেম ডায়নামিকস বিশ্লেষণ—মানি ভেলোসিটি, মাল্টিপ্লায়ার ইফেক্ট ও অর্থনৈতিক এন্ট্রপি নিরসন।",
    "excerpt_en": "Deconstructing Surah Ar-Rum 30:39 through the lens of modern macro-economics and system dynamics: juxtaposing Riba as an exploitative stagnation loop with Zakat as an organic positive distribution loop driving the velocity of money and the multiplier effect.",
    "cover_image_url": null,
    "published": true,
    "published_at": "2026-09-17T03:38:00.000Z",
    "created_at": "2026-09-17T03:38:00.000Z",
    "updated_at": "2026-09-17T03:38:00.000Z",
    "author_id": "38aa28c8-3535-4a1b-ba06-3d1e2792a9c1",
    "category_id": "9046c108-9d88-46bc-a84b-2e563b7527d1",
    "tags": [
      "কুরআন ও বিজ্ঞান",
      "যাকাত",
      "সুদ বনাম যাকাত",
      "ডিস্ট্রিবিউশন লুপ",
      "ম্যাক্রো-অর্থনীতি",
      "সিস্টেম ডায়নামিকস",
      "সূরা আর-রূম",
      "৩০:৩৯",
      "মাল্টিপ্লায়ার ইফেক্ট",
      "মানি ভেলোসিটি",
      "অর্থনৈতিক এন্ট্রপি",
      "আলম এম."
    ],
    "author": {
      "id": "38aa28c8-3535-4a1b-ba06-3d1e2792a9c1",
      "name_bn": "আলম এম.",
      "name_en": "Alam M",
      "bio_bn": "কুরআনের শব্দ ও সংখ্যা গভীর চিন্তার আহ্বান জানায়। আমি সেই চিহ্নগুলো অনুসরণ করি। আমি আলম, পাঠ্যের কাছে নম্র, বিশ্লেষণে কঠোর। লিখি নিজের বোধ থেকে; চূড়ান্ত জ্ঞান একমাত্র আল্লাহর কাছে।",
      "bio_en": "The Quran’s words and numbers invite deep thought. I trace those traces. I'm Alam, humble before the text, rigorous in analysis. I write from my understanding; only ALLAH knows best.",
      "image_url": "https://res.cloudinary.com/coindyna/image/upload/i_am_alam.webp"
    },
    "category": {
      "id": "9046c108-9d88-46bc-a84b-2e563b7527d1",
      "name_bn": "কুরআন ও বিজ্ঞান",
      "name_en": "Qur'an and Science",
      "slug": "quran-and-science",
      "description_bn": "পবিত্র কুরআন ও আধুনিক বিজ্ঞানের তুলনামূলক ও চিন্তাশীল অনুসন্ধান, জীববিজ্ঞানের বিস্ময় ও আত্মিক নিদর্শন।",
      "description_en": "Quranic signs in modern science, biological marvels, genetics, and reflective contemplation.",
      "sort_order": 3,
      "is_restricted": false
    }
  },
{
    "id": "f380e763-dca8-46b8-8777-4c086a6bd1e2",
    "slug": "114-surah-names-cosmic-os",
    "title_bn": "কুরআনের ১১৪টি সূরার নামের প্রচলিত ও বিজ্ঞানভিত্তিক অর্থ: কসমিক ওওএস মাস্টার ডিকোডেক্স",
    "title_en": "Traditional and Scientific Meanings of 114 Surahs: The Cosmic OS Decodex",
    "excerpt_bn": "সূরা আল-ফাতিহা থেকে সূরা আন-নাস পর্যন্ত পবিত্র কুরআনের পূর্ণাঙ্গ ১১৪টি সূরার প্রচলিত শাব্দিক অর্থ বনাম আধুনিক বিজ্ঞান ও কসমিক ওওএস (Cosmic OS) ভিত্তিক সিস্টেমিক অর্থের এক অভূতপূর্ব পূর্ণাঙ্গ ডিকোডেক্স সংকলন।",
    "excerpt_en": "A comprehensive decodex mapping all 114 Surahs of the Holy Quran from Surah Al-Fatihah to Surah An-Nas, juxtaposing traditional literal meanings with modern scientific, biological, and Cosmic OS systemic frameworks.",
    "cover_image_url": null,
    "published": true,
    "published_at": "2026-09-17T03:25:00.000Z",
    "created_at": "2026-09-17T03:25:00.000Z",
    "updated_at": "2026-09-17T03:25:00.000Z",
    "author_id": "38aa28c8-3535-4a1b-ba06-3d1e2792a9c1",
    "category_id": "9046c108-9d88-46bc-a84b-2e563b7527d1",
    "tags": [
      "কুরআন ও বিজ্ঞান",
      "১১৪টি সূরা",
      "বিজ্ঞানভিত্তিক অর্থ",
      "কসমিক ওওএস",
      "সূরার নামকরণ",
      "সিস্টেমিক ডিকোডেক্স",
      "আল-ফাতিহা থেকে আন-নাস",
      "৪:৮২ ফিল্টার",
      "আলম এম."
    ],
    "author": {
      "id": "38aa28c8-3535-4a1b-ba06-3d1e2792a9c1",
      "name_bn": "আলম এম.",
      "name_en": "Alam M",
      "bio_bn": "কুরআনের শব্দ ও সংখ্যা গভীর চিন্তার আহ্বান জানায়। আমি সেই চিহ্নগুলো অনুসরণ করি। আমি আলম, পাঠ্যের কাছে নম্র, বিশ্লেষণে কঠোর। লিখি নিজের বোধ থেকে; চূড়ান্ত জ্ঞান একমাত্র আল্লাহর কাছে।",
      "bio_en": "The Quran’s words and numbers invite deep thought. I trace those traces. I'm Alam, humble before the text, rigorous in analysis. I write from my understanding; only ALLAH knows best.",
      "image_url": "https://res.cloudinary.com/coindyna/image/upload/i_am_alam.webp"
    },
    "category": {
      "id": "9046c108-9d88-46bc-a84b-2e563b7527d1",
      "name_bn": "কুরআন ও বিজ্ঞান",
      "name_en": "Qur'an and Science",
      "slug": "quran-and-science",
      "description_bn": "পবিত্র কুরআন ও আধুনিক বিজ্ঞানের তুলনামূলক ও চিন্তাশীল অনুসন্ধান, জীববিজ্ঞানের বিস্ময় ও আত্মিক নিদর্শন।",
      "description_en": "Quranic signs in modern science, biological marvels, genetics, and reflective contemplation.",
      "sort_order": 3,
      "is_restricted": false
    }
  },
{
    "id": "e8b533de-7a2f-4080-a72a-6528aa28ba4c",
    "slug": "ibadah-root-semantics-evaluation",
    "title_bn": "ইবাদতের বৈজ্ঞানিক পুনঃমূল্যায়ন: আরবী শব্দমূল, সিস্টেমিক এলাইনমেন্ট ও মনস্তাত্ত্বিক মুক্তি",
    "title_en": "Scientific Re-evaluation of Ibadah: Root Semantics, Systemic Alignment, and Psychological Autonomy",
    "excerpt_bn": "আল্লাহ কি মানুষের উপাসনার মুখাপেক্ষী? প্রচলিত অনুবাদের সংকীর্ণতা ভেঙে আরবী মূলধাতু (ع-ب-د), কসমিক ওওএস ফ্রেমওয়ার্ক এবং নিউরো-বায়োলজিক্যাল দৃষ্টিকোণ থেকে 'ইবাদত', 'মালাইকা', 'জ্বীন', 'ইবলিস' ও 'শয়তান'-এর বৈজ্ঞানিক পুনঃমূল্যায়ন এবং সূরা ৫১:৫৬, ৩৯:২ ও ৯৮:৫-এর ৪:৮২ ফিল্টারভিত্তিক বিশ্লেষণ।",
    "excerpt_en": "Is God dependent on human worship? Deconstructing traditional theological limitations through root semantics (A-B-D), the Cosmic OS framework, and neuro-biological alignments—offering a scientific re-evaluation of Ibadah, Malaikah, Jinn, Iblis, and Shaytan across Surahs 51:56, 39:2, and 98:5.",
    "cover_image_url": null,
    "published": true,
    "published_at": "2026-09-17T03:15:00.000Z",
    "created_at": "2026-09-17T03:15:00.000Z",
    "updated_at": "2026-09-17T03:15:00.000Z",
    "author_id": "38aa28c8-3535-4a1b-ba06-3d1e2792a9c1",
    "category_id": "9046c108-9d88-46bc-a84b-2e563b7527d1",
    "tags": [
      "কুরআন ও বিজ্ঞান",
      "ইবাদতের বৈজ্ঞানিক অর্থ",
      "সিস্টেমিক এলাইনমেন্ট",
      "কসমিক ওওএস",
      "মালাইকা",
      "জ্বীন",
      "ইবলিস",
      "শয়তান",
      "৫১:৫৬",
      "৩৯:২",
      "৯৮:৫",
      "৪:৮২ ফিল্টার",
      "মনস্তাত্ত্বিক মুক্তি",
      "আলম এম."
    ],
    "author": {
      "id": "38aa28c8-3535-4a1b-ba06-3d1e2792a9c1",
      "name_bn": "আলম এম.",
      "name_en": "Alam M",
      "bio_bn": "কুরআনের শব্দ ও সংখ্যা গভীর চিন্তার আহ্বান জানায়। আমি সেই চিহ্নগুলো অনুসরণ করি। আমি আলম, পাঠ্যের কাছে নম্র, বিশ্লেষণে কঠোর। লিখি নিজের বোধ থেকে; চূড়ান্ত জ্ঞান একমাত্র আল্লাহর কাছে।",
      "bio_en": "The Quran’s words and numbers invite deep thought. I trace those traces. I'm Alam, humble before the text, rigorous in analysis. I write from my understanding; only ALLAH knows best.",
      "image_url": "https://res.cloudinary.com/coindyna/image/upload/i_am_alam.webp"
    },
    "category": {
      "id": "9046c108-9d88-46bc-a84b-2e563b7527d1",
      "name_bn": "কুরআন ও বিজ্ঞান",
      "name_en": "Qur'an and Science",
      "slug": "quran-and-science",
      "description_bn": "পবিত্র কুরআন ও আধুনিক বিজ্ঞানের তুলনামূলক ও চিন্তাশীল অনুসন্ধান, জীববিজ্ঞানের বিস্ময় ও আত্মিক নিদর্শন।",
      "description_en": "Quranic signs in modern science, biological marvels, genetics, and reflective contemplation.",
      "sort_order": 3,
      "is_restricted": false
    }
  },
{
    "id": "0045f0f0-1992-4c91-9d25-f1e84c98e891",
    "slug": "cessation-prophethood-analysis",
    "title_bn": "নবুওয়াত ও রিসালাতের সমাপ্তি: কুরআনের ভাষাগত কাঠামো ও টার্মিনোলজির আলোকে একটি সিস্টেমিক বিশ্লেষণ",
    "title_en": "The Cessation of Prophethood and Messengership: A Systemic Linguistic Analysis",
    "excerpt_bn": "কুরআনের অভ্যন্তরীণ লজিক, রুট সেমান্টিক্স ও ৪:৮২ ফিল্টারের আলোকে 'নবী' ও 'রাসূল' পরিভাষার সূক্ষ্ম সম্পর্ক, সূরা আল-আহযাব (৩৩:৪০)-এর 'খাতামুন নাবিয়্যীন' টার্মিনেশন সিগন্যাল, ৫:৩-এর সিস্টেম কমপ্লিশন ও ২৮:৫৯-এর ঐতিহাসিক নিয়মের এক বস্তুনিষ্ঠ ভাষাতাত্ত্বিক ও সিস্টেমিক বিশ্লেষণ।",
    "excerpt_en": "A rigorous systemic and linguistic Quranic analysis examining the ontological relationship between Nabi and Rasul, the definitive termination signal of 'Khatam an-Nabiyyin' (33:40), system completion in 5:3, and the contextual syntax of 28:59.",
    "cover_image_url": null,
    "published": true,
    "published_at": "2026-09-17T03:10:00.000Z",
    "created_at": "2026-09-17T03:10:00.000Z",
    "updated_at": "2026-09-17T03:10:00.000Z",
    "author_id": "38aa28c8-3535-4a1b-ba06-3d1e2792a9c1",
    "category_id": "9397b0e6-f196-47a1-80bd-fdfc98f82015",
    "tags": [
      "কুরআনিক",
      "নবুওয়াত ও রিসালাত",
      "খাতামুন নাবিয়্যীন",
      "৩৩:৪০",
      "৫:৩",
      "২৮:৫৯",
      "২২:৫২",
      "টার্মিনোলজি",
      "সিস্টেমিক বিশ্লেষণ",
      "কুরআনের লজিক",
      "আলম এম."
    ],
    "author": {
      "id": "38aa28c8-3535-4a1b-ba06-3d1e2792a9c1",
      "name_bn": "আলম এম.",
      "name_en": "Alam M",
      "bio_bn": "কুরআনের শব্দ ও সংখ্যা গভীর চিন্তার আহ্বান জানায়। আমি সেই চিহ্নগুলো অনুসরণ করি। আমি আলম, পাঠ্যের কাছে নম্র, বিশ্লেষণে কঠোর। লিখি নিজের বোধ থেকে; চূড়ান্ত জ্ঞান একমাত্র আল্লাহর কাছে।",
      "bio_en": "The Quran’s words and numbers invite deep thought. I trace those traces. I'm Alam, humble before the text, rigorous in analysis. I write from my understanding; only ALLAH knows best.",
      "image_url": "https://res.cloudinary.com/coindyna/image/upload/i_am_alam.webp"
    },
    "category": {
      "id": "9397b0e6-f196-47a1-80bd-fdfc98f82015",
      "name_bn": "কুরআনিক",
      "name_en": "Quranic",
      "slug": "quranic",
      "description_bn": "পবিত্র কুরআনের আয়াতভিত্তিক চিন্তাশীল আলোচনা, গভীর তাদাব্বুর ও জ্ঞান অন্বেষণ।",
      "description_en": "Quranic reflections, deep contemplation, and thematic explorations.",
      "sort_order": 2,
      "is_restricted": false
    }
  },
{
    "id": "c0482015-0975-4e75-e5a1-048215097517",
    "slug": "quran-textual-semantics-harmony",
    "title_bn": "কুরআনের বিন্যাস: আয়াতের ভাষা, শব্দের সম্পর্ক ও দৃশ্যমান সামঞ্জস্যের একটি কুরআনকেন্দ্রিক গবেষণা",
    "title_en": "Quranic Structural Layout: Textual Semantics, Word Relations, and Mushaf Symmetry",
    "excerpt_bn": "কুরআনের মুসহাফের পৃষ্ঠা, লাইন ও ক্যালিগ্রাফিক প্রতিসাম্য কি নাজিলকৃত কাঠামোর অংশ নাকি লিখন-রীতির উপস্থাপনা? ৪:৮২-এর তাদাব্বুর ফিল্টার, ১৫:৯-এর হেফজ প্রটোকল এবং ৭৫:১৭-১৯-এর ‘জম্‘ ও বায়ান’-এর আলোকে আয়াতের ভাষা, শব্দার্থবিজ্ঞান ও সংখ্যাগত দাবির এক বস্তুনিষ্ঠ কুরআনকেন্দ্রিক গবেষণা।",
    "excerpt_en": "Is the visual and calligraphic symmetry of modern Mushaf layouts inherently revealed, or a typographical artifact? A rigorous Quran-centric research evaluating textual semantics, 4:82 Tadabbur methodology, 75:17-19 redaction principles, and numerical claims.",
    "cover_image_url": null,
    "published": true,
    "published_at": "2026-09-16T03:36:00.000Z",
    "created_at": "2026-09-16T03:36:00.000Z",
    "updated_at": "2026-09-16T03:36:00.000Z",
    "author_id": "38aa28c8-3535-4a1b-ba06-3d1e2792a9c1",
    "category_id": "e5a19d08-41fb-489d-905e-88c9f52a71b2",
    "tags": [
      "গবেষণা",
      "কুরআনের বিন্যাস",
      "মুসহাফ ও ক্যালিগ্রাফি",
      "৪:৮২ ফিল্টার",
      "তাদাব্বুর",
      "১৫:৯",
      "৭৫:১৭-১৯",
      "শব্দার্থবিজ্ঞান",
      "সংখ্যাগত মুজিযা বনাম বাস্তবতা",
      "আলম এম."
    ],
    "author": {
      "id": "38aa28c8-3535-4a1b-ba06-3d1e2792a9c1",
      "name_bn": "আলম এম.",
      "name_en": "Alam M",
      "bio_bn": "কুরআনের শব্দ ও সংখ্যা গভীর চিন্তার আহ্বান জানায়। আমি সেই চিহ্নগুলো অনুসরণ করি। আমি আলম, পাঠ্যের কাছে নম্র, বিশ্লেষণে কঠোর। লিখি নিজের বোধ থেকে; চূড়ান্ত জ্ঞান একমাত্র আল্লাহর কাছে।",
      "bio_en": "The Quran’s words and numbers invite deep thought. I trace those traces. I'm Alam, humble before the text, rigorous in analysis. I write from my understanding; only ALLAH knows best.",
      "image_url": "https://res.cloudinary.com/coindyna/image/upload/i_am_alam.webp"
    },
    "category": {
      "id": "e5a19d08-41fb-489d-905e-88c9f52a71b2",
      "name_bn": "গবেষণা",
      "name_en": "Research",
      "slug": "research",
      "description_bn": "পবিত্র কুরআনের মূল শব্দতত্ত্ব, কসমিক ওওএস ফ্রেমওয়ার্ক এবং ৪:৮২ ফিল্টারের আলোকে মৌলিক গবেষণা ও বিশ্লেষণ।",
      "description_en": "Root-level linguistic, systemic, and philosophical Quranic research by Alam M.",
      "sort_order": 4,
      "is_restricted": false
    }
  },
  {
    "id": "b2543045-2343-4e25-9397-254300452343",
    "slug": "desire-as-ilah-quran",
    "title_bn": "নিজের প্রবৃত্তিকে ইলাহ বানানো",
    "title_en": "Making One's Own Desires an Ilah: Internal Authority and Responsibility in the Quran",
    "excerpt_bn": "মানুষের জীবনে একটি মৌলিক প্রশ্ন হলো, তার সিদ্ধান্তের চূড়ান্ত নিয়ামক কী? সে কি নিজের আকাঙ্ক্ষা ও প্রবণতাকে সর্বোচ্চ মানদণ্ড বানাবে, নাকি তার ইচ্ছার ঊর্ধ্বে কোনো সত্য থাকবে? পবিত্র কুরআনে কোনো দৃশ্যমান প্রতিমা ছাড়াই নিজের ‘হাওয়া’কে ‘ইলাহ’ বানানোর মনস্তাত্ত্বিক বাস্তবতা, পারিবারিক দায়বদ্ধতা ও আত্মপর্যালোচনার এক গভীর বিশ্লেষণ।",
    "excerpt_en": "Is human desire the ultimate authority, or is it subject to truth? An analytical exploration of Surah Al-Furqan (25:43) and Al-Jathiyah (45:23) on elevating personal inclination (Hawa) to divinity (Ilah), and its profound consequences on family, responsibility, and self-delusion.",
    "cover_image_url": null,
    "published": true,
    "published_at": "2026-09-16T01:40:00.000Z",
    "created_at": "2026-09-16T01:40:00.000Z",
    "updated_at": "2026-09-16T01:40:00.000Z",
    "author_id": "38aa28c8-3535-4a1b-ba06-3d1e2792a9c1",
    "category_id": "9397b0e6-f196-47a1-80bd-fdfc98f82015",
    "tags": [
      "কুরআনিক",
      "প্রবৃত্তি ও ইলাহ",
      "হাওয়া",
      "২৫:৪৩",
      "৪৫:২৩",
      "৩৮:২৬",
      "১৭:২৩",
      "পারিবারিক দায়িত্ব",
      "ব্যক্তিস্বাধীনতা",
      "আত্মপরীক্ষা",
      "আলম এম."
    ],
    "author": {
      "id": "38aa28c8-3535-4a1b-ba06-3d1e2792a9c1",
      "name_bn": "আলম এম.",
      "name_en": "Alam M",
      "bio_bn": "কুরআনের শব্দ ও সংখ্যা গভীর চিন্তার আহ্বান জানায়। আমি সেই চিহ্নগুলো অনুসরণ করি। আমি আলম, পাঠ্যের কাছে নম্র, বিশ্লেষণে কঠোর। লিখি নিজের বোধ থেকে; চূড়ান্ত জ্ঞান একমাত্র আল্লাহর কাছে।",
      "bio_en": "The Quran’s words and numbers invite deep thought. I trace those traces. I'm Alam, humble before the text, rigorous in analysis. I write from my understanding; only ALLAH knows best.",
      "image_url": "https://res.cloudinary.com/coindyna/image/upload/i_am_alam.webp"
    },
    "category": {
      "id": "9397b0e6-f196-47a1-80bd-fdfc98f82015",
      "name_bn": "কুরআনিক",
      "name_en": "Quranic",
      "slug": "quranic",
      "description_bn": "পবিত্র কুরআনের আয়াতভিত্তিক চিন্তাশীল আলোচনা, গভীর তাদাব্বুর ও জ্ঞান অন্বেষণ।",
      "description_en": "Quranic reflections, deep contemplation, and thematic explorations.",
      "sort_order": 2,
      "is_restricted": false
    }
  },
  {
    "id": "f43e369b-81cb-4d72-9b21-433600000036",
    "slug": "dhikr-aversion-cybernetics-43-36",
    "title_bn": "সূরা আয-যুখরুফ ৪৩:৩৬ — যিকর-বিমুখতার নিউরো-সাইবারনেটিক ব্যাখ্যা",
    "title_en": "Neuro-Cybernetic Explanation of Dhikr-Aversion: Surah Az-Zukhruf (43:36)",
    "excerpt_bn": "মানুষের মন কেবল আবেগ বা বিশ্বাসের সমষ্টি নয়; এটি এক জটিল তথ্য-প্রক্রিয়াকরণ ব্যবস্থা। সূরা আয-যুখরুফের ৩৬ নং আয়াতের আলোকে সচেতন স্মরণ-প্রোটোকল (যিকর), সিগন্যাল ডিটেকশন ফেইলিউর (ইয়া’শু), স্বয়ংক্রিয় ফলব্যাক অ্যালগরিদম (নুকাইয়্যিদ), করাপ্টেড ডেটা-স্ট্রিম/ম্যালওয়্যার (শয়তান) এবং পার্সিসটেন্ট কনসালট্যান্ট (কারীন)-এর পূর্ণাঙ্গ নিউরো-সাইবারনেটিক ও সিস্টেম বিশ্লেষণ।",
    "excerpt_en": "A neuro-cybernetic and information-theoretic breakdown of Surah Az-Zukhruf (43:36). Exploring clock synchronization protocols (Dhikr), signal detection failure (Ya'shu), deterministic fallback algorithms (Nuqayyid), corrupted malicious data-streams (Shaitan), and persistent daemon processes (Qareen).",
    "cover_image_url": null,
    "published": true,
    "published_at": "2026-09-14T23:17:51.310Z",
    "created_at": "2026-09-14T23:17:51.310Z",
    "updated_at": "2026-09-14T23:17:51.310Z",
    "author_id": "38aa28c8-3535-4a1b-ba06-3d1e2792a9c1",
    "category_id": "9397b0e6-f196-47a1-80bd-fdfc98f82015",
    "tags": [
      "কুরআনিক",
      "সূরা আয-যুখরুফ",
      "৪৩:৩৬",
      "যিকর",
      "নিউরোসায়েন্স",
      "সাইবারনেটিক্স",
      "ইনফরমেশন থিওরি",
      "DMN",
      "আলম এম."
    ],
    "author": {
      "id": "38aa28c8-3535-4a1b-ba06-3d1e2792a9c1",
      "name_bn": "আলম এম.",
      "name_en": "Alam M",
      "bio_bn": "কুরআনের শব্দ ও সংখ্যা গভীর চিন্তার আহ্বান জানায়। আমি সেই চিহ্নগুলো অনুসরণ করি। আমি আলম, পাঠ্যের কাছে নম্র, বিশ্লেষণে কঠোর। লিখি নিজের বোধ থেকে; চূড়ান্ত জ্ঞান একমাত্র আল্লাহর কাছে।",
      "bio_en": "The Quran’s words and numbers invite deep thought. I trace those traces. I'm Alam, humble before the text, rigorous in analysis. I write from my understanding; only ALLAH knows best.",
      "image_url": "https://res.cloudinary.com/coindyna/image/upload/i_am_alam.webp"
    },
    "category": {
      "id": "9397b0e6-f196-47a1-80bd-fdfc98f82015",
      "name_bn": "কুরআনিক",
      "name_en": "Quranic",
      "slug": "quranic",
      "description_bn": "পবিত্র কুরআনের আয়াতভিত্তিক চিন্তাশীল আলোচনা, গভীর তাদাব্বুর ও জ্ঞান অন্বেষণ।",
      "description_en": "Quranic reflections, deep contemplation, and thematic explorations.",
      "sort_order": 2,
      "is_restricted": false
    }
  },
{
    "id": "e72a819b-7228-4e91-bc19-5d7201280072",
    "slug": "subconscious-data-stream-72",
    "title_bn": "দ্য হিডেন সাবকনশাস ডেটা-স্ট্রিম অ্যান্ড ইটস ইমপ্যাক্ট: সূরা আল-জ্বীন (৭২: ১-২৮)",
    "title_en": "The Hidden Subconscious Data-Stream and Its Impact: Surah Al-Jinn (72: 1-28)",
    "excerpt_bn": "মানুষের অবচেতন মন (সুপ্ত এনার্জি-ভেক্টর/জ্বীন) কীভাবে মহাজাগতিক সত্যের সিগন্যাল ডিকোড করে? মহাবিশ্বের হাই-লেভেল ডেটা সিকিউরিটি, উল্কা ও প্লাজমা ডিটেক্টরের কসমিক ফায়ারওয়াল, এবং কোয়ান্টাম এনট্যাঙ্গলমেন্ট ও এন্ড-টু-এন্ড এনক্রিপশনের আলোকে সূরা আল-জ্বীন (৭২: ১-২৮)-এর ২৮টি আয়াতের পৃথক পৃথক বিজ্ঞানভিত্তিক কোর-টেক্সট ও আরবি বিশ্লেষণ।",
    "excerpt_en": "A comprehensive verse-by-verse (Ayah 1 to 28) scientific and cybernetic decoding of Surah Al-Jinn with authentic Uthmani script. Exploring subconscious electromagnetic data-streams, cosmic firewalls against unauthorized data-sniffing, quantum parity checking, and end-to-end encrypted revelation.",
    "cover_image_url": null,
    "published": true,
    "published_at": "2026-09-14T22:56:35.618Z",
    "created_at": "2026-09-14T22:56:35.618Z",
    "updated_at": "2026-09-14T22:56:35.618Z",
    "author_id": "38aa28c8-3535-4a1b-ba06-3d1e2792a9c1",
    "category_id": "9397b0e6-f196-47a1-80bd-fdfc98f82015",
    "tags": [
      "কুরআনিক",
      "সূরা আল-জ্বীন",
      "বিজ্ঞানভিত্তিক কোর-টেক্সট",
      "সাবকনশাস ডেটা-স্ট্রিম",
      "কসমিক ফায়ারওয়াল",
      "কোয়ান্টাম এনক্রিপশন",
      "ইনফরমেশন থিওরি",
      "৪:৮২",
      "আলম এম."
    ],
    "author": {
      "id": "38aa28c8-3535-4a1b-ba06-3d1e2792a9c1",
      "name_bn": "আলম এম.",
      "name_en": "Alam M",
      "bio_bn": "কুরআনের শব্দ ও সংখ্যা গভীর চিন্তার আহ্বান জানায়। আমি সেই চিহ্নগুলো অনুসরণ করি। আমি আলম, পাঠ্যের কাছে নম্র, বিশ্লেষণে কঠোর। লিখি নিজের বোধ থেকে; চূড়ান্ত জ্ঞান একমাত্র আল্লাহর কাছে।",
      "bio_en": "The Quran’s words and numbers invite deep thought. I trace those traces. I'm Alam, humble before the text, rigorous in analysis. I write from my understanding; only ALLAH knows best.",
      "image_url": "https://res.cloudinary.com/coindyna/image/upload/i_am_alam.webp"
    },
    "category": {
      "id": "9397b0e6-f196-47a1-80bd-fdfc98f82015",
      "name_bn": "কুরআনিক",
      "name_en": "Quranic",
      "slug": "quranic",
      "description_bn": "পবিত্র কুরআনের আয়াতভিত্তিক চিন্তাশীল আলোচনা, গভীর তাদাব্বুর ও জ্ঞান অন্বেষণ।",
      "description_en": "Quranic reflections, deep contemplation, and thematic explorations.",
      "sort_order": 2,
      "is_restricted": false
    }
  },
{
    "id": "1731159a-ea5e-444e-ad39-367092285372",
    "slug": "wind-molecules-soil-seeds",
    "title_bn": "বাতাসের অণু থেকে মাটির বীজ—একটি অসীম রহস্যের গল্প",
    "title_en": "From Air Molecules to the Seed of Soil: An Infinite Mystery",
    "excerpt_bn": "বাতাসের একটিমাত্র অণু কীভাবে গোলমাল ছাড়া কোটি কণ্ঠ, ওয়াইফাই, গন্ধ ও তাপ একযোগে বহন করে? আর অন্ধ-নিষ্প্রাণ মাটি কীভাবে প্রতিটি বীজের নিজস্ব জেনেটিক কোড চিনে নিখুঁত মিষ্টি ফল ও রঙিন ফুল উপহার দেয়? পরমাণুর নিঃশব্দ আনুগত্য থেকে তাওহীদের এক অকাট্য বৈজ্ঞানিক ও দার্শনিক অনুসন্ধান।",
    "excerpt_en": "How does a single molecule of air simultaneously transmit countless voices, waves, signals, and scents without cross-interference? And how does blind soil decipher the genetic code of distinct seeds to yield fragrant flowers and sweet fruits? A profound scientific and philosophical contemplation on Divine Unity.",
    "cover_image_url": null,
    "published": true,
    "published_at": "2026-09-14T14:54:53.122Z",
    "created_at": "2026-09-14T14:54:53.122Z",
    "updated_at": "2026-09-14T14:54:53.122Z",
    "author_id": "38aa28c8-3535-4a1b-ba06-3d1e2792a9c1",
    "category_id": "9046c108-9d88-46bc-a84b-2e563b7527d1",
    "tags": [
      "কুরআন ও বিজ্ঞান",
      "তাওহীদ",
      "পরমাণু ও সৃষ্টিজগৎ",
      "বাতাসের অণু",
      "বীজ ও উদ্ভিদবিজ্ঞান",
      "লা ইলাহা ইল্লাল্লাহ",
      "মহাজাগতিক শৃঙ্খলা",
      "আলম এম."
    ],
    "author": {
      "id": "38aa28c8-3535-4a1b-ba06-3d1e2792a9c1",
      "name_bn": "আলম এম.",
      "name_en": "Alam M",
      "bio_bn": "কুরআনের শব্দ ও সংখ্যা গভীর চিন্তার আহ্বান জানায়। আমি সেই চিহ্নগুলো অনুসরণ করি। আমি আলম, পাঠ্যের কাছে নম্র, বিশ্লেষণে কঠোর। লিখি নিজের বোধ থেকে; চূড়ান্ত জ্ঞান একমাত্র আল্লাহর কাছে।",
      "bio_en": "The Quran’s words and numbers invite deep thought. I trace those traces. I'm Alam, humble before the text, rigorous in analysis. I write from my understanding; only ALLAH knows best.",
      "image_url": "https://res.cloudinary.com/coindyna/image/upload/i_am_alam.webp"
    },
    "category": {
      "id": "9046c108-9d88-46bc-a84b-2e563b7527d1",
      "name_bn": "কুরআন ও বিজ্ঞান",
      "name_en": "Qur'an and Science",
      "slug": "quran-and-science",
      "description_bn": "পবিত্র কুরআন ও আধুনিক বিজ্ঞানের তুলনামূলক ও চিন্তাশীল অনুসন্ধান, জীববিজ্ঞানের বিস্ময় ও আত্মিক নিদর্শন।",
      "description_en": "Quranic signs in modern science, biological marvels, genetics, and reflective contemplation.",
      "sort_order": 3,
      "is_restricted": false
    }
  },
{
    "id": "75d71bed-0cb0-4dfc-8681-b08cfffb1b6b",
    "slug": "surah-yusuf-alternative-reading",
    "title_bn": "সূরা ইউসুফের স্বপ্ন: একটি ভিন্ন পাঠ",
    "title_en": "The Dream in Surah Yusuf: An Alternative Reading",
    "excerpt_bn": "সূরা ইউসুফের সেই বহুল পরিচিত স্বপ্নের বিবরণ কি সত্যিই কোনো রাতের ঘুমন্ত স্বপ্ন ছিল? নাকি কোরআনের নিজস্ব অভ্যন্তরীণ সাক্ষ্য, শব্দমূল (কাউকাব), বানান রীতি (রাআ) এবং নেস্টিং পদ্ধতির ভিত্তিতে এক তরুণ হৃদয়ের অনন্য সত্য ও একত্ববাদের প্রত্যয়? এক গভীর ভাষাতাত্ত্বিক ও চিন্তাশীল বিশ্লেষণ।",
    "excerpt_en": "Does Surah Yusuf truly narrate a nocturnal dream, or does the internal Quranic evidence, orthography of 'ra'a', and lexical semantics of 'kawkab' reveal a profound awakening of monotheistic insight? An in-depth textual exploration.",
    "cover_image_url": null,
    "published": true,
    "published_at": "2026-09-14T14:16:34.456Z",
    "created_at": "2026-09-14T14:16:34.456Z",
    "updated_at": "2026-09-14T14:16:34.456Z",
    "author_id": "38aa28c8-3535-4a1b-ba06-3d1e2792a9c1",
    "category_id": "9397b0e6-f196-47a1-80bd-fdfc98f82015",
    "tags": [
      "কুরআনিক",
      "সূরা ইউসুফ",
      "ইউসুফের স্বপ্ন",
      "কাউকাব",
      "কোরআনিক ভাষাশৈলী",
      "নেস্টিং",
      "ভাষাতত্ত্ব",
      "আলম এম."
    ],
    "author": {
      "id": "38aa28c8-3535-4a1b-ba06-3d1e2792a9c1",
      "name_bn": "আলম এম.",
      "name_en": "Alam M",
      "bio_bn": "কুরআনের শব্দ ও সংখ্যা গভীর চিন্তার আহ্বান জানায়। আমি সেই চিহ্নগুলো অনুসরণ করি। আমি আলম, পাঠ্যের কাছে নম্র, বিশ্লেষণে কঠোর। লিখি নিজের বোধ থেকে; চূড়ান্ত জ্ঞান একমাত্র আল্লাহর কাছে।",
      "bio_en": "The Quran’s words and numbers invite deep thought. I trace those traces. I'm Alam, humble before the text, rigorous in analysis. I write from my understanding; only ALLAH knows best.",
      "image_url": "https://res.cloudinary.com/coindyna/image/upload/i_am_alam.webp"
    },
    "category": {
      "id": "9397b0e6-f196-47a1-80bd-fdfc98f82015",
      "name_bn": "কুরআনিক",
      "name_en": "Quranic",
      "slug": "quranic",
      "description_bn": "পবিত্র কুরআনের আয়াতভিত্তিক চিন্তাশীল আলোচনা, গভীর তাদাব্বুর ও জ্ঞান অন্বেষণ।",
      "description_en": "Quranic reflections, deep contemplation, and thematic explorations.",
      "sort_order": 2,
      "is_restricted": false
    }
  },
{
    "id": "d0d4df7c-cadd-4d73-b5f3-7f4d67b68447",
    "slug": "blind-following-vs-truth",
    "title_bn": "বাপ-দাদার অন্ধ অনুকরণ বনাম সত্যের অনুসরণ: কুরআনের সুস্পষ্ট দিকনির্দেশনা",
    "title_en": "Blind Following of Forefathers vs. Pursuing Truth: The Quranic Guidance",
    "excerpt_bn": "পবিত্র কুরআনে আল্লাহ তাআলা পূর্বপুরুষদের অন্ধ অনুকরণ করা এবং সত্যকে অমান্য করে বাপ-দাদার ভুল পথে চলা বা তাদের মনগড়া উপাসনাকে কঠোরভাবে নিষিদ্ধ করেছেন। কুরআন মানুষকে অন্ধ অনুকরণ নয়, বরং বিবেক ও বুদ্ধি খাটিয়ে ওহীর সত্যকে গ্রহণ করার আহ্বান জানায় (২:১৭০, ৫:১০৪, ৭:২৮, ৩১:২১, ৩৭:৬৯-৭০)।",
    "excerpt_en": "The Quran strictly condemns blind conformity to ancestral dogma and inherited tradition. A deep analysis of Quranic verses urging reason, conscience, and divine revelation over blind tradition.",
    "cover_image_url": null,
    "published": true,
    "published_at": "2026-09-13T01:10:00.000Z",
    "created_at": "2026-09-13T01:10:00.000Z",
    "updated_at": "2026-09-13T01:10:00.000Z",
    "author_id": "38aa28c8-3535-4a1b-ba06-3d1e2792a9c1",
    "category_id": "9397b0e6-f196-47a1-80bd-fdfc98f82015",
    "tags": [
      "কুরআনিক",
      "বাপ-দাদার অনুকরণ",
      "অন্ধ বিশ্বাস ও বিবেক",
      "জাহেলিয়াত",
      "সূরা আল-বাকারা",
      "সূরা আল-মায়িদাহ",
      "সূরা আল-আ'রাফ",
      "সূরা লুকমান",
      "সূরা আস-সাফফাত",
      "আলম এম."
    ],
    "author": {
      "id": "38aa28c8-3535-4a1b-ba06-3d1e2792a9c1",
      "name_bn": "আলম এম.",
      "name_en": "Alam M",
      "bio_bn": "কুরআনের শব্দ ও সংখ্যা গভীর চিন্তার আহ্বান জানায়। আমি সেই চিহ্নগুলো অনুসরণ করি। আমি আলম, পাঠ্যের কাছে নম্র, বিশ্লেষণে কঠোর। লিখি নিজের বোধ থেকে; চূড়ান্ত জ্ঞান একমাত্র আল্লাহর কাছে।",
      "bio_en": "The Quran’s words and numbers invite deep thought. I trace those traces. I'm Alam, humble before the text, rigorous in analysis. I write from my understanding; only ALLAH knows best.",
      "image_url": "https://res.cloudinary.com/coindyna/image/upload/i_am_alam.webp"
    },
    "category": {
      "id": "9397b0e6-f196-47a1-80bd-fdfc98f82015",
      "name_bn": "কুরআনিক",
      "name_en": "Quranic",
      "slug": "quranic",
      "description_bn": "পবিত্র কুরআনের আয়াতভিত্তিক চিন্তাশীল আলোচনা, গভীর তাদাব্বুর ও জ্ঞান অন্বেষণ।",
      "description_en": "Quranic reflections, deep contemplation, and thematic explorations.",
      "sort_order": 2,
      "is_restricted": false
    }
  },
  {
    "id": "e980c4be-4ef5-466f-bd32-6c67dd727365",
    "slug": "destiny-fortune-misfortune-quran",
    "title_bn": "ভাগ্য, সৌভাগ্য ও দুর্ভাগ্য: কুরআনের আলোকে একটি বিশ্লেষণ",
    "title_en": "Fate, Good Fortune and Misfortune: A Quranic Analysis",
    "excerpt_bn": "কুরআনের আলোকে 'ভাগ্য' কোনো অন্ধ বা নিয়ন্ত্রণহীন শক্তি নয়; বরং আল্লাহর নির্ধারিত বিধান, মানুষের স্বাধীন সিদ্ধান্ত এবং কর্মফলের এক সুসংহত কারণ-ফল ব্যবস্থা (৪:৮২, ৫৪:৪৯, ৫৭:২২, ৪:৭৯, ৩০:৪১, ২৩:১, ১৩:১১)।",
    "excerpt_en": "A Quranic perspective on fate, success, and personal responsibility: exploring the linguistic roots of Qadar and Falah, and the cause-and-effect harmony of the Quran.",
    "cover_image_url": null,
    "published": true,
    "published_at": "2026-09-12T23:25:00.000Z",
    "created_at": "2026-09-12T23:25:00.000Z",
    "updated_at": "2026-09-12T23:25:00.000Z",
    "author_id": "38aa28c8-3535-4a1b-ba06-3d1e2792a9c1",
    "category_id": "9397b0e6-f196-47a1-80bd-fdfc98f82015",
    "tags": [
      "কুরআনিক",
      "তাকদীর ও ভাগ্য",
      "সৌভাগ্য ও দুর্ভাগ্য",
      "কা-দা-রা",
      "ফা-লা-হা",
      "সূরা আন-নিসা",
      "সূরা আর-রা'দ",
      "আলম এম."
    ],
    "author": {
      "id": "38aa28c8-3535-4a1b-ba06-3d1e2792a9c1",
      "name_bn": "আলম এম.",
      "name_en": "Alam M",
      "bio_bn": "কুরআনের শব্দ ও সংখ্যা গভীর চিন্তার আহ্বান জানায়। আমি সেই চিহ্নগুলো অনুসরণ করি। আমি আলম, পাঠ্যের কাছে নম্র, বিশ্লেষণে কঠোর। লিখি নিজের বোধ থেকে; চূড়ান্ত জ্ঞান একমাত্র আল্লাহর কাছে।",
      "bio_en": "The Quran’s words and numbers invite deep thought. I trace those traces. I'm Alam, humble before the text, rigorous in analysis. I write from my understanding; only ALLAH knows best.",
      "image_url": "https://res.cloudinary.com/coindyna/image/upload/i_am_alam.webp"
    },
    "category": {
      "id": "9397b0e6-f196-47a1-80bd-fdfc98f82015",
      "name_bn": "কুরআনিক",
      "name_en": "Quranic",
      "slug": "quranic",
      "description_bn": "পবিত্র কুরআনের আয়াতভিত্তিক চিন্তাশীল আলোচনা, গভীর তাদাব্বুর ও জ্ঞান অন্বেষণ।",
      "description_en": "Quranic reflections, deep contemplation, and thematic explorations.",
      "sort_order": 2,
      "is_restricted": false
    }
  },
  {
    "id": "dba032f9-53a5-4875-93d8-d5c3708748dd",
    "slug": "earth-rotation-science-quran",
    "title_bn": "পৃথিবীর ঘূর্ণন: বিজ্ঞান ও কুরআনের দৃষ্টিভঙ্গি",
    "title_en": "Rotation of the Earth: Perspectives from Science and the Quran",
    "excerpt_bn": "আমরা প্রতিদিন সূর্য উদয় ও অস্ত দেখি, কিন্তু পায়ের নিচে পৃথিবী কীভাবে অবিরাম নিজ অক্ষে ঘুরছে? পৃথিবীর কৌণিক বেগ, অপকেন্দ্র বল বনাম মাধ্যাকর্ষণ এবং পবিত্র কুরআনের শব্দতাত্ত্বিক বিশ্লেষণ (৩৯:৫, ৪০:৬৪, ৩৬:৪০, ৪১:৫৩)।",
    "excerpt_en": "How the Earth rotates in space: an exploration of angular velocity, gravity, and the profound linguistic harmony in the Quran (39:5, 40:64, 36:40, 41:53).",
    "cover_image_url": null,
    "published": true,
    "published_at": "2026-09-11T22:05:29.963Z",
    "created_at": "2026-09-11T22:05:29.963Z",
    "updated_at": "2026-09-12T22:45:00.000Z",
    "author_id": "38aa28c8-3535-4a1b-ba06-3d1e2792a9c1",
    "category_id": "9046c108-9d88-46bc-a84b-2e563b7527d1",
    "tags": [
      "কুরআন ও বিজ্ঞান",
      "বিজ্ঞানের দৃষ্টিভঙ্গি",
      "পৃথিবীর ঘূর্ণন",
      "কৌণিক বেগ",
      "সূরা আয-যুমার",
      "সূরা গাফির",
      "সূরা ফুসসিলাত",
      "সূরা ইয়াসিন",
      "আলম এম."
    ],
    "author": {
      "id": "38aa28c8-3535-4a1b-ba06-3d1e2792a9c1",
      "name_bn": "আলম এম.",
      "name_en": "Alam M",
      "bio_bn": "কুরআনের শব্দ ও সংখ্যা গভীর চিন্তার আহ্বান জানায়। আমি সেই চিহ্নগুলো অনুসরণ করি। আমি আলম, পাঠ্যের কাছে নম্র, বিশ্লেষণে কঠোর। লিখি নিজের বোধ থেকে; চূড়ান্ত জ্ঞান একমাত্র আল্লাহর কাছে।",
      "bio_en": "The Quran’s words and numbers invite deep thought. I trace those traces. I'm Alam, humble before the text, rigorous in analysis. I write from my understanding; only ALLAH knows best.",
      "image_url": "https://res.cloudinary.com/coindyna/image/upload/i_am_alam.webp"
    },
    "category": {
      "id": "9046c108-9d88-46bc-a84b-2e563b7527d1",
      "name_bn": "কুরআন ও বিজ্ঞান",
      "name_en": "Qur'an and Science",
      "slug": "quran-and-science",
      "description_bn": "পবিত্র কুরআন ও আধুনিক বিজ্ঞানের তুলনামূলক ও চিন্তাশীল অনুসন্ধান, জীববিজ্ঞানের বিস্ময় ও আত্মিক নিদর্শন।",
      "description_en": "Quranic signs in modern science, biological marvels, genetics, and reflective contemplation.",
      "sort_order": 3,
      "is_restricted": false
    }
  },
{
    "id": "f4298568-5cab-4e6e-9964-9c051047ae9a",
    "slug": "surah-tawbah-9-4-6-analysis",
    "title_bn": "সূরা ৯:৫ — মুশরিকি কর্মের অবসান ও পথ উন্মুক্ত করা (৯:৪–৬ এর ধারাবাহিক প্রবাহ)",
    "title_en": "Surah 9:4–6: Eradication of Shirk, Rectification, and Opening the Path of Peace",
    "excerpt_bn": "সূরা আত-তাওবার ৪ থেকে ৬ নম্বর আয়াত একসঙ্গে পড়লে একটি পূর্ণাঙ্গ সংশোধনমূলক ব্যবস্থা প্রকাশ পায়। ৯:৪-এর অঙ্গীকার রক্ষা, ৯:৫-এর মুশরিকি কর্ম শনাক্তকরণ ও প্রতিরোধ এবং ৯:৬-এর আশ্রয় ও নিরাপত্তা—আয়াতগুলোর অখণ্ড অর্থ ও শব্দতাত্ত্বিক বিশ্লেষণ।",
    "excerpt_en": "A holistic contextual exploration of Surah At-Tawbah (9:4-6): honoring treaties, curtailing shirk and aggression, and opening the path for those who seek peace and safety.",
    "cover_image_url": null,
    "published": true,
    "published_at": "2026-09-11T21:46:04.702Z",
    "created_at": "2026-09-11T21:46:04.702Z",
    "updated_at": "2026-09-11T21:46:04.702Z",
    "author_id": "38aa28c8-3535-4a1b-ba06-3d1e2792a9c1",
    "category_id": "e5a19d08-41fb-489d-905e-88c9f52a71b2",
    "tags": [
      "গবেষণা",
      "সূরা আত-তাওবা",
      "৯:৫",
      "৯:৪-৬",
      "মুশরিক",
      "সাবীল",
      "৪:৮২",
      "তাদাব্বুর",
      "আলম এম."
    ],
    "author": {
      "id": "38aa28c8-3535-4a1b-ba06-3d1e2792a9c1",
      "name_bn": "আলম এম.",
      "name_en": "Alam M",
      "bio_bn": "কুরআনের শব্দ ও সংখ্যা গভীর চিন্তার আহ্বান জানায়। আমি সেই চিহ্নগুলো অনুসরণ করি। আমি আলম, পাঠ্যের কাছে নম্র, বিশ্লেষণে কঠোর। লিখি নিজের বোধ থেকে; চূড়ান্ত জ্ঞান একমাত্র আল্লাহর কাছে।",
      "bio_en": "The Quran’s words and numbers invite deep thought. I trace those traces. I'm Alam, humble before the text, rigorous in analysis. I write from my understanding; only ALLAH knows best.",
      "image_url": "https://res.cloudinary.com/coindyna/image/upload/i_am_alam.webp"
    },
    "category": {
      "id": "e5a19d08-41fb-489d-905e-88c9f52a71b2",
      "name_bn": "গবেষণা",
      "name_en": "Research",
      "slug": "research",
      "description_bn": "পবিত্র কুরআনের মূল শব্দতত্ত্ব, কসমিক ওওএস ফ্রেমওয়ার্ক এবং ৪:৮২ ফিল্টারের আলোকে মৌলিক গবেষণা ও বিশ্লেষণ।",
      "description_en": "Root-level linguistic, systemic, and philosophical Quranic research by Alam M.",
      "sort_order": 4,
      "is_restricted": false
    }
  },
{
    "id": "c3fafaa1-00ec-4937-8dff-5b9b5ee0cb59",
    "slug": "understanding-quran-book-reading",
    "title_bn": "কুরআন পড়া মানে শুধু বাংলা পড়া নয়, কিতাবকে বুঝে পড়া",
    "title_en": "Reading the Quran is Not Just Reading Bangla: Understanding the Book",
    "excerpt_bn": "কুরআনকে বুঝতে হলে শুধু বাংলা অনুবাদ পড়ে থেমে গেলে চলে না। অনুবাদ হলো একটি ভাষা থেকে আরেক ভাষায় অর্থ প্রকাশের প্রচেষ্টা; আর কুরআনের শব্দ, বাক্যগঠন, প্রসঙ্গ ও ৪:৮২ ফিল্টারের গভীরে না গেলে শব্দের প্রকৃত তাৎপর্য আড়াল হয়ে যেতে পারে।",
    "excerpt_en": "Understanding the Quran requires more than superficial translation reading. It demands exploring Arabic roots, contextual syntax, and universal cross-verse consistency under Surah 4:82.",
    "cover_image_url": null,
    "published": true,
    "published_at": "2026-09-11T21:16:19.156Z",
    "created_at": "2026-09-11T21:16:19.156Z",
    "updated_at": "2026-09-11T21:16:19.156Z",
    "author_id": "38aa28c8-3535-4a1b-ba06-3d1e2792a9c1",
    "category_id": "e5a19d08-41fb-489d-905e-88c9f52a71b2",
    "tags": [
      "গবেষণা",
      "কুরআনিক",
      "শব্দতত্ত্ব",
      "হক্বো তিলাওয়াত",
      "৪:৮২",
      "অনুবাদ বনাম মূল",
      "তাদাব্বুর",
      "আলম এম."
    ],
    "author": {
      "id": "38aa28c8-3535-4a1b-ba06-3d1e2792a9c1",
      "name_bn": "আলম এম.",
      "name_en": "Alam M",
      "bio_bn": "কুরআনের শব্দ ও সংখ্যা গভীর চিন্তার আহ্বান জানায়। আমি সেই চিহ্নগুলো অনুসরণ করি। আমি আলম, পাঠ্যের কাছে নম্র, বিশ্লেষণে কঠোর। লিখি নিজের বোধ থেকে; চূড়ান্ত জ্ঞান একমাত্র আল্লাহর কাছে।",
      "bio_en": "The Quran’s words and numbers invite deep thought. I trace those traces. I'm Alam, humble before the text, rigorous in analysis. I write from my understanding; only ALLAH knows best.",
      "image_url": "https://res.cloudinary.com/coindyna/image/upload/i_am_alam.webp"
    },
    "category": {
      "id": "e5a19d08-41fb-489d-905e-88c9f52a71b2",
      "name_bn": "গবেষণা",
      "name_en": "Research",
      "slug": "research",
      "description_bn": "পবিত্র কুরআনের মূল শব্দতত্ত্ব, কসমিক ওওএস ফ্রেমওয়ার্ক এবং ৪:৮২ ফিল্টারের আলোকে মৌলিক গবেষণা ও বিশ্লেষণ।",
      "description_en": "Root-level linguistic, systemic, and philosophical Quranic research by Alam M.",
      "sort_order": 4,
      "is_restricted": false
    }
  },
{
    "id": "cf49f443-3913-40a2-90cb-a76cb6dacaa8",
    "slug": "mathani-minhaj-true-meaning",
    "title_bn": "পবিত্র কুরআনের আয়াতভিত্তিক অন্তর্দৃষ্টি: মাসানি, মিনহাজ এবং প্রকৃত অর্থ অনুসরণের গুরুত্ব",
    "title_en": "Quranic Verse-Level Insights: Mathani, Minhaj, and the Imperative of True Meaning",
    "excerpt_bn": "পবিত্র কুরআন কোনো সাধারণ গ্রন্থ নয়, বরং একটি জীবন্ত ও চিরন্তন ঐশ্বরিক নির্দেশনা। হক্বো তিলাওয়াতিহি, কিতাবিম মুবীন, 'ইয়াকুচ্ছু' (يقص) শব্দের প্রকৃত অর্থ, মাসানি ফ্রেমওয়ার্ক এবং হিজবুল্লাহর পরিচয় — আয়াতভিত্তিক শাব্দিক সত্য উপলব্ধি করার গভীর বিশ্লেষণ।",
    "excerpt_en": "A deep verse-level exploration of the Quran: understanding 'Haqqa Tilawatih', Kitabin Mubin, the root meaning of 'Yaqissu' (يقص), Mathani, Minhaj, and divine reflection over conjecture.",
    "cover_image_url": null,
    "published": true,
    "published_at": "2026-09-11T21:09:18.666Z",
    "created_at": "2026-09-11T21:09:18.666Z",
    "updated_at": "2026-09-11T21:09:18.666Z",
    "author_id": "38aa28c8-3535-4a1b-ba06-3d1e2792a9c1",
    "category_id": "9397b0e6-f196-47a1-80bd-fdfc98f82015",
    "tags": [
      "কুরআনিক",
      "মাসানি",
      "মিনহাজ",
      "তাদাব্বুর",
      "হক্বো তিলাওয়াতিহি",
      "ইয়াকুচ্ছু",
      "হিজবুল্লাহ",
      "গবেষণা",
      "আলম এম."
    ],
    "author": {
      "id": "38aa28c8-3535-4a1b-ba06-3d1e2792a9c1",
      "name_bn": "আলম এম.",
      "name_en": "Alam M",
      "bio_bn": "কুরআনের শব্দ ও সংখ্যা গভীর চিন্তার আহ্বান জানায়। আমি সেই চিহ্নগুলো অনুসরণ করি। আমি আলম, পাঠ্যের কাছে নম্র, বিশ্লেষণে কঠোর। লিখি নিজের বোধ থেকে; চূড়ান্ত জ্ঞান একমাত্র আল্লাহর কাছে।",
      "bio_en": "The Quran’s words and numbers invite deep thought. I trace those traces. I'm Alam, humble before the text, rigorous in analysis. I write from my understanding; only ALLAH knows best.",
      "image_url": "https://res.cloudinary.com/coindyna/image/upload/i_am_alam.webp"
    },
    "category": {
      "id": "9397b0e6-f196-47a1-80bd-fdfc98f82015",
      "name_bn": "কুরআনিক",
      "name_en": "Quranic",
      "slug": "quranic",
      "description_bn": "পবিত্র কুরআনের আয়াতভিত্তিক চিন্তাশীল আলোচনা, গভীর তাদাব্বুর ও জ্ঞান অন্বেষণ।",
      "description_en": "Quranic reflections, deep contemplation, and thematic explorations.",
      "sort_order": 2,
      "is_restricted": false
    }
  },
{
    "id": "f4a1e9b2-3c8d-4f1e-9a2b-7e6d5c4b3a21",
    "slug": "surah-fatihah-reflection-gateway",
    "title_bn": "সূরা ফাতিহা: শুধু উচ্চারণ নয়, একটি চিন্তার দরজা",
    "title_en": "Surah Al-Fatihah: Not Just Recitation, A Gateway to Reflection",
    "excerpt_bn": "সূরা ফাতিহা কি কেবল উচ্চারণ করার একটি সূরা, নাকি মানুষের চিন্তা, উপলব্ধি ও জীবনকে একটি নির্দিষ্ট দিকে পরিচালিত করার মৌলিক ঘোষণা? শব্দমূল, প্রেক্ষাপট ও আত্মপর্যালোচনার আলোকে সূরা ফাতিহার গভীর ভাবার্থ অনুসন্ধান।",
    "excerpt_en": "Is Surah Al-Fatihah merely meant for recitation, or is it a foundational declaration guiding human thought, perception, and life toward truth? A deep contextual exploration of its roots, verses, and call for self-reflection.",
    "cover_image_url": null,
    "published": true,
    "published_at": "2026-09-11T07:35:00.000Z",
    "created_at": "2026-09-11T07:35:00.000Z",
    "updated_at": "2026-09-11T07:35:00.000Z",
    "author_id": "38aa28c8-3535-4a1b-ba06-3d1e2792a9c1",
    "category_id": "9397b0e6-f196-47a1-80bd-fdfc98f82015",
    "tags": [
      "কুরআনিক",
      "সূরা ফাতিহা",
      "তাদাব্বুর",
      "চিন্তার দরজা",
      "আকল",
      "সিরাতুল মুস্তাকীম",
      "আলম এম."
    ],
    "author": {
      "id": "38aa28c8-3535-4a1b-ba06-3d1e2792a9c1",
      "name_bn": "আলম এম.",
      "name_en": "Alam M",
      "bio_bn": "কুরআনের শব্দ ও সংখ্যা গভীর চিন্তার আহ্বান জানায়। আমি সেই চিহ্নগুলো অনুসরণ করি। আমি আলম, পাঠ্যের কাছে নম্র, বিশ্লেষণে কঠোর। লিখি নিজের বোধ থেকে; চূড়ান্ত জ্ঞান একমাত্র আল্লাহর কাছে।",
      "bio_en": "The Quran’s words and numbers invite deep thought. I trace those traces. I'm Alam, humble before the text, rigorous in analysis. I write from my understanding; only ALLAH knows best.",
      "image_url": "https://res.cloudinary.com/coindyna/image/upload/i_am_alam.webp"
    },
    "category": {
      "id": "9397b0e6-f196-47a1-80bd-fdfc98f82015",
      "name_bn": "কুরআনিক",
      "name_en": "Quranic",
      "slug": "quranic",
      "description_bn": "পবিত্র কুরআনের আয়াতভিত্তিক চিন্তাশীল আলোচনা, গভীর তাদাব্বুর ও জ্ঞান অন্বেষণ।",
      "description_en": "Quranic reflections, deep contemplation, and thematic explorations.",
      "sort_order": 2,
      "is_restricted": false
    }
  },
{
    "id": "art-gobeshona-sura-al-maidah-5-6-manob-prostuti-bebostha",
    "slug": "surah-maidah-5-6-purification",
    "title_bn": "কুরআনের আয়াত ৫:৬ — অজু কি কেবল শারীরিক, নাকি একটি সমন্বিত মানব প্রস্তুতি ও পরিশুদ্ধি ব্যবস্থা?",
    "title_en": "Surah Al-Ma'idah 5:6 - Integrated Human Purification and Preparation Protocol",
    "excerpt_bn": "সূরা আল-মায়েদা (৫:৬)-এর প্রচলিত অজু বিধির আড়ালে লুকিয়ে থাকা গভীর মেকানিজম: Surface, Core ও Underlying স্তরে চেতনা ও দেহের সমন্বিত প্রস্তুতি এবং ৪:৮২ ফিল্টারের আলোকে নিখুঁত বিশ্লেষণ।",
    "excerpt_en": "A systemic linguistic breakdown of Surah 5:6 uncovering the multi-layered protocol of conscious preparation, purification, and alignment beyond mere ritual ablution.",
    "cover_image_url": null,
    "published": true,
    "published_at": "2026-09-09T22:00:00.000Z",
    "created_at": "2026-09-09T22:00:00.000Z",
    "updated_at": "2026-09-09T22:00:00.000Z",
    "author_id": "38aa28c8-3535-4a1b-ba06-3d1e2792a9c1",
    "category_id": "e5a19d08-41fb-489d-905e-88c9f52a71b2",
    "tags": [
      "গবেষণা",
      "সূরা আল-মায়েদা ৫:৬",
      "অজু",
      "পরিশুদ্ধি",
      "৪:৮২",
      "আলম এম."
    ],
    "author": {
      "id": "38aa28c8-3535-4a1b-ba06-3d1e2792a9c1",
      "name_bn": "আলম এম.",
      "name_en": "Alam M",
      "bio_bn": "কুরআনের শব্দ ও সংখ্যা গভীর চিন্তার আহ্বান জানায়। আমি সেই চিহ্নগুলো অনুসরণ করি। আমি আলম, পাঠ্যের কাছে নম্র, বিশ্লেষণে কঠোর। লিখি নিজের বোধ থেকে; চূড়ান্ত জ্ঞান একমাত্র আল্লাহর কাছে।",
      "bio_en": "The Quran’s words and numbers invite deep thought. I trace those traces. I'm Alam, humble before the text, rigorous in analysis. I write from my understanding; only ALLAH knows best.",
      "image_url": "https://res.cloudinary.com/coindyna/image/upload/i_am_alam.webp"
    },
    "category": {
      "id": "e5a19d08-41fb-489d-905e-88c9f52a71b2",
      "name_bn": "গবেষণা",
      "name_en": "Research",
      "slug": "research",
      "description_bn": "পবিত্র কুরআনের মূল শব্দতত্ত্ব, কসমিক ওওএস ফ্রেমওয়ার্ক এবং ৪:৮২ ফিল্টারের আলোকে মৌলিক গবেষণা ও বিশ্লেষণ।",
      "description_en": "Root-level linguistic, systemic, and philosophical Quranic research by Alam M.",
      "sort_order": 4,
      "is_restricted": false
    }
  },
  {
    "id": "art-gobeshona-sura-al-masad-ahongkarer-archetype-attobinashi-kormofol",
    "slug": "surah-masad-ego-archetype",
    "title_bn": "সূরা আল-মাসাদ (লাহাব) — অহংকারের আর্কিটাইপ ও আত্মবিনাশী কর্মফল",
    "title_en": "Surah Al-Masad - The Archetype of Ego and Self-Destructive Karmic Entropy",
    "excerpt_bn": "সূরা আল-মাসাদ কেবল একজন নির্দিষ্ট ব্যক্তির ঐতিহাসিক অভিশাপ নয়, বরং অহংকার, ক্ষমতা ও পুঞ্জীভূত সম্পদের মাধ্যমে আত্মবিনাশী এন্ট্রপি সৃষ্টির এক চিরন্তন মহাজাগতিক আর্কিটাইপ।",
    "excerpt_en": "A profound Quranic analysis of Surah 111 demonstrating how the narrative of Abu Lahab represents a universal archetype of self-annihilating ego and karmic feedback loops.",
    "cover_image_url": null,
    "published": true,
    "published_at": "2026-09-09T22:00:00.000Z",
    "created_at": "2026-09-09T22:00:00.000Z",
    "updated_at": "2026-09-09T22:00:00.000Z",
    "author_id": "38aa28c8-3535-4a1b-ba06-3d1e2792a9c1",
    "category_id": "e5a19d08-41fb-489d-905e-88c9f52a71b2",
    "tags": [
      "গবেষণা",
      "সূরা আল-মাসাদ",
      "আবু লাহাব",
      "অহংকার",
      "এন্ট্রপি",
      "কর্মফল",
      "আলম এম."
    ],
    "author": {
      "id": "38aa28c8-3535-4a1b-ba06-3d1e2792a9c1",
      "name_bn": "আলম এম.",
      "name_en": "Alam M",
      "bio_bn": "কুরআনের শব্দ ও সংখ্যা গভীর চিন্তার আহ্বান জানায়। আমি সেই চিহ্নগুলো অনুসরণ করি। আমি আলম, পাঠ্যের কাছে নম্র, বিশ্লেষণে কঠোর। লিখি নিজের বোধ থেকে; চূড়ান্ত জ্ঞান একমাত্র আল্লাহর কাছে।",
      "bio_en": "The Quran’s words and numbers invite deep thought. I trace those traces. I'm Alam, humble before the text, rigorous in analysis. I write from my understanding; only ALLAH knows best.",
      "image_url": "https://res.cloudinary.com/coindyna/image/upload/i_am_alam.webp"
    },
    "category": {
      "id": "e5a19d08-41fb-489d-905e-88c9f52a71b2",
      "name_bn": "গবেষণা",
      "name_en": "Research",
      "slug": "research",
      "description_bn": "পবিত্র কুরআনের মূল শব্দতত্ত্ব, কসমিক ওওএস ফ্রেমওয়ার্ক এবং ৪:৮২ ফিল্টারের আলোকে মৌলিক গবেষণা ও বিশ্লেষণ।",
      "description_en": "Root-level linguistic, systemic, and philosophical Quranic research by Alam M.",
      "sort_order": 4,
      "is_restricted": false
    }
  },
  {
    "id": "art-gobeshona-sura-al-hajj-22-27-hajjer-sarbojoninota-o-ut-bitorko",
    "slug": "surah-hajj-22-27-universality",
    "title_bn": "সূরা আল-হাজ্জ ২২:২৭ — হজের সার্বজনীনতা ও উট-বিতর্ক নিরসন",
    "title_en": "Surah Al-Hajj 22:27 - Universality of Hajj and Demystifying the Camel Assumption",
    "excerpt_bn": "সূরা আল-হাজ্জ ২২:২৭-এ ব্যবহৃত \"রিজালান\" ও \"ধামির\" (ض-م-র) কি কেবল উটকে বোঝায়, নাকি দূর-দূরান্ত থেকে আগত যে কোনো হালকা, দ্রুতগামী ও অ্যারোডাইনামিক বাহনকে নির্দেশ করে? একটি ভাষাতাত্ত্বিক গবেষণা।",
    "excerpt_en": "Root linguistic examination of Surah 22:27 proving that Dhamir refers to all streamlined, aerodynamic transport vehicles rather than being restricted to camels.",
    "cover_image_url": null,
    "published": true,
    "published_at": "2026-09-09T22:00:00.000Z",
    "created_at": "2026-09-09T22:00:00.000Z",
    "updated_at": "2026-09-09T22:00:00.000Z",
    "author_id": "38aa28c8-3535-4a1b-ba06-3d1e2792a9c1",
    "category_id": "e5a19d08-41fb-489d-905e-88c9f52a71b2",
    "tags": [
      "গবেষণা",
      "সূরা আল-হাজ্জ ২২:২৭",
      "হাজ্জ",
      "ধামির",
      "রুট বিশ্লেষণ",
      "আলম এম."
    ],
    "author": {
      "id": "38aa28c8-3535-4a1b-ba06-3d1e2792a9c1",
      "name_bn": "আলম এম.",
      "name_en": "Alam M",
      "bio_bn": "কুরআনের শব্দ ও সংখ্যা গভীর চিন্তার আহ্বান জানায়। আমি সেই চিহ্নগুলো অনুসরণ করি। আমি আলম, পাঠ্যের কাছে নম্র, বিশ্লেষণে কঠোর। লিখি নিজের বোধ থেকে; চূড়ান্ত জ্ঞান একমাত্র আল্লাহর কাছে।",
      "bio_en": "The Quran’s words and numbers invite deep thought. I trace those traces. I'm Alam, humble before the text, rigorous in analysis. I write from my understanding; only ALLAH knows best.",
      "image_url": "https://res.cloudinary.com/coindyna/image/upload/i_am_alam.webp"
    },
    "category": {
      "id": "e5a19d08-41fb-489d-905e-88c9f52a71b2",
      "name_bn": "গবেষণা",
      "name_en": "Research",
      "slug": "research",
      "description_bn": "পবিত্র কুরআনের মূল শব্দতত্ত্ব, কসমিক ওওএস ফ্রেমওয়ার্ক এবং ৪:৮২ ফিল্টারের আলোকে মৌলিক গবেষণা ও বিশ্লেষণ।",
      "description_en": "Root-level linguistic, systemic, and philosophical Quranic research by Alam M.",
      "sort_order": 4,
      "is_restricted": false
    }
  },
  {
    "id": "1a18fd79-75b2-4e43-b961-041b8f7a08b9",
    "slug": "salat-vs-conventional-namaz",
    "title_bn": "সালাত বনাম প্রচলিত নামাজ: কুরআন কী বলে?",
    "title_en": "Salat vs Conventional Namaz: What Does the Quran Say?",
    "excerpt_bn": "কুরআনে বর্ণিত ‘সালাত’ (صلاة) কি কেবল একটি নির্দিষ্ট আনুষ্ঠানিক উপাসনা, নাকি মহাজাগতিক সোর্সের সাথে সার্বক্ষণিক সংযোগ ও প্রতিরক্ষা শৃঙ্খলা? ৪:১০২ ও ৭০:২৩ আয়াতের আলোকে গভীর অনুসন্ধান।",
    "excerpt_en": "Investigating the Quranic concept of Salat versus ritual namaz, exploring connection, tactical briefing in warfare, and perpetual conscious awareness.",
    "cover_image_url": null,
    "published": true,
    "published_at": "2026-09-09T22:00:00.000Z",
    "created_at": "2026-09-09T22:00:00.000Z",
    "updated_at": "2026-09-09T22:00:00.000Z",
    "author_id": "38aa28c8-3535-4a1b-ba06-3d1e2792a9c1",
    "category_id": "e5a19d08-41fb-489d-905e-88c9f52a71b2",
    "tags": [
      "গবেষণা",
      "সালাত",
      "নামাজ",
      "ص-ل-و",
      "কুরআনিক বিশ্লেষণ",
      "আলম এম."
    ],
    "author": {
      "id": "38aa28c8-3535-4a1b-ba06-3d1e2792a9c1",
      "name_bn": "আলম এম.",
      "name_en": "Alam M",
      "bio_bn": "কুরআনের শব্দ ও সংখ্যা গভীর চিন্তার আহ্বান জানায়। আমি সেই চিহ্নগুলো অনুসরণ করি। আমি আলম, পাঠ্যের কাছে নম্র, বিশ্লেষণে কঠোর। লিখি নিজের বোধ থেকে; চূড়ান্ত জ্ঞান একমাত্র আল্লাহর কাছে।",
      "bio_en": "The Quran’s words and numbers invite deep thought. I trace those traces. I'm Alam, humble before the text, rigorous in analysis. I write from my understanding; only ALLAH knows best.",
      "image_url": "https://res.cloudinary.com/coindyna/image/upload/i_am_alam.webp"
    },
    "category": {
      "id": "e5a19d08-41fb-489d-905e-88c9f52a71b2",
      "name_bn": "গবেষণা",
      "name_en": "Research",
      "slug": "research",
      "description_bn": "পবিত্র কুরআনের মূল শব্দতত্ত্ব, কসমিক ওওএস ফ্রেমওয়ার্ক এবং ৪:৮২ ফিল্টারের আলোকে মৌলিক গবেষণা ও বিশ্লেষণ।",
      "description_en": "Root-level linguistic, systemic, and philosophical Quranic research by Alam M.",
      "sort_order": 4,
      "is_restricted": false
    }
  },
  {
    "id": "art-gobeshona-manobdeher-ontim-shoyan-quranic-drishtibhongi",
    "slug": "human-burial-quranic-perspective",
    "title_bn": "মানবদেহের অন্তিম শয়ান — কুরআন-ভিত্তিক দৃষ্টিভঙ্গি ও অপচয় পরিহারের আহ্বান",
    "title_en": "The Final Resting of Human Body: Quranic Perspective and Avoiding Extravagance",
    "excerpt_bn": "মানবদেহের অন্তিম শয়ান নিয়ে সামাজিক অপচয় ও বাহ্যিক আড়ম্বর বনাম কুরআনের মৌলিক শিক্ষা: ৫:৩১ ও ২০:৫৫ আয়াতের আলোকে মাটিতে স্বাভাবিক ও নির্ভার প্রত্যাবর্তন।",
    "excerpt_en": "A critique of post-mortem extravagance and embalming rituals, establishing the pure Quranic ethos of humble, eco-natural return to the soil.",
    "cover_image_url": null,
    "published": true,
    "published_at": "2026-09-09T22:00:00.000Z",
    "created_at": "2026-09-09T22:00:00.000Z",
    "updated_at": "2026-09-09T22:00:00.000Z",
    "author_id": "38aa28c8-3535-4a1b-ba06-3d1e2792a9c1",
    "category_id": "e5a19d08-41fb-489d-905e-88c9f52a71b2",
    "tags": [
      "গবেষণা",
      "মৃত্যু",
      "দাফন",
      "অন্তিম শয়ান",
      "২০:৫৫",
      "৫:৩১",
      "আলম এম."
    ],
    "author": {
      "id": "38aa28c8-3535-4a1b-ba06-3d1e2792a9c1",
      "name_bn": "আলম এম.",
      "name_en": "Alam M",
      "bio_bn": "কুরআনের শব্দ ও সংখ্যা গভীর চিন্তার আহ্বান জানায়। আমি সেই চিহ্নগুলো অনুসরণ করি। আমি আলম, পাঠ্যের কাছে নম্র, বিশ্লেষণে কঠোর। লিখি নিজের বোধ থেকে; চূড়ান্ত জ্ঞান একমাত্র আল্লাহর কাছে।",
      "bio_en": "The Quran’s words and numbers invite deep thought. I trace those traces. I'm Alam, humble before the text, rigorous in analysis. I write from my understanding; only ALLAH knows best.",
      "image_url": "https://res.cloudinary.com/coindyna/image/upload/i_am_alam.webp"
    },
    "category": {
      "id": "e5a19d08-41fb-489d-905e-88c9f52a71b2",
      "name_bn": "গবেষণা",
      "name_en": "Research",
      "slug": "research",
      "description_bn": "পবিত্র কুরআনের মূল শব্দতত্ত্ব, কসমিক ওওএস ফ্রেমওয়ার্ক এবং ৪:৮২ ফিল্টারের আলোকে মৌলিক গবেষণা ও বিশ্লেষণ।",
      "description_en": "Root-level linguistic, systemic, and philosophical Quranic research by Alam M.",
      "sort_order": 4,
      "is_restricted": false
    }
  },
  {
    "id": "art-gobeshona-quraner-koshtipathore-rosul-ekmatro-utso",
    "slug": "quran-ultimate-source",
    "title_bn": "কুরআনের কষ্টিপাথরে রসূল (সা.): কেন রাসুলকে বুঝতে কুরআনই একমাত্র ও চূড়ান্ত উৎস?",
    "title_en": "Rasul (pbuh) through the Touchstone of Quran: Why the Quran is the Ultimate Source",
    "excerpt_bn": "রসূলুল্লাহর (সা.) প্রকৃত চরিত্র ও রিসালাত বুঝতে কেন পবিত্র কুরআনই একমাত্র নিরপেক্ষ ও চূড়ান্ত কষ্টিপাথর? ৪:৮২ সামঞ্জস্য, ৬৮:৪ ও ৩৩:২১ আয়াতের আলোকে এক অকাট্য গবেষণা।",
    "excerpt_en": "Demonstrating why the Quran alone is the infallible, objective benchmark for understanding the character, mission, and exalted moral paradigm of Prophet Muhammad.",
    "cover_image_url": null,
    "published": true,
    "published_at": "2026-09-09T22:00:00.000Z",
    "created_at": "2026-09-09T22:00:00.000Z",
    "updated_at": "2026-09-09T22:00:00.000Z",
    "author_id": "38aa28c8-3535-4a1b-ba06-3d1e2792a9c1",
    "category_id": "e5a19d08-41fb-489d-905e-88c9f52a71b2",
    "tags": [
      "গবেষণা",
      "রসূল",
      "নবুওয়াত",
      "খুলুক্বিন আযীম",
      "৪:৮২",
      "আলম এম."
    ],
    "author": {
      "id": "38aa28c8-3535-4a1b-ba06-3d1e2792a9c1",
      "name_bn": "আলম এম.",
      "name_en": "Alam M",
      "bio_bn": "কুরআনের শব্দ ও সংখ্যা গভীর চিন্তার আহ্বান জানায়। আমি সেই চিহ্নগুলো অনুসরণ করি। আমি আলম, পাঠ্যের কাছে নম্র, বিশ্লেষণে কঠোর। লিখি নিজের বোধ থেকে; চূড়ান্ত জ্ঞান একমাত্র আল্লাহর কাছে।",
      "bio_en": "The Quran’s words and numbers invite deep thought. I trace those traces. I'm Alam, humble before the text, rigorous in analysis. I write from my understanding; only ALLAH knows best.",
      "image_url": "https://res.cloudinary.com/coindyna/image/upload/i_am_alam.webp"
    },
    "category": {
      "id": "e5a19d08-41fb-489d-905e-88c9f52a71b2",
      "name_bn": "গবেষণা",
      "name_en": "Research",
      "slug": "research",
      "description_bn": "পবিত্র কুরআনের মূল শব্দতত্ত্ব, কসমিক ওওএস ফ্রেমওয়ার্ক এবং ৪:৮২ ফিল্টারের আলোকে মৌলিক গবেষণা ও বিশ্লেষণ।",
      "description_en": "Root-level linguistic, systemic, and philosophical Quranic research by Alam M.",
      "sort_order": 4,
      "is_restricted": false
    }
  },
  {
    "id": "art-gobeshona-quraner-bhashay-surjo-poshchim-theke-udito-howar-ingit",
    "slug": "sun-rising-west-linguistic-study",
    "title_bn": "কুরআনের ভাষায় কি \"সূর্য পশ্চিম থেকে উদিত হওয়ার\" কোনো ইঙ্গিত আছে? একটি ভাষাতাত্ত্বিক গবেষণা",
    "title_en": "Is There Any Indication in Quran of the Sun Rising from the West? A Linguistic Study",
    "excerpt_bn": "৫৫:১৭ আয়াতে \"দুই পূর্ব ও দুই পশ্চিম\" (المشرقين والمغربين) এবং ৭০:৪০ আয়াতে \"বহু পূর্ব\" (المشارق)-এর ভাষাতাত্ত্বিক ও ভৌগোলিক বাস্তবতা। রূপক বনাম কসমিক মেকানিজম।",
    "excerpt_en": "Deep linguistic and astronomical analysis of Quranic terms for East and West, examining cosmological axes and natural solar alignments without mythology.",
    "cover_image_url": null,
    "published": true,
    "published_at": "2026-09-09T22:00:00.000Z",
    "created_at": "2026-09-09T22:00:00.000Z",
    "updated_at": "2026-09-09T22:00:00.000Z",
    "author_id": "38aa28c8-3535-4a1b-ba06-3d1e2792a9c1",
    "category_id": "e5a19d08-41fb-489d-905e-88c9f52a71b2",
    "tags": [
      "গবেষণা",
      "সূর্য পশ্চিম থেকে উদয়",
      "৫৫:১৭",
      "৭০:৪০",
      "মাশরিকাইন",
      "আলম এম."
    ],
    "author": {
      "id": "38aa28c8-3535-4a1b-ba06-3d1e2792a9c1",
      "name_bn": "আলম এম.",
      "name_en": "Alam M",
      "bio_bn": "কুরআনের শব্দ ও সংখ্যা গভীর চিন্তার আহ্বান জানায়। আমি সেই চিহ্নগুলো অনুসরণ করি। আমি আলম, পাঠ্যের কাছে নম্র, বিশ্লেষণে কঠোর। লিখি নিজের বোধ থেকে; চূড়ান্ত জ্ঞান একমাত্র আল্লাহর কাছে।",
      "bio_en": "The Quran’s words and numbers invite deep thought. I trace those traces. I'm Alam, humble before the text, rigorous in analysis. I write from my understanding; only ALLAH knows best.",
      "image_url": "https://res.cloudinary.com/coindyna/image/upload/i_am_alam.webp"
    },
    "category": {
      "id": "e5a19d08-41fb-489d-905e-88c9f52a71b2",
      "name_bn": "গবেষণা",
      "name_en": "Research",
      "slug": "research",
      "description_bn": "পবিত্র কুরআনের মূল শব্দতত্ত্ব, কসমিক ওওএস ফ্রেমওয়ার্ক এবং ৪:৮২ ফিল্টারের আলোকে মৌলিক গবেষণা ও বিশ্লেষণ।",
      "description_en": "Root-level linguistic, systemic, and philosophical Quranic research by Alam M.",
      "sort_order": 4,
      "is_restricted": false
    }
  },
  {
    "id": "art-gobeshona-amra-ki-sottyi-quran-bujhi-ma-lam-takunu-talamun",
    "slug": "do-we-truly-understand-quran",
    "title_bn": "আমরা কি সত্যিই কুরআন বুঝি? — \"মা লাম তাকূনূ তা'লামূন\"",
    "title_en": "Do We Truly Understand the Quran? - What You Did Not Know",
    "excerpt_bn": "মধ্যযুগীয় সংকীর্ণ ফিকহের বৃত্ত ভেঙে মহাজাগতিক ও আধুনিক জ্ঞান-বিজ্ঞানের আলোকে কুরআনের অফুরন্ত গভীরতা উপলব্ধি করার ঐতিহাসিক আহ্বান: ৫১:৪৭, ২১:৩০ ও ৭৮:৭।",
    "excerpt_en": "Challenging stagnant interpretive frameworks and calling for profound engagement with the cosmological, biological, and existential realities revealed in the Quran.",
    "cover_image_url": null,
    "published": true,
    "published_at": "2026-09-09T22:00:00.000Z",
    "created_at": "2026-09-09T22:00:00.000Z",
    "updated_at": "2026-09-09T22:00:00.000Z",
    "author_id": "38aa28c8-3535-4a1b-ba06-3d1e2792a9c1",
    "category_id": "e5a19d08-41fb-489d-905e-88c9f52a71b2",
    "tags": [
      "গবেষণা",
      "কুরআন বুঝা",
      "মা লাম তাকূনূ তালামূন",
      "মহাবিশ্ব",
      "বিজ্ঞান",
      "আলম এম."
    ],
    "author": {
      "id": "38aa28c8-3535-4a1b-ba06-3d1e2792a9c1",
      "name_bn": "আলম এম.",
      "name_en": "Alam M",
      "bio_bn": "কুরআনের শব্দ ও সংখ্যা গভীর চিন্তার আহ্বান জানায়। আমি সেই চিহ্নগুলো অনুসরণ করি। আমি আলম, পাঠ্যের কাছে নম্র, বিশ্লেষণে কঠোর। লিখি নিজের বোধ থেকে; চূড়ান্ত জ্ঞান একমাত্র আল্লাহর কাছে।",
      "bio_en": "The Quran’s words and numbers invite deep thought. I trace those traces. I'm Alam, humble before the text, rigorous in analysis. I write from my understanding; only ALLAH knows best.",
      "image_url": "https://res.cloudinary.com/coindyna/image/upload/i_am_alam.webp"
    },
    "category": {
      "id": "e5a19d08-41fb-489d-905e-88c9f52a71b2",
      "name_bn": "গবেষণা",
      "name_en": "Research",
      "slug": "research",
      "description_bn": "পবিত্র কুরআনের মূল শব্দতত্ত্ব, কসমিক ওওএস ফ্রেমওয়ার্ক এবং ৪:৮২ ফিল্টারের আলোকে মৌলিক গবেষণা ও বিশ্লেষণ।",
      "description_en": "Root-level linguistic, systemic, and philosophical Quranic research by Alam M.",
      "sort_order": 4,
      "is_restricted": false
    }
  },
  {
    "id": "art-gobeshona-sura-al-isra-17-79-tahajjud-system-synchronization",
    "slug": "surah-isra-17-79-tahajjud",
    "title_bn": "সূরা আল-ইসরা ১৭:৭৯ — গভীর রাত্রি-জাগরণ ও সিস্টেম সিঙ্ক্রোনাইজেশন",
    "title_en": "Surah Al-Isra 17:79 - Deep Night Awakening and Divine System Synchronization",
    "excerpt_bn": "১৭:৭৯ আয়াতে \"ফাতাহাজ্জাদ বিহী\" (فَتَهَجَّدْ بِهِ)-এর মূল অর্থ: রাতের ডেটা-ডার্ক ফেজে ওহীর মূল কিতাবের সাথে মন ও চেতনার অপ্টিমাল সিঙ্ক্রোনাইজেশন ও \"মাক্বামাম মাহমূদা\"।",
    "excerpt_en": "Unlocking the profound spiritual and cognitive mechanics of night vigil in Surah 17:79 as a conscious synchronization with Divine Revelation.",
    "cover_image_url": null,
    "published": true,
    "published_at": "2026-09-09T22:00:00.000Z",
    "created_at": "2026-09-09T22:00:00.000Z",
    "updated_at": "2026-09-09T22:00:00.000Z",
    "author_id": "38aa28c8-3535-4a1b-ba06-3d1e2792a9c1",
    "category_id": "e5a19d08-41fb-489d-905e-88c9f52a71b2",
    "tags": [
      "গবেষণা",
      "তাহাজ্জুদ",
      "সূরা আল-ইসরা ১৭:৭৯",
      "রাত্রি জাগরণ",
      "সিঙ্ক্রোনাইজেশন",
      "আলম এম."
    ],
    "author": {
      "id": "38aa28c8-3535-4a1b-ba06-3d1e2792a9c1",
      "name_bn": "আলম এম.",
      "name_en": "Alam M",
      "bio_bn": "কুরআনের শব্দ ও সংখ্যা গভীর চিন্তার আহ্বান জানায়। আমি সেই চিহ্নগুলো অনুসরণ করি। আমি আলম, পাঠ্যের কাছে নম্র, বিশ্লেষণে কঠোর। লিখি নিজের বোধ থেকে; চূড়ান্ত জ্ঞান একমাত্র আল্লাহর কাছে।",
      "bio_en": "The Quran’s words and numbers invite deep thought. I trace those traces. I'm Alam, humble before the text, rigorous in analysis. I write from my understanding; only ALLAH knows best.",
      "image_url": "https://res.cloudinary.com/coindyna/image/upload/i_am_alam.webp"
    },
    "category": {
      "id": "e5a19d08-41fb-489d-905e-88c9f52a71b2",
      "name_bn": "গবেষণা",
      "name_en": "Research",
      "slug": "research",
      "description_bn": "পবিত্র কুরআনের মূল শব্দতত্ত্ব, কসমিক ওওএস ফ্রেমওয়ার্ক এবং ৪:৮২ ফিল্টারের আলোকে মৌলিক গবেষণা ও বিশ্লেষণ।",
      "description_en": "Root-level linguistic, systemic, and philosophical Quranic research by Alam M.",
      "sort_order": 4,
      "is_restricted": false
    }
  },
  {
    "id": "art-gobeshona-sura-al-hashr-59-21-cosmic-user-manual-resonance",
    "slug": "surah-hashr-59-21-resonance",
    "title_bn": "সূরা আল-হাশর ৫৯:২১ — মহাজাগতিক ইউজার ম্যানুয়াল ও রেজোন্যান্স ব্রেকডাউন",
    "title_en": "Surah Al-Hashr 59:21 - Cosmic User Manual and Resonance Breakdown",
    "excerpt_bn": "কুরআন যদি কোনো পাহাড়ের ওপর অবতীর্ণ হতো তবে তা আল্লাহর ভয়ে চূর্ণবিচূর্ণ হয়ে যেত (৫৯:২১)—জড় পদার্থের এই কম্পন বনাম মানুষের চেতনার অসচেতনতার এক মহাজাগতিক তুলনা।",
    "excerpt_en": "An existential contemplation of Surah 59:21: the shattering weight of Divine Truth upon geophysical matter contrasted with human cognitive indifference.",
    "cover_image_url": null,
    "published": true,
    "published_at": "2026-09-09T22:00:00.000Z",
    "created_at": "2026-09-09T22:00:00.000Z",
    "updated_at": "2026-09-09T22:00:00.000Z",
    "author_id": "38aa28c8-3535-4a1b-ba06-3d1e2792a9c1",
    "category_id": "e5a19d08-41fb-489d-905e-88c9f52a71b2",
    "tags": [
      "গবেষণা",
      "সূরা আল-হাশর ৫৯:২১",
      "পাহাড় চূর্ণবিচূর্ণ",
      "রেজোন্যান্স",
      "কুরআনের মহত্ত্ব",
      "আলম এম."
    ],
    "author": {
      "id": "38aa28c8-3535-4a1b-ba06-3d1e2792a9c1",
      "name_bn": "আলম এম.",
      "name_en": "Alam M",
      "bio_bn": "কুরআনের শব্দ ও সংখ্যা গভীর চিন্তার আহ্বান জানায়। আমি সেই চিহ্নগুলো অনুসরণ করি। আমি আলম, পাঠ্যের কাছে নম্র, বিশ্লেষণে কঠোর। লিখি নিজের বোধ থেকে; চূড়ান্ত জ্ঞান একমাত্র আল্লাহর কাছে।",
      "bio_en": "The Quran’s words and numbers invite deep thought. I trace those traces. I'm Alam, humble before the text, rigorous in analysis. I write from my understanding; only ALLAH knows best.",
      "image_url": "https://res.cloudinary.com/coindyna/image/upload/i_am_alam.webp"
    },
    "category": {
      "id": "e5a19d08-41fb-489d-905e-88c9f52a71b2",
      "name_bn": "গবেষণা",
      "name_en": "Research",
      "slug": "research",
      "description_bn": "পবিত্র কুরআনের মূল শব্দতত্ত্ব, কসমিক ওওএস ফ্রেমওয়ার্ক এবং ৪:৮২ ফিল্টারের আলোকে মৌলিক গবেষণা ও বিশ্লেষণ।",
      "description_en": "Root-level linguistic, systemic, and philosophical Quranic research by Alam M.",
      "sort_order": 4,
      "is_restricted": false
    }
  },
  {
    "id": "art-gobeshona-nobuwat-o-risalater-somapti-systemic-analysis",
    "slug": "cessation-prophethood-messengership",
    "title_bn": "কুরআনের ভাষাগত কাঠামো ও টার্মিনোলজির আলোকে নবুওয়াত ও রিসালাতের সমাপ্তি: একটি সিস্টেমিক বিশ্লেষণ",
    "title_en": "The Conclusion of Prophethood and Messengership: A Systemic Linguistic Analysis",
    "excerpt_bn": "৩৩:৪০ আয়াতে \"খাতামান নাবিয়্যীন\" (خَاتَمَ النَّبِيِّينَ) ও ৫:৩ আয়াতে \"আকমালতু লাকুম দীনাকুম\"-এর সেট-থিওরিটিক্যাল বিশ্লেষণ: কেন নবী শেষ হলে স্বয়ংক্রিয়ভাবে নতুন রাসুল আসাও চিরতরে রুদ্ধ?",
    "excerpt_en": "A mathematical set-theory and structural analysis of 33:40 and 5:3 proving why the finality of Prophethood fundamentally precludes any new messenger.",
    "cover_image_url": null,
    "published": true,
    "published_at": "2026-09-09T22:00:00.000Z",
    "created_at": "2026-09-09T22:00:00.000Z",
    "updated_at": "2026-09-09T22:00:00.000Z",
    "author_id": "38aa28c8-3535-4a1b-ba06-3d1e2792a9c1",
    "category_id": "e5a19d08-41fb-489d-905e-88c9f52a71b2",
    "tags": [
      "গবেষণা",
      "খাতামান নাবিয়্যীন",
      "নবুওয়াত",
      "রিসালাত",
      "৩৩:৪০",
      "সেট থিওরি",
      "আলম এম."
    ],
    "author": {
      "id": "38aa28c8-3535-4a1b-ba06-3d1e2792a9c1",
      "name_bn": "আলম এম.",
      "name_en": "Alam M",
      "bio_bn": "কুরআনের শব্দ ও সংখ্যা গভীর চিন্তার আহ্বান জানায়। আমি সেই চিহ্নগুলো অনুসরণ করি। আমি আলম, পাঠ্যের কাছে নম্র, বিশ্লেষণে কঠোর। লিখি নিজের বোধ থেকে; চূড়ান্ত জ্ঞান একমাত্র আল্লাহর কাছে।",
      "bio_en": "The Quran’s words and numbers invite deep thought. I trace those traces. I'm Alam, humble before the text, rigorous in analysis. I write from my understanding; only ALLAH knows best.",
      "image_url": "https://res.cloudinary.com/coindyna/image/upload/i_am_alam.webp"
    },
    "category": {
      "id": "e5a19d08-41fb-489d-905e-88c9f52a71b2",
      "name_bn": "গবেষণা",
      "name_en": "Research",
      "slug": "research",
      "description_bn": "পবিত্র কুরআনের মূল শব্দতত্ত্ব, কসমিক ওওএস ফ্রেমওয়ার্ক এবং ৪:৮২ ফিল্টারের আলোকে মৌলিক গবেষণা ও বিশ্লেষণ।",
      "description_en": "Root-level linguistic, systemic, and philosophical Quranic research by Alam M.",
      "sort_order": 4,
      "is_restricted": false
    }
  },
  {
    "id": "art-gobeshona-quraner-nobi-rasulder-nam-aptronym-systemic-analysis",
    "slug": "prophet-names-aptronyms-coding",
    "title_bn": "কুরআনের নবী-রাসূলদের নাম: Aptronym ও সুক্ষ্ম ঐশী ডিজাইনের একটি সিস্টেমিক বিশ্লেষণ",
    "title_en": "Names of Quranic Prophets: Aptronyms and Systemic Divine Onomastic Coding",
    "excerpt_bn": "কুরআনে বর্ণিত আদম থেকে শুরু করে মুহাম্মদ (সা.) পর্যন্ত ২৬টি নবী-রাসূলের নাম কি কাকতালীয়? নাকি প্রতিটি নাম তাদের ঐতিহাসিক দায়িত্ব, কর্ম ও মিশনের সাথে শতভাগ সামঞ্জস্যপূর্ণ Aptronym? এক যুগান্তকারী অনোমাস্টিস গবেষণা।",
    "excerpt_en": "A master onomastic study across 26 Quranic prophetic names, demonstrating how every prophet name is an aptronym precisely embodying their mission and cosmic role.",
    "cover_image_url": null,
    "published": true,
    "published_at": "2026-09-09T22:00:00.000Z",
    "created_at": "2026-09-09T22:00:00.000Z",
    "updated_at": "2026-09-09T22:00:00.000Z",
    "author_id": "38aa28c8-3535-4a1b-ba06-3d1e2792a9c1",
    "category_id": "e5a19d08-41fb-489d-905e-88c9f52a71b2",
    "tags": [
      "গবেষণা",
      "নবী-রাসূলদের নাম",
      "অ্যাপ্রোনিম",
      "Aptronym",
      "ঐশী ডিজাইন",
      "২৬ জন নবী",
      "আলম এম."
    ],
    "author": {
      "id": "38aa28c8-3535-4a1b-ba06-3d1e2792a9c1",
      "name_bn": "আলম এম.",
      "name_en": "Alam M",
      "bio_bn": "কুরআনের শব্দ ও সংখ্যা গভীর চিন্তার আহ্বান জানায়। আমি সেই চিহ্নগুলো অনুসরণ করি। আমি আলম, পাঠ্যের কাছে নম্র, বিশ্লেষণে কঠোর। লিখি নিজের বোধ থেকে; চূড়ান্ত জ্ঞান একমাত্র আল্লাহর কাছে।",
      "bio_en": "The Quran’s words and numbers invite deep thought. I trace those traces. I'm Alam, humble before the text, rigorous in analysis. I write from my understanding; only ALLAH knows best.",
      "image_url": "https://res.cloudinary.com/coindyna/image/upload/i_am_alam.webp"
    },
    "category": {
      "id": "e5a19d08-41fb-489d-905e-88c9f52a71b2",
      "name_bn": "গবেষণা",
      "name_en": "Research",
      "slug": "research",
      "description_bn": "পবিত্র কুরআনের মূল শব্দতত্ত্ব, কসমিক ওওএস ফ্রেমওয়ার্ক এবং ৪:৮২ ফিল্টারের আলোকে মৌলিক গবেষণা ও বিশ্লেষণ।",
      "description_en": "Root-level linguistic, systemic, and philosophical Quranic research by Alam M.",
      "sort_order": 4,
      "is_restricted": false
    }
  },
  {
    "id": "art-gobeshona-ibadater-boigganik-punormulyayon-cosmic-os",
    "slug": "ibadah-cosmic-os-framework",
    "title_bn": "ইবাদতের বৈজ্ঞানিক পুনঃমূল্যায়ন (কসমিক ওওএস ফ্রেমওয়ার্ক)",
    "title_en": "Scientific Re-evaluation of Ibadah: The Cosmic OS Framework",
    "excerpt_bn": "প্রচলিত উপাসনা বনাম কুরআনের মূল ধাতুমূল ع-ب-দ (আইন-বা-দাল): মহাজাগতিক নিয়মে নিখুঁত মসৃণ পথ নির্মাণ (طريق معبد), এন্ট্রপি নিরসন এবং পরম ডিজাইনারের সিস্টেমে সংহতি।",
    "excerpt_en": "Revisiting the concept of Ibadah through Semitic root analysis and Information Theory, viewing it as optimal system alignment and entropy reduction.",
    "cover_image_url": null,
    "published": true,
    "published_at": "2026-09-09T22:00:00.000Z",
    "created_at": "2026-09-09T22:00:00.000Z",
    "updated_at": "2026-09-09T22:00:00.000Z",
    "author_id": "38aa28c8-3535-4a1b-ba06-3d1e2792a9c1",
    "category_id": "e5a19d08-41fb-489d-905e-88c9f52a71b2",
    "tags": [
      "গবেষণা",
      "ইবাদত",
      "কসমিক ওওএস",
      "ع-ب-দ",
      "সিস্টেমিক এলাইনমেন্ট",
      "আলম এম."
    ],
    "author": {
      "id": "38aa28c8-3535-4a1b-ba06-3d1e2792a9c1",
      "name_bn": "আলম এম.",
      "name_en": "Alam M",
      "bio_bn": "কুরআনের শব্দ ও সংখ্যা গভীর চিন্তার আহ্বান জানায়। আমি সেই চিহ্নগুলো অনুসরণ করি। আমি আলম, পাঠ্যের কাছে নম্র, বিশ্লেষণে কঠোর। লিখি নিজের বোধ থেকে; চূড়ান্ত জ্ঞান একমাত্র আল্লাহর কাছে।",
      "bio_en": "The Quran’s words and numbers invite deep thought. I trace those traces. I'm Alam, humble before the text, rigorous in analysis. I write from my understanding; only ALLAH knows best.",
      "image_url": "https://res.cloudinary.com/coindyna/image/upload/i_am_alam.webp"
    },
    "category": {
      "id": "e5a19d08-41fb-489d-905e-88c9f52a71b2",
      "name_bn": "গবেষণা",
      "name_en": "Research",
      "slug": "research",
      "description_bn": "পবিত্র কুরআনের মূল শব্দতত্ত্ব, কসমিক ওওএস ফ্রেমওয়ার্ক এবং ৪:৮২ ফিল্টারের আলোকে মৌলিক গবেষণা ও বিশ্লেষণ।",
      "description_en": "Root-level linguistic, systemic, and philosophical Quranic research by Alam M.",
      "sort_order": 4,
      "is_restricted": false
    }
  },
  {
    "id": "art-gobeshona-allahr-borotto-ghoshona-shobder-shimaboddhota",
    "slug": "declaring-greatness-allah-words",
    "title_bn": "আল্লাহর বড়ত্ব ঘোষণা: শব্দের সীমাবদ্ধতা ও কুরআনের অসীম উপস্থাপনা",
    "title_en": "Declaring the Greatness of Allah: Limitations of Human Words and Infinite Quranic Presentation",
    "excerpt_bn": "কুরআনে কেন প্রচলিত \"আল্লাহু আকবার\" স্লোগানটি একবারও আসেনি? শব্দের সীমাবদ্ধতা পেরিয়ে পবিত্র কুরআন কীভাবে ৭টি অনন্য মহাজাগতিক উপায়ে পরম স্রষ্টার পরম মহিমা ও শ্রেষ্ঠত্ব প্রকাশ করেছে।",
    "excerpt_en": "Investigating the absence of the formulaic slogan Allahu Akbar in Quranic text and unveiling the 7 sublime cosmic modes the Quran uses to manifest Divine Majesty.",
    "cover_image_url": null,
    "published": true,
    "published_at": "2026-09-09T22:00:00.000Z",
    "created_at": "2026-09-09T22:00:00.000Z",
    "updated_at": "2026-09-09T22:00:00.000Z",
    "author_id": "38aa28c8-3535-4a1b-ba06-3d1e2792a9c1",
    "category_id": "e5a19d08-41fb-489d-905e-88c9f52a71b2",
    "tags": [
      "গবেষণা",
      "আল্লাহর বড়ত্ব",
      "আল্লাহু আকবার",
      "কুরআনের ভাষা",
      "মহাজাগতিক প্রমাণ",
      "আলম এম."
    ],
    "author": {
      "id": "38aa28c8-3535-4a1b-ba06-3d1e2792a9c1",
      "name_bn": "আলম এম.",
      "name_en": "Alam M",
      "bio_bn": "কুরআনের শব্দ ও সংখ্যা গভীর চিন্তার আহ্বান জানায়। আমি সেই চিহ্নগুলো অনুসরণ করি। আমি আলম, পাঠ্যের কাছে নম্র, বিশ্লেষণে কঠোর। লিখি নিজের বোধ থেকে; চূড়ান্ত জ্ঞান একমাত্র আল্লাহর কাছে।",
      "bio_en": "The Quran’s words and numbers invite deep thought. I trace those traces. I'm Alam, humble before the text, rigorous in analysis. I write from my understanding; only ALLAH knows best.",
      "image_url": "https://res.cloudinary.com/coindyna/image/upload/i_am_alam.webp"
    },
    "category": {
      "id": "e5a19d08-41fb-489d-905e-88c9f52a71b2",
      "name_bn": "গবেষণা",
      "name_en": "Research",
      "slug": "research",
      "description_bn": "পবিত্র কুরআনের মূল শব্দতত্ত্ব, কসমিক ওওএস ফ্রেমওয়ার্ক এবং ৪:৮২ ফিল্টারের আলোকে মৌলিক গবেষণা ও বিশ্লেষণ।",
      "description_en": "Root-level linguistic, systemic, and philosophical Quranic research by Alam M.",
      "sort_order": 4,
      "is_restricted": false
    }
  },
  {
    "id": "art-gobeshona-jinn-iblis-shaytan-malaikah-rupkothar-fantasy",
    "slug": "jinn-iblis-shaytan-malaikah",
    "title_bn": "জ্বীণ, ইবলিস, শয়তান, মালাইকা — রূপকথার ফ্যান্টাসি?",
    "title_en": "Jinn, Iblis, Shaytan, Malaikah: Mythological Fantasy or Cosmic Realities?",
    "excerpt_bn": "রূপকথার দানব-পরী বনাম ধ্রুপদী আরবির রুট ও ৪:৮২ ফিল্টার: অদৃশ্য প্লাজমা/অবচেতন (ج-ن-ন), ইগো-লক (ب-ল-স), ক্ষতিকর ম্যালওয়্যার (শ-ত-ন) ও মহাজাগতিক কার্যনির্বাহী শক্তি (ম-ল-ক)।",
    "excerpt_en": "De-mythologizing unseen entities through Semitic root mechanics: Plasma/subconscious (Jinn), cognitive despair/ego-lock (Iblis), adversarial malware (Shaytan), and cosmic forces (Malaikah).",
    "cover_image_url": null,
    "published": true,
    "published_at": "2026-09-09T22:00:00.000Z",
    "created_at": "2026-09-09T22:00:00.000Z",
    "updated_at": "2026-09-09T22:00:00.000Z",
    "author_id": "38aa28c8-3535-4a1b-ba06-3d1e2792a9c1",
    "category_id": "e5a19d08-41fb-489d-905e-88c9f52a71b2",
    "tags": [
      "গবেষণা",
      "জ্বীন",
      "ইবলিস",
      "শয়তান",
      "মালাইকা",
      "৪:৮২ ফিল্টার",
      "রুট বিশ্লেষণ",
      "আলম এম."
    ],
    "author": {
      "id": "38aa28c8-3535-4a1b-ba06-3d1e2792a9c1",
      "name_bn": "আলম এম.",
      "name_en": "Alam M",
      "bio_bn": "কুরআনের শব্দ ও সংখ্যা গভীর চিন্তার আহ্বান জানায়। আমি সেই চিহ্নগুলো অনুসরণ করি। আমি আলম, পাঠ্যের কাছে নম্র, বিশ্লেষণে কঠোর। লিখি নিজের বোধ থেকে; চূড়ান্ত জ্ঞান একমাত্র আল্লাহর কাছে।",
      "bio_en": "The Quran’s words and numbers invite deep thought. I trace those traces. I'm Alam, humble before the text, rigorous in analysis. I write from my understanding; only ALLAH knows best.",
      "image_url": "https://res.cloudinary.com/coindyna/image/upload/i_am_alam.webp"
    },
    "category": {
      "id": "e5a19d08-41fb-489d-905e-88c9f52a71b2",
      "name_bn": "গবেষণা",
      "name_en": "Research",
      "slug": "research",
      "description_bn": "পবিত্র কুরআনের মূল শব্দতত্ত্ব, কসমিক ওওএস ফ্রেমওয়ার্ক এবং ৪:৮২ ফিল্টারের আলোকে মৌলিক গবেষণা ও বিশ্লেষণ।",
      "description_en": "Root-level linguistic, systemic, and philosophical Quranic research by Alam M.",
      "sort_order": 4,
      "is_restricted": false
    }
  },
  {
    "id": "art-gobeshona-cosmic-physics-bio-software-ar-rahman-13-33",
    "slug": "surah-ar-rahman-13-33-physics",
    "title_bn": "মহাজাগতিক ফিজিক্স ও বায়ো-সফটওয়্যার: সূরা আর-রাহমানের ১৩ ও ৩৩ নম্বর আয়াতের বিজ্ঞানভিত্তিক বিশ্লেষণ",
    "title_en": "Cosmic Physics and Bio-Software: Scientific Analysis of Surah Ar-Rahman Verses 13 & 33",
    "excerpt_bn": "পদার্থ ও শক্তি (ইনস ও জ্বীন), মহাবিশ্বের ব্যাস (أَقْطَارِ) এবং এস্কেপ ভেলোসিটি বা চূড়ান্ত সক্ষমতা (سُلْطَانٍ): সূরা আর-রাহমানের ১৩ ও ৩৩ নম্বর আয়াতের এক অসাধারণ মহাজাগতিক ব্যবচ্ছেদ।",
    "excerpt_en": "Exploring matter and energy duality, cosmic horizons (Aqtār), and escape velocity authority (Sultan) in Surah Ar-Rahman verses 13 and 33.",
    "cover_image_url": null,
    "published": true,
    "published_at": "2026-09-09T22:00:00.000Z",
    "created_at": "2026-09-09T22:00:00.000Z",
    "updated_at": "2026-09-09T22:00:00.000Z",
    "author_id": "38aa28c8-3535-4a1b-ba06-3d1e2792a9c1",
    "category_id": "e5a19d08-41fb-489d-905e-88c9f52a71b2",
    "tags": [
      "গবেষণা",
      "সূরা আর-রাহমান",
      "পদার্থ ও শক্তি",
      "সুলতান",
      "এসকেপ ভেলোসিটি",
      "আলম এম."
    ],
    "author": {
      "id": "38aa28c8-3535-4a1b-ba06-3d1e2792a9c1",
      "name_bn": "আলম এম.",
      "name_en": "Alam M",
      "bio_bn": "কুরআনের শব্দ ও সংখ্যা গভীর চিন্তার আহ্বান জানায়। আমি সেই চিহ্নগুলো অনুসরণ করি। আমি আলম, পাঠ্যের কাছে নম্র, বিশ্লেষণে কঠোর। লিখি নিজের বোধ থেকে; চূড়ান্ত জ্ঞান একমাত্র আল্লাহর কাছে।",
      "bio_en": "The Quran’s words and numbers invite deep thought. I trace those traces. I'm Alam, humble before the text, rigorous in analysis. I write from my understanding; only ALLAH knows best.",
      "image_url": "https://res.cloudinary.com/coindyna/image/upload/i_am_alam.webp"
    },
    "category": {
      "id": "e5a19d08-41fb-489d-905e-88c9f52a71b2",
      "name_bn": "গবেষণা",
      "name_en": "Research",
      "slug": "research",
      "description_bn": "পবিত্র কুরআনের মূল শব্দতত্ত্ব, কসমিক ওওএস ফ্রেমওয়ার্ক এবং ৪:৮২ ফিল্টারের আলোকে মৌলিক গবেষণা ও বিশ্লেষণ।",
      "description_en": "Root-level linguistic, systemic, and philosophical Quranic research by Alam M.",
      "sort_order": 4,
      "is_restricted": false
    }
  },
  {
    "id": "art-gobeshona-sujud-bonam-ruku-oos-memory-two-rules-mechanism",
    "slug": "sujud-ruku-oos-memory-rules",
    "title_bn": "সিজদা বনাম রুকু: ওওএস (OOS) মেমরির দুই রুলস মেকানিজম",
    "title_en": "Sujud vs Ruku: Two Fundamental Rules of OOS Memory Mechanism",
    "excerpt_bn": "সিজদা ও রুকু স্রেফ শারীরিক ওঠাবসা নয়—সিজদা হলো প্রি-ফ্রন্টাল কর্টেক্সের অহংবোধ শূন্যে নামিয়ে মাস্টার সোর্সের কাছে গ্রাউন্ডিং, আর রুকু হলো সামাজিক গ্রিডে সেই সত্যের প্রতি বাস্তব বিনম্র সংহতি।",
    "excerpt_en": "A cognitive and systemic decoding of Sujud (prefrontal cortex grounding and ego erasure) and Ruku (social alignment and shared humility).",
    "cover_image_url": null,
    "published": true,
    "published_at": "2026-09-09T22:00:00.000Z",
    "created_at": "2026-09-09T22:00:00.000Z",
    "updated_at": "2026-09-09T22:00:00.000Z",
    "author_id": "38aa28c8-3535-4a1b-ba06-3d1e2792a9c1",
    "category_id": "e5a19d08-41fb-489d-905e-88c9f52a71b2",
    "tags": [
      "গবেষণা",
      "সিজদা",
      "রুকু",
      "ওওএস মেমরি",
      "কসমিক গ্রাউন্ডিং",
      "আলম এম."
    ],
    "author": {
      "id": "38aa28c8-3535-4a1b-ba06-3d1e2792a9c1",
      "name_bn": "আলম এম.",
      "name_en": "Alam M",
      "bio_bn": "কুরআনের শব্দ ও সংখ্যা গভীর চিন্তার আহ্বান জানায়। আমি সেই চিহ্নগুলো অনুসরণ করি। আমি আলম, পাঠ্যের কাছে নম্র, বিশ্লেষণে কঠোর। লিখি নিজের বোধ থেকে; চূড়ান্ত জ্ঞান একমাত্র আল্লাহর কাছে।",
      "bio_en": "The Quran’s words and numbers invite deep thought. I trace those traces. I'm Alam, humble before the text, rigorous in analysis. I write from my understanding; only ALLAH knows best.",
      "image_url": "https://res.cloudinary.com/coindyna/image/upload/i_am_alam.webp"
    },
    "category": {
      "id": "e5a19d08-41fb-489d-905e-88c9f52a71b2",
      "name_bn": "গবেষণা",
      "name_en": "Research",
      "slug": "research",
      "description_bn": "পবিত্র কুরআনের মূল শব্দতত্ত্ব, কসমিক ওওএস ফ্রেমওয়ার্ক এবং ৪:৮২ ফিল্টারের আলোকে মৌলিক গবেষণা ও বিশ্লেষণ।",
      "description_en": "Root-level linguistic, systemic, and philosophical Quranic research by Alam M.",
      "sort_order": 4,
      "is_restricted": false
    }
  },
  {
    "id": "art-gobeshona-quraner-boiporityohinota-universal-architecture-data-logging",
    "slug": "quran-consistency-data-logging",
    "title_bn": "আল-কুরআনের বৈপরীত্যহীনতা: ইউনিভার্সাল সিস্টেম আর্কিটেকচার ও ডেটা লগিং",
    "title_en": "Infallible Consistency of Quran: Universal System Architecture and Data Logging",
    "excerpt_bn": "সূরা আন-নিসা ৪:৮২-এর বৈপরীত্যহীনতার গাণিতিক নীতি: লওহে মাহফুজ (৬:৩৮, ৮৫:২২)-এর অপরিবর্তনীয় মাস্টার সোর্স কোড বনাম রিয়েল-টাইম মানবিক আমলনামা (৫০:১৭) লগিং মেকানিজম।",
    "excerpt_en": "Analyzing Quranic non-contradiction under Surah 4:82, distinguishing between the immutable master database (Lawh Mahfuz) and dynamic real-time human telemetry logging.",
    "cover_image_url": null,
    "published": true,
    "published_at": "2026-09-09T22:00:00.000Z",
    "created_at": "2026-09-09T22:00:00.000Z",
    "updated_at": "2026-09-09T22:00:00.000Z",
    "author_id": "38aa28c8-3535-4a1b-ba06-3d1e2792a9c1",
    "category_id": "e5a19d08-41fb-489d-905e-88c9f52a71b2",
    "tags": [
      "গবেষণা",
      "৪:৮২",
      "লওহে মাহফুজ",
      "আমলনামা",
      "ডাটা লগিং",
      "সিস্টেম আর্কিটেকচার",
      "আলম এম."
    ],
    "author": {
      "id": "38aa28c8-3535-4a1b-ba06-3d1e2792a9c1",
      "name_bn": "আলম এম.",
      "name_en": "Alam M",
      "bio_bn": "কুরআনের শব্দ ও সংখ্যা গভীর চিন্তার আহ্বান জানায়। আমি সেই চিহ্নগুলো অনুসরণ করি। আমি আলম, পাঠ্যের কাছে নম্র, বিশ্লেষণে কঠোর। লিখি নিজের বোধ থেকে; চূড়ান্ত জ্ঞান একমাত্র আল্লাহর কাছে।",
      "bio_en": "The Quran’s words and numbers invite deep thought. I trace those traces. I'm Alam, humble before the text, rigorous in analysis. I write from my understanding; only ALLAH knows best.",
      "image_url": "https://res.cloudinary.com/coindyna/image/upload/i_am_alam.webp"
    },
    "category": {
      "id": "e5a19d08-41fb-489d-905e-88c9f52a71b2",
      "name_bn": "গবেষণা",
      "name_en": "Research",
      "slug": "research",
      "description_bn": "পবিত্র কুরআনের মূল শব্দতত্ত্ব, কসমিক ওওএস ফ্রেমওয়ার্ক এবং ৪:৮২ ফিল্টারের আলোকে মৌলিক গবেষণা ও বিশ্লেষণ।",
      "description_en": "Root-level linguistic, systemic, and philosophical Quranic research by Alam M.",
      "sort_order": 4,
      "is_restricted": false
    }
  },
  {
    "id": "art-gobeshona-huruful-muqattaat-metadata-system-identifiers",
    "slug": "huruful-muqattaat-identifiers",
    "title_bn": "বিচ্ছিন্ন অক্ষর (الحروف المقطعات): মেটাডাটা ও সিস্টেম নির্দেশক",
    "title_en": "Disjointed Letters (Huruful Muqatta'at): System Identifiers and Metadata",
    "excerpt_bn": "الم, حم, كهيعص, ن — বিচ্ছিন্ন অক্ষরগুলোকে কোনো রহস্যময় রূপক নয়, বরং আধুনিক টেলিকমিউনিকেশন ও ডেটাবেজ প্যাকেটের \"মেটাডাটা\" বা সিস্টেমিক প্রোটোকল হেডার হিসেবে ৪:৮২ ফিল্টারে অবিকৃত বিশ্লেষণ।",
    "excerpt_en": "A systemic examination of Huruful Muqattaat as metadata protocol headers and transmission identifiers, preserving literal integrity under Surah 4:82.",
    "cover_image_url": null,
    "published": true,
    "published_at": "2026-09-09T22:00:00.000Z",
    "created_at": "2026-09-09T22:00:00.000Z",
    "updated_at": "2026-09-09T22:00:00.000Z",
    "author_id": "38aa28c8-3535-4a1b-ba06-3d1e2792a9c1",
    "category_id": "e5a19d08-41fb-489d-905e-88c9f52a71b2",
    "tags": [
      "গবেষণা",
      "হুরূফুল মুকাত্তাআত",
      "মেটাডাটা",
      "প্রোটোকল হেডার",
      "৪:৮২",
      "আলম এম."
    ],
    "author": {
      "id": "38aa28c8-3535-4a1b-ba06-3d1e2792a9c1",
      "name_bn": "আলম এম.",
      "name_en": "Alam M",
      "bio_bn": "কুরআনের শব্দ ও সংখ্যা গভীর চিন্তার আহ্বান জানায়। আমি সেই চিহ্নগুলো অনুসরণ করি। আমি আলম, পাঠ্যের কাছে নম্র, বিশ্লেষণে কঠোর। লিখি নিজের বোধ থেকে; চূড়ান্ত জ্ঞান একমাত্র আল্লাহর কাছে।",
      "bio_en": "The Quran’s words and numbers invite deep thought. I trace those traces. I'm Alam, humble before the text, rigorous in analysis. I write from my understanding; only ALLAH knows best.",
      "image_url": "https://res.cloudinary.com/coindyna/image/upload/i_am_alam.webp"
    },
    "category": {
      "id": "e5a19d08-41fb-489d-905e-88c9f52a71b2",
      "name_bn": "গবেষণা",
      "name_en": "Research",
      "slug": "research",
      "description_bn": "পবিত্র কুরআনের মূল শব্দতত্ত্ব, কসমিক ওওএস ফ্রেমওয়ার্ক এবং ৪:৮২ ফিল্টারের আলোকে মৌলিক গবেষণা ও বিশ্লেষণ।",
      "description_en": "Root-level linguistic, systemic, and philosophical Quranic research by Alam M.",
      "sort_order": 4,
      "is_restricted": false
    }
  },
  {
    "id": "art-gobeshona-quraner-cosmic-dictionary-jibreel-mikail-2-97-99",
    "slug": "jibreel-mikail-2-97-99",
    "title_bn": "কুরআনের মহাজাগতিক ডিকশনারি: জিব্রাইল মিকাইল (আয়াত ২:৯৭-৯৯)",
    "title_en": "Quranic Cosmic Dictionary: Jibreel and Mikail (Verses 2:97-99)",
    "excerpt_bn": "ওহী ট্র্যান্সমিশনের নিখুঁত সাইবারনেটিক্স এবং মহাজাগতিক ফোর্স ফিল্ড: ওহী বা মূল কোড ডাউনলোডের ফ্রিকোয়েন্সি অপারেটর ‘জিবরীল’ এবং শক্তির ভারসাম্য রক্ষাকারী ‘মিকাইল’-এর সিস্টেমিক ইন্টার-কানেক্টিভিটি।",
    "excerpt_en": "Cybernetics of revelation transmission and cosmic force fields in Surah 2:97-99, decoding Jibreel as high-bandwidth protocol operator and Mikail as energy matrix sustainer.",
    "cover_image_url": null,
    "published": true,
    "published_at": "2026-09-09T22:00:00.000Z",
    "created_at": "2026-09-09T22:00:00.000Z",
    "updated_at": "2026-09-09T22:00:00.000Z",
    "author_id": "38aa28c8-3535-4a1b-ba06-3d1e2792a9c1",
    "category_id": "e5a19d08-41fb-489d-905e-88c9f52a71b2",
    "tags": [
      "গবেষণা",
      "জিব্রাইল",
      "মিকাইল",
      "২:৯৭-৯৯",
      "ওহী ট্রান্সমিশন",
      "সাইবারনেটিক্স",
      "আলম এম."
    ],
    "author": {
      "id": "38aa28c8-3535-4a1b-ba06-3d1e2792a9c1",
      "name_bn": "আলম এম.",
      "name_en": "Alam M",
      "bio_bn": "কুরআনের শব্দ ও সংখ্যা গভীর চিন্তার আহ্বান জানায়। আমি সেই চিহ্নগুলো অনুসরণ করি। আমি আলম, পাঠ্যের কাছে নম্র, বিশ্লেষণে কঠোর। লিখি নিজের বোধ থেকে; চূড়ান্ত জ্ঞান একমাত্র আল্লাহর কাছে।",
      "bio_en": "The Quran’s words and numbers invite deep thought. I trace those traces. I'm Alam, humble before the text, rigorous in analysis. I write from my understanding; only ALLAH knows best.",
      "image_url": "https://res.cloudinary.com/coindyna/image/upload/i_am_alam.webp"
    },
    "category": {
      "id": "e5a19d08-41fb-489d-905e-88c9f52a71b2",
      "name_bn": "গবেষণা",
      "name_en": "Research",
      "slug": "research",
      "description_bn": "পবিত্র কুরআনের মূল শব্দতত্ত্ব, কসমিক ওওএস ফ্রেমওয়ার্ক এবং ৪:৮২ ফিল্টারের আলোকে মৌলিক গবেষণা ও বিশ্লেষণ।",
      "description_en": "Root-level linguistic, systemic, and philosophical Quranic research by Alam M.",
      "sort_order": 4,
      "is_restricted": false
    }
  },
  {
    "id": "art-gobeshona-quraner-cosmic-dictionary-theoretical-4-113",
    "slug": "quran-cosmic-dictionary-4-113",
    "title_bn": "কুরআনের মহাজাগতিক ডিকশনারি: বিশেষ তাত্ত্বিক পর্ব (আয়াত ৪:১১৩)",
    "title_en": "Quranic Cosmic Dictionary: Theoretical Perspective (Verse 4:113)",
    "excerpt_bn": "সূরা আন-নিসা ৪:১১৩-এর ইনফরমেশন মেকানিজম: 'আল-কিতাব' (The Core Code) ও 'আল-হিকমাহ' (The Operational Logic)-এর স্বরূপ এবং মানুষের সীমিত কগনিটিভ ডোমেইনে ঐশী ডেটাবেজের রিয়েল-টাইম ওভাররাইড।",
    "excerpt_en": "Decoding Surah 4:113: The Core Code (Al-Kitab) and Operational Logic (Al-Hikmah) interfaced with limited human cognitive processing.",
    "cover_image_url": null,
    "published": true,
    "published_at": "2026-09-09T22:00:00.000Z",
    "created_at": "2026-09-09T22:00:00.000Z",
    "updated_at": "2026-09-09T22:00:00.000Z",
    "author_id": "38aa28c8-3535-4a1b-ba06-3d1e2792a9c1",
    "category_id": "e5a19d08-41fb-489d-905e-88c9f52a71b2",
    "tags": [
      "গবেষণা",
      "সূরা আন-নিসা ৪:১১৩",
      "আল-কিতাব",
      "আল-হিকমাহ",
      "ইনফরমেশন মেকানিজম",
      "আলম এম."
    ],
    "author": {
      "id": "38aa28c8-3535-4a1b-ba06-3d1e2792a9c1",
      "name_bn": "আলম এম.",
      "name_en": "Alam M",
      "bio_bn": "কুরআনের শব্দ ও সংখ্যা গভীর চিন্তার আহ্বান জানায়। আমি সেই চিহ্নগুলো অনুসরণ করি। আমি আলম, পাঠ্যের কাছে নম্র, বিশ্লেষণে কঠোর। লিখি নিজের বোধ থেকে; চূড়ান্ত জ্ঞান একমাত্র আল্লাহর কাছে।",
      "bio_en": "The Quran’s words and numbers invite deep thought. I trace those traces. I'm Alam, humble before the text, rigorous in analysis. I write from my understanding; only ALLAH knows best.",
      "image_url": "https://res.cloudinary.com/coindyna/image/upload/i_am_alam.webp"
    },
    "category": {
      "id": "e5a19d08-41fb-489d-905e-88c9f52a71b2",
      "name_bn": "গবেষণা",
      "name_en": "Research",
      "slug": "research",
      "description_bn": "পবিত্র কুরআনের মূল শব্দতত্ত্ব, কসমিক ওওএস ফ্রেমওয়ার্ক এবং ৪:৮২ ফিল্টারের আলোকে মৌলিক গবেষণা ও বিশ্লেষণ।",
      "description_en": "Root-level linguistic, systemic, and philosophical Quranic research by Alam M.",
      "sort_order": 4,
      "is_restricted": false
    }
  },
  {
    "id": "art-gobeshona-quraner-cosmic-dictionary-political-5-51",
    "slug": "quran-cosmic-dictionary-5-51",
    "title_bn": "কুরআনের মহাজাগতিক ডিকশনারি: বিশেষ তাত্ত্বিক ও রাজনৈতিক পর্ব (আয়াত ৫:৫১)",
    "title_en": "Quranic Cosmic Dictionary: Geopolitical Perspective (Verse 5:51)",
    "excerpt_bn": "প্রচলিত \"বন্ধুত্ব\" বনাম কুরআনের সিস্টেমিক সিকিউরিটি প্রোটোকল ও জাতীয় সার্বভৌমত্ব: ‘আওলিয়া’ (أَوْلِيَاء), ‘আল-ইয়াহূদ’ ও ‘আন-নাসারা’-এর রুট মেকানিজম এবং ৪:৮২ অভ্যন্তরীণ সামঞ্জস্য।",
    "excerpt_en": "A geopolitical and systemic linguistic deconstruction of Surah 5:51, clarifying Awliya as sovereign security alliances rather than individual social friendships.",
    "cover_image_url": null,
    "published": true,
    "published_at": "2026-09-09T22:00:00.000Z",
    "created_at": "2026-09-09T22:00:00.000Z",
    "updated_at": "2026-09-09T22:00:00.000Z",
    "author_id": "38aa28c8-3535-4a1b-ba06-3d1e2792a9c1",
    "category_id": "e5a19d08-41fb-489d-905e-88c9f52a71b2",
    "tags": [
      "গবেষণা",
      "সূরা ৫:৫১",
      "আওলিয়া",
      "সিকিউরিটি প্রোটোকল",
      "সার্বভৌমত্ব",
      "আলম এম."
    ],
    "author": {
      "id": "38aa28c8-3535-4a1b-ba06-3d1e2792a9c1",
      "name_bn": "আলম এম.",
      "name_en": "Alam M",
      "bio_bn": "কুরআনের শব্দ ও সংখ্যা গভীর চিন্তার আহ্বান জানায়। আমি সেই চিহ্নগুলো অনুসরণ করি। আমি আলম, পাঠ্যের কাছে নম্র, বিশ্লেষণে কঠোর। লিখি নিজের বোধ থেকে; চূড়ান্ত জ্ঞান একমাত্র আল্লাহর কাছে।",
      "bio_en": "The Quran’s words and numbers invite deep thought. I trace those traces. I'm Alam, humble before the text, rigorous in analysis. I write from my understanding; only ALLAH knows best.",
      "image_url": "https://res.cloudinary.com/coindyna/image/upload/i_am_alam.webp"
    },
    "category": {
      "id": "e5a19d08-41fb-489d-905e-88c9f52a71b2",
      "name_bn": "গবেষণা",
      "name_en": "Research",
      "slug": "research",
      "description_bn": "পবিত্র কুরআনের মূল শব্দতত্ত্ব, কসমিক ওওএস ফ্রেমওয়ার্ক এবং ৪:৮২ ফিল্টারের আলোকে মৌলিক গবেষণা ও বিশ্লেষণ।",
      "description_en": "Root-level linguistic, systemic, and philosophical Quranic research by Alam M.",
      "sort_order": 4,
      "is_restricted": false
    }
  },
  {
    "id": "art-gobeshona-quraner-cosmic-dictionary-hajj-mechanism",
    "slug": "quran-mechanism-of-hajj",
    "title_bn": "কুরআনের মহাজাগতিক ডিকশনারি: বিশেষ পর্ব — হজের পূর্ণাঙ্গ মেকানিজম",
    "title_en": "Quranic Cosmic Dictionary: The Complete Mechanism of Hajj",
    "excerpt_bn": "প্রচলিত আনুষ্ঠানিকতা বনাম কুরআনের সিস্টেমিক 'হাজ্জ' (حَجّ): গ্লোবাল নেটওয়ার্কিং, ডাটা সিনক্রোনাইজেশন, তাওয়াফ, সাফা-মারওয়া এবং আরাফাতের মহাজাগতিক ও ভাষাতাত্ত্বিক পূর্ণাঙ্গ রূপরেখা।",
    "excerpt_en": "A comprehensive systemic monograph on the cosmic architecture of Hajj, treating Tawaf, Safa-Marwa, and Arafat as profound global synchronization protocols.",
    "cover_image_url": null,
    "published": true,
    "published_at": "2026-09-09T22:00:00.000Z",
    "created_at": "2026-09-09T22:00:00.000Z",
    "updated_at": "2026-09-09T22:00:00.000Z",
    "author_id": "38aa28c8-3535-4a1b-ba06-3d1e2792a9c1",
    "category_id": "e5a19d08-41fb-489d-905e-88c9f52a71b2",
    "tags": [
      "গবেষণা",
      "হাজ্জ",
      "ح-ج-ج",
      "তাওয়াফ",
      "আরাফাত",
      "গ্লোবাল সিনক্রোনাইজেশন",
      "আলম এম."
    ],
    "author": {
      "id": "38aa28c8-3535-4a1b-ba06-3d1e2792a9c1",
      "name_bn": "আলম এম.",
      "name_en": "Alam M",
      "bio_bn": "কুরআনের শব্দ ও সংখ্যা গভীর চিন্তার আহ্বান জানায়। আমি সেই চিহ্নগুলো অনুসরণ করি। আমি আলম, পাঠ্যের কাছে নম্র, বিশ্লেষণে কঠোর। লিখি নিজের বোধ থেকে; চূড়ান্ত জ্ঞান একমাত্র আল্লাহর কাছে।",
      "bio_en": "The Quran’s words and numbers invite deep thought. I trace those traces. I'm Alam, humble before the text, rigorous in analysis. I write from my understanding; only ALLAH knows best.",
      "image_url": "https://res.cloudinary.com/coindyna/image/upload/i_am_alam.webp"
    },
    "category": {
      "id": "e5a19d08-41fb-489d-905e-88c9f52a71b2",
      "name_bn": "গবেষণা",
      "name_en": "Research",
      "slug": "research",
      "description_bn": "পবিত্র কুরআনের মূল শব্দতত্ত্ব, কসমিক ওওএস ফ্রেমওয়ার্ক এবং ৪:৮২ ফিল্টারের আলোকে মৌলিক গবেষণা ও বিশ্লেষণ।",
      "description_en": "Root-level linguistic, systemic, and philosophical Quranic research by Alam M.",
      "sort_order": 4,
      "is_restricted": false
    }
  },
  {
    "id": "art-gobeshona-nikah-al-baqarah-2-220-221-social-integration",
    "slug": "nikah-2-220-221-integration",
    "title_bn": "নিকাহ ( نكاح ) — সূরা আল-বাকারা ২:২২০-২২১: সামাজিক একীভূতকরণের ধারণা",
    "title_en": "Nikah (2:220-221): Mere Marriage or Social Integration Framework?",
    "excerpt_bn": "‘নিকাহ’ (ن-ك-ح) কি কেবল ব্যক্তিগত বিবাহ চুক্তি নাকি একটি ন্যায়ভিত্তিক সভ্যতা বিনির্মাণের গভীর সামাজিক একীভূতকরণ? সূরা আল-বাকারা ২:২২০-২২১ ও ৫:৫-এর মধ্যে ঐশী সামঞ্জস্যের ভাষাতাত্ত্বিক পর্যালোচনা।",
    "excerpt_en": "Root linguistic study of Nikah in Surah 2:220-221 as deep social integration and ethical civilizational cohesion rather than mere commercial contract.",
    "cover_image_url": null,
    "published": true,
    "published_at": "2026-09-09T22:00:00.000Z",
    "created_at": "2026-09-09T22:00:00.000Z",
    "updated_at": "2026-09-09T22:00:00.000Z",
    "author_id": "38aa28c8-3535-4a1b-ba06-3d1e2792a9c1",
    "category_id": "e5a19d08-41fb-489d-905e-88c9f52a71b2",
    "tags": [
      "গবেষণা",
      "নিকাহ",
      "ن-ك-ح",
      "সূরা আল-বাকারা ২:২২০-২২১",
      "সামাজিক একীভূতকরণ",
      "আলম এম."
    ],
    "author": {
      "id": "38aa28c8-3535-4a1b-ba06-3d1e2792a9c1",
      "name_bn": "আলম এম.",
      "name_en": "Alam M",
      "bio_bn": "কুরআনের শব্দ ও সংখ্যা গভীর চিন্তার আহ্বান জানায়। আমি সেই চিহ্নগুলো অনুসরণ করি। আমি আলম, পাঠ্যের কাছে নম্র, বিশ্লেষণে কঠোর। লিখি নিজের বোধ থেকে; চূড়ান্ত জ্ঞান একমাত্র আল্লাহর কাছে।",
      "bio_en": "The Quran’s words and numbers invite deep thought. I trace those traces. I'm Alam, humble before the text, rigorous in analysis. I write from my understanding; only ALLAH knows best.",
      "image_url": "https://res.cloudinary.com/coindyna/image/upload/i_am_alam.webp"
    },
    "category": {
      "id": "e5a19d08-41fb-489d-905e-88c9f52a71b2",
      "name_bn": "গবেষণা",
      "name_en": "Research",
      "slug": "research",
      "description_bn": "পবিত্র কুরআনের মূল শব্দতত্ত্ব, কসমিক ওওএস ফ্রেমওয়ার্ক এবং ৪:৮২ ফিল্টারের আলোকে মৌলিক গবেষণা ও বিশ্লেষণ।",
      "description_en": "Root-level linguistic, systemic, and philosophical Quranic research by Alam M.",
      "sort_order": 4,
      "is_restricted": false
    }
  },
  {
    "id": "art-gobeshona-malak-malaika-o-rooh-fundamental-understanding",
    "slug": "malak-malaikah-rooh-framework",
    "title_bn": "'মালাক', 'মালাইকা' এবং 'রূহ' — ফান্ডামেন্টাল থিওরেটিক্যাল আন্ডারস্ট্যান্ডিং",
    "title_en": "Malak, Malaika and Rooh: Fundamental Theoretical and Mechanistic Understanding",
    "excerpt_bn": "সূরা আন-নিসা ৪:৮২-এর বৈসাদৃশ্যহীনতার কষ্টিপাথরে মালাক, মালাইকা ও রূহ-এর বিজ্ঞানসম্মত স্বরূপ: মহাজাগতিক কার্যনির্বাহী প্রাকৃতিক বল (মালাইকা) বনাম ওহী ও চেতনার প্রাণবন্ত সফটওয়্যার পেলোড (রূহ)।",
    "excerpt_en": "Establishing a coherent theoretical framework for Malak, Malaikah (cosmic operational hardware and forces) and Rooh (vitalizing software program and consciousness payload).",
    "cover_image_url": null,
    "published": true,
    "published_at": "2026-09-09T22:00:00.000Z",
    "created_at": "2026-09-09T22:00:00.000Z",
    "updated_at": "2026-09-09T22:00:00.000Z",
    "author_id": "38aa28c8-3535-4a1b-ba06-3d1e2792a9c1",
    "category_id": "e5a19d08-41fb-489d-905e-88c9f52a71b2",
    "tags": [
      "গবেষণা",
      "মালাক",
      "মালাইকা",
      "রূহ",
      "৪:৮২",
      "কসমিক ফোর্সেস",
      "সফটওয়্যার পেলোড",
      "আলম এম."
    ],
    "author": {
      "id": "38aa28c8-3535-4a1b-ba06-3d1e2792a9c1",
      "name_bn": "আলম এম.",
      "name_en": "Alam M",
      "bio_bn": "কুরআনের শব্দ ও সংখ্যা গভীর চিন্তার আহ্বান জানায়। আমি সেই চিহ্নগুলো অনুসরণ করি। আমি আলম, পাঠ্যের কাছে নম্র, বিশ্লেষণে কঠোর। লিখি নিজের বোধ থেকে; চূড়ান্ত জ্ঞান একমাত্র আল্লাহর কাছে।",
      "bio_en": "The Quran’s words and numbers invite deep thought. I trace those traces. I'm Alam, humble before the text, rigorous in analysis. I write from my understanding; only ALLAH knows best.",
      "image_url": "https://res.cloudinary.com/coindyna/image/upload/i_am_alam.webp"
    },
    "category": {
      "id": "e5a19d08-41fb-489d-905e-88c9f52a71b2",
      "name_bn": "গবেষণা",
      "name_en": "Research",
      "slug": "research",
      "description_bn": "পবিত্র কুরআনের মূল শব্দতত্ত্ব, কসমিক ওওএস ফ্রেমওয়ার্ক এবং ৪:৮২ ফিল্টারের আলোকে মৌলিক গবেষণা ও বিশ্লেষণ।",
      "description_en": "Root-level linguistic, systemic, and philosophical Quranic research by Alam M.",
      "sort_order": 4,
      "is_restricted": false
    }
  },
  {
    "id": "c7b5a1f2-4e89-4b21-9a3d-8e5f2a1b9c34",
    "slug": "the-quranic-scientific-lexicon",
    "title_bn": "পবিত্র কুরআনের বৈজ্ঞানিক পরিভাষা অভিধান — ৩-কলাম বিশিষ্ট পূর্ণাঙ্গ বিজ্ঞানভিত্তিক গ্লোসারি (Scrolling System)",
    "title_en": "The Quranic Scientific Lexicon — Comprehensive 3-Column Master Glossary",
    "excerpt_bn": "সূরা আন-নিসা (৪:৮২)-এর মূলনীতি অনুসারে কুরআনে কোনো লজিক্যাল বৈপরীত্য নেই। মালাক/মালাইকা, জ্বীন, ইবলিস, শয়তান, সালাত, রুকু, সিজদা, আদম, হাত, পা, চেহারা সহ সমগ্র কুরআন অনুসন্ধান করে সংকলিত ২,১৫০+ বিজ্ঞানভিত্তিক পরিভাষার ৩-কলাম বিশিষ্ট পূর্ণাঙ্গ সংকলন (আরবী শব্দ, প্রচলিত অর্থ ও আধুনিক বিজ্ঞানভিত্তিক অর্থ) এবং স্ক্রোলিং ও ইনস্ট্যান্ট সার্চ ব্যবস্থা।",
    "excerpt_en": "A comprehensive 3-column master scientific lexicon and scrolling glossary of 2,150+ Quranic terms (including Mala'ikah, Jinn, Iblis, Shaytan, Salat, Ruku, Sujud, Adam, Yad, Saq, Wajh) aligned with Surah 4:82 root-level coherence, featuring instant search and category filtering.",
    "cover_image_url": null,
    "published": true,
    "published_at": "2026-09-08T00:00:00.000Z",
    "created_at": "2026-09-08T00:00:00.000Z",
    "updated_at": "2026-09-08T00:00:00.000Z",
    "author_id": "38aa28c8-3535-4a1b-ba06-3d1e2792a9c1",
    "category_id": "9397b0e6-f196-47a1-80bd-fdfc98f82015",
    "tags": [
      "কুরআনিক",
      "গ্লোসারি",
      "বিজ্ঞানভিত্তিক অর্থ",
      "৪:৮২",
      "মালাইকা",
      "জ্বীন",
      "ইবলিস",
      "শয়তান",
      "সালাত",
      "সিজদা",
      "আদম",
      "আলম এম."
    ],
    "author": {
      "id": "38aa28c8-3535-4a1b-ba06-3d1e2792a9c1",
      "name_bn": "আলম এম.",
      "name_en": "Alam M",
      "bio_bn": "কুরআনের শব্দ ও সংখ্যা গভীর চিন্তার আহ্বান জানায়। আমি সেই চিহ্নগুলো অনুসরণ করি। আমি আলম, পাঠ্যের কাছে নম্র, বিশ্লেষণে কঠোর। লিখি নিজের বোধ থেকে; চূড়ান্ত জ্ঞান একমাত্র আল্লাহর কাছে।",
      "bio_en": "The Quran’s words and numbers invite deep thought. I trace those traces. I'm Alam, humble before the text, rigorous in analysis. I write from my understanding; only ALLAH knows best.",
      "image_url": "https://res.cloudinary.com/coindyna/image/upload/i_am_alam.webp"
    },
    "category": {
      "id": "9397b0e6-f196-47a1-80bd-fdfc98f82015",
      "name_bn": "কুরআনিক",
      "name_en": "Quranic",
      "slug": "quranic",
      "description_bn": "পবিত্র কুরআনের আয়াতভিত্তিক চিন্তাশীল আলোচনা, গভীর তাদাব্বুর ও জ্ঞান অন্বেষণ।",
      "description_en": "Quranic reflections, deep contemplation, and thematic explorations.",
      "sort_order": 2,
      "is_restricted": false
    }
  },
  {
    "id": "84fcc23f-7b57-4a74-92c8-87f4ff496b66",
    "slug": "surah-yunus-10-100-faith",
    "title_bn": "আল্লাহ অনুমতি না দিলে কেউ ঈমান আনতে পারে না? — সূরা ইউনুস ১০:১০০-এর ভাষাতাত্ত্বিক ও কুরআনিক বিশ্লেষণ",
    "title_en": "Can No Soul Believe Except by Allah's Permission? — Linguistic & Theological Analysis of Surah Yunus 10:100",
    "excerpt_bn": "সূরা ইউনুস ১০:১০০-এর প্রচলিত “আল্লাহ অনুমতি না দিলে কেউ ঈমান আনতে পারে না” অনুবাদটি মানুষকে অবিশ্বাসে বাধ্য করা অর্থে নেওয়া হলে কুরআনের অন্যান্য বক্তব্যের সঙ্গে গভীর অসঙ্গতি তৈরি করে। ‘ইযন’-এর প্রকৃত অর্থক্ষেত্র, মানুষের ইচ্ছাশক্তি ও আকল প্রয়োগের প্রামাণ্য বিশ্লেষণ।",
    "excerpt_en": "Linguistic and thematic study of Surah Yunus (10:100): unpacking the meaning of 'bi-idhnillah' (divine enabling order), human free will, and why the verse explicitly faults those who do not use reason.",
    "cover_image_url": null,
    "published": true,
    "published_at": "2026-09-07T07:29:22.682Z",
    "created_at": "2026-09-07T07:29:22.700Z",
    "updated_at": "2026-09-07T07:29:22.700Z",
    "author_id": "38aa28c8-3535-4a1b-ba06-3d1e2792a9c1",
    "category_id": "9397b0e6-f196-47a1-80bd-fdfc98f82015",
    "tags": [
      "কুরআনিক",
      "সূরা ইউনুস",
      "ইযন",
      "ঈমান ও ইচ্ছা",
      "আকল ও বিবেক",
      "তাফসির",
      "১০:১০০",
      "আলম এম."
    ],
    "author": {
      "id": "38aa28c8-3535-4a1b-ba06-3d1e2792a9c1",
      "name_bn": "আলম এম.",
      "name_en": "Alam M",
      "bio_bn": "কুরআনের শব্দ ও সংখ্যা গভীর চিন্তার আহ্বান জানায়। আমি সেই চিহ্নগুলো অনুসরণ করি। আমি আলম, পাঠ্যের কাছে নম্র, বিশ্লেষণে কঠোর। লিখি নিজের বোধ থেকে; চূড়ান্ত জ্ঞান একমাত্র আল্লাহর কাছে।",
      "bio_en": "The Quran’s words and numbers invite deep thought. I trace those traces. I'm Alam, humble before the text, rigorous in analysis. I write from my understanding; only ALLAH knows best.",
      "image_url": "https://res.cloudinary.com/coindyna/image/upload/i_am_alam.webp"
    },
    "category": {
      "id": "9397b0e6-f196-47a1-80bd-fdfc98f82015",
      "name_bn": "কুরআনিক",
      "name_en": "Quranic",
      "slug": "quranic",
      "description_bn": "পবিত্র কুরআনের আয়াতভিত্তিক চিন্তাশীল আলোচনা, গভীর তাদাব্বুর ও জ্ঞান অন্বেষণ।",
      "description_en": "Quranic reflections, deep contemplation, and thematic explorations.",
      "sort_order": 2,
      "is_restricted": false
    }
  },
  {
    "id": "a6694d2f-cfa4-4123-99bf-4f427505e229",
    "slug": "dna-four-letters-universe",
    "title_bn": "ডিএনএ: জীবনের চার অক্ষর এবং নিজের মধ্যে লুকিয়ে থাকা এক মহাবিশ্ব",
    "title_en": "DNA: The Four Letters of Life and the Universe Within",
    "excerpt_bn": "আমাদের শরীরের একটি মাত্র কোষ খালি চোখে দেখা যায় না। অথচ সেই ক্ষুদ্র কোষের ভেতরে রয়েছে এমন এক জগৎ, যার জটিলতা পৃথিবীর অসংখ্য গ্রন্থাগারকেও বিস্মিত করে। ৩.২ বিলিয়ন বেস পেয়ার ও কোটি কোটি নিদর্শনের এক জীবন্ত কোরআনিক অনুসন্ধান।",
    "excerpt_en": "A single human cell invisible to the naked eye harbors an information universe that dwarfs great libraries. A reflective exploration of 3.2 billion base pairs and divine signs within.",
    "cover_image_url": null,
    "published": true,
    "published_at": "2026-09-07T03:00:00.000Z",
    "created_at": "2026-09-07T03:00:00.000Z",
    "updated_at": "2026-09-07T03:00:00.000Z",
    "author_id": "38aa28c8-3535-4a1b-ba06-3d1e2792a9c1",
    "category_id": "9046c108-9d88-46bc-a84b-2e563b7527d1",
    "tags": [
      "কুরআন ও বিজ্ঞান",
      "ডিএনএ",
      "DNA",
      "জীববিজ্ঞান",
      "জিনোম",
      "সূরা আয-যারিয়াত ৫১:২১",
      "সূরা আল-ইনসান ৭৬:২",
      "সূরা ফুসসিলাত ৪১:৫৩",
      "সৃষ্টিতত্ত্ব",
      "আলম এম."
    ],
    "author": {
      "id": "38aa28c8-3535-4a1b-ba06-3d1e2792a9c1",
      "name_bn": "আলম এম.",
      "name_en": "Alam M",
      "bio_bn": "কুরআনের শব্দ ও সংখ্যা গভীর চিন্তার আহ্বান জানায়। আমি সেই চিহ্নগুলো অনুসরণ করি। আমি আলম, পাঠ্যের কাছে নম্র, বিশ্লেষণে কঠোর। লিখি নিজের বোধ থেকে; চূড়ান্ত জ্ঞান একমাত্র আল্লাহর কাছে।",
      "bio_en": "The Quran’s words and numbers invite deep thought. I trace those traces. I'm Alam, humble before the text, rigorous in analysis. I write from my understanding; only ALLAH knows best.",
      "image_url": "https://res.cloudinary.com/coindyna/image/upload/i_am_alam.webp"
    },
    "category": {
      "id": "9046c108-9d88-46bc-a84b-2e563b7527d1",
      "name_bn": "কুরআন ও বিজ্ঞান",
      "name_en": "Qur'an and Science",
      "slug": "quran-and-science",
      "description_bn": "পবিত্র কুরআন ও আধুনিক বিজ্ঞানের তুলনামূলক ও চিন্তাশীল অনুসন্ধান, জীববিজ্ঞানের বিস্ময় ও আত্মিক নিদর্শন।",
      "description_en": "Quranic signs in modern science, biological marvels, genetics, and reflective contemplation.",
      "sort_order": 3,
      "is_restricted": false
    }
  },
  {
    "id": "fe7301e1-fee8-42fc-8e97-abf8353c640c",
    "slug": "zalika-linguistic-dimensions",
    "title_bn": "যা-লিকা (ذَٰلِكَ): \"এটা\" নাকি \"ওইটা\" বা \"সেটা\"? কুরআনের ভাষাতাত্ত্বিক রহস্য ও ৫টি মূল প্যাটার্ন",
    "title_en": "Zalika (ذَٰلِكَ) in the Quran: 'This' or 'That'? Linguistic Dimensions and 5 Core Contextual Patterns",
    "excerpt_bn": "কুরআনে ২০০+ বার ব্যবহৃত 'যা-লিকা' (ذَٰلِكَ) কি কেবল দূরত্ববাচক 'ওইটা'? মর্যাদা, উপসংহার, কার্যকারণ, মানসিক দূরত্ব ও নিদর্শন নির্দেশ — এই ৫টি মূল প্যাটার্নে কুরআনের অভ্যন্তরীণ ভাষাতাত্ত্বিক সামঞ্জস্য।",
    "excerpt_en": "An exhaustive linguistic inquiry into the demonstrative pronoun 'Zalika' in the Holy Quran, uncovering its 3 dimensions and 5 core structural patterns from dignity to conclusion.",
    "cover_image_url": null,
    "published": true,
    "published_at": "2026-09-06T09:00:00.000Z",
    "created_at": "2026-09-06T09:00:00.000Z",
    "updated_at": "2026-09-06T09:00:00.000Z",
    "tags": [
      "কুরআনিক",
      "গবেষণা",
      "যা-লিকা",
      "ذَٰلِكَ",
      "কুরআনের ব্যাকরণ",
      "ইসমুল ইশারা",
      "সূরা আল-বাকারা ২",
      "কুরআনের ভাষাতত্ত্ব",
      "আলম এম."
    ],
    "author": {
      "id": "38aa28c8-3535-4a1b-ba06-3d1e2792a9c1",
      "name_bn": "আলম এম.",
      "name_en": "Alam M",
      "bio_bn": "কুরআনের শব্দ ও সংখ্যা গভীর চিন্তার আহ্বান জানায়। আমি সেই চিহ্নগুলো অনুসরণ করি। আমি আলম, পাঠ্যের কাছে নম্র, বিশ্লেষণে কঠোর। লিখি নিজের বোধ থেকে; চূড়ান্ত জ্ঞান একমাত্র আল্লাহর কাছে।",
      "bio_en": "The Quran’s words and numbers invite deep thought. I trace those traces. I'm Alam, humble before the text, rigorous in analysis. I write from my understanding; only ALLAH knows best.",
      "image_url": "https://res.cloudinary.com/coindyna/image/upload/i_am_alam.webp"
    },
    "category": {
      "id": "9397b0e6-f196-47a1-80bd-fdfc98f82015",
      "name_bn": "কুরআনিক",
      "name_en": "Quranic",
      "slug": "quranic",
      "description_bn": "কুরআনের সার্বজনীন দর্শন, গভীর জীবনবিধান, আত্মিক মর্যাদা ও আয়াতভিত্তিক মৌলিক গবেষণা।",
      "description_en": "Universal philosophy of the Quran, life guidance, spiritual dimensions, and root verse analysis.",
      "sort_order": 2,
      "is_restricted": false
    },
    "author_id": "38aa28c8-3535-4a1b-ba06-3d1e2792a9c1",
    "category_id": "9397b0e6-f196-47a1-80bd-fdfc98f82015",
    "category_ids": [
      "9397b0e6-f196-47a1-80bd-fdfc98f82015",
      "e5a19d08-41fb-489d-905e-88c9f52a71b2"
    ],
    "categories": [
      {
        "id": "9397b0e6-f196-47a1-80bd-fdfc98f82015",
        "name_bn": "কুরআনিক",
        "name_en": "Quranic",
        "slug": "quranic"
      },
      {
        "id": "e5a19d08-41fb-489d-905e-88c9f52a71b2",
        "name_bn": "গবেষণা",
        "name_en": "Research",
        "slug": "research"
      }
    ]
  },
  {
    "id": "736a91d2-834b-4041-9b3e-03dc40a823ff",
    "slug": "finality-prophethood-messengership",
    "title_bn": "কুরআনের ভাষাগত কাঠামো ও টার্মিনোলজির আলোকে নবুওয়াত ও রিসালাতের সমাপ্তি: একটি সিস্টেমিক বিশ্লেষণ",
    "title_en": "Finality of Prophethood and Messengership in Light of Quranic Linguistic Architecture: A Systemic Analysis",
    "excerpt_bn": "‘খাতামুন নাবিয়্যীন’ ও ‘আকমালতু লাকুম দীনাকুম’ — কুরআনের ধাতুমূল, ব্যাকরণিক রূপ ও অভ্যন্তরীণ সিস্টেমিক লজিকের আলোকে নবুওয়াত ও রিসালাতের চিরন্তন সমাপ্তির এক অকাট্য ভাষাতাত্ত্বিক বিশ্লেষণ।",
    "excerpt_en": "A systemic linguistic analysis of the finality of Prophethood and Messengership based on Quranic root semantics, contextual syntax, and internal structural consistency.",
    "cover_image_url": null,
    "published": true,
    "published_at": "2026-09-06T08:05:00.000Z",
    "created_at": "2026-09-06T08:05:00.000Z",
    "updated_at": "2026-09-06T08:05:00.000Z",
    "tags": [
      "কুরআনিক",
      "গবেষণা",
      "নবুওয়াত ও রিসালাতের সমাপ্তি",
      "খাতামুন নাবিয়্যীন",
      "সূরা আল-আহযাব ৪০",
      "সূরা আল-মায়িদা ৩",
      "ভাষাতাত্ত্বিক বিশ্লেষণ",
      "সিস্টেমিক অ্যানালাইসিস",
      "আলম এম."
    ],
    "author": {
      "id": "38aa28c8-3535-4a1b-ba06-3d1e2792a9c1",
      "name_bn": "আলম এম.",
      "name_en": "Alam M",
      "bio_bn": "কুরআনের শব্দ ও সংখ্যা গভীর চিন্তার আহ্বান জানায়। আমি সেই চিহ্নগুলো অনুসরণ করি। আমি আলম, পাঠ্যের কাছে নম্র, বিশ্লেষণে কঠোর। লিখি নিজের বোধ থেকে; চূড়ান্ত জ্ঞান একমাত্র আল্লাহর কাছে।",
      "bio_en": "The Quran’s words and numbers invite deep thought. I trace those traces. I'm Alam, humble before the text, rigorous in analysis. I write from my understanding; only ALLAH knows best.",
      "image_url": "https://res.cloudinary.com/coindyna/image/upload/i_am_alam.webp"
    },
    "category": {
      "id": "9397b0e6-f196-47a1-80bd-fdfc98f82015",
      "name_bn": "কুরআনিক",
      "name_en": "Quranic",
      "slug": "quranic",
      "description_bn": "কুরআনের সার্বজনীন দর্শন, গভীর জীবনবিধান, আত্মিক মর্যাদা ও আয়াতভিত্তিক মৌলিক গবেষণা।",
      "description_en": "Universal philosophy of the Quran, life guidance, spiritual dimensions, and root verse analysis.",
      "sort_order": 2,
      "is_restricted": false
    },
    "author_id": "38aa28c8-3535-4a1b-ba06-3d1e2792a9c1",
    "category_id": "9397b0e6-f196-47a1-80bd-fdfc98f82015",
    "category_ids": [
      "9397b0e6-f196-47a1-80bd-fdfc98f82015",
      "e5a19d08-41fb-489d-905e-88c9f52a71b2"
    ],
    "categories": [
      {
        "id": "9397b0e6-f196-47a1-80bd-fdfc98f82015",
        "name_bn": "কুরআনিক",
        "name_en": "Quranic",
        "slug": "quranic"
      },
      {
        "id": "e5a19d08-41fb-489d-905e-88c9f52a71b2",
        "name_bn": "গবেষণা",
        "name_en": "Research",
        "slug": "research"
      }
    ]
  },
  {
    "id": "7788d77d-7bdf-4451-bb94-217025773f49",
    "slug": "truly-understand-the-quran",
    "title_bn": "আমরা কি সত্যিই কুরআন বুঝি?",
    "title_en": "Do We Truly Understand the Quran?",
    "excerpt_bn": "\"মা লাম তাকুনু তা’লামুন\" — কুরআন কি কেবল বাহ্যিক আচার-অনুষ্ঠানের সংকীর্ণ গ্রন্থ, নাকি মহাবিশ্ব সম্প্রসারণ, বিগ ব্যাং, সমুদ্রের অন্ধকার ও জীববিজ্ঞানের গভীরতম চিন্তার এক চিরন্তন মহাকাব্য?",
    "excerpt_en": "An in-depth inquiry into whether the Quran was revealed merely for narrow ritualism, or as a cosmic, intellectual guide challenging human intellect across astronomy, geology, embryology, and deep science.",
    "cover_image_url": null,
    "published": true,
    "published_at": "2026-07-31T12:00:00.000Z",
    "created_at": "2026-07-31T12:00:00.000Z",
    "updated_at": "2026-09-06T08:00:00.000Z",
    "tags": [
      "কুরআনিক",
      "গবেষণা",
      "বিজ্ঞানভিত্তিক",
      "আমরা কি সত্যিই কুরআন বুঝি",
      "মহাবিশ্বের সম্প্রসারণ",
      "বিগ ব্যাং",
      "কুরআনে চিন্তা ও গবেষণা",
      "ফিকহ বনাম দর্শন",
      "আলম এম."
    ],
    "author": {
      "id": "38aa28c8-3535-4a1b-ba06-3d1e2792a9c1",
      "name_bn": "আলম এম.",
      "name_en": "Alam M",
      "bio_bn": "কুরআনের শব্দ ও সংখ্যা গভীর চিন্তার আহ্বান জানায়। আমি সেই চিহ্নগুলো অনুসরণ করি। আমি আলম, পাঠ্যের কাছে নম্র, বিশ্লেষণে কঠোর। লিখি নিজের বোধ থেকে; চূড়ান্ত জ্ঞান একমাত্র আল্লাহর কাছে।",
      "bio_en": "The Quran’s words and numbers invite deep thought. I trace those traces. I'm Alam, humble before the text, rigorous in analysis. I write from my understanding; only ALLAH knows best.",
      "image_url": "https://res.cloudinary.com/coindyna/image/upload/i_am_alam.webp"
    },
    "category": {
      "id": "9397b0e6-f196-47a1-80bd-fdfc98f82015",
      "name_bn": "কুরআনিক",
      "name_en": "Quranic",
      "slug": "quranic",
      "description_bn": "কুরআনের সার্বজনীন দর্শন, গভীর জীবনবিধান, আত্মিক মর্যাদা ও আয়াতভিত্তিক মৌলিক গবেষণা।",
      "description_en": "Universal philosophy of the Quran, life guidance, spiritual dimensions, and root verse analysis.",
      "sort_order": 2,
      "is_restricted": false
    },
    "author_id": "38aa28c8-3535-4a1b-ba06-3d1e2792a9c1",
    "category_id": "9397b0e6-f196-47a1-80bd-fdfc98f82015",
    "category_ids": [
      "9397b0e6-f196-47a1-80bd-fdfc98f82015",
      "e5a19d08-41fb-489d-905e-88c9f52a71b2"
    ],
    "categories": [
      {
        "id": "9397b0e6-f196-47a1-80bd-fdfc98f82015",
        "name_bn": "কুরআনিক",
        "name_en": "Quranic",
        "slug": "quranic"
      },
      {
        "id": "e5a19d08-41fb-489d-905e-88c9f52a71b2",
        "name_bn": "গবেষণা",
        "name_en": "Research",
        "slug": "research"
      }
    ]
  },
  {
    "id": "01f53584-3814-47fe-b134-013ed0b03e5f",
    "slug": "sun-rising-west-investigation",
    "title_bn": "কুরআনের ভাষায় কি \"সূর্য পশ্চিম থেকে উদিত হওয়ার\" কোনো ইঙ্গিত আছে? একটি ভাষাতাত্ত্বিক গবেষণা",
    "title_en": "Is There an Indication in the Quran of the Sun Rising from the West? A Linguistic Investigation",
    "excerpt_bn": "কুরআনে সরাসরি না বলা হলেও সূরা আর-রাহমানের 'মাশরিকাইন' ও 'মাগরিবাইন' (দ্বিবচন), সূরা আল-মাআরিজের 'মাশারিক' (বহুবচন) এবং ২:২৫৮, ৮১:১ ও ৭৫:৭-৯ আয়াতের ভাষাতাত্ত্বিক শব্দমূল বিশ্লেষণে এক অভাবনীয় মহাজাগতিক মডেলের উন্মোচন।",
    "excerpt_en": "A linguistic investigation of Mashriqayn vs Mashariq (dual vs plural) in Surah Ar-Rahman 55:17 and Al-Ma'arij 70:40, exploring cosmic shifts and textual implications of the sun's trajectory in the Quran.",
    "published": true,
    "published_at": "2026-09-06T07:20:00.000Z",
    "created_at": "2026-09-06T07:20:00.000Z",
    "updated_at": "2026-09-06T07:20:00.000Z",
    "author_id": "38aa28c8-3535-4a1b-ba06-3d1e2792a9c1",
    "category_id": "7f3d2a1b-4c5e-4689-a012-3456789abcde",
    "tags": [
      "বিজ্ঞানভিত্তিক",
      "সূর্য পশ্চিম থেকে উদয়",
      "ভাষাতাত্ত্বিক গবেষণা",
      "মাশরিকাইন ও মাগরিবাইন",
      "সূরা আর-রহমান ১৭",
      "সূরা আল-বাকারা ২৫৮",
      "মহাজাগতিক পরিবর্তন",
      "আলম এম."
    ],
    "author": {
      "id": "38aa28c8-3535-4a1b-ba06-3d1e2792a9c1",
      "name_bn": "আলম এম.",
      "name_en": "Alam M",
      "bio_bn": "কুরআনের শব্দ ও সংখ্যা গভীর চিন্তার আহ্বান জানায়। আমি সেই চিহ্নগুলো অনুসরণ করি। আমি আলম, পাঠ্যের কাছে নম্র, বিশ্লেষণে কঠোর। লিখি নিজের বোধ থেকে; চূড়ান্ত জ্ঞান একমাত্র আল্লাহর কাছে।",
      "bio_en": "The Quran’s words and numbers invite deep thought. I trace those traces. I'm Alam, humble before the text, rigorous in analysis. I write from my understanding; only ALLAH knows best.",
      "image_url": "https://res.cloudinary.com/coindyna/image/upload/i_am_alam.webp"
    },
    "category": {
      "id": "7f3d2a1b-4c5e-4689-a012-3456789abcde",
      "name_bn": "বিজ্ঞানভিত্তিক",
      "name_en": "Scientific",
      "slug": "scientific",
      "description_bn": "পবিত্র কুরআনের আয়াতভিত্তিক বৈজ্ঞানিক বিশ্লেষণ, ইনফরমেশন থিওরি ও মহাজাগতিক অপারেটিং সিস্টেম ফ্রেমওয়ার্ক।",
      "description_en": "Scientific verse analysis, information theory, and Cosmic Operating System frameworks of the Holy Quran.",
      "sort_order": 1,
      "is_restricted": false
    }
  },
  {
    "id": "568116e5-fc7b-4312-9552-94bdeddc2706",
    "slug": "filial-piety-never-say-uff",
    "title_bn": "পিতামাতার প্রতি সদ্ব্যবহার: 'উহ্' না বলার কুরআনিক দর্শন ও আত্মিক মর্যাদা",
    "title_en": "Filial Piety in the Quran: The Philosophy of Never Uttering 'Uff' and the Honour of Elderly Parents",
    "excerpt_bn": "সূরা আল-ইসরা (১৭:২৩-২৪), লোকমান (৩১:১৪-১৫) ও আল-আহকাফ (৪৬:১৫)-এর আলোকে পিতামাতার বার্ধক্যে সন্তানের মনস্তাত্ত্বিক ধৈর্য, 'উহ্' না বলার সূক্ষ্ম শিষ্টাচার, দোয়ার ভাষা এবং কুরআনিক জীবনবিধানের গভীর বিশ্লেষণ।",
    "excerpt_en": "A comprehensive Quranic study exploring Surah Al-Isra 17:23-24, Luqman 31:14-15, and Al-Ahqaf 46:15 on filial ethics, psychological patience with elderly parents, the nuance of 'Uff', and divine prayers.",
    "published": true,
    "published_at": "2026-09-06T07:00:00.000Z",
    "created_at": "2026-09-06T07:00:00.000Z",
    "updated_at": "2026-09-06T07:00:00.000Z",
    "author_id": "38aa28c8-3535-4a1b-ba06-3d1e2792a9c1",
    "category_id": "9397b0e6-f196-47a1-80bd-fdfc98f82015",
    "tags": [
      "পিতামাতার অধিকার",
      "সূরা আল-ইসরা ২৩-২৪",
      "উহ্ শব্দ না বলা",
      "সূরা লোকমান ১৪",
      "পিতামাতার জন্য দোআ",
      "কুরআনিক জীবনদর্শন",
      "আলম এম.",
      "কুরআনিক"
    ],
    "author": {
      "id": "38aa28c8-3535-4a1b-ba06-3d1e2792a9c1",
      "name_bn": "আলম এম.",
      "name_en": "Alam M",
      "bio_bn": "কুরআনের শব্দ ও সংখ্যা গভীর চিন্তার আহ্বান জানায়। আমি সেই চিহ্নগুলো অনুসরণ করি। আমি আলম, পাঠ্যের কাছে নম্র, বিশ্লেষণে কঠোর। লিখি নিজের বোধ থেকে; চূড়ান্ত জ্ঞান একমাত্র আল্লাহর কাছে।",
      "bio_en": "The Quran’s words and numbers invite deep thought. I trace those traces. I'm Alam, humble before the text, rigorous in analysis. I write from my understanding; only ALLAH knows best.",
      "image_url": "https://res.cloudinary.com/coindyna/image/upload/i_am_alam.webp"
    },
    "category": {
      "id": "9397b0e6-f196-47a1-80bd-fdfc98f82015",
      "name_bn": "কুরআনিক",
      "name_en": "Quranic",
      "slug": "quranic",
      "description_bn": "পবিত্র কুরআনের আয়াতভিত্তিক চিন্তাশীল আলোচনা, গভীর তাদাব্বুর ও জ্ঞান অন্বেষণ।",
      "description_en": "Quranic reflections, deep contemplation, and thematic explorations.",
      "sort_order": 2,
      "is_restricted": false
    }
  },
  {
    "id": "0627709a-29d3-4e78-83c4-adc1e935e80a",
    "slug": "dead-fish-halal-quran-proof",
    "title_bn": "মৃত মাছ হালাল: কুরআন থেকেই প্রমাণ",
    "title_en": "Dead Fish is Halal: Linguistic and Textual Proof from the Quran",
    "excerpt_bn": "সূরা আল-মা'ইদাহ (৫:৩)-এর আয়াতে বর্ণিত ১০টি হারাম বিষয়ের ভাষাতাত্ত্বিক ও জৈবিক বিশ্লেষণে অকাট্যভাবে প্রমাণিত হয় যে মৃত মাছ এই নিষেধাজ্ঞার অন্তর্ভুক্ত নয়।",
    "excerpt_en": "A linguistic, textual, and biological analysis of the prohibited categories in Surah Al-Ma'idah 5:3 demonstrating why aquatic dead fish are fundamentally excluded from the prohibition.",
    "published": true,
    "published_at": "2026-09-06T06:45:00.000Z",
    "created_at": "2026-09-06T06:45:00.000Z",
    "updated_at": "2026-09-06T06:45:00.000Z",
    "author_id": "38aa28c8-3535-4a1b-ba06-3d1e2792a9c1",
    "category_id": "9397b0e6-f196-47a1-80bd-fdfc98f82015",
    "tags": [
      "সূরা আল-মায়েদা ৫:৩",
      "মৃত মাছ হালাল",
      "কুরআনিক খাদ্যবিধি",
      "ভাষাতাত্ত্বিক বিশ্লেষণ",
      "আলম এম.",
      "কুরআনিক"
    ],
    "author": {
      "id": "38aa28c8-3535-4a1b-ba06-3d1e2792a9c1",
      "name_bn": "আলম এম.",
      "name_en": "Alam M",
      "bio_bn": "কুরআনের শব্দ ও সংখ্যা গভীর চিন্তার আহ্বান জানায়। আমি সেই চিহ্নগুলো অনুসরণ করি। আমি আলম, পাঠ্যের কাছে নম্র, বিশ্লেষণে কঠোর। লিখি নিজের বোধ থেকে; চূড়ান্ত জ্ঞান একমাত্র আল্লাহর কাছে।",
      "bio_en": "The Quran’s words and numbers invite deep thought. I trace those traces. I'm Alam, humble before the text, rigorous in analysis. I write from my understanding; only ALLAH knows best.",
      "image_url": "https://res.cloudinary.com/coindyna/image/upload/i_am_alam.webp"
    },
    "category": {
      "id": "9397b0e6-f196-47a1-80bd-fdfc98f82015",
      "name_bn": "কুরআনিক",
      "name_en": "Quranic",
      "slug": "quranic",
      "description_bn": "পবিত্র কুরআনের আয়াতভিত্তিক চিন্তাশীল আলোচনা, গভীর তাদাব্বুর ও জ্ঞান অন্বেষণ।",
      "description_en": "Quranic reflections, deep contemplation, and thematic explorations.",
      "sort_order": 2,
      "is_restricted": false
    }
  },
  {
    "id": "53e8418a-d0fa-453f-8221-585363888cc5",
    "slug": "islam-label-or-system",
    "title_bn": "ইসলাম: ধর্মের ট্যাগ, নাকি একটি পূর্ণাঙ্গ জীবনব্যবস্থা?",
    "title_en": "Islam: A Religious Label, or a Comprehensive System of Life?",
    "excerpt_bn": "ইসলাম কি কেবল একটি সম্প্রদায়গত ধর্মীয় পরিচয়, নাকি মানুষের সামগ্রিক জীবনব্যবস্থা? 'দ্বীন' বনাম 'ধর্ম', মাযহাবের উৎপত্তি, কুরআনিক পরিচয় 'মুসলিম', দলীয় বিভাজন ও ৪:৮২ ফিল্টারের আলোকে এক অনন্য আত্মবিশ্লেষণ।",
    "excerpt_en": "Is Islam merely a sectarian label or an all-encompassing system of life? Deconstructing 'Deen' versus 'Religion', the evolution of Madhhabs, Quranic identity 'Muslim', and unity under Surah 4:82.",
    "published": true,
    "published_at": "2026-09-02T00:00:00.000Z",
    "created_at": "2026-09-02T00:00:00.000Z",
    "updated_at": "2026-09-02T00:00:00.000Z",
    "author_id": "38aa28c8-3535-4a1b-ba06-3d1e2792a9c1",
    "category_id": "9397b0e6-f196-47a1-80bd-fdfc98f82015",
    "tags": [
      "দ্বীন বনাম ধর্ম",
      "মাযহাব ও পরিচয়",
      "মুসলিম",
      "কুরআনিক দর্শন",
      "৪:৮২ লজিক্যাল কনসিস্টেন্সি",
      "তাওহিদ ও জীবনব্যবস্থা",
      "আলম এম.",
      "কুরআনিক"
    ],
    "author": {
      "id": "38aa28c8-3535-4a1b-ba06-3d1e2792a9c1",
      "name_bn": "আলম এম.",
      "name_en": "Alam M",
      "bio_bn": "কুরআনের শব্দ ও সংখ্যা গভীর চিন্তার আহ্বান জানায়। আমি সেই চিহ্নগুলো অনুসরণ করি। আমি আলম, পাঠ্যের কাছে নম্র, বিশ্লেষণে কঠোর। লিখি নিজের বোধ থেকে; চূড়ান্ত জ্ঞান একমাত্র আল্লাহর কাছে।",
      "bio_en": "The Quran’s words and numbers invite deep thought. I trace those traces. I'm Alam, humble before the text, rigorous in analysis. I write from my understanding; only ALLAH knows best.",
      "image_url": "https://res.cloudinary.com/coindyna/image/upload/i_am_alam.webp"
    },
    "category": {
      "id": "9397b0e6-f196-47a1-80bd-fdfc98f82015",
      "name_bn": "কুরআনিক",
      "name_en": "Quranic",
      "slug": "quranic",
      "description_bn": "পবিত্র কুরআনের আয়াতভিত্তিক চিন্তাশীল আলোচনা, গভীর তাদাব্বুর ও জ্ঞান অন্বেষণ।",
      "description_en": "Quranic reflections, deep contemplation, and thematic explorations.",
      "sort_order": 2,
      "is_restricted": false
    }
  },
  {
    "id": "d3a5772a-5594-41c5-b36d-d3f2b4c5ab7e",
    "slug": "surah-yusuf-dream-analysis",
    "title_bn": "সূরা ইউসুফে কি সত্যিই স্বপ্নের কথা বলা হয়েছে?",
    "title_en": "Was It Really a Dream in Surah Yusuf? A Rigorous Linguistic Analysis",
    "excerpt_bn": "ইউসুফ (আ.) কি সত্যিই স্বপ্ন দেখেছিলেন, নাকি কুরআন অন্য কোনো গভীর দর্শন ও উপলব্ধির কথা বলছে? ১২:৪ আয়াতের 'রাআইতু', রসমুল-মুসহাফ, কাওকাব শব্দমূল, তা'ওয়ীলিল-আহাদীস এবং পূর্বধারণামুক্ত কুরআন গবেষণার পদ্ধতিগত বিশ্লেষণ।",
    "excerpt_en": "Did Yusuf (AS) actually see a dream in 12:4, or does the text indicate a profound perception? A rigorous linguistic exploration of 'Ra'aytu', Rasm al-Mushaf, Kawakab, Ta'weel al-Ahadith, and presupposition-free Quranic methodology.",
    "published": true,
    "published_at": "2026-09-06T06:25:00.000Z",
    "created_at": "2026-09-06T06:25:00.000Z",
    "updated_at": "2026-09-06T06:25:00.000Z",
    "author_id": "38aa28c8-3535-4a1b-ba06-3d1e2792a9c1",
    "category_id": "9397b0e6-f196-47a1-80bd-fdfc98f82015",
    "tags": [
      "সূরা ইউসুফ",
      "স্বপ্ন বনাম উপলব্ধি",
      "তাদাব্বুর",
      "ভাষাতাত্ত্বিক বিশ্লেষণ",
      "রাআইতু",
      "তা'ওয়ীলিল আহাদীস",
      "আলম এম.",
      "কুরআনিক"
    ],
    "author": {
      "id": "38aa28c8-3535-4a1b-ba06-3d1e2792a9c1",
      "name_bn": "আলম এম.",
      "name_en": "Alam M",
      "bio_bn": "কুরআনের শব্দ ও সংখ্যা গভীর চিন্তার আহ্বান জানায়। আমি সেই চিহ্নগুলো অনুসরণ করি। আমি আলম, পাঠ্যের কাছে নম্র, বিশ্লেষণে কঠোর। লিখি নিজের বোধ থেকে; চূড়ান্ত জ্ঞান একমাত্র আল্লাহর কাছে।",
      "bio_en": "The Quran’s words and numbers invite deep thought. I trace those traces. I'm Alam, humble before the text, rigorous in analysis. I write from my understanding; only ALLAH knows best.",
      "image_url": "https://res.cloudinary.com/coindyna/image/upload/i_am_alam.webp"
    },
    "category": {
      "id": "9397b0e6-f196-47a1-80bd-fdfc98f82015",
      "name_bn": "কুরআনিক",
      "name_en": "Quranic",
      "slug": "quranic",
      "description_bn": "পবিত্র কুরআনের আয়াতভিত্তিক চিন্তাশীল আলোচনা, গভীর তাদাব্বুর ও জ্ঞান অন্বেষণ।",
      "description_en": "Quranic reflections, deep contemplation, and thematic explorations.",
      "sort_order": 2,
      "is_restricted": false
    }
  },
  {
    "id": "7a210c35-bc07-4303-a318-14048af05b30",
    "slug": "future-technology-quran-hints",
    "title_bn": "কুরআনের আয়াতে ভবিষ্যৎ প্রযুক্তির ইঙ্গিত?",
    "title_en": "Hints of Future Technology in Quranic Verses?",
    "excerpt_bn": "কুরআন কি ভবিষ্যৎ প্রযুক্তির পূর্বাভাষ দেয়? সুলাইমান, মূসা, ঈসা ও ইবরাহিম (আ.)-এর বর্ণিত ঘটনা এবং দূরত্ব অতিক্রম, বায়ুপ্রবাহ, প্রাণী যোগাযোগ, চিকিৎসাবিজ্ঞান ও মানুষের সীমাহীন অনুসন্ধানের গভীর বিশ্লেষণ।",
    "excerpt_en": "Does the Quran foreshadow future technology? An analytical reflection on the narratives of Solomon, Moses, Jesus, and Abraham—exploring distance, aerodynamics, medicine, and unbounded human inquiry.",
    "published": true,
    "published_at": "2026-09-06T06:15:00.000Z",
    "created_at": "2026-09-06T06:15:00.000Z",
    "updated_at": "2026-09-06T06:15:00.000Z",
    "author_id": "38aa28c8-3535-4a1b-ba06-3d1e2792a9c1",
    "category_id": "9397b0e6-f196-47a1-80bd-fdfc98f82015",
    "tags": [
      "কুরআন ও প্রযুক্তি",
      "ভবিষ্যৎ বিজ্ঞান",
      "তাদাব্বুর",
      "সুলাইমান (আ.)",
      "কুরআনিক দর্শন",
      "জ্ঞান অন্বেষণ",
      "আলম এম.",
      "কুরআনিক"
    ],
    "author": {
      "id": "38aa28c8-3535-4a1b-ba06-3d1e2792a9c1",
      "name_bn": "আলম এম.",
      "name_en": "Alam M",
      "bio_bn": "কুরআনের শব্দ ও সংখ্যা গভীর চিন্তার আহ্বান জানায়। আমি সেই চিহ্নগুলো অনুসরণ করি। আমি আলম, পাঠ্যের কাছে নম্র, বিশ্লেষণে কঠোর। লিখি নিজের বোধ থেকে; চূড়ান্ত জ্ঞান একমাত্র আল্লাহর কাছে।",
      "bio_en": "The Quran’s words and numbers invite deep thought. I trace those traces. I'm Alam, humble before the text, rigorous in analysis. I write from my understanding; only ALLAH knows best.",
      "image_url": "https://res.cloudinary.com/coindyna/image/upload/i_am_alam.webp"
    },
    "category": {
      "id": "9397b0e6-f196-47a1-80bd-fdfc98f82015",
      "name_bn": "কুরআনিক",
      "name_en": "Quranic",
      "slug": "quranic",
      "description_bn": "পবিত্র কুরআনের আয়াতভিত্তিক চিন্তাশীল আলোচনা, গভীর তাদাব্বুর ও জ্ঞান অন্বেষণ।",
      "description_en": "Quranic reflections, deep contemplation, and thematic explorations.",
      "sort_order": 2,
      "is_restricted": false
    }
  },
  {
    "id": "4e998f27-c76f-4c10-9eb8-f6a81c7a249e",
    "slug": "surah-jumuah-62-9-10-salat",
    "title_bn": "সূরা আল-জুমুআ (৬২:৯-১০): ‘সালাত’ কি কেবল রিচুয়াল নামাজ নাকি সাপ্তাহিক সমষ্টিগত রিসেট? অর্থনীতি ও চেতনার গভীর ব্যবচ্ছেদ",
    "title_en": "Surah Al-Jumu'ah (62:9-10): Is Salat a Ritual Prayer or a Weekly Collective Conscious Reset?",
    "excerpt_bn": "সালাত শব্দটিকে কেবল ‘নামাজ’ হিসেবে অনুবাদ করলে আয়াতের সামাজিক ও অর্থনৈতিক নিয়ন্ত্রণমূলক গভীর মেসেজ কীভাবে ঢাকা পড়ে যায়? ৬২:৯-১০ আয়াতের রুট বিশ্লেষণ, লেনদেন স্থগিতের উদ্দেশ্য ও বাস্তব প্রয়োগের রূপরেখা।",
    "excerpt_en": "Why reducing 'Salat' to ritual prayer obscures the socioeconomic and cognitive resetting architecture of Surah Al-Jumu'ah 62:9-10. Root analysis of conscious communion and marketplace ethics under Surah 4:82.",
    "published": true,
    "published_at": "2026-09-03T22:08:00.000Z",
    "created_at": "2026-09-03T22:08:00.000Z",
    "updated_at": "2026-09-03T22:08:00.000Z",
    "author_id": "38aa28c8-3535-4a1b-ba06-3d1e2792a9c1",
    "category_id": "7f3d2a1b-4c5e-4689-a012-3456789abcde",
    "tags": [
      "সূরা আল-জুমুআ ৬২:৯-১০",
      "সালাতের কোর মিনিং",
      "সাপ্তাহিক সমষ্টিগত রিসেট",
      "অর্থনীতি ও লেনদেন",
      "শব্দমূল বিশ্লেষণ",
      "আলম এম.",
      "বিজ্ঞানভিত্তিক",
      "৪:৮২ লজিক্যাল কনসিস্টেন্সি"
    ],
    "author": {
      "id": "38aa28c8-3535-4a1b-ba06-3d1e2792a9c1",
      "name_bn": "আলম এম.",
      "name_en": "Alam M",
      "bio_bn": "কুরআনের শব্দ ও সংখ্যা গভীর চিন্তার আহ্বান জানায়। আমি সেই চিহ্নগুলো অনুসরণ করি। আমি আলম, পাঠ্যের কাছে নম্র, বিশ্লেষণে কঠোর। লিখি নিজের বোধ থেকে; চূড়ান্ত জ্ঞান একমাত্র আল্লাহর কাছে।",
      "bio_en": "The Quran’s words and numbers invite deep thought. I trace those traces. I'm Alam, humble before the text, rigorous in analysis. I write from my understanding; only ALLAH knows best.",
      "image_url": "https://res.cloudinary.com/coindyna/image/upload/i_am_alam.webp"
    },
    "category": {
      "id": "7f3d2a1b-4c5e-4689-a012-3456789abcde",
      "name_bn": "বিজ্ঞানভিত্তিক",
      "name_en": "Scientific",
      "slug": "scientific",
      "description_bn": "পবিত্র কুরআনের আয়াতভিত্তিক বৈজ্ঞানিক বিশ্লেষণ, ইনফরমেশন থিওরি ও মহাজাগতিক অপারেটিং সিস্টেম ফ্রেমওয়ার্ক।",
      "description_en": "Scientific verse analysis, information theory, and Cosmic Operating System frameworks of the Holy Quran.",
      "sort_order": 1,
      "is_restricted": false
    }
  },
  {
    "id": "7e9ba87e-228d-4183-9c02-ef24bcc1dfa1",
    "slug": "surah-maidah-5-6-wudu",
    "title_bn": "কুরআনের আয়াত ৫:৬ — অজু কি কেবল শারীরিক, নাকি একটি সমন্বিত মানব প্রস্তুতি ও পরিশুদ্ধি ব্যবস্থা? (৪:৮২ ফিল্টার)",
    "title_en": "Surah Al-Ma'idah (5:6): Is Wudu Merely Physical Washing or an Integrated Systemic Purification?",
    "excerpt_bn": "সূরা আল-মায়েদা ৫:৬ কেবল শারীরিক হাত-মুখ ধোয়ার আনুষ্ঠানিকতা নয়। ওয়াজহ (মনোযোগ), আইদী (কর্মক্ষমতা), রুউস (নেতৃত্ব), আরজুল (অগ্রযাত্রা) ও তায়াম্মুম (দৃঢ় সংকল্প)—১০টি শব্দমূলের ভিত্তিতে সমন্বিত প্রস্তুতির গভীর উন্মোচন।",
    "excerpt_en": "Deconstructing Surah Al-Ma'idah 5:6 across 10 lexical roots: Focus (Wajh), Agency (Aydi), Leadership (Ru'us), Trajectory (Arjul), and Resolute Will (Tayammum) — from physical hygiene to holistic consciousness under Surah 4:82.",
    "published": true,
    "published_at": "2026-09-03T22:00:00.000Z",
    "created_at": "2026-09-03T22:00:00.000Z",
    "updated_at": "2026-09-03T22:00:00.000Z",
    "author_id": "38aa28c8-3535-4a1b-ba06-3d1e2792a9c1",
    "category_id": "7f3d2a1b-4c5e-4689-a012-3456789abcde",
    "tags": [
      "সূরা আল-মায়েদা ৫:৬",
      "অজু ও সমন্বিত পরিশুদ্ধি",
      "১০টি শব্দমূল বিশ্লেষণ",
      "ওয়াজহ ও নিয়ত",
      "নেতৃত্ব ও কর্মপদ্ধতি",
      "আলম এম.",
      "বিজ্ঞানভিত্তিক",
      "৪:৮২ লজিক্যাল কনসিস্টেন্সি"
    ],
    "author": {
      "id": "38aa28c8-3535-4a1b-ba06-3d1e2792a9c1",
      "name_bn": "আলম এম.",
      "name_en": "Alam M",
      "bio_bn": "কুরআনের শব্দ ও সংখ্যা গভীর চিন্তার আহ্বান জানায়। আমি সেই চিহ্নগুলো অনুসরণ করি। আমি আলম, পাঠ্যের কাছে নম্র, বিশ্লেষণে কঠোর। লিখি নিজের বোধ থেকে; চূড়ান্ত জ্ঞান একমাত্র আল্লাহর কাছে।",
      "bio_en": "The Quran’s words and numbers invite deep thought. I trace those traces. I'm Alam, humble before the text, rigorous in analysis. I write from my understanding; only ALLAH knows best.",
      "image_url": "https://res.cloudinary.com/coindyna/image/upload/i_am_alam.webp"
    },
    "category": {
      "id": "7f3d2a1b-4c5e-4689-a012-3456789abcde",
      "name_bn": "বিজ্ঞানভিত্তিক",
      "name_en": "Scientific",
      "slug": "scientific",
      "description_bn": "পবিত্র কুরআনের আয়াতভিত্তিক বৈজ্ঞানিক বিশ্লেষণ, ইনফরমেশন থিওরি ও মহাজাগতিক অপারেটিং সিস্টেম ফ্রেমওয়ার্ক।",
      "description_en": "Scientific verse analysis, information theory, and Cosmic Operating System frameworks of the Holy Quran.",
      "sort_order": 1,
      "is_restricted": false
    }
  },
  {
    "id": "ce6f909c-f816-4756-acf9-9f0db21e4503",
    "slug": "an-nisa-3-14-desires-power",
    "title_bn": "আলে-ইমরান (৩:১৪): ‘নিসা’ (النِّسَاء) কি কেবল জৈবিক নারী নাকি সম্পর্কনির্ভর টান? মানবিক প্রবৃত্তি ও ক্ষমতার কাঠামোর গভীর ব্যবচ্ছেদ",
    "title_en": "Aal-e-Imran (3:14): Is 'An-Nisa' Strictly Biological Women or Relational Attachments? Deconstructing Desires and Power Systems",
    "excerpt_bn": "৩:১৪ আয়াতে ‘নিসা’ বলতে কি শুধু নারী বোঝায়? রুট ن-س-أ (বিলম্ব/নির্ভরশীলতা), ‘আল-বানীন’ (উত্তরাধিকার/ক্ষমতা) এবং সঞ্চিত সম্পদের মনোস্তাত্ত্বিক বিশ্লেষণ—কুরআনে প্রবৃত্তি ও মালিকানার সার্বজনীন রূপরেখা।",
    "excerpt_en": "Surah Aal-e-Imran 3:14 decoded: Why 'An-Nisa' represents relational and emotional dependencies rather than mere biological gender, harmonizing human psychology, capital, and status under Surah 4:82.",
    "published": true,
    "published_at": "2026-09-03T21:55:00.000Z",
    "created_at": "2026-09-03T21:55:00.000Z",
    "updated_at": "2026-09-03T21:55:00.000Z",
    "author_id": "38aa28c8-3535-4a1b-ba06-3d1e2792a9c1",
    "category_id": "7f3d2a1b-4c5e-4689-a012-3456789abcde",
    "tags": [
      "আলে ইমরান ৩:১৪",
      "নিসা শব্দের রুট",
      "সম্পর্কনির্ভর টান",
      "প্রবৃত্তির মোহ ও ক্ষমতা",
      "শব্দমূল বিশ্লেষণ",
      "আলম এম.",
      "বিজ্ঞানভিত্তিক",
      "৪:৮২ লজিক্যাল কনসিস্টেন্সি"
    ],
    "author": {
      "id": "38aa28c8-3535-4a1b-ba06-3d1e2792a9c1",
      "name_bn": "আলম এম.",
      "name_en": "Alam M",
      "bio_bn": "কুরআনের শব্দ ও সংখ্যা গভীর চিন্তার আহ্বান জানায়। আমি সেই চিহ্নগুলো অনুসরণ করি। আমি আলম, পাঠ্যের কাছে নম্র, বিশ্লেষণে কঠোর। লিখি নিজের বোধ থেকে; চূড়ান্ত জ্ঞান একমাত্র আল্লাহর কাছে।",
      "bio_en": "The Quran’s words and numbers invite deep thought. I trace those traces. I'm Alam, humble before the text, rigorous in analysis. I write from my understanding; only ALLAH knows best.",
      "image_url": "https://res.cloudinary.com/coindyna/image/upload/i_am_alam.webp"
    },
    "category": {
      "id": "7f3d2a1b-4c5e-4689-a012-3456789abcde",
      "name_bn": "বিজ্ঞানভিত্তিক",
      "name_en": "Scientific",
      "slug": "scientific",
      "description_bn": "পবিত্র কুরআনের আয়াতভিত্তিক বৈজ্ঞানিক বিশ্লেষণ, ইনফরমেশন থিওরি ও মহাজাগতিক অপারেটিং সিস্টেম ফ্রেমওয়ার্ক।",
      "description_en": "Scientific verse analysis, information theory, and Cosmic Operating System frameworks of the Holy Quran.",
      "sort_order": 1,
      "is_restricted": false
    }
  },
  {
    "id": "6ef42544-a333-4465-9fac-cdbc392bd142",
    "slug": "worldly-life-11-15-vs-2-201",
    "title_bn": "কুরআনে কোনো বিরোধপূর্ণ কথা রয়েছে? পার্থিব মোহ (১১:১৫-১৬) বনাম ‘রাব্বানা আতিনা ফিদ্দুনিয়া হাসানাহ’ (২:২০১) — ঐশী ভারসাম্যের এক অনুপম দর্শন",
    "title_en": "Is There Any Contradiction in the Quran? Worldly Life (11:15-16) vs. 'Rabbana Atina fid-Dunya Hasanah' (2:201)",
    "excerpt_bn": "সূরা হূদ (১১:১৫-১৬)-এ পার্থিব জীবনের মোহ সম্পর্কে তীব্র সতর্কবার্তা, আবার সূরা বাকারা (২:২০১)-এ দুনিয়ার কল্যাণের প্রার্থনা—এতে কি বৈপরীত্য রয়েছে? শব্দমূল ‘হাসানাহ’ (ح س ن) ও ঐশী ভারসাম্যের অকাট্য সমাধান।",
    "excerpt_en": "Examining the apparent tension between Surah Hud 11:15-16 (warning against worldly obsession) and Surah Al-Baqarah 2:201 (supplication for worldly good): Decoding the root 'ḥ-s-n' and the divine equilibrium of Surah 4:82.",
    "published": true,
    "published_at": "2026-09-03T21:50:00.000Z",
    "created_at": "2026-09-03T21:50:00.000Z",
    "updated_at": "2026-09-03T21:50:00.000Z",
    "author_id": "38aa28c8-3535-4a1b-ba06-3d1e2792a9c1",
    "category_id": "7f3d2a1b-4c5e-4689-a012-3456789abcde",
    "tags": [
      "কুরআনে কোনো বিরোধ নেই",
      "সূরা হূদ ১১:১৫",
      "রাব্বানা আতিনা ফিদ্দুনিয়া",
      "হাসানাহ শব্দের রুট",
      "ঐশী ভারসাম্য",
      "আলম এম.",
      "বিজ্ঞানভিত্তিক",
      "৪:৮২ লজিক্যাল কনসিস্টেন্সি"
    ],
    "author": {
      "id": "38aa28c8-3535-4a1b-ba06-3d1e2792a9c1",
      "name_bn": "আলম এম.",
      "name_en": "Alam M",
      "bio_bn": "কুরআনের শব্দ ও সংখ্যা গভীর চিন্তার আহ্বান জানায়। আমি সেই চিহ্নগুলো অনুসরণ করি। আমি আলম, পাঠ্যের কাছে নম্র, বিশ্লেষণে কঠোর। লিখি নিজের বোধ থেকে; চূড়ান্ত জ্ঞান একমাত্র আল্লাহর কাছে।",
      "bio_en": "The Quran’s words and numbers invite deep thought. I trace those traces. I'm Alam, humble before the text, rigorous in analysis. I write from my understanding; only ALLAH knows best.",
      "image_url": "https://res.cloudinary.com/coindyna/image/upload/i_am_alam.webp"
    },
    "category": {
      "id": "7f3d2a1b-4c5e-4689-a012-3456789abcde",
      "name_bn": "বিজ্ঞানভিত্তিক",
      "name_en": "Scientific",
      "slug": "scientific",
      "description_bn": "পবিত্র কুরআনের আয়াতভিত্তিক বৈজ্ঞানিক বিশ্লেষণ, ইনফরমেশন থিওরি ও মহাজাগতিক অপারেটিং সিস্টেম ফ্রেমওয়ার্ক।",
      "description_en": "Scientific verse analysis, information theory, and Cosmic Operating System frameworks of the Holy Quran.",
      "sort_order": 1,
      "is_restricted": false
    }
  },
  {
    "id": "e14cd7e6-7a93-4b57-acef-343df610150a",
    "slug": "salat-jumuah-social-responsibility",
    "title_bn": "সালাত, জুমুআ, যিকর ও সামাজিক দায়িত্ব: কুরআনের আলোকে একটি ভাষাগত ও প্রাসঙ্গিক পর্যালোচনা (৪:৮২ ফিল্টার)",
    "title_en": "Salat, Jumu'ah, Dhikr, and Social Responsibility: A Linguistic and Contextual Quranic Review",
    "excerpt_bn": "সালাত, জুমুআ, যিকর ও তাসবীহ—শুধুই কি আনুষ্ঠানিক আচার নাকি আল্লাহর নির্দেশনার সাথে অবিচ্ছিন্ন সংযোগ ও সামাজিক সমাবেশ? শব্দমূল বিশ্লেষণ ও সূরা ৪:৮২ ফিল্টারে কুরআনিক পরিভাষার গভীর পুনর্মূল্যায়ন।",
    "excerpt_en": "Deconstructing Salat (continuous alignment), Dhikr (active cognitive retention), Jumu'ah (social assembly), and societal justice through lexical roots and the invariant non-contradiction framework of Surah 4:82.",
    "published": true,
    "published_at": "2026-09-03T21:46:00.000Z",
    "created_at": "2026-09-03T21:46:00.000Z",
    "updated_at": "2026-09-03T21:46:00.000Z",
    "author_id": "38aa28c8-3535-4a1b-ba06-3d1e2792a9c1",
    "category_id": "7f3d2a1b-4c5e-4689-a012-3456789abcde",
    "tags": [
      "সালাত ও যিকর",
      "জুমুআ ও সামাজিক সমাবেশ",
      "আকিমিস সালাত",
      "সামাজিক দায়িত্ব ও এতিম",
      "শব্দমূল বিশ্লেষণ",
      "আলম এম.",
      "বিজ্ঞানভিত্তিক",
      "৪:৮২ লজিক্যাল কনসিস্টেন্সি"
    ],
    "author": {
      "id": "38aa28c8-3535-4a1b-ba06-3d1e2792a9c1",
      "name_bn": "আলম এম.",
      "name_en": "Alam M",
      "bio_bn": "কুরআনের শব্দ ও সংখ্যা গভীর চিন্তার আহ্বান জানায়। আমি সেই চিহ্নগুলো অনুসরণ করি। আমি আলম, পাঠ্যের কাছে নম্র, বিশ্লেষণে কঠোর। লিখি নিজের বোধ থেকে; চূড়ান্ত জ্ঞান একমাত্র আল্লাহর কাছে।",
      "bio_en": "The Quran’s words and numbers invite deep thought. I trace those traces. I'm Alam, humble before the text, rigorous in analysis. I write from my understanding; only ALLAH knows best.",
      "image_url": "https://res.cloudinary.com/coindyna/image/upload/i_am_alam.webp"
    },
    "category": {
      "id": "7f3d2a1b-4c5e-4689-a012-3456789abcde",
      "name_bn": "বিজ্ঞানভিত্তিক",
      "name_en": "Scientific",
      "slug": "scientific",
      "description_bn": "পবিত্র কুরআনের আয়াতভিত্তিক বৈজ্ঞানিক বিশ্লেষণ, ইনফরমেশন থিওরি ও মহাজাগতিক অপারেটিং সিস্টেম ফ্রেমওয়ার্ক।",
      "description_en": "Scientific verse analysis, information theory, and Cosmic Operating System frameworks of the Holy Quran.",
      "sort_order": 1,
      "is_restricted": false
    }
  },
  {
    "id": "c4e2954e-c1a5-409f-8149-a3e26c9993f2",
    "slug": "qasam-root-analysis-90-1",
    "title_bn": "“কসম” শব্দটি আসলে কী? সূরা আল-বালাদ (৯০:১) ও ‘লা উক্বসিমু’ (لَا أُقْسِمُ)-এর ধাতুভিত্তিক নিখুঁত বিশ্লেষণ",
    "title_en": "What Does 'Qasam' Really Mean? Lexical Root Analysis of 'Lā Uqsimu' in Surah Al-Balad 90:1",
    "excerpt_bn": "‘কসম’ কি মানুষের মতো শপথ করা? রুট ق-س-م (বণ্টন/নির্ধারণ), ‘লা’ (لَا)-এর ভুল ধারণা প্রত্যাখ্যান এবং সূরা আল-বালাদ ৯০:১-এর আলোকে কুরআনে সত্যকে দৃঢ়ভাবে প্রতিষ্ঠার রূপরেখা।",
    "excerpt_en": "Deconstructing the root q-s-m (demarcation/allocation), the emphatic refutation of 'Lā', and Surah Al-Balad 90:1: Why 'Qasam' in the Quran represents firm establishment of truth rather than human oaths.",
    "published": true,
    "published_at": "2026-09-03T21:42:00.000Z",
    "created_at": "2026-09-03T21:42:00.000Z",
    "updated_at": "2026-09-03T21:42:00.000Z",
    "author_id": "38aa28c8-3535-4a1b-ba06-3d1e2792a9c1",
    "category_id": "7f3d2a1b-4c5e-4689-a012-3456789abcde",
    "tags": [
      "কসম শব্দের রুট",
      "সূরা আল-বালাদ ৯০:১",
      "লা উক্বসিমু",
      "শব্দতাত্ত্বিক বিশ্লেষণ",
      "আলম এম.",
      "বিজ্ঞানভিত্তিক",
      "৪:৮২ লজিক্যাল কনসিস্টেন্সি"
    ],
    "author": {
      "id": "38aa28c8-3535-4a1b-ba06-3d1e2792a9c1",
      "name_bn": "আলম এম.",
      "name_en": "Alam M",
      "bio_bn": "কুরআনের শব্দ ও সংখ্যা গভীর চিন্তার আহ্বান জানায়। আমি সেই চিহ্নগুলো অনুসরণ করি। আমি আলম, পাঠ্যের কাছে নম্র, বিশ্লেষণে কঠোর। লিখি নিজের বোধ থেকে; চূড়ান্ত জ্ঞান একমাত্র আল্লাহর কাছে।",
      "bio_en": "The Quran’s words and numbers invite deep thought. I trace those traces. I'm Alam, humble before the text, rigorous in analysis. I write from my understanding; only ALLAH knows best.",
      "image_url": "https://res.cloudinary.com/coindyna/image/upload/i_am_alam.webp"
    },
    "category": {
      "id": "7f3d2a1b-4c5e-4689-a012-3456789abcde",
      "name_bn": "বিজ্ঞানভিত্তিক",
      "name_en": "Scientific",
      "slug": "scientific",
      "description_bn": "পবিত্র কুরআনের আয়াতভিত্তিক বৈজ্ঞানিক বিশ্লেষণ, ইনফরমেশন থিওরি ও মহাজাগতিক অপারেটিং সিস্টেম ফ্রেমওয়ার্ক।",
      "description_en": "Scientific verse analysis, information theory, and Cosmic Operating System frameworks of the Holy Quran.",
      "sort_order": 1,
      "is_restricted": false
    }
  },
  {
    "id": "7569c7cb-8713-4a88-9466-571c3961af51",
    "slug": "judicial-tawheed-authority",
    "title_bn": "দ্বীনের বিধান কার হাতে? কুরআনের আলোকে তাওহীদের বিচারিক ও আইনগত সার্বভৌমত্ব (৪:৮২ ফিল্টার)",
    "title_en": "Who Holds Legislative Authority in Deen? A Deep Quranic Analysis of Judicial Tawheed",
    "excerpt_bn": "দ্বীনের হালাল-হারাম ও বাধ্যতামূলক আইন প্রণয়নের অধিকার কার? সূরা ইউসুফ (১২:৪০), আশ-শূরা (৪২:২১) ও তাওবা (৯:৩১)-এর শব্দতাত্ত্বিক বিশ্লেষণে মানুষের তৈরি বিধানকে ধর্মের স্তরে তোলার ভয়াবহতা ও কুরআনের পরিপূর্ণতা।",
    "excerpt_en": "Who has the absolute authority to decree Halal and Haram in religion? An exhaustive Quranic deconstruction of Judicial Tawheed, human-made religious laws, and the supreme sufficiency of the Divine Book under Surah 4:82.",
    "published": true,
    "published_at": "2026-09-03T21:38:00.000Z",
    "created_at": "2026-09-03T21:38:00.000Z",
    "updated_at": "2026-09-03T21:38:00.000Z",
    "author_id": "38aa28c8-3535-4a1b-ba06-3d1e2792a9c1",
    "category_id": "7f3d2a1b-4c5e-4689-a012-3456789abcde",
    "tags": [
      "দ্বীনের বিধান",
      "তাওহীদের বিচারিক রূপ",
      "হুকুম কেবল আল্লাহর",
      "হালাল ও হারাম",
      "কুরআনের পরিপূর্ণতা",
      "আলম এম.",
      "বিজ্ঞানভিত্তিক",
      "৪:৮২ লজিক্যাল কনসিস্টেন্সি"
    ],
    "author": {
      "id": "38aa28c8-3535-4a1b-ba06-3d1e2792a9c1",
      "name_bn": "আলম এম.",
      "name_en": "Alam M",
      "bio_bn": "কুরআনের শব্দ ও সংখ্যা গভীর চিন্তার আহ্বান জানায়। আমি সেই চিহ্নগুলো অনুসরণ করি। আমি আলম, পাঠ্যের কাছে নম্র, বিশ্লেষণে কঠোর। লিখি নিজের বোধ থেকে; চূড়ান্ত জ্ঞান একমাত্র আল্লাহর কাছে।",
      "bio_en": "The Quran’s words and numbers invite deep thought. I trace those traces. I'm Alam, humble before the text, rigorous in analysis. I write from my understanding; only ALLAH knows best.",
      "image_url": "https://res.cloudinary.com/coindyna/image/upload/i_am_alam.webp"
    },
    "category": {
      "id": "7f3d2a1b-4c5e-4689-a012-3456789abcde",
      "name_bn": "বিজ্ঞানভিত্তিক",
      "name_en": "Scientific",
      "slug": "scientific",
      "description_bn": "পবিত্র কুরআনের আয়াতভিত্তিক বৈজ্ঞানিক বিশ্লেষণ, ইনফরমেশন থিওরি ও মহাজাগতিক অপারেটিং সিস্টেম ফ্রেমওয়ার্ক।",
      "description_en": "Scientific verse analysis, information theory, and Cosmic Operating System frameworks of the Holy Quran.",
      "sort_order": 1,
      "is_restricted": false
    }
  },
  {
    "id": "ea1490cd-0c1f-4158-8e83-92213f39f69a",
    "slug": "deaf-dumb-blind-2-18-analysis",
    "title_bn": "বধির-মূক-অন্ধ (২:১৮): শারীরিক প্রতিবন্ধকতা নাকি চেতনার অন্ধত্ব? ৮৩০ কোটি মানুষের বাস্তবতায় কুরআনের গভীর অন্তর্দৃষ্টি",
    "title_en": "Deaf, Dumb, and Blind (2:18): Physical Disability or Cognitive Paralysis? Surah 4:82 Analysis",
    "excerpt_bn": "পৃথিবীর ৮৩০ কোটিরও বেশি মানুষের প্রায় সবাই চোখে দেখে, কানে শোনে ও কথা বলে। তাহলে ২:১৮ আয়াতে ‘তারা বধির, মূক ও অন্ধ’ বলতে কুরআন আসলে কী বুঝিয়েছে? শব্দমূল ও মনস্তত্ত্বভিত্তিক গভীর বিশ্লেষণ।",
    "excerpt_en": "With over 8.3 billion people possessing functional senses, Surah Al-Baqarah (2:18) 'Deaf, dumb, and blind' decoded as cognitive dissonance, suppression of truth, and psychological blindness under Surah 4:82.",
    "published": true,
    "published_at": "2026-09-03T21:35:00.000Z",
    "created_at": "2026-09-03T21:35:00.000Z",
    "updated_at": "2026-09-03T21:35:00.000Z",
    "author_id": "38aa28c8-3535-4a1b-ba06-3d1e2792a9c1",
    "category_id": "7f3d2a1b-4c5e-4689-a012-3456789abcde",
    "tags": [
      "বধির-মূক-অন্ধ",
      "সূরা আল-বাকারা ২:১৮",
      "কোর মিনিং",
      "মনস্তাত্ত্বিক অন্ধত্ব",
      "আলম এম.",
      "বিজ্ঞানভিত্তিক",
      "৪:৮২ লজিক্যাল কনসিস্টেন্সি"
    ],
    "author": {
      "id": "38aa28c8-3535-4a1b-ba06-3d1e2792a9c1",
      "name_bn": "আলম এম.",
      "name_en": "Alam M",
      "bio_bn": "কুরআনের শব্দ ও সংখ্যা গভীর চিন্তার আহ্বান জানায়। আমি সেই চিহ্নগুলো অনুসরণ করি। আমি আলম, পাঠ্যের কাছে নম্র, বিশ্লেষণে কঠোর। লিখি নিজের বোধ থেকে; চূড়ান্ত জ্ঞান একমাত্র আল্লাহর কাছে।",
      "bio_en": "The Quran’s words and numbers invite deep thought. I trace those traces. I'm Alam, humble before the text, rigorous in analysis. I write from my understanding; only ALLAH knows best.",
      "image_url": "https://res.cloudinary.com/coindyna/image/upload/i_am_alam.webp"
    },
    "category": {
      "id": "7f3d2a1b-4c5e-4689-a012-3456789abcde",
      "name_bn": "বিজ্ঞানভিত্তিক",
      "name_en": "Scientific",
      "slug": "scientific",
      "description_bn": "পবিত্র কুরআনের আয়াতভিত্তিক বৈজ্ঞানিক বিশ্লেষণ, ইনফরমেশন থিওরি ও মহাজাগতিক অপারেটিং সিস্টেম ফ্রেমওয়ার্ক।",
      "description_en": "Scientific verse analysis, information theory, and Cosmic Operating System frameworks of the Holy Quran.",
      "sort_order": 1,
      "is_restricted": false
    }
  },
  {
    "id": "7454f241-4203-4c1d-9c46-fbe4095d719d",
    "slug": "masjid-haram-masjid-aqsa",
    "title_bn": "মসজিদুল হারাম ও মসজিদুল আকসা: ভৌত স্থাপনা বনাম চেতনার আধ্যাত্মিক মেরুদণ্ড (৪:৮২ ফিল্টার)",
    "title_en": "Al-Masjid Al-Haram & Al-Masjid Al-Aqsa: Physical Architecture vs. The Spiritual Zenith of Consciousness",
    "excerpt_bn": "মসজিদকে শুধু ইট-পাথরের ভৌত স্থাপনা ধরে নিলে ৪:৮২ আয়াতের মর্মার্থ রক্ষা করা যায় না। আল-ইসরা (১৭:১) ও আল-বাকারা (২:১৪৪)-এর শব্দতাত্ত্বিক বিশ্লেষণে অন্তরের নিরাপদ আত্মসমর্পণ থেকে আধ্যাত্মিক শীর্ষবিন্দুর জীবন্ত যাত্রা।",
    "excerpt_en": "Decoding the lexical semantics of Al-Masjid Al-Haram (the inviolable state of surrender) and Al-Masjid Al-Aqsa (the farthest spiritual zenith) beyond brick-and-mortar confinements under Surah 4:82.",
    "published": true,
    "published_at": "2026-09-03T21:30:00.000Z",
    "created_at": "2026-09-03T21:30:00.000Z",
    "updated_at": "2026-09-03T21:30:00.000Z",
    "author_id": "38aa28c8-3535-4a1b-ba06-3d1e2792a9c1",
    "category_id": "7f3d2a1b-4c5e-4689-a012-3456789abcde",
    "tags": [
      "মসজিদুল হারাম",
      "মসজিদুল আকসা",
      "আল-ইসরা ১৭:১",
      "আধ্যাত্মিক যাত্রা",
      "শব্দতাত্ত্বিক বিশ্লেষণ",
      "আলম এম.",
      "বিজ্ঞানভিত্তিক",
      "৪:৮২ লজিক্যাল কনসিস্টেন্সি"
    ],
    "author": {
      "id": "38aa28c8-3535-4a1b-ba06-3d1e2792a9c1",
      "name_bn": "আলম এম.",
      "name_en": "Alam M",
      "bio_bn": "কুরআনের শব্দ ও সংখ্যা গভীর চিন্তার আহ্বান জানায়। আমি সেই চিহ্নগুলো অনুসরণ করি। আমি আলম, পাঠ্যের কাছে নম্র, বিশ্লেষণে কঠোর। লিখি নিজের বোধ থেকে; চূড়ান্ত জ্ঞান একমাত্র আল্লাহর কাছে।",
      "bio_en": "The Quran’s words and numbers invite deep thought. I trace those traces. I'm Alam, humble before the text, rigorous in analysis. I write from my understanding; only ALLAH knows best.",
      "image_url": "https://res.cloudinary.com/coindyna/image/upload/i_am_alam.webp"
    },
    "category": {
      "id": "7f3d2a1b-4c5e-4689-a012-3456789abcde",
      "name_bn": "বিজ্ঞানভিত্তিক",
      "name_en": "Scientific",
      "slug": "scientific",
      "description_bn": "পবিত্র কুরআনের আয়াতভিত্তিক বৈজ্ঞানিক বিশ্লেষণ, ইনফরমেশন থিওরি ও মহাজাগতিক অপারেটিং সিস্টেম ফ্রেমওয়ার্ক।",
      "description_en": "Scientific verse analysis, information theory, and Cosmic Operating System frameworks of the Holy Quran.",
      "sort_order": 1,
      "is_restricted": false
    }
  },
  {
    "id": "0293e09f-52cd-410f-a567-4f25b5422059",
    "slug": "nasi-quranic-calendar-analysis",
    "title_bn": "নাসি (পিছিয়ে দেওয়া): কুরআনের কালপঞ্জি, প্রত্নতত্ত্ব ও গাণিতিক ইন্টারক্যালেশনের গভীর বিশ্লেষণ",
    "title_en": "Nasi' (Postponement): A Deep Epigraphical, Chronological, and Mathematical Analysis of the Quranic Calendar",
    "excerpt_bn": "ইয়েমেনের সাবা প্রত্নলিপি, সূরা তাওবার ৩৭ নম্বর আয়াত এবং সূরা কাহফের গাণিতিক রহস্য—'নাসি' কি লিপ-ইয়ার নাকি যুদ্ধবিরতি ও হজ্জ পিছিয়ে দেওয়ার চক্রান্ত? প্রচলিত বিভ্রান্তি বনাম কুরআনের নির্ভুল কালপঞ্জি।",
    "excerpt_en": "Decoding the Sabaean epigraphical inscription 'ns'w', Surah At-Tawbah 9:37, and the 300+9 year luni-solar mathematical proof in Surah Al-Kahf: Why Nasi' is ritual postponement, not astronomical intercalation.",
    "published": true,
    "published_at": "2026-09-03T21:25:00.000Z",
    "created_at": "2026-09-03T21:25:00.000Z",
    "updated_at": "2026-09-03T21:25:00.000Z",
    "author_id": "38aa28c8-3535-4a1b-ba06-3d1e2792a9c1",
    "category_id": "7f3d2a1b-4c5e-4689-a012-3456789abcde",
    "tags": [
      "নাসি ও কালপঞ্জি",
      "কুরআনিক ক্যালেন্ডার",
      "ইন্টারক্যালেশন",
      "আসহাবে কাহাফ ও রাকীম",
      "সাবীয় প্রত্নলিপি",
      "আলম এম.",
      "বিজ্ঞানভিত্তিক",
      "৪:৮২ লজিক্যাল কনসিস্টেন্সি"
    ],
    "author": {
      "id": "38aa28c8-3535-4a1b-ba06-3d1e2792a9c1",
      "name_bn": "আলম এম.",
      "name_en": "Alam M",
      "bio_bn": "কুরআনের শব্দ ও সংখ্যা গভীর চিন্তার আহ্বান জানায়। আমি সেই চিহ্নগুলো অনুসরণ করি। আমি আলম, পাঠ্যের কাছে নম্র, বিশ্লেষণে কঠোর। লিখি নিজের বোধ থেকে; চূড়ান্ত জ্ঞান একমাত্র আল্লাহর কাছে।",
      "bio_en": "The Quran’s words and numbers invite deep thought. I trace those traces. I'm Alam, humble before the text, rigorous in analysis. I write from my understanding; only ALLAH knows best.",
      "image_url": "https://res.cloudinary.com/coindyna/image/upload/i_am_alam.webp"
    },
    "category": {
      "id": "7f3d2a1b-4c5e-4689-a012-3456789abcde",
      "name_bn": "বিজ্ঞানভিত্তিক",
      "name_en": "Scientific",
      "slug": "scientific",
      "description_bn": "পবিত্র কুরআনের আয়াতভিত্তিক বৈজ্ঞানিক বিশ্লেষণ, ইনফরমেশন থিওরি ও মহাজাগতিক অপারেটিং সিস্টেম ফ্রেমওয়ার্ক।",
      "description_en": "Scientific verse analysis, information theory, and Cosmic Operating System frameworks of the Holy Quran.",
      "sort_order": 1,
      "is_restricted": false
    }
  },
  {
    "id": "e70684fe-cf22-4d5e-96f1-9777decdb0db",
    "slug": "shirk-mushrikun-beyond-idolatry",
    "title_bn": "শিরক কী, মুশরিক কারা? শুধু মূর্তিপূজা নয়—মনস্তাত্ত্বিক, সামাজিক ও রাজনৈতিক শিরকের গভীরে (৪:৮২ ফিল্টার)",
    "title_en": "What is Shirk and Who are the Mushrikun? Beyond Idolatry: Cognitive, Societal, and Political Polytheism",
    "excerpt_bn": "শিরক মানে শুধু পাথরের মূর্তি পূজা নয়। মানুষের তৈরি হালাল-হারাম, সুপারিশ ও ব্যাকডোর খোঁজার মনস্তত্ত্ব, রাজনৈতিক ক্ষমতার অন্ধ আনুগত্য এবং সংখ্যাগরিষ্ঠতার বিভ্রান্তি—কুরআনের দ্বিস্তর বিশ্লেষণে শিরকের প্রকৃত স্বরূপ উন্মোচন।",
    "excerpt_en": "Shirk is not merely stone idolatry. Fabricated religious laws, the cognitive corruption of intercession, political despotism, and majoritarian fallacies decoded through the multi-tier core meaning framework of Surah 4:82.",
    "published": true,
    "published_at": "2026-09-03T21:20:00.000Z",
    "created_at": "2026-09-03T21:20:00.000Z",
    "updated_at": "2026-09-03T21:20:00.000Z",
    "author_id": "38aa28c8-3535-4a1b-ba06-3d1e2792a9c1",
    "category_id": "7f3d2a1b-4c5e-4689-a012-3456789abcde",
    "tags": [
      "শিরক ও তাওহীদ",
      "মুশরিক কারা",
      "শাফায়াত ও মধ্যস্থতা",
      "৪:৮২ লজিক্যাল কনসিস্টেন্সি",
      "কোর মিনিং",
      "আলম এম.",
      "রাজনৈতিক শিরক",
      "স্বাধীন চেতনা"
    ],
    "author": {
      "id": "38aa28c8-3535-4a1b-ba06-3d1e2792a9c1",
      "name_bn": "আলম এম.",
      "name_en": "Alam M",
      "bio_bn": "কুরআনের শব্দ ও সংখ্যা গভীর চিন্তার আহ্বান জানায়। আমি সেই চিহ্নগুলো অনুসরণ করি। আমি আলম, পাঠ্যের কাছে নম্র, বিশ্লেষণে কঠোর। লিখি নিজের বোধ থেকে; চূড়ান্ত জ্ঞান একমাত্র আল্লাহর কাছে।",
      "bio_en": "The Quran’s words and numbers invite deep thought. I trace those traces. I'm Alam, humble before the text, rigorous in analysis. I write from my understanding; only ALLAH knows best.",
      "image_url": "https://res.cloudinary.com/coindyna/image/upload/i_am_alam.webp"
    },
    "category": {
      "id": "7f3d2a1b-4c5e-4689-a012-3456789abcde",
      "name_bn": "বিজ্ঞানভিত্তিক",
      "name_en": "Scientific",
      "slug": "scientific",
      "description_bn": "পবিত্র কুরআনের আয়াতভিত্তিক বৈজ্ঞানিক বিশ্লেষণ, ইনফরমেশন থিওরি ও মহাজাগতিক অপারেটিং সিস্টেম ফ্রেমওয়ার্ক।",
      "description_en": "Scientific verse analysis, information theory, and Cosmic Operating System frameworks of the Holy Quran.",
      "sort_order": 1,
      "is_restricted": false
    }
  },
  {
    "id": "2576e842-24c8-47bd-8017-c36f72b13ad8",
    "slug": "sirat-mustaqeem-99-principles",
    "title_bn": "সিরাতুল মুস্তাক্বীম (১:৬): ভ্রান্তিহীন ও স্থায়ী পথের ৯৯টি বাস্তব কুরআনভিত্তিক রূপরেখা",
    "title_en": "Sirat al-Mustaqeem (1:6): 99 Quranic Principles of the Infallible and Permanent Path",
    "excerpt_bn": "আল-ফাতিহা (১:৬)-এর ‘ইহদিনাস সিরাতাল মুস্তাক্বীম’ কেবল একটি আনুষ্ঠানিক প্রার্থনা নয়—এটি পুরো কুরআন জুড়ে ছড়িয়ে থাকা ৯৯টি স্পষ্ট ব্যবহারিক নীতি ও বাস্তব জীবনবিধানের সমষ্টি। রুট বিশ্লেষণ ও কোর মিনিং রূপরেখা।",
    "excerpt_en": "Surah Al-Fatihah (1:6) 'Guide us to the Straight Path' decoded into 99 actionable, ethical, cognitive, and societal principles across the Holy Quran. Root analysis and core meaning framework.",
    "published": true,
    "published_at": "2026-09-03T21:15:00.000Z",
    "created_at": "2026-09-03T21:15:00.000Z",
    "updated_at": "2026-09-03T21:15:00.000Z",
    "author_id": "38aa28c8-3535-4a1b-ba06-3d1e2792a9c1",
    "category_id": "7f3d2a1b-4c5e-4689-a012-3456789abcde",
    "tags": [
      "সিরাতুল মুস্তাক্বীম",
      "কোর মিনিং",
      "আল-ফাতিহা ১:৬",
      "বাস্তব জীবনবিধান",
      "আলম এম.",
      "বিজ্ঞানভিত্তিক",
      "Sirat al-Mustaqeem",
      "4:82 Consistency"
    ],
    "author": {
      "id": "38aa28c8-3535-4a1b-ba06-3d1e2792a9c1",
      "name_bn": "আলম এম.",
      "name_en": "Alam M",
      "bio_bn": "কুরআনের শব্দ ও সংখ্যা গভীর চিন্তার আহ্বান জানায়। আমি সেই চিহ্নগুলো অনুসরণ করি। আমি আলম, পাঠ্যের কাছে নম্র, বিশ্লেষণে কঠোর। লিখি নিজের বোধ থেকে; চূড়ান্ত জ্ঞান একমাত্র আল্লাহর কাছে।",
      "bio_en": "The Quran’s words and numbers invite deep thought. I trace those traces. I'm Alam, humble before the text, rigorous in analysis. I write from my understanding; only ALLAH knows best.",
      "image_url": "https://res.cloudinary.com/coindyna/image/upload/i_am_alam.webp"
    },
    "category": {
      "id": "7f3d2a1b-4c5e-4689-a012-3456789abcde",
      "name_bn": "বিজ্ঞানভিত্তিক",
      "name_en": "Scientific",
      "slug": "scientific",
      "description_bn": "পবিত্র কুরআনের আয়াতভিত্তিক বৈজ্ঞানিক বিশ্লেষণ, ইনফরমেশন থিওরি ও মহাজাগতিক অপারেটিং সিস্টেম ফ্রেমওয়ার্ক।",
      "description_en": "Scientific verse analysis, information theory, and Cosmic Operating System frameworks of the Holy Quran.",
      "sort_order": 1,
      "is_restricted": false
    }
  },
  {
    "id": "aedddb45-536c-4035-919c-77eda902c995",
    "slug": "jinn-iblis-shaytan-malaikah-4-82",
    "title_bn": "জ্বীন, ইবলিস, শয়তান, মালাইকা — রূপকথার ফ্যান্টাসি? (৪:৮২ লজিক্যাল কনসিস্টেন্সি ও রুট বিশ্লেষণ)",
    "title_en": "Jinn, Iblis, Shaytan, Malaikah: Fairy-Tale Fantasy or Cosmic Energy States? (Surah 4:82 Root Analysis)",
    "excerpt_bn": "আমরা যদি জ্বীন, ইবলিস, শয়তান, মালাইকা পরিভাষাগুলোকে প্রচলিত রূপকথার ফ্যান্টাসি হিসেবে ধরে রাখি, তবে সিস্টেমের অন্যান্য আয়াতের সাথে লজিক্যাল কোলাপ্স ঘটবেই এবং ৪:৮২ ফিল্টারের লঙ্ঘন হবে। ৪-স্তরের শব্দতাত্ত্বিক মেকানিজম ও বিজ্ঞানভিত্তিক কোর-অ্যানালিসিস।",
    "excerpt_en": "Decoding Jinn, Iblis, Shaytan, and Malaikah beyond fairy-tale tropes into bio-electric energy spectrums, cognitive deadlocks, malware protocols, and invariant universal laws under Surah 4:82.",
    "published": true,
    "published_at": "2026-09-03T16:15:00.000Z",
    "created_at": "2026-09-03T16:15:00.000Z",
    "updated_at": "2026-09-03T16:15:00.000Z",
    "author_id": "38aa28c8-3535-4a1b-ba06-3d1e2792a9c1",
    "category_id": "7f3d2a1b-4c5e-4689-a012-3456789abcde",
    "tags": [
      "জ্বীন ও ইনসান",
      "ইবলিস ও শয়তান",
      "মালাইকা",
      "৪:৮২ লজিক্যাল কনসিস্টেন্সি",
      "বিজ্ঞানভিত্তিক",
      "আলম এম.",
      "কসমিক ওওএস",
      "Bio-Electric Spectrum"
    ],
    "author": {
      "id": "38aa28c8-3535-4a1b-ba06-3d1e2792a9c1",
      "name_bn": "আলম এম.",
      "name_en": "Alam M",
      "bio_bn": "কুরআনের শব্দ ও সংখ্যা গভীর চিন্তার আহ্বান জানায়। আমি সেই চিহ্নগুলো অনুসরণ করি। আমি আলম, পাঠ্যের কাছে নম্র, বিশ্লেষণে কঠোর। লিখি নিজের বোধ থেকে; চূড়ান্ত জ্ঞান একমাত্র আল্লাহর কাছে।",
      "bio_en": "The Quran’s words and numbers invite deep thought. I trace those traces. I'm Alam, humble before the text, rigorous in analysis. I write from my understanding; only ALLAH knows best.",
      "image_url": "https://res.cloudinary.com/coindyna/image/upload/i_am_alam.webp"
    },
    "category": {
      "id": "7f3d2a1b-4c5e-4689-a012-3456789abcde",
      "name_bn": "বিজ্ঞানভিত্তিক",
      "name_en": "Scientific",
      "slug": "scientific",
      "description_bn": "পবিত্র কুরআনের আয়াতভিত্তিক বৈজ্ঞানিক বিশ্লেষণ, ইনফরমেশন থিওরি ও মহাজাগতিক অপারেটিং সিস্টেম ফ্রেমওয়ার্ক।",
      "description_en": "Scientific verse analysis, information theory, and Cosmic Operating System frameworks of the Holy Quran.",
      "sort_order": 1,
      "is_restricted": false
    }
  },
  {
    "id": "241ef43f-983e-4d77-b5e9-af70a1458327",
    "slug": "quranic-waw-oath-vs-witness",
    "title_bn": "কুরআনে 'ওয়াও' (وَ): স্রষ্টার শপথ বনাম মহাজাগতিক সাক্ষ্য ও প্রমাণ (৪:৮২ লজিক্যাল কনসিস্টেন্সি)",
    "title_en": "The Quranic Particle 'Waw' (وَ): Divine Oath vs. Cosmic Witness & Evidentiary Proofs (Under Surah 4:82)",
    "excerpt_bn": "পরম স্রষ্টা কি তাঁর নিজের নশ্বর সৃষ্টির শপথ করতে পারেন? নাকি এটি মহাজাগতিক বাস্তব সাক্ষ্য ও একত্ববাদের অকাট্য প্রমাণের উপস্থাপন? সূরা আন-নিসা (৪:৮২)-এর ফিল্টারে ঐতিহ্যগত অনুবাদ বিভ্রাটের সমাধান ও বিজ্ঞানভিত্তিক নতুন দিগন্ত।",
    "excerpt_en": "Can the Self-Sufficient Creator swear human-style oaths by His own mortal creation? Or does the Arabic particle 'Waw' function as an evidentiary citation of cosmic laws? Resolving traditional translation dilemmas through Surah 4:82.",
    "published": true,
    "published_at": "2026-09-03T15:50:00.000Z",
    "created_at": "2026-09-03T15:50:00.000Z",
    "updated_at": "2026-09-03T15:50:00.000Z",
    "author_id": "38aa28c8-3535-4a1b-ba06-3d1e2792a9c1",
    "category_id": "7f3d2a1b-4c5e-4689-a012-3456789abcde",
    "tags": [
      "মহাজাগতিক সাক্ষ্য",
      "শপথ বনাম সাক্ষ্য",
      "৪:৮২ লজিক্যাল কনসিস্টেন্সি",
      "বিজ্ঞানভিত্তিক",
      "আলম এম.",
      "Cosmic Witness",
      "Divine Evidentiary Anchors"
    ],
    "author": {
      "id": "38aa28c8-3535-4a1b-ba06-3d1e2792a9c1",
      "name_bn": "আলম এম.",
      "name_en": "Alam M",
      "bio_bn": "কুরআনের শব্দ ও সংখ্যা গভীর চিন্তার আহ্বান জানায়। আমি সেই চিহ্নগুলো অনুসরণ করি। আমি আলম, পাঠ্যের কাছে নম্র, বিশ্লেষণে কঠোর। লিখি নিজের বোধ থেকে; চূড়ান্ত জ্ঞান একমাত্র আল্লাহর কাছে।",
      "bio_en": "The Quran’s words and numbers invite deep thought. I trace those traces. I'm Alam, humble before the text, rigorous in analysis. I write from my understanding; only ALLAH knows best.",
      "image_url": "https://res.cloudinary.com/coindyna/image/upload/i_am_alam.webp"
    },
    "category": {
      "id": "7f3d2a1b-4c5e-4689-a012-3456789abcde",
      "name_bn": "বিজ্ঞানভিত্তিক",
      "name_en": "Scientific",
      "slug": "scientific",
      "description_bn": "পবিত্র কুরআনের আয়াতভিত্তিক বৈজ্ঞানিক বিশ্লেষণ, ইনফরমেশন থিওরি ও মহাজাগতিক অপারেটিং সিস্টেম ফ্রেমওয়ার্ক।",
      "description_en": "Scientific verse analysis, information theory, and Cosmic Operating System frameworks of the Holy Quran.",
      "sort_order": 1,
      "is_restricted": false
    }
  },
  {
    "id": "45c7bf8d-3706-4191-8c56-b97c08d990d3",
    "slug": "quranic-lexicon-scientific-terms",
    "title_bn": "কুরআনিক পরিভাষাকোষ: প্রচলিত অর্থ বনাম আধুনিক বিজ্ঞানভিত্তিক অর্থ (৪:৮২ লজিক্যাল সামঞ্জস্য নির্দেশিকা)",
    "title_en": "Quranic Lexicon: Conventional Meanings vs Modern Scientific Concepts (Verse 4:82 Consistency Guide)",
    "excerpt_bn": "জ্বীন, ইনসান, মালাইকা, শয়তান, ইবলিস, আরশ, কুরসী, কিতাব, কলম, আকাশ, জমিন, পাহাড়, নূর, অন্ধকার ও রূহ — প্রচলিত রূপকথার ফ্যান্টাসি থেকে মুক্ত হয়ে কীভাবে এই শব্দগুলো মহাজাগতিক বিজ্ঞান ও ৪:৮২ ফিল্টারে নিখুঁত ও বাস্তব অর্থ প্রকাশ করে।",
    "excerpt_en": "Decoding core Quranic terminology — Jinn, Insan, Malaikah, Shaytan, Iblis, Arsh, Kursi, Kitab, Qalam, Samawat, Ard, Jibal, Noor, Dhulumaat, and Rooh — from fairy-tale tropes into rigorous scientific frameworks under Surah 4:82.",
    "published": true,
    "published_at": "2026-09-03T08:15:00.000Z",
    "created_at": "2026-09-03T08:15:00.000Z",
    "updated_at": "2026-09-03T08:15:00.000Z",
    "author_id": "38aa28c8-3535-4a1b-ba06-3d1e2792a9c1",
    "category_id": "7f3d2a1b-4c5e-4689-a012-3456789abcde",
    "tags": [
      "কুরআনিক পরিভাষাকোষ",
      "বিজ্ঞানভিত্তিক অর্থ",
      "প্রচলিত অর্থ বনাম আধুনিক অর্থ",
      "৪:৮২ লজিক্যাল কনসিস্টেন্সি",
      "জ্বীন ও ইনসান",
      "মালাইকা ও শয়তান",
      "আলম এম."
    ],
    "author": {
      "id": "38aa28c8-3535-4a1b-ba06-3d1e2792a9c1",
      "name_bn": "আলম এম.",
      "name_en": "Alam M",
      "bio_bn": "কুরআনের শব্দ ও সংখ্যা গভীর চিন্তার আহ্বান জানায়। আমি সেই চিহ্নগুলো অনুসরণ করি। আমি আলম, পাঠ্যের কাছে নম্র, বিশ্লেষণে কঠোর। লিখি নিজের বোধ থেকে; চূড়ান্ত জ্ঞান একমাত্র আল্লাহর কাছে।",
      "bio_en": "The Quran’s words and numbers invite deep thought. I trace those traces. I'm Alam, humble before the text, rigorous in analysis. I write from my understanding; only ALLAH knows best.",
      "image_url": "https://res.cloudinary.com/coindyna/image/upload/i_am_alam.webp"
    },
    "category": {
      "id": "7f3d2a1b-4c5e-4689-a012-3456789abcde",
      "name_bn": "বিজ্ঞানভিত্তিক",
      "name_en": "Scientific",
      "slug": "scientific",
      "description_bn": "পবিত্র কুরআনের আয়াতভিত্তিক বৈজ্ঞানিক বিশ্লেষণ, ইনফরমেশন থিওরি ও মহাজাগতিক অপারেটিং সিস্টেম ফ্রেমওয়ার্ক।",
      "description_en": "Scientific verse analysis, information theory, and Cosmic Operating System frameworks of the Holy Quran.",
      "sort_order": 1,
      "is_restricted": false
    }
  },
  {
    "id": "551cb741-e3f6-4e5f-8356-8f94cd8944d2",
    "slug": "surah-fatihah-opening-protocol",
    "title_bn": "সূরা আল-ফাতিহা (১): মহাজাগতিক সিস্টেমের দ্য ওপেনিং প্রটোকল ও কমিউনিকেশন ফ্রেমওয়ার্ক",
    "title_en": "Surah Al-Fatihah (1): The Cosmic Opening Protocol & Systemic Communication Framework",
    "excerpt_bn": "সূরা আল-ফাতিহা মহাজাগতিক সিস্টেমের Root Directory Authentication, Attribute Signal Broadcast, Data-compassionate Declaration, Final Phase System Admin, Full Synchronization Protocol, Optimized Pathway Request ও Data-blessing Stream Allocation উপস্থাপন করে।",
    "excerpt_en": "Surah Al-Fatihah decodes the Master Opening Protocol: Root Directory Authentication, Attribute Signal Broadcast, Global Data-Compassion, Final Phase System Admin, and Optimized Pathway Routing.",
    "published": true,
    "published_at": "2026-08-31T22:25:00.000Z",
    "created_at": "2026-08-31T22:25:00.000Z",
    "updated_at": "2026-08-31T22:25:00.000Z",
    "author_id": "38aa28c8-3535-4a1b-ba06-3d1e2792a9c1",
    "category_id": "7f3d2a1b-4c5e-4689-a012-3456789abcde",
    "tags": [
      "সূরা আল-ফাতিহা",
      "বিজ্ঞানভিত্তিক",
      "কসমিক ওএস",
      "Root Directory",
      "The Opening Protocol",
      "৪:৮২ লজিক্যাল কনসিস্টেন্সি",
      "আলম এম."
    ],
    "author": {
      "id": "38aa28c8-3535-4a1b-ba06-3d1e2792a9c1",
      "name_bn": "আলম এম.",
      "name_en": "Alam M",
      "bio_bn": "কুরআনের শব্দ ও সংখ্যা গভীর চিন্তার আহ্বান জানায়। আমি সেই চিহ্নগুলো অনুসরণ করি। আমি আলম, পাঠ্যের কাছে নম্র, বিশ্লেষণে কঠোর। লিখি নিজের বোধ থেকে; চূড়ান্ত জ্ঞান একমাত্র আল্লাহর কাছে।",
      "bio_en": "The Quran’s words and numbers invite deep thought. I trace those traces. I'm Alam, humble before the text, rigorous in analysis. I write from my understanding; only ALLAH knows best.",
      "image_url": "https://res.cloudinary.com/coindyna/image/upload/i_am_alam.webp"
    },
    "category": {
      "id": "7f3d2a1b-4c5e-4689-a012-3456789abcde",
      "name_bn": "বিজ্ঞানভিত্তিক",
      "name_en": "Scientific",
      "slug": "scientific",
      "description_bn": "পবিত্র কুরআনের আয়াতভিত্তিক বৈজ্ঞানিক বিশ্লেষণ, ইনফরমেশন থিওরি ও মহাজাগতিক অপারেটিং সিস্টেম ফ্রেমওয়ার্ক।",
      "description_en": "Scientific verse analysis, information theory, and Cosmic Operating System frameworks of the Holy Quran.",
      "sort_order": 1,
      "is_restricted": false
    }
  },
  {
    "id": "008b2956-1260-4875-9141-406242463680",
    "slug": "literal-vs-expository-understanding",
    "title_bn": "বিজ্ঞানভিত্তিক কুরআনিক অনুবাদে শব্দের প্রয়োগ ও পরিমিতিবোধ: আক্ষরিক বনাম তাত্ত্বিক বোঝাপড়া",
    "title_en": "Word Application & Balance in Scientific Quranic Translation: Literal vs Expository Understanding",
    "excerpt_bn": "বিজ্ঞানভিত্তিক অনুবাদে অতিরিক্ত শব্দ প্রয়োগের ঝুঁকি, শব্দানুবাদ বনাম তাত্ত্বিক অনুবাদের পার্থক্য এবং ৪:৮২ ফিল্টারের অধীনে কঠোর আকিদাগত ও ভাষাগত ভারসাম্য রক্ষার মেথডোলজি।",
    "excerpt_en": "The risk of verbosity in scientific translations, literal vs expository translation paradigms, and safeguarding the 4:82 consistency filter with theological rigor.",
    "published": true,
    "published_at": "2026-09-03T00:30:00.000Z",
    "created_at": "2026-09-03T00:30:00.000Z",
    "updated_at": "2026-09-03T00:30:00.000Z",
    "author_id": "38aa28c8-3535-4a1b-ba06-3d1e2792a9c1",
    "category_id": "7f3d2a1b-4c5e-4689-a012-3456789abcde",
    "tags": [
      "বিজ্ঞানভিত্তিক",
      "কুরআন গবেষণা",
      "অনুবাদ তত্ত্ব",
      "৪:৮২ ফিল্টার",
      "আলম এম."
    ],
    "author": {
      "id": "38aa28c8-3535-4a1b-ba06-3d1e2792a9c1",
      "name_bn": "আলম এম.",
      "name_en": "Alam M",
      "bio_bn": "কুরআনের শব্দ ও সংখ্যা গভীর চিন্তার আহ্বান জানায়। আমি সেই চিহ্নগুলো অনুসরণ করি। আমি আলম, পাঠ্যের কাছে নম্র, বিশ্লেষণে কঠোর। লিখি নিজের বোধ থেকে; চূড়ান্ত জ্ঞান একমাত্র আল্লাহর কাছে।",
      "bio_en": "The Quran’s words and numbers invite deep thought. I trace those traces. I'm Alam, humble before the text, rigorous in analysis. I write from my understanding; only ALLAH knows best.",
      "image_url": "https://res.cloudinary.com/coindyna/image/upload/i_am_alam.webp"
    },
    "category": {
      "id": "7f3d2a1b-4c5e-4689-a012-3456789abcde",
      "name_bn": "বিজ্ঞানভিত্তিক",
      "name_en": "Scientific",
      "slug": "scientific",
      "description_bn": "পবিত্র কুরআনের আয়াতভিত্তিক বৈজ্ঞানিক বিশ্লেষণ, ইনফরমেশন থিওরি ও মহাজাগতিক অপারেটিং সিস্টেম ফ্রেমওয়ার্ক।",
      "description_en": "Scientific verse analysis, information theory, and Cosmic Operating System frameworks of the Holy Quran.",
      "sort_order": 1,
      "is_restricted": false
    }
  },
  {
    "id": "7b8c9d01-5e6f-4a8b-91c2-3d4e5f6a7b8c",
    "slug": "translation-is-not-merely-word-replacement-quranic-word-weight",
    "title_bn": "অনুবাদ যখন শুধু শব্দ বদল নয়: কুরআনের একটি শব্দের ওজন",
    "title_en": "Translation is Not Merely Word Replacement: The Weight of a Single Quranic Word",
    "excerpt_bn": "অনুবাদকে আমরা অনেক সময় এক ভাষার শব্দকে অন্য ভাষার শব্দ দিয়ে প্রতিস্থাপন ভাবি, কিন্তু কুরআনের শব্দ নির্বাচন, ব্যাকরণিক অবস্থান ও শব্দমূল অত্যন্ত সুনির্দিষ্ট। 'আকছার' বনাম 'কাছীর', 'হাসবুনাল্লাহ' বনাম 'হাসীব' এবং 'ন-যা-ল' মূলের বৈচিত্র্যের ওপর আলম এম.-এর বিশেষ ভাষাতাত্ত্বিক ও গবেষণামূলক প্রবন্ধ।",
    "excerpt_en": "Translation is often perceived as mere word substitution, yet Quranic lexical roots, grammatical syntactic roles, and context carry profound weight. An analytical research essay examining the roots N-Z-L, Akthar vs Kathir, and Hasbunallah vs Haseeb by Alam M.",
    "published": true,
    "published_at": "2026-09-30T17:25:00.000Z",
    "created_at": "2026-09-30T17:25:00.000Z",
    "updated_at": "2026-09-30T17:25:00.000Z",
    "author_id": "38aa28c8-3535-4a1b-ba06-3d1e2792a9c1",
    "category_id": "9397b0e6-f196-47a1-80bd-fdfc98f82015",
    "tags": [
      "কুরআনিক",
      "গবেষণা",
      "ভাষাতত্ত্ব",
      "অনুবাদ",
      "শব্দার্থ",
      "তাদাব্বুর",
      "আলম এম."
    ],
    "author": {
      "id": "38aa28c8-3535-4a1b-ba06-3d1e2792a9c1",
      "name_bn": "আলম এম.",
      "name_en": "Alam M",
      "bio_bn": "কুরআনের শব্দ ও সংখ্যা গভীর চিন্তার আহ্বান জানায়। আমি সেই চিহ্নগুলো অনুসরণ করি। আমি আলম, পাঠ্যের কাছে নম্র, বিশ্লেষণে কঠোর। লিখি নিজের বোধ থেকে; চূড়ান্ত জ্ঞান একমাত্র আল্লাহর কাছে।",
      "bio_en": "The Quran’s words and numbers invite deep thought. I trace those traces. I'm Alam, humble before the text, rigorous in analysis. I write from my understanding; only ALLAH knows best.",
      "image_url": "https://res.cloudinary.com/coindyna/image/upload/i_am_alam.webp"
    },
    "category": {
      "id": "9397b0e6-f196-47a1-80bd-fdfc98f82015",
      "name_bn": "কুরআনিক",
      "name_en": "quranic",
      "slug": "quranic",
      "description_bn": "সরাসরি কুরআনের আয়াত, তাদাব্বুর, ভাষাতত্ত্ব ও কেন্দ্রীয় বার্তা কেন্দ্রিক বিশ্লেষণমূলক সংকলন।",
      "description_en": "In-depth thematic and textual reflections drawn directly from the Quran.",
      "sort_order": 2,
      "is_restricted": false
    }
  },
  {
  "id": "8c9d0e12-7f8a-4b9c-92d3-4e5f6a7b8c9d",
  "slug": "rivers-of-paradise-khamr-and-sharab-quranic-metaphor-semantics",
  "title_bn": "জান্নাতের নহর, খামর ও শরাব: কুরআনের ভাষায় রূপক ও শব্দার্থের অনুসন্ধান",
  "title_en": "Rivers of Paradise, Khamr, and Sharab: Exploring Metaphor and Semantics in Quranic Language",
  "excerpt_bn": "কুরআনের জান্নাতের বর্ণনা, সূরা মুহাম্মদ ৪৭:১৫-এর ৪টি নহর (পানি, দুধ, খামর, মধু), এবং ‘মাছাল’, ‘খামর’, ‘শরাব’ ও ‘মাগফিরাত’ শব্দের মূলধাতুভিত্তিক গভীর ভাষাতাত্ত্বিক বিশ্লেষণ। আলম এম.-এর বিশেষ গবেষণামূলক নিবন্ধ।",
  "excerpt_en": "An analytical semantic study exploring the four rivers of Paradise in Surah Muhammad 47:15, distinguishing between Khamr and Sharab, and analyzing Mathal, N-H-R, and Maghfirah through Quran-by-Quran intertextuality by Alam M.",
  "published": true,
  "published_at": "2026-09-30T17:35:00.000Z",
  "created_at": "2026-09-30T17:35:00.000Z",
  "updated_at": "2026-09-30T17:35:00.000Z",
  "author_id": "38aa28c8-3535-4a1b-ba06-3d1e2792a9c1",
  "category_id": "9397b0e6-f196-47a1-80bd-fdfc98f82015",
  "tags": [
    "কুরআনিক",
    "গবেষণা",
    "জান্নাত",
    "খামর",
    "শরাব",
    "মাগফিরাত",
    "ভাষাতত্ত্ব",
    "শব্দার্থ",
    "আলম এম."
  ],
  "author": {
    "id": "38aa28c8-3535-4a1b-ba06-3d1e2792a9c1",
    "name_bn": "আলম এম.",
    "name_en": "Alam M",
    "bio_bn": "কুরআনের শব্দ ও সংখ্যা গভীর চিন্তার আহ্বান জানায়। আমি সেই চিহ্নগুলো অনুসরণ করি। আমি আলম, পাঠ্যের কাছে নম্র, বিশ্লেষণে কঠোর। লিখি নিজের বোধ থেকে; চূড়ান্ত জ্ঞান একমাত্র আল্লাহর কাছে।",
    "bio_en": "The Quran’s words and numbers invite deep thought. I trace those traces. I'm Alam, humble before the text, rigorous in analysis. I write from my understanding; only ALLAH knows best.",
    "image_url": "https://res.cloudinary.com/coindyna/image/upload/i_am_alam.webp"
  },
  "category": {
    "id": "9397b0e6-f196-47a1-80bd-fdfc98f82015",
    "name_bn": "কুরআনিক",
    "name_en": "quranic",
    "slug": "quranic",
    "description_bn": "সরাসরি কুরআনের আয়াত, তাদাব্বুর, ভাষাতত্ত্ব ও কেন্দ্রীয় বার্তা কেন্দ্রিক বিশ্লেষণমূলক সংকলন।",
    "description_en": "In-depth thematic and textual reflections drawn directly from the Quran.",
    "sort_order": 2,
    "is_restricted": false
  }
},
  {
    "id": "f1e2d3c4-b5a6-4789-9012-3456789abcde",
    "slug": "cosmic-executive-forces-divine-message-malak-malaika",
    "title_bn": "মহাজাগতিক নির্বাহী শক্তি ও ঐশ্বরিক বার্তা: কুরআনের আলোয় 'মালাক' ও 'মালাইকা'",
    "title_en": "Cosmic Executive Forces and Divine Message: 'Malak' and 'Malaika' in the Light of the Quran",
    "excerpt_bn": "'মালাক' ও 'মালাইকা' শব্দের প্রচলিত অনুবাদ 'ফেরেশতা' বা ডানাওয়ালা অদৃশ্য স্বর্গীয় জীব হলেও আরবী শব্দমূল (أ-ل-ك ও م-ل-ك) প্রমাণ করে এরা মহাবিশ্বের নির্বাহী চালিকাশক্তি ও ঐশ্বরিক বার্তাবাহক। সূরা ফাতির ৩৫:১, আল-বাকারা ২:৩৪ ও আন-নাহল ১৬:২-এর শব্দার্থতাত্ত্বিক ও তুলনামূলক গবেষণা।",
    "excerpt_en": "While 'Malak' and 'Malaika' are traditionally translated as 'angels' or winged ethereal beings, Arabic root etymology (A-L-K and M-L-K) reveals them as cosmic executive forces and messengers of universal order. An analytical semantic study of Surah Fatir 35:1, Al-Baqarah 2:34, and An-Nahl 16:2 by Alam M.",
    "published": true,
    "published_at": "2026-10-01T01:10:00.000Z",
    "created_at": "2026-10-01T01:10:00.000Z",
    "updated_at": "2026-10-01T01:10:00.000Z",
    "author_id": "38aa28c8-3535-4a1b-ba06-3d1e2792a9c1",
    "category_id": "9397b0e6-f196-47a1-80bd-fdfc98f82015",
    "category_ids": [
      "9397b0e6-f196-47a1-80bd-fdfc98f82015",
      "e5a19d08-41fb-489d-905e-88c9f52a71b2"
    ],
    "tags": [
      "কুরআনিক",
      "গবেষণা",
      "মালাক",
      "মালাইকা",
      "মহাজাগতিক শক্তি",
      "ভাষাতত্ত্ব",
      "শব্দার্থ",
      "তাদাব্বুর",
      "আলম এম."
    ],
    "author": {
      "id": "38aa28c8-3535-4a1b-ba06-3d1e2792a9c1",
      "name_bn": "আলম এম.",
      "name_en": "Alam M",
      "bio_bn": "কুরআনের শব্দ ও সংখ্যা গভীর চিন্তার আহ্বান জানায়। আমি সেই চিহ্নগুলো অনুসরণ করি। আমি আলম, পাঠ্যের কাছে নম্র, বিশ্লেষণে কঠোর। লিখি নিজের বোধ থেকে; চূড়ান্ত জ্ঞান একমাত্র আল্লাহর কাছে।",
      "bio_en": "The Quran’s words and numbers invite deep thought. I trace those traces. I'm Alam, humble before the text, rigorous in analysis. I write from my understanding; only ALLAH knows best.",
      "image_url": "https://res.cloudinary.com/coindyna/image/upload/i_am_alam.webp"
    },
    "category": {
      "id": "9397b0e6-f196-47a1-80bd-fdfc98f82015",
      "name_bn": "কুরআনিক",
      "name_en": "quranic",
      "slug": "quranic",
      "description_bn": "সরাসরি কুরআনের আয়াত, তাদাব্বুর, ভাষাতত্ত্ব ও কেন্দ্রীয় বার্তা কেন্দ্রিক বিশ্লেষণমূলক সংকলন।",
      "description_en": "In-depth thematic and textual reflections drawn directly from the Quran.",
      "sort_order": 2,
      "is_restricted": false
    },
    "categories": [
      {
        "id": "9397b0e6-f196-47a1-80bd-fdfc98f82015",
        "name_bn": "কুরআনিক",
        "name_en": "Quranic",
        "slug": "quranic"
      },
      {
        "id": "e5a19d08-41fb-489d-905e-88c9f52a71b2",
        "name_bn": "গবেষণা",
        "name_en": "Research",
        "slug": "research"
      }
    ]
  },
  {
    "id": "a1b2c3d4-e5f6-4789-8012-3456789abcde",
    "slug": "latent-desires-negativity-4-82-malaika-jinn-iblis-shaitan",
    "title_bn": "অন্তরালবর্তী প্রবৃত্তি ও নেতিবাচকতার রূপক: ৪:৮২ আয়াতের কষ্টিপাথরে 'মালাইকা', 'জ্বিন', 'ইবলিস' ও 'শয়তান'-এর পুনর্মূল্যায়ন",
    "title_en": "Latent Desires & Metaphors of Negativity: Re-evaluating 'Malaika', 'Jinn', 'Iblis', and 'Shaitan' Through the Prism of Verse 4:82",
    "excerpt_bn": "সূরা আন-নিসা ৪:৮২-এর অভ্যন্তরীণ অখণ্ডতার কষ্টিপাথরে 'মালাইকা', 'জ্বিন', 'ইবলিস' ও 'শয়তান'-এর গভীর ভাষাতাত্ত্বিক ও মনস্তাত্ত্বিক পুনর্মূল্যায়ন। 'মিন নার' (অস্থির আগুন) বনাম 'মিন ত্বীন' (স্থির মাটি) এবং সূরা আল-বাকারা ২:৩৪-এর নিখুঁত সমন্বিত ব্যাখ্যা। আলম এম.-এর বিশেষ গবেষণামূলক নিবন্ধ।",
    "excerpt_en": "A profound linguistic and psychological re-evaluation of 'Malaika', 'Jinn', 'Iblis', and 'Shaitan' under the consistency benchmark of Surah An-Nisa 4:82. Deconstructing 'Min Nar' (restless fire) vs 'Min Teen' (stable clay) and synthesizing Al-Baqarah 2:34 by Alam M.",
    "published": true,
    "published_at": "2026-10-01T01:20:00.000Z",
    "created_at": "2026-10-01T01:20:00.000Z",
    "updated_at": "2026-10-01T01:20:00.000Z",
    "author_id": "38aa28c8-3535-4a1b-ba06-3d1e2792a9c1",
    "category_id": "9397b0e6-f196-47a1-80bd-fdfc98f82015",
    "category_ids": [
      "9397b0e6-f196-47a1-80bd-fdfc98f82015",
      "e5a19d08-41fb-489d-905e-88c9f52a71b2"
    ],
    "tags": [
      "কুরআনিক",
      "গবেষণা",
      "৪:৮২ ফিল্টার",
      "মালাইকা",
      "জ্বিন",
      "ইবলিস",
      "শয়তান",
      "ভাষাতত্ত্ব",
      "মনস্তত্ত্ব",
      "আলম এম."
    ],
    "author": {
      "id": "38aa28c8-3535-4a1b-ba06-3d1e2792a9c1",
      "name_bn": "আলম এম.",
      "name_en": "Alam M",
      "bio_bn": "কুরআনের শব্দ ও সংখ্যা গভীর চিন্তার আহ্বান জানায়। আমি সেই চিহ্নগুলো অনুসরণ করি। আমি আলম, পাঠ্যের কাছে নম্র, বিশ্লেষণে কঠোর। লিখি নিজের বোধ থেকে; চূড়ান্ত জ্ঞান একমাত্র আল্লাহর কাছে।",
      "bio_en": "The Quran’s words and numbers invite deep thought. I trace those traces. I'm Alam, humble before the text, rigorous in analysis. I write from my understanding; only ALLAH knows best.",
      "image_url": "https://res.cloudinary.com/coindyna/image/upload/i_am_alam.webp"
    },
    "category": {
      "id": "9397b0e6-f196-47a1-80bd-fdfc98f82015",
      "name_bn": "কুরআনিক",
      "name_en": "quranic",
      "slug": "quranic",
      "description_bn": "সরাসরি কুরআনের আয়াত, তাদাব্বুর, ভাষাতত্ত্ব ও কেন্দ্রীয় বার্তা কেন্দ্রিক বিশ্লেষণমূলক সংকলন।",
      "description_en": "In-depth thematic and textual reflections drawn directly from the Quran.",
      "sort_order": 2,
      "is_restricted": false
    },
    "categories": [
      {
        "id": "9397b0e6-f196-47a1-80bd-fdfc98f82015",
        "name_bn": "কুরআনিক",
        "name_en": "Quranic",
        "slug": "quranic"
      },
      {
        "id": "e5a19d08-41fb-489d-905e-88c9f52a71b2",
        "name_bn": "গবেষণা",
        "name_en": "Research",
        "slug": "research"
      }
    ]
  },
  {
  "id": "b4c5d6e7-f8a9-4012-b345-6789abcdef01",
  "slug": "siyam-hajj-qurban-are-quranic-concepts-broader-than-conventional-rituals",
  "title_bn": "সিয়াম, হজ ও কুরবান: কুরআনের শব্দগুলো কি প্রচলিত অর্থের চেয়েও বিস্তৃত?",
  "title_en": "Siyam, Hajj, and Qurban: Are Quranic Concepts Broader Than Conventional Rituals?",
  "excerpt_bn": "সিয়াম, রমাদান, হজ, সাফা-মারওয়া, হাদি ও কুরবান—কুরআনের এই কেন্দ্রীয় পরিভাষাগুলো কি কেবল প্রথাবদ্ধ আচার, নাকি এর চেয়েও বিস্তৃত এক জীবনব্যবস্থা? আরবি শব্দমূল (ك-ت-ب, و-ق-ي, ح-ج-ج, ق-ر-ب) এবং আন্তঃআয়াত সম্পর্কের আলোকে একটি ভারসাম্যপূর্ণ ও বিকল্প পাঠ। আলম এম.-এর বিশ্লেষণ।",
  "excerpt_en": "Siyam, Ramadan, Hajj, Safa-Marwah, Hadi, and Qurban: Are these core Quranic terms merely traditional external rituals, or a comprehensive framework of consciousness, dialogue, and divine proximity? A balanced root-word and inter-textual analysis by Alam M.",
  "published": true,
  "published_at": "2026-10-01T02:20:00.000Z",
  "created_at": "2026-10-01T02:20:00.000Z",
  "updated_at": "2026-10-01T02:20:00.000Z",
  "author_id": "38aa28c8-3535-4a1b-ba06-3d1e2792a9c1",
  "category_id": "9397b0e6-f196-47a1-80bd-fdfc98f82015",
  "category_ids": [
    "9397b0e6-f196-47a1-80bd-fdfc98f82015",
    "e5a19d08-41fb-489d-905e-88c9f52a71b2"
  ],
  "tags": [
    "কুরআনিক",
    "গবেষণা",
    "সিয়াম",
    "রমাদান",
    "হজ",
    "কুরবান",
    "তাকওয়া",
    "শব্দমূল",
    "আলম এম."
  ],
  "author": {
    "id": "38aa28c8-3535-4a1b-ba06-3d1e2792a9c1",
    "name_bn": "আলম এম.",
    "name_en": "Alam M",
    "bio_bn": "কুরআনের শব্দ ও সংখ্যা গভীর চিন্তার আহ্বান জানায়। আমি সেই চিহ্নগুলো অনুসরণ করি। আমি আলম, পাঠ্যের কাছে নম্র, বিশ্লেষণে কঠোর। লিখি নিজের বোধ থেকে; চূড়ান্ত জ্ঞান একমাত্র আল্লাহর কাছে।",
    "bio_en": "The Quran’s words and numbers invite deep thought. I trace those traces. I'm Alam, humble before the text, rigorous in analysis. I write from my understanding; only ALLAH knows best.",
    "image_url": "https://res.cloudinary.com/coindyna/image/upload/i_am_alam.webp"
  },
  "category": {
    "id": "9397b0e6-f196-47a1-80bd-fdfc98f82015",
    "name_bn": "কুরআনিক",
    "name_en": "quranic",
    "slug": "quranic",
    "description_bn": "সরাসরি কুরআনের আয়াত, তাদাব্বুর, ভাষাতত্ত্ব ও কেন্দ্রীয় বার্তা কেন্দ্রিক বিশ্লেষণমূলক সংকলন।",
    "description_en": "In-depth thematic and textual reflections drawn directly from the Quran.",
    "sort_order": 2,
    "is_restricted": false
  },
  "categories": [
    {
      "id": "9397b0e6-f196-47a1-80bd-fdfc98f82015",
      "name_bn": "কুরআনিক",
      "name_en": "Quranic",
      "slug": "quranic"
    },
    {
      "id": "e5a19d08-41fb-489d-905e-88c9f52a71b2",
      "name_bn": "গবেষণা",
      "name_en": "Research",
      "slug": "research"
    }
  ]
},
  {
  "id": "c5d6e7f8-a9b0-4123-c456-789abcdef012",
  "slug": "bani-israil-is-it-merely-a-lineage-identity-in-the-quran",
  "title_bn": "বনী ইসরাইল: কুরআনে কি এটি শুধু একটি বংশপরিচয়?",
  "title_en": "Bani Isra'il: Is It Merely a Lineage Identity in the Quran?",
  "excerpt_bn": "কুরআনে 'বনী ইসরাইল' কি কেবল রক্তের সম্পর্কের একটি বংশপরিচয়, নাকি ঐশী দায়িত্ব ও নৈতিক অবস্থানের সমন্বিত রূপরেখা? সূরা আল-ইমরান ৩:৯৩, আল-ইসরা ১৭:২-৩, মারইয়াম ১৯:৫৮ ও আল-মায়েদা ৫:১২-এর শব্দমূল এবং বাস্তব ঐতিহাসিক প্রেক্ষাপটে একটি ভারসাম্যপূর্ণ বিশ্লেষণ। আলম এম.-এর নিবন্ধ।",
  "excerpt_en": "Is 'Bani Isra'il' in the Holy Quran purely a biological tribal lineage, or a multidimensional paradigm of divine covenant, ethical responsibility, and historical accountability? An in-depth linguistic and textual analysis across Surahs 3:93, 17:2-3, 19:58, and 5:12 by Alam M.",
  "published": true,
  "published_at": "2026-10-01T03:50:00.000Z",
  "created_at": "2026-10-01T03:50:00.000Z",
  "updated_at": "2026-10-01T03:50:00.000Z",
  "author_id": "38aa28c8-3535-4a1b-ba06-3d1e2792a9c1",
  "category_id": "9397b0e6-f196-47a1-80bd-fdfc98f82015",
  "category_ids": [
    "9397b0e6-f196-47a1-80bd-fdfc98f82015",
    "e5a19d08-41fb-489d-905e-88c9f52a71b2"
  ],
  "tags": [
    "কুরআনিক",
    "গবেষণা",
    "বনী ইসরাইল",
    "ইসরাইল",
    "বংশপরিচয়",
    "মীসাক",
    "কুরআনিক ভাষাতত্ত্ব",
    "আলম এম."
  ],
  "author": {
    "id": "38aa28c8-3535-4a1b-ba06-3d1e2792a9c1",
    "name_bn": "আলম এম.",
    "name_en": "Alam M",
    "bio_bn": "কুরআনের শব্দ ও সংখ্যা গভীর চিন্তার আহ্বান জানায়। আমি সেই চিহ্নগুলো অনুসরণ করি। আমি আলম, পাঠ্যের কাছে নম্র, বিশ্লেষণে কঠোর। লিখি নিজের বোধ থেকে; চূড়ান্ত জ্ঞান একমাত্র আল্লাহর কাছে।",
    "bio_en": "The Quran’s words and numbers invite deep thought. I trace those traces. I'm Alam, humble before the text, rigorous in analysis. I write from my understanding; only ALLAH knows best.",
    "image_url": "https://res.cloudinary.com/coindyna/image/upload/i_am_alam.webp"
  },
  "category": {
    "id": "9397b0e6-f196-47a1-80bd-fdfc98f82015",
    "name_bn": "কুরআনিক",
    "name_en": "quranic",
    "slug": "quranic",
    "description_bn": "সরাসরি কুরআনের আয়াত, তাদাব্বুর, ভাষাতত্ত্ব ও কেন্দ্রীয় বার্তা কেন্দ্রিক বিশ্লেষণমূলক সংকলন।",
    "description_en": "In-depth thematic and textual reflections drawn directly from the Quran.",
    "sort_order": 2,
    "is_restricted": false
  },
  "categories": [
    {
      "id": "9397b0e6-f196-47a1-80bd-fdfc98f82015",
      "name_bn": "কুরআনিক",
      "name_en": "Quranic",
      "slug": "quranic"
    },
    {
      "id": "e5a19d08-41fb-489d-905e-88c9f52a71b2",
      "name_bn": "গবেষণা",
      "name_en": "Research",
      "slug": "research"
    }
  ]
},
  {
  "id": "d6e7f8a9-b0c1-4234-d567-89abcdef0123",
  "slug": "rasul-ulil-amr-obedience-linguistic-analysis-surah-nisa-4-59",
  "title_bn": "রাসূল, উলিল-আমর এবং আনুগত্য: সূরা আন-নিসা ৪:৫৯-এর ভাষাগত পাঠ",
  "title_en": "Messenger, Ulil-Amr, and Obedience: A Linguistic Reading of Surah An-Nisa 4:59",
  "excerpt_bn": "সূরা আন-নিসা ৪:৫৯-এ 'আতীউল্লাহ', 'আতীউর রাসূল' ও 'উলিল-আমর'-এর ব্যাকরণিক গঠন, 'أَطِيعُوا' শব্দের অপুনরাবৃত্তি, 'أُولِي' বনাম 'أَوَّل' শব্দমূলের সংশোধন এবং বিরোধ মীমাংসায় কেন উলিল-আমরের অনুপস্থিতি? শব্দতাত্ত্বিক ও কাঠামোগত গভীর বিশ্লেষণ। আলম এম.-এর নিবন্ধ।",
  "excerpt_en": "A rigorous grammatical and linguistic deconstruction of Surah An-Nisa 4:59: analyzing the non-repetition of 'Atee'u' before 'Ulil-Amr', correcting the etymology of 'Uli' vs 'Awwal', and evaluating why disputes return solely to Allah and the Messenger by Alam M.",
  "published": true,
  "published_at": "2026-10-01T04:00:00.000Z",
  "created_at": "2026-10-01T04:00:00.000Z",
  "updated_at": "2026-10-01T04:00:00.000Z",
  "author_id": "38aa28c8-3535-4a1b-ba06-3d1e2792a9c1",
  "category_id": "9397b0e6-f196-47a1-80bd-fdfc98f82015",
  "category_ids": [
    "9397b0e6-f196-47a1-80bd-fdfc98f82015",
    "e5a19d08-41fb-489d-905e-88c9f52a71b2"
  ],
  "tags": [
    "কুরআনিক",
    "গবেষণা",
    "৪:৫৯",
    "সূরা আন-নিসা",
    "রাসূল",
    "উলিল-আমর",
    "আনুগত্য",
    "ভাষাতত্ত্ব",
    "আলম এম."
  ],
  "author": {
    "id": "38aa28c8-3535-4a1b-ba06-3d1e2792a9c1",
    "name_bn": "আলম এম.",
    "name_en": "Alam M",
    "bio_bn": "কুরআনের শব্দ ও সংখ্যা গভীর চিন্তার আহ্বান জানায়। আমি সেই চিহ্নগুলো অনুসরণ করি। আমি আলম, পাঠ্যের কাছে নম্র, বিশ্লেষণে কঠোর। লিখি নিজের বোধ থেকে; চূড়ান্ত জ্ঞান একমাত্র আল্লাহর কাছে।",
    "bio_en": "The Quran’s words and numbers invite deep thought. I trace those traces. I'm Alam, humble before the text, rigorous in analysis. I write from my understanding; only ALLAH knows best.",
    "image_url": "https://res.cloudinary.com/coindyna/image/upload/i_am_alam.webp"
  },
  "category": {
    "id": "9397b0e6-f196-47a1-80bd-fdfc98f82015",
    "name_bn": "কুরআনিক",
    "name_en": "quranic",
    "slug": "quranic",
    "description_bn": "সরাসরি কুরআনের আয়াত, তাদাব্বুর, ভাষাতত্ত্ব ও কেন্দ্রীয় বার্তা কেন্দ্রিক বিশ্লেষণমূলক সংকলন।",
    "description_en": "In-depth thematic and textual reflections drawn directly from the Quran.",
    "sort_order": 2,
    "is_restricted": false
  },
  "categories": [
    {
      "id": "9397b0e6-f196-47a1-80bd-fdfc98f82015",
      "name_bn": "কুরআনিক",
      "name_en": "Quranic",
      "slug": "quranic"
    },
    {
      "id": "e5a19d08-41fb-489d-905e-88c9f52a71b2",
      "name_bn": "গবেষণা",
      "name_en": "Research",
      "slug": "research"
    }
  ]
},
  {
  "id": "e7f8a9b0-c1d2-4345-e678-9abcdef01234",
  "slug": "quranic-words-in-quranic-light-zawj-hur-shirk-tathir-tasbih",
  "title_bn": "কুরআনের শব্দ কুরআনের আলোতেই: জাওজ, হূর, শির্ক, তাতহীর ও তাসবীহের ভাষাতাত্ত্বিক অনুসন্ধান",
  "title_en": "Understanding Quranic Words Through the Quran: A Linguistic Inquiry into Zawj, Hur, Shirk, Tathir, and Tasbih",
  "excerpt_bn": "কুরআনের অনুবাদে একটি শব্দের সরল বাংলা প্রতিশব্দ বসিয়ে দিলে কি তার মূল অর্থ উন্মোচিত হয়? জাওজ, হূর ও ঈন, শির্ক, তাতহীর এবং তাসবীহ—এই পাঁচটি মৌলিক পরিভাষার রুট, সরফ, নাহু ও আন্তঃআয়াতিক ব্যবহারের পুঙ্খানুপুঙ্খ গবেষণামূলক অনুসন্ধান। আলম এম.-এর নিবন্ধ।",
  "excerpt_en": "Does assigning a static single-word translation capture the profound dynamic depth of Quranic vocabulary? A rigorous linguistic exploration of five foundational Quranic terms: Zawj, Hur & 'Een, Shirk, Tathir, and Tasbih through root analysis, morphology, and inter-textual harmony by Alam M.",
  "published": true,
  "published_at": "2026-10-01T04:10:00.000Z",
  "created_at": "2026-10-01T04:10:00.000Z",
  "updated_at": "2026-10-01T04:10:00.000Z",
  "author_id": "38aa28c8-3535-4a1b-ba06-3d1e2792a9c1",
  "category_id": "9397b0e6-f196-47a1-80bd-fdfc98f82015",
  "category_ids": [
    "9397b0e6-f196-47a1-80bd-fdfc98f82015",
    "e5a19d08-41fb-489d-905e-88c9f52a71b2"
  ],
  "tags": [
    "কুরআনিক",
    "গবেষণা",
    "শব্দতত্ত্ব",
    "জাওজ",
    "হূর ও ঈন",
    "শির্ক",
    "তাতহীর",
    "তাসবীহ",
    "৪:৮২ ফিল্টার",
    "আলম এম."
  ],
  "author": {
    "id": "38aa28c8-3535-4a1b-ba06-3d1e2792a9c1",
    "name_bn": "আলম এম.",
    "name_en": "Alam M",
    "bio_bn": "কুরআনের শব্দ ও সংখ্যা গভীর চিন্তার আহ্বান জানায়। আমি সেই চিহ্নগুলো অনুসরণ করি। আমি আলম, পাঠ্যের কাছে নম্র, বিশ্লেষণে কঠোর। লিখি নিজের বোধ থেকে; চূড়ান্ত জ্ঞান একমাত্র আল্লাহর কাছে।",
    "bio_en": "The Quran’s words and numbers invite deep thought. I trace those traces. I'm Alam, humble before the text, rigorous in analysis. I write from my understanding; only ALLAH knows best.",
    "image_url": "https://res.cloudinary.com/coindyna/image/upload/i_am_alam.webp"
  },
  "category": {
    "id": "9397b0e6-f196-47a1-80bd-fdfc98f82015",
    "name_bn": "কুরআনিক",
    "name_en": "quranic",
    "slug": "quranic",
    "description_bn": "সরাসরি কুরআনের আয়াত, তাদাব্বুর, ভাষাতত্ত্ব ও কেন্দ্রীয় বার্তা কেন্দ্রিক বিশ্লেষণমূলক সংকলন।",
    "description_en": "In-depth thematic and textual reflections drawn directly from the Quran.",
    "sort_order": 2,
    "is_restricted": false
  },
  "categories": [
    {
      "id": "9397b0e6-f196-47a1-80bd-fdfc98f82015",
      "name_bn": "কুরআনিক",
      "name_en": "Quranic",
      "slug": "quranic"
    },
    {
      "id": "e5a19d08-41fb-489d-905e-88c9f52a71b2",
      "name_bn": "গবেষণা",
      "name_en": "Research",
      "slug": "research"
    }
  ]
},
  {
  "id": "b8d14f2e-76c9-4b35-829d-6490e1f728ba",
  "slug": "ilm-linguistic-and-conceptual-analysis-of-knowledge-in-the-quran",
  "title_bn": "ইলম: কুরআনে জ্ঞানের ভাষাতাত্ত্বিক ও ধারণাগত বিশ্লেষণ",
  "title_en": "Ilm: A Linguistic and Conceptual Analysis of Knowledge in the Quran",
  "excerpt_bn": "কুরআনে ‘ইলম’ এবং এর সংশ্লিষ্ট শব্দগুলো কীভাবে ব্যবহৃত হয়েছে? মূলধাতু ع ل م, সরফ, নাহু এবং কুরআনিক প্রসঙ্গের আলোকে ‘আলিমা’, ‘আল্লামা’, ‘আলিম’, ‘উলামা’ ও ‘আলীম’-এর পুঙ্খানুপুঙ্খ ভাষাতাত্ত্বিক ও ধারণাগত বিশ্লেষণ। আলম এম.-এর নিবন্ধ।",
  "excerpt_en": "How does the Quran itself employ the term 'Ilm' and its derivative forms? A rigorous linguistic and conceptual exploration of the root 'ayn-lam-mim, morphology, and contextual occurrences by Alam M.",
  "published": true,
  "published_at": "2026-10-01T17:35:00.000Z",
  "created_at": "2026-10-01T17:35:00.000Z",
  "updated_at": "2026-10-01T17:35:00.000Z",
  "author_id": "38aa28c8-3535-4a1b-ba06-3d1e2792a9c1",
  "category_id": "9397b0e6-f196-47a1-80bd-fdfc98f82015",
  "category_ids": [
    "9397b0e6-f196-47a1-80bd-fdfc98f82015",
    "e5a19d08-41fb-489d-905e-88c9f52a71b2"
  ],
  "tags": [
    "কুরআনিক",
    "গবেষণা",
    "ইলম",
    "শব্দতত্ত্ব",
    "উলামা",
    "জ্ঞানতত্ত্ব",
    "আলম এম."
  ],
  "author": {
    "id": "38aa28c8-3535-4a1b-ba06-3d1e2792a9c1",
    "name_bn": "আলম এম.",
    "name_en": "Alam M",
    "bio_bn": "কুরআনের শব্দ ও সংখ্যা গভীর চিন্তার আহ্বান জানায়। আমি সেই চিহ্নগুলো অনুসরণ করি। আমি আলম, পাঠ্যের কাছে নম্র, বিশ্লেষণে কঠোর। লিখি নিজের বোধ থেকে; চূড়ান্ত জ্ঞান একমাত্র আল্লাহর কাছে।",
    "bio_en": "The Quran’s words and numbers invite deep thought. I trace those traces. I'm Alam, humble before the text, rigorous in analysis. I write from my understanding; only ALLAH knows best.",
    "image_url": "https://res.cloudinary.com/coindyna/image/upload/i_am_alam.webp"
  },
  "category": {
    "id": "9397b0e6-f196-47a1-80bd-fdfc98f82015",
    "name_bn": "কুরআনিক",
    "name_en": "quranic",
    "slug": "quranic",
    "description_bn": "সরাসরি কুরআনের আয়াত, তাদাব্বুর, ভাষাতত্ত্ব ও কেন্দ্রীয় বার্তা কেন্দ্রিক বিশ্লেষণমূলক সংকলন।",
    "description_en": "In-depth thematic and textual reflections drawn directly from the Quran.",
    "sort_order": 2,
    "is_restricted": false
  },
  "categories": [
    {
      "id": "9397b0e6-f196-47a1-80bd-fdfc98f82015",
      "name_bn": "কুরআনিক",
      "name_en": "Quranic",
      "slug": "quranic"
    },
    {
      "id": "e5a19d08-41fb-489d-905e-88c9f52a71b2",
      "name_bn": "গবেষণা",
      "name_en": "Research",
      "slug": "research"
    }
  ]
}
];
