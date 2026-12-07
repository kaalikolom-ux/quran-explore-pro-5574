import type { LucideIcon } from "lucide-react";
import {
  Activity,
  BarChart3,
  BookOpen,
  Cloud,
  Database,
  Download,
  FileCode,
  FileImage,
  FileText,
  FolderTree,
  Gauge,
  Globe,
  Headphones,
  KeyRound,
  Languages,
  Layers,
  LayoutGrid,
  Mail,
  MessageSquare,
  Palette,
  PenTool,
  RefreshCw,
  Settings,
  Share2,
  Shield,
  ShieldCheck,
  Sliders,
  Sparkles,
  Tag,
  UserCheck,
  Users,
  Video,
} from "lucide-react";

export interface AdminNavItem {
  tab: string;
  label: string;
  subLabel?: string;
  icon: LucideIcon;
  keywords: string;
  matchTabs?: string[];
  badgeType?: "liveVisitors" | "unreadMessages" | "ai" | "edge";
}

export interface AdminNavCategory {
  id: string;
  title: string;
  shortTitle: string;
  icon: LucideIcon;
  items: AdminNavItem[];
}

export const ADMIN_NAV_CATEGORIES: AdminNavCategory[] = [
  {
    id: "overview",
    title: "ওভারভিউ ও মনিটরিং",
    shortTitle: "ওভারভিউ",
    icon: Gauge,
    items: [
      {
        tab: "dashboard",
        label: "ড্যাশবোর্ড হোম",
        subLabel: "Overview & Quick Draft",
        icon: LayoutGrid,
        keywords: "dashboard home overview স্বাগতম হোম ড্যাশবোর্ড quick draft",
      },
      {
        tab: "visitor-analytics",
        label: "লাইভ ভিজিটর ও অ্যানালিটিক্স",
        subLabel: "IP, Device & Browsing Time",
        icon: Activity,
        keywords: "analytics visitors live ip device browser সময় ভিজিটর অ্যানালিটিক্স",
        badgeType: "liveVisitors",
      },
      {
        tab: "cf-requests",
        label: "ক্লাউডফ্লেয়ার ট্র্যাফিক ও ওয়েব",
        subLabel: "Requests, Speed, Security, DNS",
        icon: Cloud,
        keywords: "cloudflare traffic requests visitors performance security cache origin dns ক্লাউডফ্লেয়ার",
        matchTabs: [
          "cloudflare-analytics",
          "cf-requests",
          "cf-visitors",
          "cf-performance",
          "cf-security",
          "cf-cache",
          "cf-origin",
          "cf-dns",
        ],
        badgeType: "edge",
      },
      {
        tab: "d1-status",
        label: "Cloudflare D1 ডেটাবেজ",
        subLabel: "SQLite Edge Tables & Mirror",
        icon: Database,
        keywords: "d1 sqlite database supabase mirror tables status ডেটাবেজ",
        matchTabs: ["d1-status", "supabase-status"],
      },
      {
        tab: "offline",
        label: "অফলাইন সিঙ্ক ও স্টোরেজ",
        subLabel: "IndexedDB & Local Cache",
        icon: RefreshCw,
        keywords: "offline sync updates cache storage অফলাইন সিঙ্ক আপডেট",
      },
    ],
  },
  {
    id: "quran",
    title: "কুরআন ডেটা ও পঠন",
    shortTitle: "কুরআন",
    icon: BookOpen,
    items: [
      {
        tab: "translations",
        label: "আয়াত ও অনুবাদ সম্পাদক",
        subLabel: "Word-by-Word, Lexicon & Ayah",
        icon: Languages,
        keywords: "quran ayah surah translation lexicon word meaning আয়াত অনুবাদ শব্দার্থ",
      },
      {
        tab: "surah-audio",
        label: "সুরার অডিও (আরবী)",
        subLabel: "114 Surahs Recitation Control",
        icon: Headphones,
        keywords: "surah audio qari alafasy recitation তেলাওয়াত অডিও সুরা",
      },
      {
        tab: "quran-export",
        label: "কুরআন PDF ও E-Book",
        subLabel: "Print & Digital Book Export",
        icon: BookOpen,
        keywords: "quran export pdf ebook বই পিডিএফ কুরআন এক্সপোর্ট",
      },
      {
        tab: "settings-reading",
        label: "ডিসপ্লে লেয়ার ও পঠন অনুমতি",
        subLabel: "Visitor Layers & Access Rules",
        icon: Layers,
        keywords: "reading layers permissions display hide show পঠন লেয়ার অনুমতি",
      },
    ],
  },
  {
    id: "publishing",
    title: "প্রবন্ধ ও প্রকাশনা",
    shortTitle: "প্রকাশনা",
    icon: FileText,
    items: [
      {
        tab: "articles",
        label: "সকল প্রবন্ধ ও নতুন পোস্ট",
        subLabel: "Write, Edit, Trash & Publish",
        icon: FileText,
        keywords: "articles posts write publish editor trash প্রবন্ধ পোস্ট নতুন লিখুন",
      },
      {
        tab: "categories",
        label: "বিষয়ভিত্তিক ক্যাটাগরি",
        subLabel: "Topics & Menu Grouping",
        icon: FolderTree,
        keywords: "categories topics বিষয় ক্যাটাগরি",
      },
      {
        tab: "tags",
        label: "ট্যাগসমূহ",
        subLabel: "Article Tag Taxonomy",
        icon: Tag,
        keywords: "tags ট্যাগ লেবেল",
      },
      {
        tab: "posts",
        label: "লেখক ও গবেষকবৃন্দ",
        subLabel: "Authors & Researcher Profiles",
        icon: PenTool,
        keywords: "authors researchers writers লেখক গবেষক প্রোফাইল",
      },
      {
        tab: "pages",
        label: "স্থির পেজসমূহ",
        subLabel: "Static Custom Pages",
        icon: FileCode,
        keywords: "pages static পেজ",
      },
      {
        tab: "articles-book-export",
        label: "আর্টিকেল বই ও PDF পাবলিশার",
        subLabel: "Compile Articles into Books",
        icon: BookOpen,
        keywords: "book publisher pdf articles export বই পিডিএফ",
      },
      {
        tab: "import",
        label: "পোস্ট ইমপোর্ট ও এক্সপোর্ট",
        subLabel: "WordPress / Blogger / JSON / CSV",
        icon: Download,
        keywords: "import export wordpress blogger json csv markdown ইমপোর্ট এক্সপোর্ট",
        matchTabs: ["import", "export"],
      },
    ],
  },
  {
    id: "studio",
    title: "AI ও মিডিয়া স্টুডিও",
    shortTitle: "AI স্টুডিও",
    icon: Sparkles,
    items: [
      {
        tab: "video-transcriber",
        label: "ভিডিও ট্রান্সক্রিপশন",
        subLabel: "YouTube / FB Timestamp Script",
        icon: Video,
        keywords: "video transcriber youtube facebook transcript ভিডিও ট্রান্সক্রিপশন",
        badgeType: "ai",
      },
      {
        tab: "image-to-text",
        label: "ইমেজ টু টেক্সট (OCR)",
        subLabel: "Bangla, Arabic & English OCR",
        icon: FileImage,
        keywords: "image ocr text extract scan ছবি টেক্সট",
      },
    ],
  },
  {
    id: "audience",
    title: "এসইও, ইউজার ও বার্তা",
    shortTitle: "ইউজার ও এসইও",
    icon: Users,
    items: [
      {
        tab: "seo-center",
        label: "এসইও ও সাইটম্যাপ সেন্টার",
        subLabel: "IndexNow, Sitemap & Audit",
        icon: Globe,
        keywords: "seo sitemap indexnow meta search audit এসইও সাইটম্যাপ",
      },
      {
        tab: "seo-gsc",
        label: "গুগল সার্চ কনসোল (GSC)",
        subLabel: "Search Clicks & Impressions",
        icon: BarChart3,
        keywords: "gsc google search console clicks impressions গুগল সার্চ কনসোল",
      },
      {
        tab: "messages",
        label: "মন্তব্য ও বার্তা",
        subLabel: "Contact Inbox & Feedback",
        icon: MessageSquare,
        keywords: "messages comments contact inbox feedback বার্তা মন্তব্য",
        badgeType: "unreadMessages",
      },
      {
        tab: "registered-users",
        label: "নিবন্ধিত অ্যাকাউন্ট",
        subLabel: "Sign-Ins & User Permissions",
        icon: UserCheck,
        keywords: "registered users accounts login members নিবন্ধিত ইউজার ব্যবহারকারী",
      },
      {
        tab: "roles",
        label: "ইউজার রোল ও পারমিশন",
        subLabel: "Admin Access Roles",
        icon: Shield,
        keywords: "roles permissions admin access রোল পারমিশন",
      },
      {
        tab: "subs",
        label: "নিউজলেটার গ্রাহক",
        subLabel: "Email Subscribers & Broadcast",
        icon: Mail,
        keywords: "subscribers newsletter email broadcast গ্রাহক নিউজলেটার",
      },
    ],
  },
  {
    id: "configuration",
    title: "অ্যাপিয়ারেন্স ও সেটিংস",
    shortTitle: "সেটিংস",
    icon: Settings,
    items: [
      {
        tab: "menu",
        label: "হেডার ও ফুটার মেনু",
        subLabel: "Navigation Menu Items",
        icon: Palette,
        keywords: "menu navigation header footer links মেনু নেভিগেশন",
      },
      {
        tab: "social",
        label: "ফুটার সোশ্যাল মিডিয়া লিংক",
        subLabel: "Facebook, YouTube, X, Telegram",
        icon: Share2,
        keywords: "social links footer facebook youtube instagram telegram github সোশ্যাল মিডিয়া লিংক",
      },
      {
        tab: "settings-general",
        label: "সাধারণ সেটিংস",
        subLabel: "Site Title, Tagline & Locale",
        icon: Sliders,
        keywords: "general settings site title language সাধারণ সেটিংস",
      },
      {
        tab: "settings-header-footer",
        label: "হেডার ও ফুটার টেক্সট",
        subLabel: "Footer Bio & Layout Text",
        icon: FileText,
        keywords: "header footer copyright bio হেডার ফুটার",
      },
      {
        tab: "settings-social",
        label: "সোশ্যাল শেয়ারিং সেটিংস",
        subLabel: "OG Images & Share Bars",
        icon: Share2,
        keywords: "social sharing og meta সোশ্যাল শেয়ার",
      },
      {
        tab: "settings-audio",
        label: "অডিও পারমিশন সেটিংস",
        subLabel: "Global Arabic Audio Master",
        icon: Headphones,
        keywords: "audio settings arabic recitation master অডিও সেটিংস",
      },
      {
        tab: "settings-offline",
        label: "ক্লাউডফ্লেয়ার ও রেডিস ক্যাশ",
        subLabel: "Redis, CDN Purge & Speed",
        icon: Cloud,
        keywords: "redis cloudflare cache purge speed ttl ক্যাশ রেডিস",
      },
      {
        tab: "settings-discussion",
        label: "মন্তব্য ও যোগাযোগ সেটিংস",
        subLabel: "Comments & Contact Rules",
        icon: MessageSquare,
        keywords: "discussion comments moderation মন্তব্য যোগাযোগ",
      },
      {
        tab: "turnstile",
        label: "টার্নস্টাইল বট সিকিউরিটি",
        subLabel: "Cloudflare Turnstile Keys",
        icon: ShieldCheck,
        keywords: "turnstile captcha security keys টার্নস্টাইল সিকিউরিটি",
      },
      {
        tab: "2fa-security",
        label: "২-ফ্যাক্টর নিরাপত্তা (2FA)",
        subLabel: "Google Authenticator & Backup",
        icon: KeyRound,
        keywords: "2fa two factor authenticator totp security ২-ফ্যাক্টর নিরাপত্তা",
      },
    ],
  },
];

