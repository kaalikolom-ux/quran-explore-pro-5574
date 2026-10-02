// src/lib/cardGradients.ts

export interface CardCoverPalette {
  id: string;
  name: string;
  bgGradient: string;
  glowColor: string;
  borderClass: string;
  innerBorderClass: string;
  calligraphyClass: string;
  accentClass: string;
  topBarGradient: string;
}

export const ARTICLE_COVER_PALETTES: CardCoverPalette[] = [
  {
    id: "emerald",
    name: "কুরআনিক সবুজ ও ফিরোজা (Emerald & Pine)",
    bgGradient: "bg-gradient-to-br from-emerald-500/25 via-teal-600/18 to-emerald-950/35 dark:from-emerald-950/90 dark:via-teal-950/70 dark:to-slate-950",
    glowColor: "radial-gradient(circle at 50% 45%, rgba(16, 185, 129, 0.22), transparent 70%)",
    borderClass: "border-emerald-500/35 dark:border-emerald-400/25",
    innerBorderClass: "border-emerald-400/30 dark:border-emerald-400/20",
    calligraphyClass: "text-emerald-950 dark:text-emerald-50 drop-shadow-[0_1px_2px_rgba(16,185,129,0.25)]",
    accentClass: "text-emerald-600/50 dark:text-emerald-400/40",
    topBarGradient: "from-emerald-500 via-teal-400 to-cyan-500",
  },
  {
    id: "sapphire",
    name: "রাজকীয় নীলকান্তমণি (Royal Sapphire)",
    bgGradient: "bg-gradient-to-br from-blue-500/25 via-indigo-600/18 to-slate-950/35 dark:from-blue-950/90 dark:via-indigo-950/70 dark:to-slate-950",
    glowColor: "radial-gradient(circle at 50% 45%, rgba(59, 130, 246, 0.22), transparent 70%)",
    borderClass: "border-blue-500/35 dark:border-blue-400/25",
    innerBorderClass: "border-blue-400/30 dark:border-blue-400/20",
    calligraphyClass: "text-blue-950 dark:text-blue-50 drop-shadow-[0_1px_2px_rgba(59,130,246,0.25)]",
    accentClass: "text-blue-600/50 dark:text-blue-400/40",
    topBarGradient: "from-blue-500 via-indigo-400 to-sky-500",
  },
  {
    id: "amber",
    name: "জাফরান আম্বার ও সোনালী (Warm Saffron & Gold)",
    bgGradient: "bg-gradient-to-br from-amber-500/25 via-orange-600/18 to-stone-950/35 dark:from-amber-950/90 dark:via-orange-950/70 dark:to-stone-950",
    glowColor: "radial-gradient(circle at 50% 45%, rgba(245, 158, 11, 0.22), transparent 70%)",
    borderClass: "border-amber-500/35 dark:border-amber-400/25",
    innerBorderClass: "border-amber-400/30 dark:border-amber-400/20",
    calligraphyClass: "text-amber-950 dark:text-amber-50 drop-shadow-[0_1px_2px_rgba(245,158,11,0.25)]",
    accentClass: "text-amber-600/50 dark:text-amber-400/40",
    topBarGradient: "from-amber-500 via-yellow-400 to-orange-500",
  },
  {
    id: "amethyst",
    name: "ইম্পেরিয়াল অ্যামিথিস্ট (Imperial Amethyst)",
    bgGradient: "bg-gradient-to-br from-purple-500/25 via-violet-600/18 to-slate-950/35 dark:from-purple-950/90 dark:via-violet-950/70 dark:to-slate-950",
    glowColor: "radial-gradient(circle at 50% 45%, rgba(168, 85, 247, 0.22), transparent 70%)",
    borderClass: "border-purple-500/35 dark:border-purple-400/25",
    innerBorderClass: "border-purple-400/30 dark:border-purple-400/20",
    calligraphyClass: "text-purple-950 dark:text-purple-50 drop-shadow-[0_1px_2px_rgba(168,85,247,0.25)]",
    accentClass: "text-purple-600/50 dark:text-purple-400/40",
    topBarGradient: "from-purple-500 via-fuchsia-400 to-indigo-500",
  },
  {
    id: "turquoise",
    name: "পারস্য ফিরোজা ও সামুদ্রিক সায়ান (Persian Turquoise)",
    bgGradient: "bg-gradient-to-br from-teal-500/25 via-cyan-600/18 to-slate-950/35 dark:from-teal-950/90 dark:via-cyan-950/70 dark:to-slate-950",
    glowColor: "radial-gradient(circle at 50% 45%, rgba(20, 184, 166, 0.22), transparent 70%)",
    borderClass: "border-teal-500/35 dark:border-teal-400/25",
    innerBorderClass: "border-teal-400/30 dark:border-teal-400/20",
    calligraphyClass: "text-teal-950 dark:text-teal-50 drop-shadow-[0_1px_2px_rgba(20,184,166,0.25)]",
    accentClass: "text-teal-600/50 dark:text-teal-400/40",
    topBarGradient: "from-teal-500 via-cyan-400 to-sky-500",
  },
  {
    id: "crimson",
    name: "রক্তিম রুবি ও গোলাপি দামেস্ক (Ruby Damascene)",
    bgGradient: "bg-gradient-to-br from-rose-500/25 via-pink-600/18 to-stone-950/35 dark:from-rose-950/90 dark:via-pink-950/70 dark:to-stone-950",
    glowColor: "radial-gradient(circle at 50% 45%, rgba(244, 63, 94, 0.22), transparent 70%)",
    borderClass: "border-rose-500/35 dark:border-rose-400/25",
    innerBorderClass: "border-rose-400/30 dark:border-rose-400/20",
    calligraphyClass: "text-rose-950 dark:text-rose-50 drop-shadow-[0_1px_2px_rgba(244,63,94,0.25)]",
    accentClass: "text-rose-600/50 dark:text-rose-400/40",
    topBarGradient: "from-rose-500 via-pink-400 to-amber-500",
  },
  {
    id: "twilight",
    name: "সেলিস্টিয়াল ইন্ডিগো ও গোধূলি (Celestial Twilight)",
    bgGradient: "bg-gradient-to-br from-indigo-500/25 via-sky-600/18 to-slate-950/35 dark:from-indigo-950/90 dark:via-sky-950/70 dark:to-slate-950",
    glowColor: "radial-gradient(circle at 50% 45%, rgba(99, 102, 241, 0.22), transparent 70%)",
    borderClass: "border-indigo-500/35 dark:border-indigo-400/25",
    innerBorderClass: "border-indigo-400/30 dark:border-indigo-400/20",
    calligraphyClass: "text-indigo-950 dark:text-indigo-50 drop-shadow-[0_1px_2px_rgba(99,102,241,0.25)]",
    accentClass: "text-indigo-600/50 dark:text-indigo-400/40",
    topBarGradient: "from-indigo-500 via-blue-400 to-cyan-500",
  },
  {
    id: "jade",
    name: "গভীর অরণ্য জেড ও সোনালী সেজ (Forest Jade & Sage)",
    bgGradient: "bg-gradient-to-br from-emerald-600/25 via-lime-600/18 to-stone-950/35 dark:from-emerald-950/90 dark:via-stone-900/70 dark:to-teal-950",
    glowColor: "radial-gradient(circle at 50% 45%, rgba(16, 185, 129, 0.22), transparent 70%)",
    borderClass: "border-emerald-600/35 dark:border-emerald-500/25",
    innerBorderClass: "border-emerald-500/30 dark:border-emerald-500/20",
    calligraphyClass: "text-emerald-950 dark:text-emerald-50 drop-shadow-[0_1px_2px_rgba(16,185,129,0.25)]",
    accentClass: "text-emerald-600/50 dark:text-emerald-400/40",
    topBarGradient: "from-emerald-600 via-lime-500 to-teal-500",
  },
  {
    id: "terracotta",
    name: "ব্রোঞ্জ ও সাহারা মরু বালুকা (Bronze Terracotta)",
    bgGradient: "bg-gradient-to-br from-orange-600/25 via-amber-700/18 to-stone-950/35 dark:from-orange-950/90 dark:via-stone-900/70 dark:to-amber-950",
    glowColor: "radial-gradient(circle at 50% 45%, rgba(234, 88, 12, 0.22), transparent 70%)",
    borderClass: "border-orange-600/35 dark:border-orange-500/25",
    innerBorderClass: "border-orange-500/30 dark:border-orange-500/20",
    calligraphyClass: "text-orange-950 dark:text-orange-50 drop-shadow-[0_1px_2px_rgba(234,88,12,0.25)]",
    accentClass: "text-orange-600/50 dark:text-orange-400/40",
    topBarGradient: "from-orange-500 via-amber-500 to-yellow-500",
  },
  {
    id: "azure",
    name: "লাজওয়ার্দ ও নীলাভ সায়ান (Lapis Lazuli & Aqua)",
    bgGradient: "bg-gradient-to-br from-cyan-500/25 via-blue-600/18 to-slate-950/35 dark:from-cyan-950/90 dark:via-blue-950/70 dark:to-slate-950",
    glowColor: "radial-gradient(circle at 50% 45%, rgba(6, 182, 212, 0.22), transparent 70%)",
    borderClass: "border-cyan-500/35 dark:border-cyan-400/25",
    innerBorderClass: "border-cyan-400/30 dark:border-cyan-400/20",
    calligraphyClass: "text-cyan-950 dark:text-cyan-50 drop-shadow-[0_1px_2px_rgba(6,182,212,0.25)]",
    accentClass: "text-cyan-600/50 dark:text-cyan-400/40",
    topBarGradient: "from-cyan-500 via-sky-400 to-blue-500",
  },
];

/**
 * Deterministically pick an aesthetic gradient palette based on an article's slug, ID, or title.
 */
export function getArticleCoverPalette(key?: string | null): CardCoverPalette {
  if (!key) return ARTICLE_COVER_PALETTES[0];
  let hash = 0;
  for (let i = 0; i < key.length; i++) {
    hash = (hash << 5) - hash + key.charCodeAt(i);
    hash |= 0;
  }
  const idx = Math.abs(hash) % ARTICLE_COVER_PALETTES.length;
  return ARTICLE_COVER_PALETTES[idx];
}
