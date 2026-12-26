import React, { useState, useEffect } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { ThumbsUp, ThumbsDown, Heart, Sparkles, Check, Flame } from "lucide-react";
import { toast } from "sonner";
import { formatNumberBn } from "@/lib/visitorTracker";

export type ReactionType = "like" | "dislike" | "love";

interface ReactionCounts {
  likes: number;
  dislikes: number;
  loves: number;
  total: number;
}

interface ArticleReactionBarProps {
  slug: string;
  articleId?: string;
  lang?: "bn" | "en";
  className?: string;
  variant?: "full" | "compact" | "row-pills";
}

function getClientReactionKey(slug: string): string {
  return `qe_article_reaction_${slug}`;
}

function getOrCreateClientId(): string {
  if (typeof window === "undefined") return "";
  try {
    let id = localStorage.getItem("qe_reaction_client_id");
    if (!id) {
      id = "rc_" + Date.now().toString(36) + "_" + Math.random().toString(36).slice(2, 9);
      localStorage.setItem("qe_reaction_client_id", id);
    }
    return id;
  } catch {
    return "rc_guest";
  }
}

export function ArticleReactionBar({
  slug,
  lang = "bn",
  className = "",
  variant = "full",
}: ArticleReactionBarProps) {
  const queryClient = useQueryClient();
  const [userReaction, setUserReaction] = useState<ReactionType | null>(null);
  const [animatingReaction, setAnimatingReaction] = useState<ReactionType | null>(null);
  const [isClient, setIsClient] = useState(false);

  // Load user's saved reaction from localStorage
  useEffect(() => {
    setIsClient(true);
    try {
      const saved = localStorage.getItem(getClientReactionKey(slug)) as ReactionType | null;
      if (saved && ["like", "dislike", "love"].includes(saved)) {
        setUserReaction(saved);
      } else {
        setUserReaction(null);
      }
    } catch {
      // localStorage disabled or private browsing
    }
  }, [slug]);

  // Fetch live counts
  const { data: counts = { likes: 0, dislikes: 0, loves: 0, total: 0 }, isLoading } = useQuery<ReactionCounts>({
    queryKey: ["article-reactions", slug],
    queryFn: async () => {
      try {
        const res = await fetch(`/api/public/reactions?slug=${encodeURIComponent(slug)}`, {
          headers: { Accept: "application/json" },
        });
        if (!res.ok) throw new Error("Failed to fetch reactions");
        const json = await res.json();
        return {
          likes: Number(json.likes) || 0,
          dislikes: Number(json.dislikes) || 0,
          loves: Number(json.loves) || 0,
          total: Number(json.total) || 0,
        };
      } catch {
        return { likes: 0, dislikes: 0, loves: 0, total: 0 };
      }
    },
    staleTime: 30000,
  });

  // Reaction mutation with optimistic update
  const reactionMutation = useMutation({
    mutationFn: async ({
      reaction,
      action,
      previousReaction,
    }: {
      reaction: ReactionType;
      action: "add" | "remove" | "switch";
      previousReaction: ReactionType | null;
    }) => {
      const clientId = getOrCreateClientId();
      const res = await fetch("/api/public/reactions", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          slug,
          reaction,
          action,
          previousReaction,
          clientId,
        }),
      });
      if (!res.ok) throw new Error("Failed to post reaction");
      return res.json();
    },
    onMutate: async ({ reaction, action, previousReaction }) => {
      await queryClient.cancelQueries({ queryKey: ["article-reactions", slug] });
      const previousCounts = queryClient.getQueryData<ReactionCounts>(["article-reactions", slug]) || counts;

      const nextCounts: ReactionCounts = { ...previousCounts };

      if (action === "add") {
        if (reaction === "like") nextCounts.likes += 1;
        else if (reaction === "dislike") nextCounts.dislikes += 1;
        else if (reaction === "love") nextCounts.loves += 1;
      } else if (action === "remove") {
        if (reaction === "like") nextCounts.likes = Math.max(0, nextCounts.likes - 1);
        else if (reaction === "dislike") nextCounts.dislikes = Math.max(0, nextCounts.dislikes - 1);
        else if (reaction === "love") nextCounts.loves = Math.max(0, nextCounts.loves - 1);
      } else if (action === "switch") {
        if (previousReaction === "like") nextCounts.likes = Math.max(0, nextCounts.likes - 1);
        else if (previousReaction === "dislike") nextCounts.dislikes = Math.max(0, nextCounts.dislikes - 1);
        else if (previousReaction === "love") nextCounts.loves = Math.max(0, nextCounts.loves - 1);

        if (reaction === "like") nextCounts.likes += 1;
        else if (reaction === "dislike") nextCounts.dislikes += 1;
        else if (reaction === "love") nextCounts.loves += 1;
      }

      nextCounts.total = nextCounts.likes + nextCounts.dislikes + nextCounts.loves;
      queryClient.setQueryData(["article-reactions", slug], nextCounts);

      return { previousCounts };
    },
    onError: (_err, _vars, context) => {
      if (context?.previousCounts) {
        queryClient.setQueryData(["article-reactions", slug], context.previousCounts);
      }
      toast.error(lang === "bn" ? "প্রতিক্রিয়া সংরক্ষণ করা যায়নি" : "Failed to record reaction");
    },
    onSettled: () => {
      queryClient.invalidateQueries({ queryKey: ["article-reactions", slug] });
    },
  });

  const handleReact = (reaction: ReactionType) => {
    // Subtle mobile haptic feedback
    if (typeof window !== "undefined" && "vibrate" in navigator) {
      try {
        navigator.vibrate(30);
      } catch {}
    }

    setAnimatingReaction(reaction);
    setTimeout(() => setAnimatingReaction(null), 500);

    const isCurrentActive = userReaction === reaction;
    let nextReaction: ReactionType | null = null;
    let action: "add" | "remove" | "switch" = "add";

    if (isCurrentActive) {
      // Toggle OFF
      nextReaction = null;
      action = "remove";
      setUserReaction(null);
      try {
        localStorage.removeItem(getClientReactionKey(slug));
      } catch {}
      toast(lang === "bn" ? "প্রতিক্রিয়া প্রত্যাহার করা হয়েছে" : "Reaction removed");
    } else {
      // Toggle ON or Switch
      nextReaction = reaction;
      action = userReaction ? "switch" : "add";
      setUserReaction(reaction);
      try {
        localStorage.setItem(getClientReactionKey(slug), reaction);
      } catch {}

      if (reaction === "like") {
        toast.success(lang === "bn" ? "আপনি এই লেখায় লাইক দিয়েছেন 👍" : "You liked this post 👍");
      } else if (reaction === "love") {
        toast.success(lang === "bn" ? "আপনার ভালোবাসা যুক্ত হয়েছে ❤️" : "You loved this post ❤️");
      } else if (reaction === "dislike") {
        toast(lang === "bn" ? "আপনার মতামত সংরক্ষিত হয়েছে 👎" : "Your feedback was saved 👎");
      }
    }

    reactionMutation.mutate({
      reaction,
      action,
      previousReaction: isCurrentActive ? null : userReaction,
    });
  };

  const formatCount = (num: number) => {
    if (!isClient) return "0";
    return lang === "bn" ? formatNumberBn(num) : String(num);
  };

  // Unified bottom row pills variant (combined with SocialShareBar for all users)
  if (variant === "row-pills") {
    const reactionItems: Array<{
      id: ReactionType;
      label: string;
      count: number;
      activeClass: string;
      idleClass: string;
      bubbleClass: string;
      renderIcon: (active: boolean) => React.ReactNode;
    }> = [
      {
        id: "like",
        label: lang === "bn" ? "লাইক" : "Like",
        count: counts.likes,
        activeClass:
          "bg-[#1877F2]/22 text-[#125ec4] dark:text-[#60a5fa] border-[#1877F2]/55 ring-1 ring-[#1877F2]/40",
        idleClass:
          "bg-[#1877F2]/10 hover:bg-[#1877F2]/20 text-[#125ec4] dark:text-[#60a5fa] border-[#1877F2]/25",
        bubbleClass:
          "bg-[#1877F2]/15 text-[#125ec4] dark:text-[#93c5fd] border-[#1877F2]/30",
        renderIcon: (active) => (
          <ThumbsUp className={`size-3.5 shrink-0 ${active ? "fill-current" : ""}`} />
        ),
      },
      {
        id: "love",
        label: lang === "bn" ? "ভালোবাসা" : "Love",
        count: counts.loves,
        activeClass:
          "bg-rose-500/22 text-rose-700 dark:text-rose-300 border-rose-500/55 ring-1 ring-rose-500/40",
        idleClass:
          "bg-rose-500/12 hover:bg-rose-500/22 text-rose-700 dark:text-rose-400 border-rose-500/28",
        bubbleClass:
          "bg-rose-500/16 text-rose-800 dark:text-rose-200 border-rose-500/32",
        renderIcon: (active) => (
          <Heart className={`size-3.5 shrink-0 ${active ? "fill-current" : ""}`} />
        ),
      },
      {
        id: "dislike",
        label: lang === "bn" ? "অপছন্দ" : "Dislike",
        count: counts.dislikes,
        activeClass:
          "bg-amber-600/22 text-amber-800 dark:text-amber-200 border-amber-600/55 ring-1 ring-amber-500/40",
        idleClass:
          "bg-amber-600/12 hover:bg-amber-600/22 text-amber-800 dark:text-amber-300 border-amber-600/28",
        bubbleClass:
          "bg-amber-600/16 text-amber-900 dark:text-amber-200 border-amber-600/32",
        renderIcon: (active) => (
          <ThumbsDown className={`size-3.5 shrink-0 ${active ? "fill-current" : ""}`} />
        ),
      },
    ];

    return (
      <div
        data-reaction-variant="row-pills"
        className={`flex flex-wrap sm:flex-nowrap items-center gap-1.5 shrink-0 ${className}`}
      >
        <span className="inline-flex items-center gap-1 text-xs font-bold tracking-wide text-primary shrink-0 mr-0.5">
          <Sparkles className="size-3.5 shrink-0" />
          <span>{lang === "bn" ? "প্রতিক্রিয়া" : "React"}</span>
        </span>

        <div className="flex items-center gap-1.5 shrink-0">
          {reactionItems.map((item) => {
            const isActive = userReaction === item.id;
            return (
              <div key={item.id} className="relative group">
                <button
                  type="button"
                  onClick={() => handleReact(item.id)}
                  aria-label={item.label}
                  title={item.label}
                  className={`inline-flex items-center gap-1 px-2 py-1.5 rounded-xl border text-xs font-semibold transition-all duration-150 hover:scale-[1.03] active:scale-95 cursor-pointer ${
                    isActive ? item.activeClass : item.idleClass
                  } ${animatingReaction === item.id ? "scale-105" : ""}`}
                >
                  {item.renderIcon(isActive)}
                  <span
                    data-reaction-bubble={item.id}
                    className={`inline-flex items-center justify-center min-w-[20px] h-[18px] px-1.5 rounded-full border text-[10px] font-bold leading-none tabular-nums ${item.bubbleClass}`}
                  >
                    {formatCount(item.count)}
                  </span>
                </button>
                <div
                  role="tooltip"
                  className="pointer-events-none opacity-0 transition-all duration-150 absolute left-1/2 -translate-x-1/2 bottom-full mb-2 translate-y-1 group-hover:opacity-100 group-hover:translate-y-0 z-50 whitespace-nowrap rounded-lg border border-[#c4aa82]/70 dark:border-[#b88e58]/45 bg-[#1b1f1d] text-[#f4ede2] dark:bg-[#fbf7f0] dark:text-[#17201c] px-2.5 py-1 text-[10px] font-bold shadow-lg"
                >
                  {item.label}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    );
  }

  // Compact variant (suitable for headers or cards)
  if (variant === "compact") {
    return (
      <div className={`inline-flex items-center gap-1.5 p-1 rounded-xl bg-card/80 border border-border/70 shadow-xs ${className}`}>
        {/* Like */}
        <button
          type="button"
          onClick={() => handleReact("like")}
          className={`inline-flex items-center gap-1 px-2 py-1 rounded-lg text-xs font-semibold transition-all duration-150 cursor-pointer ${
            userReaction === "like"
              ? "bg-blue-500/15 text-blue-600 dark:text-blue-400 border border-blue-500/30"
              : "text-muted-foreground hover:text-foreground hover:bg-secondary/60"
          }`}
          title={lang === "bn" ? "লাইক" : "Like"}
        >
          <ThumbsUp className={`size-3.5 ${userReaction === "like" ? "fill-blue-500 text-blue-500" : ""}`} />
          <span>{formatCount(counts.likes)}</span>
        </button>

        {/* Love */}
        <button
          type="button"
          onClick={() => handleReact("love")}
          className={`inline-flex items-center gap-1 px-2 py-1 rounded-lg text-xs font-semibold transition-all duration-150 cursor-pointer ${
            userReaction === "love"
              ? "bg-rose-500/15 text-rose-600 dark:text-rose-400 border border-rose-500/30"
              : "text-muted-foreground hover:text-foreground hover:bg-secondary/60"
          }`}
          title={lang === "bn" ? "ভালোবাসা" : "Love"}
        >
          <Heart className={`size-3.5 ${userReaction === "love" ? "fill-rose-500 text-rose-500" : ""}`} />
          <span>{formatCount(counts.loves)}</span>
        </button>

        {/* Dislike */}
        <button
          type="button"
          onClick={() => handleReact("dislike")}
          className={`inline-flex items-center gap-1 px-2 py-1 rounded-lg text-xs font-semibold transition-all duration-150 cursor-pointer ${
            userReaction === "dislike"
              ? "bg-amber-500/15 text-amber-600 dark:text-amber-400 border border-amber-500/30"
              : "text-muted-foreground hover:text-foreground hover:bg-secondary/60"
          }`}
          title={lang === "bn" ? "অপছন্দ" : "Dislike"}
        >
          <ThumbsDown className={`size-3.5 ${userReaction === "dislike" ? "fill-amber-500 text-amber-500" : ""}`} />
          <span>{formatCount(counts.dislikes)}</span>
        </button>
      </div>
    );
  }

  // Full detailed variant (prominently placed at the bottom of the article)
  return (
    <div
      className={`rounded-2xl border border-border/80 bg-gradient-to-b from-card via-card to-card/60 p-5 sm:p-6 shadow-xs transition-all ${className}`}
    >
      <div className="flex flex-col sm:flex-row items-center justify-between gap-4 border-b border-border/60 pb-4 mb-5">
        <div className="text-center sm:text-left space-y-1">
          <div className="inline-flex items-center gap-1.5 text-xs font-bold text-primary tracking-wide uppercase">
            <Sparkles className="size-3.5 text-primary" />
            <span>{lang === "bn" ? "পাঠক প্রতিক্রিয়া" : "Reader Reactions"}</span>
          </div>
          <h3 className="text-base sm:text-lg font-bold text-foreground font-serif">
            {lang === "bn"
              ? "এই লেখাটি আপনার কেমন লাগলো? অনুভূতি প্রকাশ করুন"
              : "How was this article? Share your reaction"}
          </h3>
          <p className="text-xs text-muted-foreground font-serif">
            {lang === "bn"
              ? "একটি ক্লিকেই লাইক, লাভ বা আপনার মতামত প্রদান করতে পারেন"
              : "One-click to Like, Love, or share your valuable thoughts"}
          </p>
        </div>

        {/* Total badge */}
        <div className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-secondary/80 border border-border/60 text-xs font-semibold text-foreground/90 shrink-0">
          <Flame className="size-3.5 text-primary" />
          <span>
            {lang === "bn"
              ? `মোট প্রতিক্রিয়া: ${formatCount(counts.total)}`
              : `Total: ${formatCount(counts.total)}`}
          </span>
        </div>
      </div>

      {/* 3 Interactive Buttons */}
      <div className="grid grid-cols-3 gap-2.5 sm:gap-4">
        {/* 1. LIKE BUTTON */}
        <button
          type="button"
          onClick={() => handleReact("like")}
          className={`group relative flex flex-col items-center justify-center p-3 sm:p-4 rounded-xl border text-center transition-all duration-200 cursor-pointer select-none ${
            userReaction === "like"
              ? "bg-blue-500/15 border-blue-500/70 text-blue-600 dark:text-blue-400 ring-2 ring-blue-500/20 shadow-sm scale-[1.02]"
              : "bg-card hover:bg-blue-500/5 border-border/80 hover:border-blue-500/30 text-foreground/80 hover:text-blue-600 active:scale-95"
          } ${animatingReaction === "like" ? "animate-bounce" : ""}`}
        >
          <div className="flex items-center justify-center size-9 sm:size-10 rounded-full bg-blue-500/10 group-hover:bg-blue-500/20 transition-colors mb-2">
            <ThumbsUp
              className={`size-4 sm:size-5 transition-transform group-hover:scale-110 ${
                userReaction === "like" ? "fill-blue-600 text-blue-600 dark:fill-blue-400 dark:text-blue-400" : "text-blue-500"
              }`}
            />
          </div>
          <span className="text-xs sm:text-sm font-bold block tracking-tight">
            {lang === "bn" ? "লাইক" : "Like"}
          </span>
          <span className="text-[11px] sm:text-xs font-semibold font-mono text-muted-foreground group-hover:text-blue-600 transition-colors mt-0.5">
            {formatCount(counts.likes)}
          </span>
          {userReaction === "like" && (
            <span className="absolute top-2 right-2 flex size-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-blue-400 opacity-75" />
              <span className="relative inline-flex rounded-full size-2 bg-blue-500" />
            </span>
          )}
        </button>

        {/* 2. LOVE BUTTON */}
        <button
          type="button"
          onClick={() => handleReact("love")}
          className={`group relative flex flex-col items-center justify-center p-3 sm:p-4 rounded-xl border text-center transition-all duration-200 cursor-pointer select-none ${
            userReaction === "love"
              ? "bg-rose-500/15 border-rose-500/70 text-rose-600 dark:text-rose-400 ring-2 ring-rose-500/20 shadow-sm scale-[1.02]"
              : "bg-card hover:bg-rose-500/5 border-border/80 hover:border-rose-500/30 text-foreground/80 hover:text-rose-600 active:scale-95"
          } ${animatingReaction === "love" ? "animate-bounce" : ""}`}
        >
          <div className="flex items-center justify-center size-9 sm:size-10 rounded-full bg-rose-500/10 group-hover:bg-rose-500/20 transition-colors mb-2">
            <Heart
              className={`size-4 sm:size-5 transition-transform group-hover:scale-110 ${
                userReaction === "love" ? "fill-rose-600 text-rose-600 dark:fill-rose-400 dark:text-rose-400" : "text-rose-500"
              }`}
            />
          </div>
          <span className="text-xs sm:text-sm font-bold block tracking-tight">
            {lang === "bn" ? "ভালোবাসা" : "Love"}
          </span>
          <span className="text-[11px] sm:text-xs font-semibold font-mono text-muted-foreground group-hover:text-rose-600 transition-colors mt-0.5">
            {formatCount(counts.loves)}
          </span>
          {userReaction === "love" && (
            <span className="absolute top-2 right-2 flex size-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-rose-400 opacity-75" />
              <span className="relative inline-flex rounded-full size-2 bg-rose-500" />
            </span>
          )}
        </button>

        {/* 3. DISLIKE BUTTON */}
        <button
          type="button"
          onClick={() => handleReact("dislike")}
          className={`group relative flex flex-col items-center justify-center p-3 sm:p-4 rounded-xl border text-center transition-all duration-200 cursor-pointer select-none ${
            userReaction === "dislike"
              ? "bg-amber-500/15 border-amber-500/70 text-amber-600 dark:text-amber-400 ring-2 ring-amber-500/20 shadow-sm scale-[1.02]"
              : "bg-card hover:bg-amber-500/5 border-border/80 hover:border-amber-500/30 text-foreground/80 hover:text-amber-600 active:scale-95"
          } ${animatingReaction === "dislike" ? "animate-bounce" : ""}`}
        >
          <div className="flex items-center justify-center size-9 sm:size-10 rounded-full bg-amber-500/10 group-hover:bg-amber-500/20 transition-colors mb-2">
            <ThumbsDown
              className={`size-4 sm:size-5 transition-transform group-hover:scale-110 ${
                userReaction === "dislike" ? "fill-amber-600 text-amber-600 dark:fill-amber-400 dark:text-amber-400" : "text-amber-500"
              }`}
            />
          </div>
          <span className="text-xs sm:text-sm font-bold block tracking-tight">
            {lang === "bn" ? "অপছন্দ" : "Dislike"}
          </span>
          <span className="text-[11px] sm:text-xs font-semibold font-mono text-muted-foreground group-hover:text-amber-600 transition-colors mt-0.5">
            {formatCount(counts.dislikes)}
          </span>
          {userReaction === "dislike" && (
            <span className="absolute top-2 right-2 flex size-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-amber-400 opacity-75" />
              <span className="relative inline-flex rounded-full size-2 bg-amber-500" />
            </span>
          )}
        </button>
      </div>

      {/* Footer reassurance info */}
      <div className="mt-4 pt-3 border-t border-border/50 flex items-center justify-between text-[11px] text-muted-foreground">
        <span>
          {userReaction ? (
            <span className="inline-flex items-center gap-1 text-emerald-600 dark:text-emerald-400 font-medium">
              <Check className="size-3" />
              {userReaction === "like" && (lang === "bn" ? "আপনার লাইক রেকর্ড করা হয়েছে" : "You liked this post")}
              {userReaction === "love" && (lang === "bn" ? "আপনার ভালোবাসা রেকর্ড করা হয়েছে" : "You loved this post")}
              {userReaction === "dislike" && (lang === "bn" ? "আপনার মতামত রেকর্ড করা হয়েছে" : "Your feedback is recorded")}
            </span>
          ) : (
            <span>{lang === "bn" ? "আপনার যেকোনো প্রতিক্রিয়া সম্পূর্ণ বেনামী ও সুরক্ষিত" : "Reactions are anonymous and instant"}</span>
          )}
        </span>
        <span className="hidden sm:inline font-serif italic text-muted-foreground/80">
          {lang === "bn" ? "কুরআন অন্বেষা কমিউনিটি" : "Quran Explore Community"}
        </span>
      </div>
    </div>
  );
}