export const ADMIN_TAB_TITLES: Record<string, string> = {
  dashboard: "এডমিন ড্যাশবোর্ড ওভারভিউ",
  "video-transcriber": "ভিডিও ট্রান্সক্রিপশন ও টাইমস্ট্যাম্প",
  "image-to-text": "ইমেজ টু টেক্সট (OCR)",
  "d1-status": "Cloudflare D1 SQLite ডেটাবেজ ও এজ স্ট্যাটাস",
  "supabase-status": "Cloudflare D1 SQLite ডেটাবেজ ও এজ স্ট্যাটাস",
  "visitor-analytics": "ভিজিটর ট্র্যাকিং ও অ্যানালিটিক্স",
  "cloudflare-analytics": "ক্লাউডফ্লেয়ার ট্র্যাফিক ও ওয়েব অ্যানালিটিক্স",
  "cf-requests": "ক্লাউডফ্লেয়ার: অনুরোধ ও ট্রাফিক (Requests)",
  "cf-visitors": "ক্লাউডফ্লেয়ার: ভিজিটর ও অবস্থান (Visitors)",
  "cf-performance": "ক্লাউডফ্লেয়ার: পারফরম্যান্স ও স্পিড (Performance)",
  "cf-security": "ক্লাউডফ্লেয়ার: নিরাপত্তা ও থ্রেট (Security)",
  "cf-cache": "ক্লাউডফ্লেয়ার: ক্যাশ ও ব্যান্ডউইথ (Cache)",
  "cf-origin": "ক্লাউডফ্লেয়ার: অরিজিন ও D1 ওয়ার্কার",
  "cf-dns": "ক্লাউডফ্লেয়ার: এনিকাস্ট ডিএনএস (DNS)",
  "seo-center": "এসইও ও সার্চ ইঞ্জিন সেন্টার",
  "seo-gsc": "গুগল সার্চ কনসোল (GSC) পারফরম্যান্স",
  articles: "সকল প্রবন্ধ ও পোস্ট ব্যবস্থাপনা",
  import: "পোস্ট ইমপোর্ট ও এক্সপোর্ট",
  export: "পোস্ট এক্সপোর্ট (WordPress / JSON / CSV)",
  translations: "কুরআন আয়াত ও অনুবাদ সম্পাদক",
  "surah-audio": "সুরার অডিও (আরবী তেলাওয়াত)",
  "quran-export": "কুরআন PDF ও E-Book এক্সপোর্টার",
  "articles-book-export": "আর্টিকেল বই ও PDF পাবলিশার",
  posts: "লেখক ও গবেষকবৃন্দ",
  categories: "বিষয়ভিত্তিক ক্যাটাগরি",
  tags: "ট্যাগসমূহ",
  pages: "স্থির পেজসমূহ",
  messages: "ব্যবহারকারীর বার্তা ও ফিডব্যাক",
  menu: "হেডার ও ফুটার মেনু কনফিগারেশন",
  social: "ফুটার সোশ্যাল মিডিয়া লিংক",
  "registered-users": "নিবন্ধিত অ্যাকাউন্ট ও লগইন তালিকা",
  roles: "অ্যাডমিন ও ইউজার রোল পারমিশন",
  subs: "নিউজলেটার গ্রাহক ও ব্রডকাস্ট",
  "settings-general": "সাধারণ সেটিংস (General)",
  "settings-header-footer": "হেডার ও ফুটার টেক্সট সেটিংস",
  "settings-social": "সোশ্যাল মিডিয়া ও শেয়ার সেটিংস",
  "settings-reading": "ডিসপ্লে লেয়ার ও পঠন অনুমতি",
  "settings-audio": "অডিও ও মিডিয়া পারমিশন",
  "settings-offline": "ক্লাউডফ্লেয়ার ও রেডিস ক্যাশ সেটিংস",
  "settings-discussion": "মন্তব্য ও যোগাযোগ সেটিংস",
  turnstile: "ক্লাউডফ্লেয়ার টার্নস্টাইল সিকিউরিটি",
  "2fa-security": "২-ফ্যাক্টর নিরাপত্তা (Google Authenticator)",
  offline: "অফলাইন ডেটা সিঙ্ক ও স্টোরেজ",
};

export function findCategoryForTab(tab: string): AdminNavCategory | undefined {
  return ADMIN_NAV_CATEGORIES.find((cat) =>
    cat.items.some((item) => item.tab === tab || item.matchTabs?.includes(tab)),
  );
}

export function isNavItemActive(item: AdminNavItem, activeTab: string): boolean {
  return item.tab === activeTab || Boolean(item.matchTabs?.includes(activeTab));
}
