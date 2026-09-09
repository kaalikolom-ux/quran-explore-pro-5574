import { createFileRoute, Link } from "@tanstack/react-router";
import React, { useState, useEffect } from "react";
import { 
  BookOpen, 
  FileText, 
  Copy, 
  Check, 
  ExternalLink, 
  Code2, 
  Eye, 
  GitBranch, 
  FolderGit2, 
  Lightbulb, 
  Layers, 
  Zap, 
  Smartphone, 
  Download, 
  Database, 
  Share2, 
  Terminal, 
  CheckCircle2, 
  ArrowRight,
  ShieldCheck,
  Globe,
  HardDrive,
  Server,
  Sparkles
} from "lucide-react";
import { usePrefs } from "@/lib/prefs";
import { toast } from "sonner";

export const Route = createFileRoute("/readme")({
  head: () => ({
    meta: [
      { title: "README.md — কুরআন অন্বেষা | Quran Explorer Documentation" },
      {
        name: "description",
        content:
          "কুরআন অন্বেষা রিপোজিটরির অফিসিয়াল README.md ডকুমেন্টেশন — বিজ্ঞানভিত্তিক গবেষণা, শব্দে শব্দে অর্থ, ৫-স্তরের ক্যাশিং আর্কিটেকচার ও পূর্ণাঙ্গ টেক স্ট্যাক রূপরেখা।",
      },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "https://wooniche.com/readme" },
      { property: "og:site_name", content: "কুরআন অন্বেষা — Quran Explorer" },
      { property: "og:title", content: "README.md — কুরআন অন্বেষা | Quran Explorer" },
      {
        property: "og:description",
        content:
          "GitHub README.md ফরম্যাটে কুরআন অন্বেষা প্ল্যাটফর্মের পূর্ণাঙ্গ রূপরেখা ও আর্কিটেকচার (বাংলা ও ইংরেজী)।",
      },
      { property: "og:image", content: "https://wooniche.com/og-image.jpg" },
      { property: "og:image:secure_url", content: "https://wooniche.com/og-image.jpg" },
      { property: "og:image:type", content: "image/jpeg" },
      { property: "og:image:width", content: "1200" },
      { property: "og:image:height", content: "630" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:image", content: "https://wooniche.com/og-image.jpg" },
    ],
    links: [
      { rel: "canonical", href: "https://wooniche.com/readme" }
    ],
  }),
  component: ReadmeMarkdownPage,
});

// RAW MARKDOWN STRINGS (BENGALI & ENGLISH)
const RAW_MD_BN = `# 📖 কুরআন অন্বেষা — Quran Explorer (\`wooniche.com\`)

<div align="center">

![Quran Explorer Banner](https://wooniche.com/favicon.ico)

**বিজ্ঞানভিত্তিক গবেষণা, শব্দে শব্দে অর্থ ও আধুনিক অনুবাদ প্ল্যাটফর্ম**  
*A Scientific Research, Word-by-Word Interlinear Meaning & Modern Digital Quranic Exploration Platform*

[![Live Website](https://img.shields.io/badge/Live-wooniche.com-2A6F97?style=for-the-badge&logo=cloudflare&logoColor=white)](https://wooniche.com)
[![GTmetrix Grade](https://img.shields.io/badge/GTmetrix-Grade%20A%20(100%25)-10B981?style=for-the-badge&logo=speedtest&logoColor=white)](https://wooniche.com)
[![Edge CDN](https://img.shields.io/badge/Cloudflare-Edge%20Workers-F38020?style=for-the-badge&logo=cloudflareworkers&logoColor=white)](https://workers.cloudflare.com)
[![Upstash Redis](https://img.shields.io/badge/Upstash-Serverless%20Redis-00E599?style=for-the-badge&logo=redis&logoColor=black)](https://upstash.com)
[![Supabase](https://img.shields.io/badge/Database-Supabase%20PostgreSQL-3ECF8E?style=for-the-badge&logo=supabase&logoColor=white)](https://supabase.com)
[![TypeScript](https://img.shields.io/badge/Language-TypeScript-3178C6?style=for-the-badge&logo=typescript&logoColor=white)](https://www.typescriptlang.org)

</div>

---

## 🌟 এক নজরে কুরআন অন্বেষা (Overview)

**কুরআন অন্বেষা (Quran Explorer)** হলো একটি আধুনিক, উচ্চগতির ও ফিচার-সমৃদ্ধ ডিজিটাল কুরআন গবেষণা প্ল্যাটফর্ম। আধুনিক বিজ্ঞান, ভাষাতাত্ত্বিক গবেষণা, মূল শব্দমূল (Arabic Roots), শব্দে শব্দে ইন্টারলিনিয়ার অর্থ এবং বিশুদ্ধ অডিও আবৃত্তির সমন্বয়ে এটি তৈরি করা হয়েছে। 

প্ল্যাটফর্মটি **Cloudflare Edge Workers, TanStack Start (Nitro SSR), Upstash Serverless Redis এবং Supabase PostgreSQL** আর্কিটেকচারে পরিচালিত, যা বিশ্বজুড়ে গড়ে **১৫–৩০ মিলিসেকেন্ডের** অবিশ্বাস্য লোডিং গতি নিশ্চিত করে।

---

## 🚀 প্রধান সুবিধাসমূহ ও ফিচার ম্যাট্রিক্স (Key Features & Facilities)

### ১. 📖 আধুনিক কুরআন স্টাডি ও রিডিং সিস্টেম (Quran Study Suite)
- **১১৪টি পূর্ণাঙ্গ সুরা ও ৬,২৩৬টি আয়াত**: মূল আরবি লিপি (উসমানি ফন্ট), উচ্চারণ (Transliteration), প্রচলিত বাংলা অনুবাদ (ইসলামিক ফাউন্ডেশন) এবং ইংরেজি অনুবাদ (Pickthall)।
- **শব্দে শব্দে অর্থ (Word-by-Word Interlinear)**: প্রতিটি স্বতন্ত্র শব্দের ব্যাকরণগত অবস্থান (Parts of Speech), শব্দমূল (Root Word) ও শব্দভিত্তিক অর্থ।
- **বিজ্ঞানভিত্তিক অন্তর্গত ভাবার্থ (Scientific Research Meanings)**: আধুনিক বৈজ্ঞানিক পর্যবেক্ষণ এবং ঐতিহাসিক প্রেক্ষাপটের আলোকে আয়াতসমূহের অন্তর্নিহিত বৈজ্ঞানিক সারমর্ম।
- **১৫টি স্বয়ংক্রিয় ডিসপ্লে লেয়ার সুইচ (Layered Reading Permissions)**:
  - আরবি টেক্সট, শব্দে শব্দে অর্থ, উচ্চারণ, বাংলা অনুবাদ, ইংরেজি অনুবাদ, ভাবার্থ বাংলা, ভাবার্থ ইংরেজি, আধুনিক বিজ্ঞানভিত্তিক বাংলা, আধুনিক ইংরেজি, লেক্সিকন, সায়েন্টিফিক লেক্সিকন, সুরার মেটাডাটা, সুরার বিজ্ঞানভিত্তিক অর্থ, লজিক্যাল কনসিস্টেন্সি ও অডিও প্লেব্যাক।
  - অ্যাডমিন নিজস্ব পড়ার ভিউ (Personal View) এবং সাধারণ ভিজিটরদের ডিসপ্লে ভিউ (Public View) পৃথকভাবে নিয়ন্ত্রণ করতে পারেন।
- **দ্বৈত অডিও প্লেয়ার ও সিঙ্কড হাইলাইটার (Audio Recitation)**:
  - মিশারি রশিদ আল-আফাসির বিশুদ্ধ আরবি তেলাওয়াত এবং ধারাবাহিক বাংলা ভাবার্থ পাঠ।
  - আয়াত-বাই-আয়াত অটো-স্ক্রোল ও রিয়েল-টাইম হাইলাইটিং।
  - প্রতিটি সুরার জন্য ১৮ KB প্রাক-রেন্ডার করা ডেটা প্যাকেজ (0ms ইনস্ট্যান্ট লোড)।

### ২. 📚 পূর্ণাঙ্গ আরবি শব্দকোষ ও লেক্সিকন ইঞ্জিন (\`/lexicon\`)
- **১৭০০+ কুরআনিক শব্দমূলের (Roots) ডিকশনারি**: কুরআনে ব্যবহৃত সকল মূল ধাতুর বর্ণানুক্রমিক তালিকা।
- **রূপতাত্ত্বিক ডেরিভেটিভস (Morphological Forms)**: প্রতিটি মূল থেকে গঠিত বিভিন্ন ক্রিয়াপদ, বিশেষ্য ও বিশিষ্ট রূপ।
- **আয়াত ক্রস-রেফারেন্স**: একটি শব্দমূল কুরআনের কোন কোন সুরা ও আয়াতে কতবার ব্যবহৃত হয়েছে তার বিস্তারিত চিত্র।
- **বিজ্ঞানভিত্তিক লেক্সিক্যাল বিশ্লেষণ**: আধুনিক গবেষণায় শব্দার্থের প্রাসঙ্গিকতা ও যৌক্তিক সামঞ্জস্য যাচাই।

### ৩. 🛡️ ওয়ার্ডপ্রেস-গ্রেড অ্যাডমিন ড্যাশবোর্ড (\`/admin\`)
সম্পূর্ণ ওয়ার্ডপ্রেস কন্ট্রোল প্যানেলের আদলে তৈরি একটি অ্যাডমিনিস্ট্রেটিভ স্যুট:
- **ড্যাশবোর্ড ওভারভিউ (Dashboard Overview)**: সুরা, আয়াত, অনুবাদ, আর্টিকেল, কমেন্ট, সাবস্ক্রাইবার ও সিস্টেম রিসোর্সের লাইভ ম্যাট্রিক্স।
- **হেডার ও ফুটার সেটিংস (Header & Footer Settings)**:
  - সাইট শিরোনাম ও ব্র্যান্ডিং ট্যাগলাইন ("শব্দে শব্দে কুরআন অন্বেষা") কাস্টমাইজেশন।
  - ফিক্সড / স্টিকি হেডার টগল সুইচ।
  - গ্লোবাল স্মার্ট সার্চ (⌘K) বাটন ও ভাষা পরিবর্তন (BN/EN) বাটন টগল।
  - জরুরি ঘোষণা বার (Top Announcement Bar) টেক্সট ও লিংক কনফিগারেশন।
  - ফুটার পরিচিতি টেক্সট, কপিরাইট নোটিশ, মেনু কলাম ও নিউজলেটার কলাম নিয়ন্ত্রণ।
  - **ফুটারের সর্ব বামের কলামে সোশ্যাল মিডিয়া আইকন প্রদর্শন সুইচ (\`showFooterSocialIcons\`)**।
- **সোশ্যাল মিডিয়া ও শেয়ার সেটিংস (Social Media Settings)**:
  - **পোস্টের নীচে সোশ্যাল শেয়ার সুবিধা (\`enablePostSharing\`)** গ্লোবাল টগল।
  - **ফুটারের সর্ব বামে সোশ্যাল মিডিয়া আইকন প্রদর্শন (\`showFooterSocial\`)** গ্লোবাল টগল।
  - ১০টি শীর্ষ প্ল্যাটফর্মের (Facebook, YouTube, X/Twitter, Telegram, WhatsApp, LinkedIn, GitHub, Instagram, Email, Website) প্রোফাইল লিংক রিপিটার, সক্রিয়/নিষ্ক্রিয় সুইচ ও লাইভ টেস্ট বাটন।
  - Supabase \`site_settings\` এবং \`social_links\` টেবিলের সাথে রিয়েল-টাইম সিঙ্ক্রোনাইজেশন।
- **ইন-লাইন অনুবাদ এডিটর (Inline Verse Editor)**:
  - যেকোনো আয়াতের প্রচলিত ও বিজ্ঞানভিত্তিক অনুবাদ পেজ থেকেই সরাসরি এডিট করার সুরক্ষিত মোডাল।
- **আর্টিকেল ও ব্লগ সিএমএস (Article CMS)**:
  - TipTap + ProseMirror ভিত্তিক শক্তিশালী রিচ টেক্সট ও মার্কডাউন এডিটর।
  - একক আর্টিকেল পেজে সরাসরি এডিটের জন্য কীবোর্ড শর্টকাট (\`Ctrl+E\`) ইন-লাইন মোডাল।
  - বহুভাষিক ট্যাগ, ক্যাটাগরি, কাস্টম স্লাগ ও কভার ইমেজ ম্যানেজমেন্ট।
- **লেখক ও গবেষকবৃন্দ (\`/authors\`)**:
  - গবেষকদের প্রোফাইল, বায়ো, ছবি ও নিজস্ব আর্টিকেলের আর্কাইভ।
- **টার্নস্টাইল সিকিউরিটি ও স্প্যাম ফিল্টার**:
  - ক্লাউডফ্লেয়ার টার্নস্টাইল ইন্টিগ্রেশন ও কমেন্ট অনুমোদন সিস্টেম।

### ৪. 📢 পোস্ট সোশ্যাল শেয়ারিং সিস্টেম (\`SocialShareBar\`)
- প্রতিটি ব্লগের নিচে দৃষ্টিনন্দন ও রেসপন্সিভ সোশ্যাল শেয়ার বার।
- **১-ক্লিক শেয়ার**: Facebook, X (Twitter), WhatsApp, Telegram, LinkedIn।
- **নেটিভ মোবাইল শেয়ার (Web Share API)**: মোবাইল ব্রাউজারে যেকোনো ইনস্টলড মেসেঞ্জারে শেয়ার।
- **ক্লিপবোর্ড কপি বাটন**: ১-ক্লিকে লিংক কপি, অ্যানিমেটেড টিকমার্ক ও Sonner টোস্ট ফিডব্যাক।
- অ্যাডমিন ড্যাশবোর্ড থেকে তাৎক্ষণিকভাবে চালু/বন্ধ করার সুবিধা।

### ৫. 🎨 ৪টি বিশেষায়িত রিডার থিম ও ভিজ্যুয়াল সুবিধা
- 🌙 **মিডনাইট ডার্ক (Midnight Dark)**: OLED ডিসপ্লের উপযোগী ডিপ ব্ল্যাক ও সায়ান অ্যাকসেন্ট।
- 📜 **মুসহাফ সেপিয়া (Mushaf Sepia)**: দীর্ঘ সময় আরামদায়ক পড়ার জন্য সোনালী পার্চমেন্ট টোন।
- 🌌 **নরম স্লেট (Soft Slate)**: মার্জিত আধুনিক স্লেট ও ব্লু টোন।
- ☀️ **স্বাভাবিক লাইট (Natural Light)**: পরিচ্ছন্ন হাই-কন্ট্রাস্ট ডে-লাইট রিডিং ভিউ।
- **স্মার্ট গ্লোবাল সার্চ (Ctrl + K / ⌘K)**: সুরা, আয়াত, আরবি মূল ও আর্টিকেলের মুহূর্তের মধ্যে ফাজি সার্চ।
- **দ্বিভাষিক ইন্টারফেস**: বাংলা ও ইংরেজি ভাষার মধ্যে তাৎক্ষণিক রূপান্তর।

---

## 🏎️ ৫-স্তরের ক্যাশিং ও পারফরম্যান্স আর্কিটেকচার (Multi-Tier Caching)

সাইটের সর্বোচ্চ গতি ও ডেটাবেজ অপ্টিমাইজেশনের জন্য একটি সমন্বিত ৫-স্তরের ক্যাশিং মডেল তৈরি করা হয়েছে:

\`\`\`mermaid
flowchart TD
    Client["📱 ভিজিটর ব্রাউজার (PWA Client)"] --> L1["⚡ স্তর ১: ব্রাউজার মেমোরি / React Query RAM (০-১ মি.সে.)"]
    L1 -->|"ক্যাশ মিস"| L2["💾 স্তর ২: লোকাল স্টোরেজ / IndexedDB অফলাইন ক্যাশ (~২ মি.সে.)"]
    L2 -->|"ক্যাশ মিস"| L3["🌐 স্তর ৩: ক্লাউডফ্লেয়ার এজ CDN / Edge Cache (~১৫ মি.সে.)"]
    L3 -->|"ক্যাশ মিস"| L4["🚀 স্তর ৪: আপস্ট্যাশ সার্ভারলেস রেডিস / In-Memory REST (~২৫ মি.সে.)"]
    L4 -->|"ক্যাশ মিস"| L5["🗄️ স্তর ৫: সুপাবেজ সেন্ট্রাল ডেটাবেজ / PostgreSQL DB (~২০০ মি.সে.)"]
\`\`\`

| ক্যাশিং লেয়ার | অবস্থান | লেটেন্সি (Latency) | প্রধান ভূমিকা |
| :--- | :--- | :--- | :--- |
| **১. ব্রাউজার মেমোরি** | ক্লায়েন্ট র‍্যাম (RAM) | **< ১ মি.সে.** | পেজে ক্লিক করার সাথে সাথে ০ms-এ ইনস্ট্যান্ট রেন্ডার। |
| **২. লোকাল IndexedDB** | ক্লায়েন্ট ডিস্ক | **~১ - ৩ মি.সে.** | সম্পূর্ণ অফলাইন ব্যবহার ও ১১৪ সুরার ইনস্ট্যান্ট ডেটা। |
| **৩. ক্লাউডফ্লেয়ার এজ CDN** | বিশ্বব্যাপী ৩০০+ ডেটাসেন্টার | **~১০ - ২০ মি.সে.** | স্ট্যাটিক ফাইল, JSON অ্যাসেট ও অডিও ক্যাশিং। |
| **৪. আপস্ট্যাশ রেডিস (REST)** | ক্লাউড ইন-মেমোরি | **~১৫ - ৩৫ মি.সে.** | ডেটাবেজ বাইপাস করে সেটিংস ও আয়াতের দ্রুত ডেলিভারি। |
| **৫. সুপাবেজ ডেটাবেজ** | সেন্ট্রাল পোস্টগ্রেস | **~১৫০ - ৩৫০ মি.সে.** | মূল ডেটাবেজ ট্রানজেকশন ও অ্যাডমিন আপডেট। |

> [!TIP]
> অ্যাডমিন ড্যাশবোর্ডে একটি **"লাইভ স্পিড বেঞ্চমার্ক টুল"** রয়েছে, যা এক ক্লিকে RAM, IndexedDB, Edge CDN, Redis ও Database-এর তুলনামূলক স্পিড ও লেটেন্সি গ্রাফ প্রদর্শন করে।

---

## 📱 অফলাইন ও অ্যান্ড্রয়েড অ্যাপ সাপোর্ট (PWA & APK)
- **প্রোগ্রেসিভ ওয়েব অ্যাপ (PWA)**: যেকোনো ডিভাইসে ব্রাউজার থেকে সরাসরি ইনস্টলযোগ্য।
- **অ্যান্ড্রয়েড নেটিভ APK (v3.0.1)**: সাইটের ফুটার এবং ডাউনলোড সেন্টার থেকে অ্যান্ড্রয়েড অ্যাপ ডাউনলোড সুবিধা।
- **অফলাইন মোড**: ইন্টারনেট সংযোগ বিচ্ছিন্ন থাকলেও পূর্বে লোড করা সুরা ও আয়াতসমূহ অনায়াসে পাঠযোগ্য।

---

## 🔒 ডেটাবেজ স্কিমা ও সিকিউরিটি মডেল (Supabase & RLS)

সবগুলো টেবিল কঠোর **Row-Level Security (RLS)** পলিসির আওতায় পরিচালিত:

\`\`\`sql
public.profiles                -- ব্যবহারকারী ও অ্যাডমিনের প্রোফাইল
public.user_roles              -- অ্যাডমিন ও ইউজার রোল কন্ট্রোল (app_role enum)
public.verse_translations      -- সুরা, আয়াত, ভাষা ও বিজ্ঞানভিত্তিক অনুবাদ ও নোট
public.articles                -- ব্লগ ও গবেষণা প্রবন্ধ (বহুভাষিক কন্টেন্ট)
public.comments                -- আর্টিকেল কমেন্ট ও অনুমোদন স্ট্যাটাস
public.bookmarks               -- ব্যবহারকারীর নিজস্ব সংরক্ষিত বুকমার্ক
public.newsletter_subscribers  -- নিউজলেটার সাবস্ক্রাইবার তালিকা
public.site_settings           -- সাইট কনফিগারেশন (JSONB কি-ভ্যালু, ক্যাশ, হেডার, ফুটার, সোশ্যাল)
public.social_links            -- সক্রিয় সোশ্যাল মিডিয়া প্রোফাইল লিংকসমূহ
public.quran_chapters          -- ১১৪ সুরার প্রামাণিক মেটাডাটা
public.quran_verses            -- ৬২৩৬ আয়াতের আরবি, উচ্চারণ ও অনুবাদ ডেটা
public.quran_words             -- শব্দভিত্তিক ব্যুৎপত্তি ও ডিকশনারি ডেটা
\`\`\`

---

## 🛠️ প্রযুক্তিগত স্ট্যাক (Technology Stack)

- **রানটাইম ও প্যাকেজ ম্যানেজার**: [Bun](https://bun.sh/) / Node.js
- **ফ্রন্টএন্ড ফ্রেমওয়ার্ক**: [React 19](https://react.dev/) + [Vite](https://vitejs.dev/)
- **রাউটিং ও এসএসআর**: [TanStack Start](https://tanstack.com/router) + Nitro SSR Engine
- **স্টেট ও কুয়েরি ম্যানেজমেন্ট**: [TanStack Query v5](https://tanstack.com/query)
- **স্টাইলিং ও ইউআই**: [Tailwind CSS](https://tailwindcss.com/) + [Radix UI](https://www.radix-ui.com/) + [Lucide Icons](https://lucide.dev/)
- **রিচ টেক্সট এডিটর**: [TipTap](https://tiptap.dev/) + ProseMirror
- **ইন-মেমোরি ক্যাশ**: [Upstash Redis](https://upstash.com/)
- **ডাটাবেজ ও অথেনটিকেশন**: [Supabase PostgreSQL](https://supabase.com/)
- **এজ হোস্টিং ও সিডিএন**: [Cloudflare Workers](https://workers.cloudflare.com/) (Dual Worker: Apex + WWW)
- **বট প্রতিরোধ ও সিকিউরিটি**: Cloudflare Turnstile CAPTCHA

---

## 💻 লোকাল ডেভেলপমেন্ট সেটআপ (Local Development)

\`\`\`bash
# ১. রিপোজিটরি ক্লোন করুন
git clone https://github.com/kaalikolom-ux/quran-explore-pro-5574.git
cd quran-explore-pro-5574

# ২. ডিপেন্ডেন্সি ইনস্টল করুন
bun install
# অথবা
npm install

# ৩. এনভায়রনমেন্ট ভ্যারিয়েবল সেটআপ করুন (.env)
cp .env.example .env
# VITE_SUPABASE_URL, VITE_SUPABASE_PUBLISHABLE_KEY ইত্যাদি পূরণ করুন

# ৪. ডেভেলপমেন্ট সার্ভার চালু করুন
bun run dev

# ৫. প্রোডাকশন বিল্ড তৈরি করুন
bun run build

# ৬. ক্লাউডফ্লেয়ার এজে ডেপ্লয় করুন
node ./scripts/deploy-cloudflare.mjs
\`\`\`

---

## 💾 ব্যাকআপ পলিসি (Automated Backups)

প্রকল্পটিতে স্বয়ংক্রিয় ইউনিফাইড ব্যাকআপ পাইপলাইন সংরক্ষিত:
- **Git Remote Branch**: \`cf-build-<buildNumber>-<day>-<date>_<time>\`
- **Git Bundle Archive (\`.bundle\`)**: সম্পূর্ণ গিট ইতিহাস ও কমিটসহ একক ফাইলে অফলাইন রিস্টোরযোগ্য ব্যাকআপ।
- **Source Code Zip (\`.zip\`)**: ডাটাবেজ স্কিমা, সিড ও সোর্স কোডের কম্প্রেসড স্ন্যাপশট।
- **রিস্টোর গাইড**: বিস্তারিত নির্দেশিকা দেখতে [README_RESTORE_GUIDE.md](file:///c:/Users/Alam%20M/quran-explore-pro-5574/backups/README_RESTORE_GUIDE.md) পড়ুন।

---

## 📄 লাইসেন্স ও ক্রেডিট (License & Credits)

- **ডেভেলপমেন্ট ও গবেষণা**: [Alam M (Upwork Profile)](https://www.upwork.com/freelancers/~01e6f18d96f1c7294f)
- **প্লাটফর্ম**: [https://wooniche.com](https://wooniche.com)
- **কপিরাইট**: © 2026 কুরআন অন্বেষা (Quran Explorer). সর্বস্বত্ব সংরক্ষিত।

---

<div align="center">
  <sub>Crafted with ❤️ for Quranic Researchers, Students & Seekers of Knowledge worldwide.</sub>
</div>
`;

const RAW_MD_EN = `# 📖 Quran Explorer — কুরআন অন্বেষা (\`wooniche.com\`)

<div align="center">

![Quran Explorer Banner](https://wooniche.com/favicon.ico)

**A Scientific Research, Word-by-Word Interlinear Meaning & Modern Digital Quranic Exploration Platform**  
*বিজ্ঞানভিত্তিক গবেষণা, শব্দে শব্দে অর্থ ও আধুনিক অনুবাদ প্ল্যাটফর্ম*

[![Live Website](https://img.shields.io/badge/Live-wooniche.com-2A6F97?style=for-the-badge&logo=cloudflare&logoColor=white)](https://wooniche.com)
[![GTmetrix Grade](https://img.shields.io/badge/GTmetrix-Grade%20A%20(100%25)-10B981?style=for-the-badge&logo=speedtest&logoColor=white)](https://wooniche.com)
[![Edge CDN](https://img.shields.io/badge/Cloudflare-Edge%20Workers-F38020?style=for-the-badge&logo=cloudflareworkers&logoColor=white)](https://workers.cloudflare.com)
[![Upstash Redis](https://img.shields.io/badge/Upstash-Serverless%20Redis-00E599?style=for-the-badge&logo=redis&logoColor=black)](https://upstash.com)
[![Supabase](https://img.shields.io/badge/Database-Supabase%20PostgreSQL-3ECF8E?style=for-the-badge&logo=supabase&logoColor=white)](https://supabase.com)
[![TypeScript](https://img.shields.io/badge/Language-TypeScript-3178C6?style=for-the-badge&logo=typescript&logoColor=white)](https://www.typescriptlang.org)

</div>

---

## 🌟 Platform Overview (এক নজরে কুরআন অন্বেষা)

**Quran Explorer (কুরআন অন্বেষা)** is an ultra-fast, modern, and comprehensive digital Quran research platform. It integrates contemporary scientific insights, Arabic root morphology, word-by-word interlinear translations, and synchronized audio recitations into a unified study experience.

Powered by a high-efficiency architecture spanning **Cloudflare Edge Workers, TanStack Start (Nitro SSR), Upstash Serverless Redis, and Supabase PostgreSQL**, it delivers an average global edge latency of **15–30 milliseconds**.

---

## 🚀 Key Features & Facilities Matrix (প্রধান সুবিধাসমূহ)

### 1. 📖 Modern Quran Study & Reading Suite (Quran Study Suite)
- **114 Complete Surahs & 6,236 Ayahs**: Authentic Arabic text (Uthmani calligraphy), Bengali/English transliteration, traditional translations (Islamic Foundation Bangladesh, Pickthall).
- **Word-by-Word Interlinear (শব্দে শব্দে অর্থ)**: Grammatical parts-of-speech, Arabic root verbs, and word-level meanings beneath every word.
- **Scientific Research Meanings (বিজ্ঞানভিত্তিক ভাবার্থ)**: Contextual interpretations grounded in empirical science, cosmology, astrophysics, and linguistics.
- **15 Layered Reading Permissions (১৫টি ডিসপ্লে লেয়ার)**:
  - Arabic Text, Word-by-word, Transliteration, Traditional Bengali, Traditional English, Scientific Bengali, Scientific English, Modern Bengali, Modern English, Lexicon, Scientific Lexicon, Surah Metadata, Logical Consistency, and Audio Recitation.
  - Granular control separating Personal Admin Views from Visitor Public Views.
- **Dual Audio Player & Synchronized Ayah Highlighter**:
  - Pure Arabic recitation by Mishary Rashid Alafasy alongside sequential Bengali voice translation.
  - Automatic ayah-by-ayah scrolling with real-time word highlighting.
  - Pre-rendered initial data package of only ~18 KB per surah (0ms instant page loads).

### 2. 📚 Complete Arabic Lexicon & Root Engine (\`/lexicon\`)
- **1700+ Quranic Root Words Dictionary**: Alphabetical catalog of all trilateral and quadrilateral roots used in the Holy Quran.
- **Morphological Derivations**: Grammatical breakdowns of verbs, nouns, and derived forms originating from each root.
- **Verse Cross-References**: Comprehensive frequency mapping showing where and how often each root appears across the entire Quran.
- **Scientific Lexical Context**: Harmonization of classic Arabic lexicon meanings with modern scientific terminology.

### 3. 🛡️ WordPress-Grade Administrative Suite (\`/admin\`)
A complete administrative cockpit inspired by the ease and power of WordPress:
- **Live Dashboard Overview**: Real-time counts for Surahs, Verses, Translations, Articles, Comments, Subscribers, and Edge Cache stats.
- **Header & Footer Settings**:
  - Site Title & Branding Tagline ("Word-by-Word Quran Explorer") customization.
  - Fixed / Sticky Header toggle.
  - Global Smart Search (⌘K) and Language Switcher (BN/EN) toggles.
  - Top Announcement Banner text & action link configuration.
  - Footer About narrative, Copyright notice, Menu column, and Newsletter subscription controls.
  - **Footer Leftmost Column Social Media Icons Switch (\`showFooterSocialIcons\`)**.
- **Social Media & Sharing Settings**:
  - Global toggle to **Enable Post Sharing (\`enablePostSharing\`)** on all article pages.
  - Global toggle to **Show Social Icons in Footer (\`showFooterSocial\`)**.
  - 10-Platform Profile Repeater (Facebook, YouTube, X/Twitter, Telegram, WhatsApp, LinkedIn, GitHub, Instagram, Email, Website) with active switches and live preview buttons.
  - Real-time synchronization with Supabase \`site_settings\` and \`social_links\` tables.
- **Inline Verse Editor (সুরক্ষিত মোডাল)**:
  - Edit traditional and scientific verse translations directly from public surah pages.
- **Rich Article & Research CMS**:
  - TipTap + ProseMirror rich text and markdown editor.
  - In-line article quick editor shortcut (\`Ctrl+E\`).
  - Multilingual tagging, categorizing, custom slugs, and cover image media management.
- **Authors & Scholars Directory (\`/authors\`)**:
  - Scholar biographies, photos, and published article archives.
- **Cloudflare Turnstile & Spam Defense**:
  - Automated bot protection and comment moderation workflow.

### 4. 📢 Post Social Sharing System (\`SocialShareBar\`)
- Elegant, responsive sharing bar positioned at the bottom of every article.
- **1-Click Share**: Facebook, X (Twitter), WhatsApp, Telegram, LinkedIn.
- **Native Mobile Web Share API**: Direct sharing to installed messengers on iOS and Android.
- **Copy Link Button**: 1-click URL copy with animated checkmark and Sonner toast notification.
- Admin switch to activate or deactivate sharing instantly.

### 5. 🎨 4 Specialized Reading Themes & Visual Utilities
- 🌙 **Midnight Dark**: True OLED deep black background with cyan accents.
- 📜 **Mushaf Sepia**: Warm golden parchment tones for effortless prolonged reading.
- 🌌 **Soft Slate**: Contemporary slate-blue theme for focused contemplation.
- ☀️ **Natural Light**: High-contrast, crystal-clear daylight reading view.
- **Smart Global Search (Ctrl + K / ⌘K)**: Instant fuzzy lookup across Surahs, Ayahs, and Articles.
- **Bilingual Interface**: Seamless switching between Bengali and English.

---

## 🏎️ 5-Tier Multi-Level Caching & Performance Architecture

A unified 5-tier caching hierarchy ensures zero database saturation and sub-second global responses:

\`\`\`mermaid
flowchart TD
    Client["📱 Visitor Browser (PWA Client)"] --> L1["⚡ Tier 1: Browser Memory / React Query RAM (< 1 ms)"]
    L1 -->|"Cache Miss"| L2["💾 Tier 2: Local Storage / IndexedDB Offline Cache (~2 ms)"]
    L2 -->|"Cache Miss"| L3["🌐 Tier 3: Cloudflare Edge CDN / Edge Cache (~15 ms)"]
    L3 -->|"Cache Miss"| L4["🚀 Tier 4: Upstash Serverless Redis / In-Memory REST (~25 ms)"]
    L4 -->|"Cache Miss"| L5["🗄️ Tier 5: Supabase Central Database / PostgreSQL DB (~200 ms)"]
\`\`\`

| Caching Tier | Location | Latency | Core Responsibility |
| :--- | :--- | :--- | :--- |
| **1. Browser Memory** | Client RAM | **< 1 ms** | Instantaneous zero-overhead rendering for previously visited pages. |
| **2. Local IndexedDB** | Client Disk | **~1 - 3 ms** | Complete offline resilience caching 114 surahs and core text. |
| **3. Cloudflare Edge CDN** | 300+ PoPs Worldwide | **~10 - 20 ms** | Static asset caching, pre-rendered JSON packages, and audio files. |
| **4. Upstash Redis (REST)** | Cloud In-Memory | **~15 - 35 ms** | Bypasses SQL database for site settings and frequently accessed data. |
| **5. Supabase PostgreSQL** | Central Database | **~150 - 350 ms** | Canonical database transactions, user auth, and administrative edits. |

> [!TIP]
> The admin dashboard includes a **"Live Speed Benchmark Tool"** that measures and graphs relative latency across RAM, IndexedDB, Edge CDN, Redis, and Database in real time.

---

## 📱 Offline & Android Native App Support (PWA & APK)
- **Progressive Web App (PWA)**: Installable directly from any mobile or desktop browser.
- **Android Native APK (v3.0.1)**: Direct one-click download from the website footer and download center.
- **Offline Resilience**: Cached surahs remain accessible even without an active internet connection.

---

## 🔒 Database Schema & Security Model (Supabase & RLS)

All database tables are governed by strict **Row-Level Security (RLS)** policies:

\`\`\`sql
public.profiles                -- User and admin account profiles
public.user_roles              -- Role-based access control (app_role enum)
public.verse_translations      -- Multi-language traditional & scientific translations
public.articles                -- Research papers, blog posts, and markdown articles
public.comments                -- User comments with moderation workflow
public.bookmarks               -- Personal saved verses for signed-in users
public.newsletter_subscribers  -- Verified newsletter email subscribers
public.site_settings           -- JSONB key-value configuration (header, footer, social, cache)
public.social_links            -- Active social media channels
public.quran_chapters          -- Authentic metadata for 114 chapters
public.quran_verses            -- Corpus of 6,236 verses (Arabic, phonetics, text)
public.quran_words             -- Morphological lexicon and root words database
\`\`\`

---

## 🛠️ Technology Stack

- **Runtime & Package Manager**: [Bun](https://bun.sh/) / Node.js
- **Frontend Framework**: [React 19](https://react.dev/) + [Vite](https://vitejs.dev/)
- **Routing & SSR**: [TanStack Start](https://tanstack.com/router) + Nitro SSR Engine
- **State & Cache**: [TanStack Query v5](https://tanstack.com/query) + IndexedDB Persister
- **Styling & UI**: [Tailwind CSS](https://tailwindcss.com/) + [Radix UI](https://www.radix-ui.com/) + [Lucide Icons](https://lucide.dev/)
- **Rich Text Editor**: [TipTap](https://tiptap.dev/) + ProseMirror
- **In-Memory Cache**: [Upstash Redis](https://upstash.com/)
- **Database & Auth**: [Supabase PostgreSQL](https://supabase.com/)
- **Edge CDN & Hosting**: [Cloudflare Workers](https://workers.cloudflare.com/) (Dual Worker: Apex + WWW)
- **Bot Defense & Security**: Cloudflare Turnstile CAPTCHA

---

## 💻 Local Development Setup

\`\`\`bash
# 1. Clone the repository
git clone https://github.com/kaalikolom-ux/quran-explore-pro-5574.git
cd quran-explore-pro-5574

# 2. Install dependencies
bun install
# or
npm install

# 3. Setup environment variables (.env)
cp .env.example .env
# Fill in VITE_SUPABASE_URL, VITE_SUPABASE_PUBLISHABLE_KEY, etc.

# 4. Start local development server
bun run dev

# 5. Build for production
bun run build

# 6. Deploy to Cloudflare Edge
node ./scripts/deploy-cloudflare.mjs
\`\`\`

---

## 💾 Automated Backup Policy

The project maintains an automated unified backup pipeline:
- **Git Remote Branch**: \`cf-build-<buildNumber>-<day>-<date>_<time>\`
- **Git Bundle Archive (\`.bundle\`)**: Offline standalone git archive with full history and all commits.
- **Source Code Zip (\`.zip\`)**: Compressed repository snapshot including schema, seeds, and source.
- **Restore Guide**: See [README_RESTORE_GUIDE.md](file:///c:/Users/Alam%20M/quran-explore-pro-5574/backups/README_RESTORE_GUIDE.md) for full instructions.

---

## 📄 License & Credits

- **Development & Research**: [Alam M (Upwork Profile)](https://www.upwork.com/freelancers/~01e6f18d96f1c7294f)
- **Platform**: [https://wooniche.com](https://wooniche.com)
- **Copyright**: © 2026 কুরআন অন্বেষা (Quran Explorer). All Rights Reserved.

---

<div align="center">
  <sub>Crafted with ❤️ for Quranic Researchers, Students & Seekers of Knowledge worldwide.</sub>
</div>
`;

function ReadmeMarkdownPage() {
  const { lang: siteLang } = usePrefs();
  const [docLang, setDocLang] = useState<"bn" | "en">(siteLang === "en" ? "en" : "bn");
  const [viewMode, setViewMode] = useState<"preview" | "raw">("preview");
  const [copiedRaw, setCopiedRaw] = useState(false);
  const [copiedSnippet, setCopiedSnippet] = useState<string | null>(null);

  useEffect(() => {
    setDocLang(siteLang === "en" ? "en" : "bn");
  }, [siteLang]);

  const activeRawMarkdown = docLang === "bn" ? RAW_MD_BN : RAW_MD_EN;

  const handleCopyRaw = () => {
    navigator.clipboard.writeText(activeRawMarkdown);
    setCopiedRaw(true);
    toast.success(docLang === "bn" ? "সম্পূর্ণ README ফাইল ক্লিপবোর্ডে কপি হয়েছে!" : "Full README file copied to clipboard!");
    setTimeout(() => setCopiedRaw(false), 2000);
  };

  const handleCopySnippet = (text: string, id: string) => {
    navigator.clipboard.writeText(text);
    setCopiedSnippet(id);
    toast.success(docLang === "bn" ? "কপি হয়েছে!" : "Copied!");
    setTimeout(() => setCopiedSnippet(null), 2000);
  };

  const isBn = docLang === "bn";

  return (
    <div className="mx-auto w-full max-w-5xl px-3 sm:px-6 py-6 sm:py-10 space-y-4">
      
      {/* গিটহাব রিপোজিটরি হেডার বার (GitHub Repo Path Bar) */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs sm:text-sm text-muted-foreground pb-2 border-b border-border/70">
        <div className="flex items-center gap-2 flex-wrap">
          <FolderGit2 className="size-4 text-primary shrink-0" />
          <a
            href="https://github.com/kaalikolom-ux"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:underline text-foreground font-medium"
          >
            kaalikolom-ux
          </a>
          <span>/</span>
          <a
            href="https://github.com/kaalikolom-ux/quran-explore-pro-5574"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:underline font-bold text-foreground"
          >
            quran-explore-pro-5574
          </a>
          <span className="hidden sm:inline text-muted-foreground/60">•</span>
          <div className="inline-flex items-center gap-1 text-[11px] font-mono px-2 py-0.5 rounded-full bg-muted text-muted-foreground">
            <GitBranch className="size-3" />
            <span>main</span>
          </div>
        </div>

        <div className="flex items-center gap-2 self-end sm:self-auto">
          <a
            href="https://github.com/kaalikolom-ux/quran-explore-pro-5574"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-border bg-card hover:bg-secondary text-xs font-semibold text-foreground transition-colors"
          >
            <Code2 className="size-3.5" />
            <span>GitHub-এ দেখুন</span>
            <ExternalLink className="size-3 text-muted-foreground" />
          </a>
        </div>
      </div>

      {/* গিটহাব স্টাইল ফাইল ভিউয়ার কন্টেইনার (GitHub File Box) */}
      <div className="rounded-xl border border-border/90 bg-card shadow-xs overflow-hidden">
        
        {/* গিটহাব ফাইল হেডার (GitHub Top File Bar) */}
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 px-4 py-2.5 bg-muted/50 dark:bg-[#161b22]/90 border-b border-border text-xs">
          
          {/* বাম পাশে: ফাইল নাম ও মেটাডাটা */}
          <div className="flex items-center gap-2.5">
            <div className="flex items-center gap-2 font-mono font-bold text-foreground">
              <FileText className="size-4 text-muted-foreground" />
              <span>README.md</span>
            </div>
            <span className="text-muted-foreground/40">•</span>
            <span className="text-muted-foreground text-[11px] font-mono">
              {isBn ? "২১০ লাইন (১৬৫ loc) · ২৩.৩ KB" : "210 lines (165 loc) · 23.3 KB"}
            </span>
          </div>

          {/* ডান পাশে: ভাষা সুইচ, প্রিভিউ/র মোড ও কপি বাটন */}
          <div className="flex items-center gap-2 w-full sm:w-auto justify-between sm:justify-end flex-wrap">
            
            {/* ভাষা সুইচ বাটনসমূহ (বাংলা / English) */}
            <div className="flex items-center rounded-lg border border-border bg-background p-0.5 text-[11px] font-semibold">
              <button
                type="button"
                onClick={() => setDocLang("bn")}
                className={`px-2.5 py-1 rounded-md transition-all cursor-pointer ${
                  docLang === "bn"
                    ? "bg-primary text-primary-foreground shadow-xs font-bold"
                    : "text-muted-foreground hover:text-foreground"
                }`}
              >
                🇧🇩 বাংলা
              </button>
              <button
                type="button"
                onClick={() => setDocLang("en")}
                className={`px-2.5 py-1 rounded-md transition-all cursor-pointer ${
                  docLang === "en"
                    ? "bg-primary text-primary-foreground shadow-xs font-bold"
                    : "text-muted-foreground hover:text-foreground"
                }`}
              >
                🇬🇧 English
              </button>
            </div>

            {/* প্রিভিউ / র (Raw) সুইচ */}
            <div className="flex items-center rounded-lg border border-border bg-background p-0.5 text-[11px] font-semibold">
              <button
                type="button"
                onClick={() => setViewMode("preview")}
                className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-md transition-all cursor-pointer ${
                  viewMode === "preview"
                    ? "bg-secondary text-foreground shadow-xs font-bold"
                    : "text-muted-foreground hover:text-foreground"
                }`}
              >
                <Eye className="size-3" />
                <span>Preview</span>
              </button>
              <button
                type="button"
                onClick={() => setViewMode("raw")}
                className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-md transition-all cursor-pointer ${
                  viewMode === "raw"
                    ? "bg-secondary text-foreground shadow-xs font-bold"
                    : "text-muted-foreground hover:text-foreground"
                }`}
              >
                <Code2 className="size-3" />
                <span>Raw</span>
              </button>
            </div>

            {/* র ফাইল কপি বাটন */}
            <button
              type="button"
              onClick={handleCopyRaw}
              title={isBn ? "সম্পূর্ণ ফাইল কপি করুন" : "Copy raw file"}
              className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg border border-border bg-background hover:bg-secondary text-foreground text-[11px] font-medium transition-colors cursor-pointer"
            >
              {copiedRaw ? <Check className="size-3 text-emerald-500" /> : <Copy className="size-3 text-muted-foreground" />}
              <span className="hidden md:inline">{copiedRaw ? (isBn ? "কপি হয়েছে" : "Copied!") : (isBn ? "কপি" : "Copy")}</span>
            </button>
          </div>
        </div>

        {/* ========================================================= */}
        {/* র মোড (RAW CODE VIEW) */}
        {/* ========================================================= */}
        {viewMode === "raw" ? (
          <div className="p-4 sm:p-6 bg-[#0d1117] text-[#c9d1d9] font-mono text-xs sm:text-[13px] leading-relaxed overflow-x-auto select-text">
            <div className="flex items-center justify-between pb-3 mb-3 border-b border-[#30363d] text-[11px] text-[#8b949e]">
              <span>Markdown Source Code ({isBn ? "বাংলা ভার্সন" : "English Version"})</span>
              <button
                type="button"
                onClick={handleCopyRaw}
                className="hover:text-white transition-colors cursor-pointer"
              >
                {copiedRaw ? "✓ Copied" : "Copy Raw Code"}
              </button>
            </div>
            <pre className="whitespace-pre-wrap font-mono">{activeRawMarkdown}</pre>
          </div>
        ) : (
          /* ========================================================= */
          /* প্রিভিউ মোড (GITHUB FLAVORED MARKDOWN RENDERED VIEW) */
          /* ========================================================= */
          <div className="p-5 sm:p-10 text-foreground bg-background space-y-8 leading-normal font-sans">
            
            {/* H1: কুরআন অন্বেষা — Quran Explorer */}
            <div className="border-b border-border/80 pb-3">
              <h1 className="text-2xl sm:text-3xl font-extrabold text-foreground tracking-tight flex items-center gap-2.5">
                <span>📖</span>
                <span>{isBn ? "কুরআন অন্বেষা — Quran Explorer" : "Quran Explorer — কুরআন অন্বেষা"}</span>
                <code className="text-sm font-mono font-normal bg-muted px-2 py-0.5 rounded text-primary">
                  wooniche.com
                </code>
              </h1>
            </div>

            {/* সেন্টার্ড লোগো ও ব্যাজ সেকশন */}
            <div className="text-center space-y-4 py-2">
              <div className="flex justify-center">
                <img
                  src="https://wooniche.com/favicon.ico"
                  alt="Quran Explorer Banner"
                  className="size-16 rounded-2xl shadow-sm border border-border"
                />
              </div>

              <div>
                <p className="text-base sm:text-lg font-bold text-foreground">
                  {isBn
                    ? "বিজ্ঞানভিত্তিক গবেষণা, শব্দে শব্দে অর্থ ও আধুনিক অনুবাদ প্ল্যাটফর্ম"
                    : "A Scientific Research, Word-by-Word Interlinear Meaning & Modern Digital Quranic Exploration Platform"}
                </p>
                <p className="text-xs sm:text-sm text-muted-foreground italic mt-0.5">
                  {isBn
                    ? "A Scientific Research, Word-by-Word Interlinear Meaning & Modern Digital Quranic Exploration Platform"
                    : "বিজ্ঞানভিত্তিক গবেষণা, শব্দে শব্দে অর্থ ও আধুনিক অনুবাদ প্ল্যাটফর্ম"}
                </p>
              </div>

              {/* ব্যাজ কালেকশন (Shields.io Badges) */}
              <div className="flex flex-wrap items-center justify-center gap-2 pt-2">
                <a href="https://wooniche.com" target="_blank" rel="noopener noreferrer">
                  <img src="https://img.shields.io/badge/Live-wooniche.com-2A6F97?style=for-the-badge&logo=cloudflare&logoColor=white" alt="Live Website" />
                </a>
                <a href="https://wooniche.com" target="_blank" rel="noopener noreferrer">
                  <img src="https://img.shields.io/badge/GTmetrix-Grade%20A%20(100%25)-10B981?style=for-the-badge&logo=speedtest&logoColor=white" alt="GTmetrix Grade" />
                </a>
                <a href="https://workers.cloudflare.com" target="_blank" rel="noopener noreferrer">
                  <img src="https://img.shields.io/badge/Cloudflare-Edge%20Workers-F38020?style=for-the-badge&logo=cloudflareworkers&logoColor=white" alt="Edge CDN" />
                </a>
                <a href="https://upstash.com" target="_blank" rel="noopener noreferrer">
                  <img src="https://img.shields.io/badge/Upstash-Serverless%20Redis-00E599?style=for-the-badge&logo=redis&logoColor=black" alt="Upstash Redis" />
                </a>
                <a href="https://supabase.com" target="_blank" rel="noopener noreferrer">
                  <img src="https://img.shields.io/badge/Database-Supabase%20PostgreSQL-3ECF8E?style=for-the-badge&logo=supabase&logoColor=white" alt="Supabase" />
                </a>
                <a href="https://www.typescriptlang.org" target="_blank" rel="noopener noreferrer">
                  <img src="https://img.shields.io/badge/Language-TypeScript-3178C6?style=for-the-badge&logo=typescript&logoColor=white" alt="TypeScript" />
                </a>
              </div>
            </div>

            <hr className="border-border/60" />

            {/* সেকশন: এক নজরে কুরআন অন্বেষা (Overview) */}
            <div className="space-y-3">
              <h2 className="text-xl sm:text-2xl font-bold tracking-tight text-foreground border-b border-border/80 pb-2">
                {isBn ? "🌟 এক নজরে কুরআন অন্বেষা (Overview)" : "🌟 Platform Overview"}
              </h2>
              <p className="text-sm sm:text-base leading-relaxed text-foreground/90">
                {isBn ? (
                  <>
                    <strong>কুরআন অন্বেষা (Quran Explorer)</strong> হলো একটি আধুনিক, উচ্চগতির ও ফিচার-সমৃদ্ধ ডিজিটাল কুরআন গবেষণা প্ল্যাটফর্ম। আধুনিক বিজ্ঞান, ভাষাতাত্ত্বিক গবেষণা, মূল শব্দমূল (Arabic Roots), শব্দে শব্দে ইন্টারলিনিয়ার অর্থ এবং বিশুদ্ধ অডিও আবৃত্তির সমন্বয়ে এটি তৈরি করা হয়েছে।
                  </>
                ) : (
                  <>
                    <strong>Quran Explorer (কুরআন অন্বেষা)</strong> is an ultra-fast, modern, and comprehensive digital Quran research platform. It integrates contemporary scientific insights, Arabic root morphology, word-by-word interlinear translations, and synchronized audio recitations into a unified study experience.
                  </>
                )}
              </p>
              <p className="text-sm sm:text-base leading-relaxed text-foreground/90">
                {isBn ? (
                  <>
                    প্ল্যাটফর্মটি <strong>Cloudflare Edge Workers, TanStack Start (Nitro SSR), Upstash Serverless Redis এবং Supabase PostgreSQL</strong> আর্কিটেকচারে পরিচালিত, যা বিশ্বজুড়ে গড়ে <strong>১৫–৩০ মিলিসেকেন্ডের</strong> অবিশ্বাস্য লোডিং গতি নিশ্চিত করে।
                  </>
                ) : (
                  <>
                    Powered by a high-efficiency architecture spanning <strong>Cloudflare Edge Workers, TanStack Start (Nitro SSR), Upstash Serverless Redis, and Supabase PostgreSQL</strong>, it delivers an average global edge latency of <strong>15–30 milliseconds</strong>.
                  </>
                )}
              </p>
            </div>

            <hr className="border-border/60" />

            {/* সেকশন: প্রধান সুবিধাসমূহ ও ফিচার ম্যাট্রিক্স */}
            <div className="space-y-6">
              <h2 className="text-xl sm:text-2xl font-bold tracking-tight text-foreground border-b border-border/80 pb-2">
                {isBn ? "🚀 প্রধান সুবিধাসমূহ ও ফিচার ম্যাট্রিক্স (Key Features & Facilities)" : "🚀 Key Features & Facilities Matrix"}
              </h2>

              {/* ১. কুরআন স্টাডি স্যুট */}
              <div className="space-y-2">
                <h3 className="text-base sm:text-lg font-bold text-foreground">
                  {isBn ? "১. 📖 আধুনিক কুরআন স্টাডি ও রিডিং সিস্টেম (Quran Study Suite)" : "1. 📖 Modern Quran Study & Reading Suite"}
                </h3>
                <ul className="list-disc pl-6 space-y-1.5 text-xs sm:text-sm text-foreground/90 leading-relaxed">
                  <li>
                    <strong>{isBn ? "১১৪টি পূর্ণাঙ্গ সুরা ও ৬,২৩৬টি আয়াত" : "114 Complete Surahs & 6,236 Ayahs"}</strong>: {isBn ? "মূল আরবি লিপি (উসমানি ফন্ট), উচ্চারণ (Transliteration), প্রচলিত বাংলা অনুবাদ (ইসলামিক ফাউন্ডেশন) এবং ইংরেজি অনুবাদ (Pickthall)।" : "Authentic Arabic text (Uthmani calligraphy), Bengali/English transliteration, traditional translations (Islamic Foundation Bangladesh, Pickthall)."}
                  </li>
                  <li>
                    <strong>{isBn ? "শব্দে শব্দে অর্থ (Word-by-Word Interlinear)" : "Word-by-Word Interlinear"}</strong>: {isBn ? "প্রতিটি স্বতন্ত্র শব্দের ব্যাকরণগত অবস্থান (Parts of Speech), শব্দমূল (Root Word) ও শব্দভিত্তিক অর্থ।" : "Grammatical parts-of-speech, Arabic root verbs, and word-level meanings beneath every word."}
                  </li>
                  <li>
                    <strong>{isBn ? "বিজ্ঞানভিত্তিক অন্তর্গত ভাবার্থ (Scientific Research Meanings)" : "Scientific Research Meanings"}</strong>: {isBn ? "আধুনিক বৈজ্ঞানিক পর্যবেক্ষণ এবং ঐতিহাসিক প্রেক্ষাপটের আলোকে আয়াতসমূহের অন্তর্নিহিত বৈজ্ঞানিক সারমর্ম।" : "Contextual interpretations grounded in empirical science, cosmology, astrophysics, and linguistics."}
                  </li>
                  <li>
                    <strong>{isBn ? "১৫টি স্বয়ংক্রিয় ডিসপ্লে লেয়ার সুইচ (Layered Reading Permissions)" : "15 Layered Reading Permissions"}</strong>:
                    <ul className="list-circle pl-6 space-y-1 mt-1 text-muted-foreground">
                      <li>{isBn ? "আরবি টেক্সট, শব্দে শব্দে অর্থ, উচ্চারণ, বাংলা অনুবাদ, ইংরেজি অনুবাদ, ভাবার্থ বাংলা, ভাবার্থ ইংরেজি, আধুনিক বিজ্ঞানভিত্তিক বাংলা, আধুনিক ইংরেজি, লেক্সিকন, সায়েন্টিফিক লেক্সিকন, সুরার মেটাডাটা, সুরার বিজ্ঞানভিত্তিক অর্থ, লজিক্যাল কনসিস্টেন্সি ও অডিও প্লেব্যাক।" : "Arabic Text, Word-by-word, Transliteration, Traditional Bengali, Traditional English, Scientific Bengali, Scientific English, Modern Bengali, Modern English, Lexicon, Scientific Lexicon, Surah Metadata, Logical Consistency, and Audio Recitation."}</li>
                      <li>{isBn ? "অ্যাডমিন নিজস্ব পড়ার ভিউ (Personal View) এবং সাধারণ ভিজিটরদের ডিসপ্লে ভিউ (Public View) পৃথকভাবে নিয়ন্ত্রণ করতে পারেন।" : "Granular control separating Personal Admin Views from Visitor Public Views."}</li>
                    </ul>
                  </li>
                  <li>
                    <strong>{isBn ? "দ্বৈত অডিও প্লেয়ার ও সিঙ্কড হাইলাইটার (Audio Recitation)" : "Dual Audio Player & Synchronized Ayah Highlighter"}</strong>:
                    <ul className="list-circle pl-6 space-y-1 mt-1 text-muted-foreground">
                      <li>{isBn ? "মিশারি রশিদ আল-আফাসির বিশুদ্ধ আরবি তেলাওয়াত এবং ধারাবাহিক বাংলা ভাবার্থ পাঠ।" : "Pure Arabic recitation by Mishary Rashid Alafasy alongside sequential Bengali voice translation."}</li>
                      <li>{isBn ? "আয়াত-বাই-আয়াত অটো-স্ক্রোল ও রিয়েল-টাইম হাইলাইটিং।" : "Automatic ayah-by-ayah scrolling with real-time word highlighting."}</li>
                      <li>{isBn ? "প্রতিটি সুরার জন্য ১৮ KB প্রাক-রেন্ডার করা ডেটা প্যাকেজ (0ms ইনস্ট্যান্ট লোড)।" : "Pre-rendered initial data package of only ~18 KB per surah (0ms instant page loads)."}</li>
                    </ul>
                  </li>
                </ul>
              </div>

              {/* ২. আরবি শব্দকোষ ও লেক্সিকন ইঞ্জিন */}
              <div className="space-y-2">
                <h3 className="text-base sm:text-lg font-bold text-foreground">
                  {isBn ? "২. 📚 পূর্ণাঙ্গ আরবি শব্দকোষ ও লেক্সিকন ইঞ্জিন (/lexicon)" : "2. 📚 Complete Arabic Lexicon & Root Engine (/lexicon)"}
                </h3>
                <ul className="list-disc pl-6 space-y-1.5 text-xs sm:text-sm text-foreground/90 leading-relaxed">
                  <li>
                    <strong>{isBn ? "১৭০০+ কুরআনিক শব্দমূলের (Roots) ডিকশনারি" : "1700+ Quranic Root Words Dictionary"}</strong>: {isBn ? "কুরআনে ব্যবহৃত সকল মূল ধাতুর বর্ণানুক্রমিক তালিকা।" : "Alphabetical catalog of all trilateral and quadrilateral roots used in the Holy Quran."}
                  </li>
                  <li>
                    <strong>{isBn ? "রূপতাত্ত্বিক ডেরিভেটিভস (Morphological Forms)" : "Morphological Derivations"}</strong>: {isBn ? "প্রতিটি মূল থেকে গঠিত বিভিন্ন ক্রিয়াপদ, বিশেষ্য ও বিশিষ্ট রূপ।" : "Grammatical breakdowns of verbs, nouns, and derived forms originating from each root."}
                  </li>
                  <li>
                    <strong>{isBn ? "আয়াত ক্রস-রেফারেন্স" : "Verse Cross-References"}</strong>: {isBn ? "একটি শব্দমূল কুরআনের কোন কোন সুরা ও আয়াতে কতবার ব্যবহৃত হয়েছে তার বিস্তারিত চিত্র।" : "Comprehensive frequency mapping showing where and how often each root appears across the entire Quran."}
                  </li>
                  <li>
                    <strong>{isBn ? "বিজ্ঞানভিত্তিক লেক্সিক্যাল বিশ্লেষণ" : "Scientific Lexical Context"}</strong>: {isBn ? "আধুনিক গবেষণায় শব্দার্থের প্রাসঙ্গিকতা ও যৌক্তিক সামঞ্জস্য যাচাই।" : "Harmonization of classic Arabic lexicon meanings with modern scientific terminology."}
                  </li>
                </ul>
              </div>

              {/* ৩. ওয়ার্ডপ্রেস-গ্রেড অ্যাডমিন ড্যাশবোর্ড */}
              <div className="space-y-2">
                <h3 className="text-base sm:text-lg font-bold text-foreground">
                  {isBn ? "৩. 🛡️ ওয়ার্ডপ্রেস-গ্রেড অ্যাডমিন ড্যাশবোর্ড (/admin)" : "3. 🛡️ WordPress-Grade Administrative Suite (/admin)"}
                </h3>
                <p className="text-xs sm:text-sm text-muted-foreground">
                  {isBn ? "সম্পূর্ণ ওয়ার্ডপ্রেস কন্ট্রোল প্যানেলের আদলে তৈরি একটি অ্যাডমিনিস্ট্রেটিভ স্যুট:" : "A complete administrative cockpit inspired by the ease and power of WordPress:"}
                </p>
                <ul className="list-disc pl-6 space-y-1.5 text-xs sm:text-sm text-foreground/90 leading-relaxed">
                  <li>
                    <strong>{isBn ? "ড্যাশবোর্ড ওভারভিউ (Dashboard Overview)" : "Live Dashboard Overview"}</strong>: {isBn ? "সুরা, আয়াত, অনুবাদ, আর্টিকেল, কমেন্ট, সাবস্ক্রাইবার ও সিস্টেম রিসোর্সের লাইভ ম্যাট্রিক্স।" : "Real-time counts for Surahs, Verses, Translations, Articles, Comments, Subscribers, and Edge Cache stats."}
                  </li>
                  <li>
                    <strong>{isBn ? "হেডার ও ফুটার সেটিংস (Header & Footer Settings)" : "Header & Footer Settings"}</strong>:
                    <ul className="list-circle pl-6 space-y-1 mt-1 text-muted-foreground">
                      <li>{isBn ? 'সাইট শিরোনাম ও ব্র্যান্ডিং ট্যাগলাইন ("শব্দে শব্দে কুরআন অন্বেষা") কাস্টমাইজেশন।' : 'Site Title & Branding Tagline ("Word-by-Word Quran Explorer") customization.'}</li>
                      <li>{isBn ? "ফিক্সড / স্টিকি হেডার টগল সুইচ।" : "Fixed / Sticky Header toggle."}</li>
                      <li>{isBn ? "গ্লোবাল স্মার্ট সার্চ (⌘K) বাটন ও ভাষা পরিবর্তন (BN/EN) বাটন টগল।" : "Global Smart Search (⌘K) and Language Switcher (BN/EN) toggles."}</li>
                      <li>{isBn ? "জরুরি ঘোষণা বার (Top Announcement Bar) টেক্সট ও লিংক কনফিগারেশন।" : "Top Announcement Banner text & action link configuration."}</li>
                      <li>{isBn ? "ফুটার পরিচিতি টেক্সট, কপিরাইট নোটিশ, মেনু কলাম ও নিউজলেটার কলাম নিয়ন্ত্রণ।" : "Footer About narrative, Copyright notice, Menu column, and Newsletter subscription controls."}</li>
                      <li><strong>{isBn ? "ফুটারের সর্ব বামের কলামে সোশ্যাল মিডিয়া আইকন প্রদর্শন সুইচ (showFooterSocialIcons)।" : "Footer Leftmost Column Social Media Icons Switch (showFooterSocialIcons)."}</strong></li>
                    </ul>
                  </li>
                  <li>
                    <strong>{isBn ? "সোশ্যাল মিডিয়া ও শেয়ার সেটিংস (Social Media Settings)" : "Social Media & Sharing Settings"}</strong>:
                    <ul className="list-circle pl-6 space-y-1 mt-1 text-muted-foreground">
                      <li><strong>{isBn ? "পোস্টের নীচে সোশ্যাল শেয়ার সুবিধা (enablePostSharing) গ্লোবাল টগল।" : "Global toggle to Enable Post Sharing (enablePostSharing) on all article pages."}</strong></li>
                      <li><strong>{isBn ? "ফুটারের সর্ব বামে সোশ্যাল মিডিয়া আইকন প্রদর্শন (showFooterSocial) গ্লোবাল টগল।" : "Global toggle to Show Social Icons in Footer (showFooterSocial)."}</strong></li>
                      <li>{isBn ? "১০টি শীর্ষ প্ল্যাটফর্মের (Facebook, YouTube, X/Twitter, Telegram, WhatsApp, LinkedIn, GitHub, Instagram, Email, Website) প্রোফাইল লিংক রিপিটার, সক্রিয়/নিষ্ক্রিয় সুইচ ও লাইভ টেস্ট বাটন।" : "10-Platform Profile Repeater (Facebook, YouTube, X/Twitter, Telegram, WhatsApp, LinkedIn, GitHub, Instagram, Email, Website) with active switches and live preview buttons."}</li>
                      <li>{isBn ? "Supabase site_settings এবং social_links টেবিলের সাথে রিয়েল-টাইম সিঙ্ক্রোনাইজেশন।" : "Real-time synchronization with Supabase site_settings and social_links tables."}</li>
                    </ul>
                  </li>
                  <li>
                    <strong>{isBn ? "ইন-লাইন অনুবাদ এডিটর (Inline Verse Editor)" : "Inline Verse Editor"}</strong>: {isBn ? "যেকোনো আয়াতের প্রচলিত ও বিজ্ঞানভিত্তিক অনুবাদ পেজ থেকেই সরাসরি এডিট করার সুরক্ষিত মোডাল।" : "Edit traditional and scientific verse translations directly from public surah pages."}
                  </li>
                  <li>
                    <strong>{isBn ? "আর্টিকেল ও ব্লগ সিএমএস (Article CMS)" : "Rich Article & Research CMS"}</strong>: {isBn ? "TipTap + ProseMirror ভিত্তিক শক্তিশালী রিচ টেক্সট ও মার্কডাউন এডিটর, Ctrl+E ইন-লাইন মোডাল, বহুভাষিক ট্যাগ ও ক্যাটাগরি।" : "TipTap + ProseMirror rich text and markdown editor, in-line article shortcut (Ctrl+E), multilingual tagging and categorization."}
                  </li>
                  <li>
                    <strong>{isBn ? "লেখক ও গবেষকবৃন্দ (/authors)" : "Authors & Scholars Directory (/authors)"}</strong>: {isBn ? "গবেষকদের প্রোফাইল, বায়ো, ছবি ও নিজস্ব আর্টিকেলের আর্কাইভ।" : "Scholar biographies, photos, and published article archives."}
                  </li>
                  <li>
                    <strong>{isBn ? "টার্নস্টাইল সিকিউরিটি ও স্প্যাম ফিল্টার" : "Cloudflare Turnstile & Spam Defense"}</strong>: {isBn ? "ক্লাউডফ্লেয়ার টার্নস্টাইল ইন্টিগ্রেশন ও কমেন্ট অনুমোদন সিস্টেম।" : "Automated bot protection and comment moderation workflow."}
                  </li>
                </ul>
              </div>

              {/* ৪. পোস্ট সোশ্যাল শেয়ারিং সিস্টেম */}
              <div className="space-y-2">
                <h3 className="text-base sm:text-lg font-bold text-foreground">
                  {isBn ? "৪. 📢 পোস্ট সোশ্যাল শেয়ারিং সিস্টেম (SocialShareBar)" : "4. 📢 Post Social Sharing System (SocialShareBar)"}
                </h3>
                <ul className="list-disc pl-6 space-y-1.5 text-xs sm:text-sm text-foreground/90 leading-relaxed">
                  <li>{isBn ? "প্রতিটি ব্লগের নিচে দৃষ্টিনন্দন ও রেসপন্সিভ সোশ্যাল শেয়ার বার।" : "Elegant, responsive sharing bar positioned at the bottom of every article."}</li>
                  <li><strong>{isBn ? "১-ক্লিক শেয়ার" : "1-Click Share"}</strong>: Facebook, X (Twitter), WhatsApp, Telegram, LinkedIn।</li>
                  <li><strong>{isBn ? "নেটিভ মোবাইল শেয়ার (Web Share API)" : "Native Mobile Web Share API"}</strong>: {isBn ? "মোবাইল ব্রাউজারে যেকোনো ইনস্টলড মেসেঞ্জারে শেয়ার।" : "Direct sharing to installed messengers on iOS and Android."}</li>
                  <li><strong>{isBn ? "ক্লিপবোর্ড কপি বাটন" : "Copy Link Button"}</strong>: {isBn ? "১-ক্লিকে লিংক কপি, অ্যানিমেটেড টিকমার্ক ও Sonner টোস্ট ফিডব্যাক।" : "1-click URL copy with animated checkmark and Sonner toast notification."}</li>
                  <li>{isBn ? "অ্যাডমিন ড্যাশবোর্ড থেকে তাৎক্ষণিকভাবে চালু/বন্ধ করার সুবিধা।" : "Admin switch to activate or deactivate sharing instantly."}</li>
                </ul>
              </div>

              {/* ৫. ৪টি বিশেষায়িত রিডার থিম */}
              <div className="space-y-2">
                <h3 className="text-base sm:text-lg font-bold text-foreground">
                  {isBn ? "৫. 🎨 ৪টি বিশেষায়িত রিডার থিম ও ভিজ্যুয়াল সুবিধা" : "5. 🎨 4 Specialized Reading Themes & Visual Utilities"}
                </h3>
                <ul className="list-disc pl-6 space-y-1.5 text-xs sm:text-sm text-foreground/90 leading-relaxed">
                  <li>🌙 <strong>{isBn ? "মিডনাইট ডার্ক (Midnight Dark)" : "Midnight Dark"}</strong>: {isBn ? "OLED ডিসপ্লের উপযোগী ডিপ ব্ল্যাক ও সায়ান অ্যাকসেন্ট।" : "True OLED deep black background with cyan accents."}</li>
                  <li>📜 <strong>{isBn ? "মুসহাফ সেপিয়া (Mushaf Sepia)" : "Mushaf Sepia"}</strong>: {isBn ? "দীর্ঘ সময় আরামদায়ক পড়ার জন্য সোনালী পার্চমেন্ট টোন।" : "Warm golden parchment tones for effortless prolonged reading."}</li>
                  <li>🌌 <strong>{isBn ? "নরম স্লেট (Soft Slate)" : "Soft Slate"}</strong>: {isBn ? "মার্জিত আধুনিক স্লেট ও ব্লু টোন।" : "Contemporary slate-blue theme for focused contemplation."}</li>
                  <li>☀️ <strong>{isBn ? "স্বাভাবিক লাইট (Natural Light)" : "Natural Light"}</strong>: {isBn ? "পরিচ্ছন্ন হাই-কন্ট্রাস্ট ডে-লাইট রিডিং ভিউ।" : "High-contrast, crystal-clear daylight reading view."}</li>
                  <li><strong>{isBn ? "স্মার্ট গ্লোবাল সার্চ (Ctrl + K / ⌘K)" : "Smart Global Search (Ctrl + K / ⌘K)"}</strong>: {isBn ? "সুরা, আয়াত, আরবি মূল ও আর্টিকেলের মুহূর্তের মধ্যে ফাজি সার্চ।" : "Instant fuzzy lookup across Surahs, Ayahs, and Articles."}</li>
                  <li><strong>{isBn ? "দ্বিভাষিক ইন্টারফেস" : "Bilingual Interface"}</strong>: {isBn ? "বাংলা ও ইংরেজি ভাষার মধ্যে তাৎক্ষণিক রূপান্তর।" : "Seamless switching between Bengali and English."}</li>
                </ul>
              </div>
            </div>

            <hr className="border-border/60" />

            {/* সেকশন: ৫-স্তরের ক্যাশিং ও পারফরম্যান্স আর্কিটেকচার */}
            <div className="space-y-4">
              <h2 className="text-xl sm:text-2xl font-bold tracking-tight text-foreground border-b border-border/80 pb-2">
                {isBn ? "🏎️ ৫-স্তরের ক্যাশিং ও পারফরম্যান্স আর্কিটেকচার (Multi-Tier Caching)" : "🏎️ 5-Tier Multi-Level Caching & Performance Architecture"}
              </h2>
              <p className="text-sm text-foreground/90">
                {isBn ? "সাইটের সর্বোচ্চ গতি ও ডেটাবেজ অপ্টিমাইজেশনের জন্য একটি সমন্বিত ৫-স্তরের ক্যাশিং মডেল তৈরি করা হয়েছে:" : "A unified 5-tier caching hierarchy ensures zero database saturation and sub-second global responses:"}
              </p>

              {/* গিটহাব স্টাইল Mermaid ফ্লোচার্ট ভিউ */}
              <div className="rounded-lg border border-border bg-[#f6f8fa] dark:bg-[#161b22] p-4 sm:p-6 overflow-x-auto space-y-3 font-mono text-xs">
                <div className="text-[11px] font-bold text-muted-foreground uppercase tracking-wider mb-2 flex items-center justify-between border-b border-border/70 pb-2">
                  <span>Mermaid Architecture Flowchart</span>
                  <span className="text-emerald-600 dark:text-emerald-400 font-semibold">5 Tiers Active</span>
                </div>

                <div className="flex flex-col items-center space-y-2 py-2">
                  <div className="w-full max-w-md px-4 py-2.5 rounded-lg border border-border bg-card text-foreground font-sans text-xs sm:text-sm font-bold shadow-xs text-center">
                    📱 {isBn ? "ভিজিটর ব্রাউজার (PWA Client)" : "Visitor Browser (PWA Client)"}
                  </div>
                  <div className="text-muted-foreground text-xs">↓</div>
                  <div className="w-full max-w-md px-4 py-2.5 rounded-lg border border-emerald-500/40 bg-emerald-500/10 text-emerald-800 dark:text-emerald-300 font-sans text-xs sm:text-sm font-bold shadow-xs flex items-center justify-between">
                    <span>⚡ {isBn ? "স্তর ১: ব্রাউজার মেমোরি / React Query RAM" : "Tier 1: Browser Memory / React Query RAM"}</span>
                    <span className="font-mono text-xs bg-background/80 px-2 py-0.5 rounded border">&lt; 1 ms</span>
                  </div>
                  <div className="text-muted-foreground text-[11px] font-mono">↓ {isBn ? "ক্যাশ মিস" : "Cache Miss"}</div>
                  <div className="w-full max-w-md px-4 py-2.5 rounded-lg border border-blue-500/40 bg-blue-500/10 text-blue-800 dark:text-blue-300 font-sans text-xs sm:text-sm font-bold shadow-xs flex items-center justify-between">
                    <span>💾 {isBn ? "স্তর ২: লোকাল স্টোরেজ / IndexedDB অফলাইন ক্যাশ" : "Tier 2: Local Storage / IndexedDB Offline Cache"}</span>
                    <span className="font-mono text-xs bg-background/80 px-2 py-0.5 rounded border">~2 ms</span>
                  </div>
                  <div className="text-muted-foreground text-[11px] font-mono">↓ {isBn ? "ক্যাশ মিস" : "Cache Miss"}</div>
                  <div className="w-full max-w-md px-4 py-2.5 rounded-lg border border-amber-500/40 bg-amber-500/10 text-amber-800 dark:text-amber-300 font-sans text-xs sm:text-sm font-bold shadow-xs flex items-center justify-between">
                    <span>🌐 {isBn ? "স্তর ৩: ক্লাউডফ্লেয়ার এজ CDN / Edge Cache" : "Tier 3: Cloudflare Edge CDN / Edge Cache"}</span>
                    <span className="font-mono text-xs bg-background/80 px-2 py-0.5 rounded border">~15 ms</span>
                  </div>
                  <div className="text-muted-foreground text-[11px] font-mono">↓ {isBn ? "ক্যাশ মিস" : "Cache Miss"}</div>
                  <div className="w-full max-w-md px-4 py-2.5 rounded-lg border border-purple-500/40 bg-purple-500/10 text-purple-800 dark:text-purple-300 font-sans text-xs sm:text-sm font-bold shadow-xs flex items-center justify-between">
                    <span>🚀 {isBn ? "স্তর ৪: আপস্ট্যাশ সার্ভারলেস রেডিস / In-Memory REST" : "Tier 4: Upstash Serverless Redis / In-Memory REST"}</span>
                    <span className="font-mono text-xs bg-background/80 px-2 py-0.5 rounded border">~25 ms</span>
                  </div>
                  <div className="text-muted-foreground text-[11px] font-mono">↓ {isBn ? "ক্যাশ মিস" : "Cache Miss"}</div>
                  <div className="w-full max-w-md px-4 py-2.5 rounded-lg border border-rose-500/40 bg-rose-500/10 text-rose-800 dark:text-rose-300 font-sans text-xs sm:text-sm font-bold shadow-xs flex items-center justify-between">
                    <span>🗄️ {isBn ? "স্তর ৫: সুপাবেজ সেন্ট্রাল ডেটাবেজ / PostgreSQL DB" : "Tier 5: Supabase Central Database / PostgreSQL DB"}</span>
                    <span className="font-mono text-xs bg-background/80 px-2 py-0.5 rounded border">~200 ms</span>
                  </div>
                </div>
              </div>

              {/* গিটহাব স্টাইল মার্কডাউন টেবিল */}
              <div className="border border-border rounded-lg overflow-hidden my-4 shadow-xs">
                <table className="w-full text-xs sm:text-sm text-left border-collapse">
                  <thead className="bg-[#f6f8fa] dark:bg-[#161b22] text-foreground border-b border-border font-semibold">
                    <tr>
                      <th className="px-4 py-2.5 border-r border-border/60">{isBn ? "ক্যাশিং লেয়ার" : "Caching Tier"}</th>
                      <th className="px-4 py-2.5 border-r border-border/60">{isBn ? "অবস্থান" : "Location"}</th>
                      <th className="px-4 py-2.5 border-r border-border/60">{isBn ? "লেটেন্সি (Latency)" : "Latency"}</th>
                      <th className="px-4 py-2.5">{isBn ? "প্রধান ভূমিকা" : "Core Responsibility"}</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-border/70">
                    <tr className="hover:bg-muted/30 transition-colors">
                      <td className="px-4 py-2.5 font-bold border-r border-border/60">{isBn ? "১. ব্রাউজার মেমোরি" : "1. Browser Memory"}</td>
                      <td className="px-4 py-2.5 text-muted-foreground border-r border-border/60">{isBn ? "ক্লায়েন্ট র‍্যাম (RAM)" : "Client RAM"}</td>
                      <td className="px-4 py-2.5 font-mono font-bold text-emerald-600 dark:text-emerald-400 border-r border-border/60">&lt; ১ মি.সে.</td>
                      <td className="px-4 py-2.5 text-foreground/85">{isBn ? "পেজে ক্লিক করার সাথে সাথে ০ms-এ ইনস্ট্যান্ট রেন্ডার।" : "Instantaneous zero-overhead rendering for previously visited pages."}</td>
                    </tr>
                    <tr className="bg-muted/15 hover:bg-muted/30 transition-colors">
                      <td className="px-4 py-2.5 font-bold border-r border-border/60">{isBn ? "২. লোকাল IndexedDB" : "2. Local IndexedDB"}</td>
                      <td className="px-4 py-2.5 text-muted-foreground border-r border-border/60">{isBn ? "ক্লায়েন্ট ডিস্ক" : "Client Disk"}</td>
                      <td className="px-4 py-2.5 font-mono font-bold text-emerald-600 dark:text-emerald-400 border-r border-border/60">~১ - ৩ মি.সে.</td>
                      <td className="px-4 py-2.5 text-foreground/85">{isBn ? "সম্পূর্ণ অফলাইন ব্যবহার ও ১১৪ সুরার ইনস্ট্যান্ট ডেটা।" : "Complete offline resilience caching 114 surahs and core text."}</td>
                    </tr>
                    <tr className="hover:bg-muted/30 transition-colors">
                      <td className="px-4 py-2.5 font-bold border-r border-border/60">{isBn ? "৩. ক্লাউডফ্লেয়ার এজ CDN" : "3. Cloudflare Edge CDN"}</td>
                      <td className="px-4 py-2.5 text-muted-foreground border-r border-border/60">{isBn ? "বিশ্বব্যাপী ৩০০+ ডেটাসেন্টার" : "300+ PoPs Worldwide"}</td>
                      <td className="px-4 py-2.5 font-mono font-bold text-emerald-600 dark:text-emerald-400 border-r border-border/60">~১০ - ২০ মি.সে.</td>
                      <td className="px-4 py-2.5 text-foreground/85">{isBn ? "স্ট্যাটিক ফাইল, JSON অ্যাসেট ও অডিও ক্যাশিং।" : "Static asset caching, pre-rendered JSON packages, and audio files."}</td>
                    </tr>
                    <tr className="bg-muted/15 hover:bg-muted/30 transition-colors">
                      <td className="px-4 py-2.5 font-bold border-r border-border/60">{isBn ? "৪. আপস্ট্যাশ রেডিস (REST)" : "4. Upstash Redis (REST)"}</td>
                      <td className="px-4 py-2.5 text-muted-foreground border-r border-border/60">{isBn ? "ক্লাউড ইন-মেমোরি" : "Cloud In-Memory"}</td>
                      <td className="px-4 py-2.5 font-mono font-bold text-emerald-600 dark:text-emerald-400 border-r border-border/60">~১৫ - ৩৫ মি.সে.</td>
                      <td className="px-4 py-2.5 text-foreground/85">{isBn ? "ডেটাবেজ বাইপাস করে সেটিংস ও আয়াতের দ্রুত ডেলিভারি।" : "Bypasses SQL database for site settings and frequently accessed data."}</td>
                    </tr>
                    <tr className="hover:bg-muted/30 transition-colors">
                      <td className="px-4 py-2.5 font-bold border-r border-border/60">{isBn ? "৫. সুপাবেজ ডেটাবেজ" : "5. Supabase PostgreSQL"}</td>
                      <td className="px-4 py-2.5 text-muted-foreground border-r border-border/60">{isBn ? "সেন্ট্রাল পোস্টগ্রেস" : "Central Database"}</td>
                      <td className="px-4 py-2.5 font-mono font-bold text-emerald-600 dark:text-emerald-400 border-r border-border/60">~১৫০ - ৩৫০ মি.সে.</td>
                      <td className="px-4 py-2.5 text-foreground/85">{isBn ? "মূল ডেটাবেজ ট্রানজেকশন ও অ্যাডমিন আপডেট।" : "Canonical database transactions, user auth, and administrative edits."}</td>
                    </tr>
                  </tbody>
                </table>
              </div>

              {/* গিটহাব অ্যালার্ট বক্স: [!TIP] */}
              <div className="border-l-4 border-[#0969da] dark:border-[#2f81f7] bg-[#ddf4ff]/40 dark:bg-[#388bfd]/10 p-4 rounded-r-lg my-4 space-y-1">
                <div className="flex items-center gap-1.5 font-bold text-xs uppercase tracking-wider text-[#0969da] dark:text-[#2f81f7]">
                  <Lightbulb className="size-4" />
                  <span>TIP</span>
                </div>
                <p className="text-xs sm:text-sm text-foreground/90 leading-relaxed">
                  {isBn
                    ? 'অ্যাডমিন ড্যাশবোর্ডে একটি "লাইভ স্পিড বেঞ্চমার্ক টুল" রয়েছে, যা এক ক্লিকে RAM, IndexedDB, Edge CDN, Redis ও Database-এর তুলনামূলক স্পিড ও লেটেন্সি গ্রাফ প্রদর্শন করে।'
                    : 'The admin dashboard includes a "Live Speed Benchmark Tool" that measures and graphs relative latency across RAM, IndexedDB, Edge CDN, Redis, and Database in real time.'}
                </p>
              </div>
            </div>

            <hr className="border-border/60" />

            {/* সেকশন: অফলাইন ও অ্যান্ড্রয়েড অ্যাপ সাপোর্ট */}
            <div className="space-y-3">
              <h2 className="text-xl sm:text-2xl font-bold tracking-tight text-foreground border-b border-border/80 pb-2">
                {isBn ? "📱 অফলাইন ও অ্যান্ড্রয়েড অ্যাপ সাপোর্ট (PWA & APK)" : "📱 Offline & Android Native App Support (PWA & APK)"}
              </h2>
              <ul className="list-disc pl-6 space-y-1.5 text-xs sm:text-sm text-foreground/90 leading-relaxed">
                <li>
                  <strong>{isBn ? "প্রোগ্রেসিভ ওয়েব অ্যাপ (PWA)" : "Progressive Web App (PWA)"}</strong>: {isBn ? "যেকোনো ডিভাইসে ব্রাউজার থেকে সরাসরি ইনস্টলযোগ্য।" : "Installable directly from any mobile or desktop browser."}
                </li>
                <li>
                  <strong>{isBn ? "অ্যান্ড্রয়েড নেটিভ APK (v3.0.1)" : "Android Native APK (v3.0.1)"}</strong>: {isBn ? "সাইটের ফুটার এবং ডাউনলোড সেন্টার থেকে অ্যান্ড্রয়েড অ্যাপ ডাউনলোড সুবিধা।" : "Direct one-click download from the website footer and download center."}{" "}
                  <a
                    href="/quran.apk"
                    download="quran-v3.0.1.apk"
                    className="text-primary hover:underline font-semibold inline-flex items-center gap-1 ml-1"
                  >
                    <span>[Download APK v3.0.1]</span>
                    <Download className="size-3" />
                  </a>
                </li>
                <li>
                  <strong>{isBn ? "অফলাইন মোড" : "Offline Resilience"}</strong>: {isBn ? "ইন্টারনেট সংযোগ বিচ্ছিন্ন থাকলেও পূর্বে লোড করা সুরা ও আয়াতসমূহ অনায়াসে পাঠযোগ্য।" : "Cached surahs remain accessible even without an active internet connection."}
                </li>
              </ul>
            </div>

            <hr className="border-border/60" />

            {/* সেকশন: ডেটাবেজ স্কিমা ও সিকিউরিটি মডেল */}
            <div className="space-y-3">
              <h2 className="text-xl sm:text-2xl font-bold tracking-tight text-foreground border-b border-border/80 pb-2">
                {isBn ? "🔒 ডেটাবেজ স্কিমা ও সিকিউরিটি মডেল (Supabase & RLS)" : "🔒 Database Schema & Security Model (Supabase & RLS)"}
              </h2>
              <p className="text-xs sm:text-sm text-muted-foreground">
                {isBn ? "সবগুলো টেবিল কঠোর Row-Level Security (RLS) পলিসির আওতায় পরিচালিত:" : "All database tables are governed by strict Row-Level Security (RLS) policies:"}
              </p>

              {/* SQL কোড ব্লক */}
              <div className="rounded-lg border border-border bg-[#161b22] text-[#e6edf3] p-4 font-mono text-xs overflow-x-auto relative group shadow-xs">
                <div className="flex items-center justify-between pb-2 mb-2 border-b border-white/10 text-[11px] text-white/50">
                  <span>SQL • PostgreSQL RLS</span>
                  <button
                    type="button"
                    onClick={() => handleCopySnippet(`public.profiles                -- Profiles\npublic.user_roles              -- RBAC\npublic.verse_translations      -- Translations\npublic.articles                -- Articles\npublic.comments                -- Comments\npublic.bookmarks               -- Bookmarks\npublic.newsletter_subscribers  -- Subscribers\npublic.site_settings           -- Settings\npublic.social_links            -- Social Links\npublic.quran_chapters          -- Chapters\npublic.quran_verses            -- Verses\npublic.quran_words             -- Words`, "sql-snippet")}
                    className="hover:text-white transition-colors cursor-pointer"
                  >
                    {copiedSnippet === "sql-snippet" ? "✓ Copied" : "Copy SQL"}
                  </button>
                </div>
                <pre className="whitespace-pre">{`public.profiles                -- ${isBn ? "ব্যবহারকারী ও অ্যাডমিনের প্রোফাইল" : "User and admin account profiles"}
public.user_roles              -- ${isBn ? "অ্যাডমিন ও ইউজার রোল কন্ট্রোল (app_role enum)" : "Role-based access control (app_role enum)"}
public.verse_translations      -- ${isBn ? "সুরা, আয়াত, ভাষা ও বিজ্ঞানভিত্তিক অনুবাদ ও নোট" : "Multi-language traditional & scientific translations"}
public.articles                -- ${isBn ? "ব্লগ ও গবেষণা প্রবন্ধ (বহুভাষিক কন্টেন্ট)" : "Research papers, blog posts, and markdown articles"}
public.comments                -- ${isBn ? "আর্টিকেল কমেন্ট ও অনুমোদন স্ট্যাটাস" : "User comments with moderation workflow"}
public.bookmarks               -- ${isBn ? "ব্যবহারকারীর নিজস্ব সংরক্ষিত বুকমার্ক" : "Personal saved verses for signed-in users"}
public.newsletter_subscribers  -- ${isBn ? "নিউজলেটার সাবস্ক্রাইবার তালিকা" : "Verified newsletter email subscribers"}
public.site_settings           -- ${isBn ? "সাইট কনফিগারেশন (JSONB কি-ভ্যালু, ক্যাশ, হেডার, ফুটার, সোশ্যাল)" : "JSONB key-value configuration (header, footer, social, cache)"}
public.social_links            -- ${isBn ? "সক্রিয় সোশ্যাল মিডিয়া প্রোফাইল লিংকসমূহ" : "Active social media channels"}
public.quran_chapters          -- ${isBn ? "১১৪ সুরার প্রামাণিক মেটাডাটা" : "Authentic metadata for 114 chapters"}
public.quran_verses            -- ${isBn ? "৬২৩৬ আয়াতের আরবি, উচ্চারণ ও অনুবাদ ডেটা" : "Corpus of 6,236 verses (Arabic, phonetics, text)"}
public.quran_words             -- ${isBn ? "শব্দভিত্তিক ব্যুৎপত্তি ও ডিকশনারি ডেটা" : "Morphological lexicon and root words database"}`}</pre>
              </div>
            </div>

            <hr className="border-border/60" />

            {/* সেকশন: প্রযুক্তিগত স্ট্যাক */}
            <div className="space-y-3">
              <h2 className="text-xl sm:text-2xl font-bold tracking-tight text-foreground border-b border-border/80 pb-2">
                {isBn ? "🛠️ প্রযুক্তিগত স্ট্যাক (Technology Stack)" : "🛠️ Technology Stack"}
              </h2>
              <ul className="list-disc pl-6 space-y-1.5 text-xs sm:text-sm text-foreground/90 leading-relaxed">
                <li><strong>{isBn ? "রানটাইম ও প্যাকেজ ম্যানেজার" : "Runtime & Package Manager"}</strong>: <a href="https://bun.sh/" target="_blank" rel="noopener noreferrer" className="text-primary hover:underline">Bun</a> / Node.js</li>
                <li><strong>{isBn ? "ফ্রন্টএন্ড ফ্রেমওয়ার্ক" : "Frontend Framework"}</strong>: <a href="https://react.dev/" target="_blank" rel="noopener noreferrer" className="text-primary hover:underline">React 19</a> + <a href="https://vitejs.dev/" target="_blank" rel="noopener noreferrer" className="text-primary hover:underline">Vite</a></li>
                <li><strong>{isBn ? "রাউটিং ও এসএসআর" : "Routing & SSR Engine"}</strong>: <a href="https://tanstack.com/router" target="_blank" rel="noopener noreferrer" className="text-primary hover:underline">TanStack Start</a> + Nitro SSR Engine</li>
                <li><strong>{isBn ? "স্টেট ও কুয়েরি ম্যানেজমেন্ট" : "State & Cache Management"}</strong>: <a href="https://tanstack.com/query" target="_blank" rel="noopener noreferrer" className="text-primary hover:underline">TanStack Query v5</a></li>
                <li><strong>{isBn ? "স্টাইলিং ও ইউআই" : "Styling & UI Components"}</strong>: <a href="https://tailwindcss.com/" target="_blank" rel="noopener noreferrer" className="text-primary hover:underline">Tailwind CSS</a> + <a href="https://www.radix-ui.com/" target="_blank" rel="noopener noreferrer" className="text-primary hover:underline">Radix UI</a> + <a href="https://lucide.dev/" target="_blank" rel="noopener noreferrer" className="text-primary hover:underline">Lucide Icons</a></li>
                <li><strong>{isBn ? "রিচ টেক্সট এডিটর" : "Rich Text Editor"}</strong>: <a href="https://tiptap.dev/" target="_blank" rel="noopener noreferrer" className="text-primary hover:underline">TipTap</a> + ProseMirror</li>
                <li><strong>{isBn ? "ইন-মেমোরি ক্যাশ" : "In-Memory REST Cache"}</strong>: <a href="https://upstash.com/" target="_blank" rel="noopener noreferrer" className="text-primary hover:underline">Upstash Redis</a></li>
                <li><strong>{isBn ? "ডাটাবেজ ও অথেনটিকেশন" : "Database & Authentication"}</strong>: <a href="https://supabase.com/" target="_blank" rel="noopener noreferrer" className="text-primary hover:underline">Supabase PostgreSQL</a></li>
                <li><strong>{isBn ? "এজ হোস্টিং ও সিডিএন" : "Edge Hosting & CDN"}</strong>: <a href="https://workers.cloudflare.com/" target="_blank" rel="noopener noreferrer" className="text-primary hover:underline">Cloudflare Workers</a> (Dual Worker: Apex + WWW)</li>
                <li><strong>{isBn ? "বট প্রতিরোধ ও সিকিউরিটি" : "Bot Defense & Security"}</strong>: Cloudflare Turnstile CAPTCHA</li>
              </ul>
            </div>

            <hr className="border-border/60" />

            {/* সেকশন: লোকাল ডেভেলপমেন্ট সেটআপ */}
            <div className="space-y-3">
              <h2 className="text-xl sm:text-2xl font-bold tracking-tight text-foreground border-b border-border/80 pb-2">
                {isBn ? "💻 লোকাল ডেভেলপমেন্ট সেটআপ (Local Development)" : "💻 Local Development Setup"}
              </h2>

              {/* BASH কোড ব্লক */}
              <div className="rounded-lg border border-border bg-[#161b22] text-[#e6edf3] p-4 font-mono text-xs overflow-x-auto relative group shadow-xs">
                <div className="flex items-center justify-between pb-2 mb-2 border-b border-white/10 text-[11px] text-white/50">
                  <span>bash</span>
                  <button
                    type="button"
                    onClick={() => handleCopySnippet(`git clone https://github.com/kaalikolom-ux/quran-explore-pro-5574.git\ncd quran-explore-pro-5574\nbun install\ncp .env.example .env\nbun run dev\nbun run build\nnode ./scripts/deploy-cloudflare.mjs`, "bash-snippet")}
                    className="hover:text-white transition-colors cursor-pointer"
                  >
                    {copiedSnippet === "bash-snippet" ? "✓ Copied" : "Copy commands"}
                  </button>
                </div>
                <pre className="whitespace-pre">{`# ${isBn ? "১. রিপোজিটরি ক্লোন করুন" : "1. Clone the repository"}
git clone https://github.com/kaalikolom-ux/quran-explore-pro-5574.git
cd quran-explore-pro-5574

# ${isBn ? "২. ডিপেন্ডেন্সি ইনস্টল করুন" : "2. Install dependencies"}
bun install
# ${isBn ? "অথবা" : "or"}
npm install

# ${isBn ? "৩. এনভায়রনমেন্ট ভ্যারিয়েবল সেটআপ করুন (.env)" : "3. Setup environment variables (.env)"}
cp .env.example .env
# VITE_SUPABASE_URL, VITE_SUPABASE_PUBLISHABLE_KEY ${isBn ? "ইত্যাদি পূরণ করুন" : "etc."}

# ${isBn ? "৪. ডেভেলপমেন্ট সার্ভার চালু করুন" : "4. Start local development server"}
bun run dev

# ${isBn ? "৫. প্রোডাকশন বিল্ড তৈরি করুন" : "5. Build for production"}
bun run build

# ${isBn ? "৬. ক্লাউডফ্লেয়ার এজে ডেপ্লয় করুন" : "6. Deploy to Cloudflare Edge"}
node ./scripts/deploy-cloudflare.mjs`}</pre>
              </div>
            </div>

            <hr className="border-border/60" />

            {/* সেকশন: ব্যাকআপ পলিসি */}
            <div className="space-y-3">
              <h2 className="text-xl sm:text-2xl font-bold tracking-tight text-foreground border-b border-border/80 pb-2">
                {isBn ? "💾 ব্যাকআপ পলিসি (Automated Backups)" : "💾 Automated Backup Policy"}
              </h2>
              <p className="text-xs sm:text-sm text-muted-foreground">
                {isBn ? "প্রকল্পটিতে স্বয়ংক্রিয় ইউনিফাইড ব্যাকআপ পাইপলাইন সংরক্ষিত:" : "The project maintains an automated unified backup pipeline:"}
              </p>
              <ul className="list-disc pl-6 space-y-1.5 text-xs sm:text-sm text-foreground/90 leading-relaxed">
                <li>
                  <strong>Git Remote Branch</strong>: <code className="bg-muted px-1.5 py-0.5 rounded text-primary text-xs">cf-build-&lt;buildNumber&gt;-&lt;day&gt;-&lt;date&gt;_&lt;time&gt;</code>
                </li>
                <li>
                  <strong>Git Bundle Archive (<code className="text-xs">.bundle</code>)</strong>: {isBn ? "সম্পূর্ণ গিট ইতিহাস ও কমিটসহ একক ফাইলে অফলাইন রিস্টোরযোগ্য ব্যাকআপ।" : "Offline standalone git archive with full history and all commits."}
                </li>
                <li>
                  <strong>Source Code Zip (<code className="text-xs">.zip</code>)</strong>: {isBn ? "ডাটাবেজ স্কিমা, সিড ও সোর্স কোডের কম্প্রেসড স্ন্যাপশট।" : "Compressed repository snapshot including schema, seeds, and source."}
                </li>
                <li>
                  <strong>{isBn ? "রিস্টোর গাইড" : "Restore Guide"}</strong>: {isBn ? "বিস্তারিত নির্দেশিকা দেখতে" : "See"} <Link to="/about" className="text-primary hover:underline font-semibold">README_RESTORE_GUIDE.md</Link> {isBn ? "পড়ুন।" : "for full instructions."}
                </li>
              </ul>
            </div>

            <hr className="border-border/60" />

            {/* সেকশন: লাইসেন্স ও ক্রেডিট */}
            <div className="space-y-3">
              <h2 className="text-xl sm:text-2xl font-bold tracking-tight text-foreground border-b border-border/80 pb-2">
                {isBn ? "📄 লাইসেন্স ও ক্রেডিট (License & Credits)" : "📄 License & Credits"}
              </h2>
              <ul className="list-disc pl-6 space-y-1.5 text-xs sm:text-sm text-foreground/90 leading-relaxed">
                <li>
                  <strong>{isBn ? "ডেভেলপমেন্ট ও গবেষণা" : "Development & Research"}</strong>:{" "}
                  <a
                    href="https://www.upwork.com/freelancers/~01e6f18d96f1c7294f"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-primary hover:underline font-semibold inline-flex items-center gap-1"
                  >
                    <span>Alam M (Upwork Profile)</span>
                    <ExternalLink className="size-3" />
                  </a>
                </li>
                <li>
                  <strong>{isBn ? "প্লাটফর্ম" : "Platform"}</strong>: <a href="https://wooniche.com" target="_blank" rel="noopener noreferrer" className="text-primary hover:underline font-semibold">https://wooniche.com</a>
                </li>
                <li>
                  <strong>{isBn ? "কপিরাইট" : "Copyright"}</strong>: © 2026 {isBn ? "কুরআন অন্বেষা (Quran Explorer). সর্বস্বত্ব সংরক্ষিত।" : "Quran Explorer. All Rights Reserved."}
                </li>
              </ul>
            </div>

            <hr className="border-border/60" />

            {/* সেন্টার্ড ফুটার নোট */}
            <div className="text-center py-4 text-xs text-muted-foreground">
              <sub>Crafted with ❤️ for Quranic Researchers, Students & Seekers of Knowledge worldwide.</sub>
            </div>

          </div>
        )}
      </div>

    </div>
  );
}
