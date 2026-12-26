import React, { useEffect, useState } from "react";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { Share2, Copy, Check, Mail } from "lucide-react";
import { toast } from "sonner";
import { formatNumberBn } from "@/lib/visitorTracker";

export type ShareChannel =
  | "facebook"
  | "whatsapp"
  | "x"
  | "telegram"
  | "email"
  | "copy";

export interface ShareCounts {
  facebook: number;
  whatsapp: number;
  x: number;
  telegram: number;
  email: number;
  copy: number;
  total: number;
}

const EMPTY_SHARE_COUNTS: ShareCounts = {
  facebook: 0,
  whatsapp: 0,
  x: 0,
  telegram: 0,
  email: 0,
  copy: 0,
  total: 0,
};

interface SocialShareBarProps {
  url?: string;
  slug?: string;
  title?: string;
  summary?: string;
  className?: string;
  lang?: "bn" | "en";
  variant?: "inline" | "floating-vertical" | "mobile-bottom" | "embedded-row";
  showCounts?: boolean;
}

interface ShareChannelMeta {
  id: ShareChannel;
  labelBn: string;
  labelEn: string;
  shortLabel: string;
  pillClass: string;
  bubbleClass: string;
  renderIcon: (copied: boolean, sizeClass?: string) => React.ReactNode;
  buildHref?: (encodedUrl: string, encodedTitle: string, encodedMailBody: string) => string;
}

const CHANNEL_CONFIGS: ShareChannelMeta[] = [
  {
    id: "facebook",
    labelBn: "Facebook-এ শেয়ার করুন",
    labelEn: "Share on Facebook",
    shortLabel: "Facebook",
    pillClass:
      "bg-[#1877F2]/12 hover:bg-[#1877F2]/22 text-[#125ec4] dark:text-[#60a5fa] border-[#1877F2]/25",
    bubbleClass:
      "bg-[#1877F2]/15 text-[#125ec4] dark:text-[#93c5fd] border-[#1877F2]/30",
    renderIcon: (_copied, sizeClass = "size-3.5") => (
      <svg className={`${sizeClass} fill-current shrink-0`} viewBox="0 0 24 24" width="16" height="16">
        <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
      </svg>
    ),
    buildHref: (encodedUrl) => `https://www.facebook.com/sharer/sharer.php?u=${encodedUrl}`,
  },
  {
    id: "whatsapp",
    labelBn: "WhatsApp-এ শেয়ার করুন",
    labelEn: "Share on WhatsApp",
    shortLabel: "WhatsApp",
    pillClass:
      "bg-[#25D366]/14 hover:bg-[#25D366]/24 text-[#147a3b] dark:text-[#4ade80] border-[#25D366]/30",
    bubbleClass:
      "bg-[#25D366]/18 text-[#147a3b] dark:text-[#86efac] border-[#25D366]/35",
    renderIcon: (_copied, sizeClass = "size-3.5") => (
      <svg className={`${sizeClass} fill-current shrink-0`} viewBox="0 0 24 24" width="16" height="16">
        <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946.003-6.556 5.338-11.891 11.893-11.891 3.181.001 6.167 1.24 8.413 3.488 2.245 2.248 3.481 5.236 3.48 8.414-.003 6.557-5.338 11.892-11.893 11.892-1.99-.001-3.951-.5-5.688-1.448l-6.305 1.654zm6.597-3.807c1.676.995 3.276 1.591 5.392 1.592 5.448 0 9.886-4.434 9.889-9.885.002-5.462-4.415-9.89-9.881-9.892-5.452 0-9.887 4.434-9.889 9.884-.001 2.225.651 3.891 1.746 5.634l-.999 3.648 3.742-.981z" />
      </svg>
    ),
    buildHref: (encodedUrl, encodedTitle) =>
      `https://api.whatsapp.com/send?text=${encodedTitle}%20${encodedUrl}`,
  },
  {
    id: "x",
    labelBn: "X-এ শেয়ার করুন",
    labelEn: "Share on X",
    shortLabel: "X",
    pillClass:
      "bg-foreground/8 hover:bg-foreground/15 text-foreground border-foreground/20",
    bubbleClass:
      "bg-foreground/10 text-foreground border-foreground/20",
    renderIcon: (_copied, sizeClass = "size-3.5") => (
      <svg className={`${sizeClass} fill-current shrink-0`} viewBox="0 0 24 24" width="16" height="16">
        <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
      </svg>
    ),
    buildHref: (encodedUrl, encodedTitle) =>
      `https://twitter.com/intent/tweet?text=${encodedTitle}&url=${encodedUrl}`,
  },
  {
    id: "telegram",
    labelBn: "Telegram-এ শেয়ার করুন",
    labelEn: "Share on Telegram",
    shortLabel: "Telegram",
    pillClass:
      "bg-[#229ED9]/12 hover:bg-[#229ED9]/22 text-[#1273a3] dark:text-[#38bdf8] border-[#229ED9]/28",
    bubbleClass:
      "bg-[#229ED9]/16 text-[#1273a3] dark:text-[#7dd3fc] border-[#229ED9]/32",
    renderIcon: (_copied, sizeClass = "size-3.5") => (
      <svg className={`${sizeClass} fill-current shrink-0`} viewBox="0 0 24 24" width="16" height="16">
        <path d="M11.944 0A12 12 0 0 0 0 12a12 12 0 0 0 12 12 12 12 0 0 0 12-12A12 12 0 0 0 12 0a12 12 0 0 0-.056 0zm4.962 7.224c.1-.002.321.023.465.14a.506.506 0 0 1 .171.325c.016.093.036.306.02.472-.18 1.898-.962 6.502-1.36 8.627-.168.9-.499 1.201-.82 1.23-.696.065-1.225-.46-1.9-.902-1.056-.693-1.653-1.124-2.678-1.8-1.185-.78-.417-1.21.258-1.91.177-.184 3.247-2.977 3.307-3.23.007-.032.014-.15-.056-.212s-.174-.041-.249-.024c-.106.024-1.793 1.14-5.061 3.345-.48.33-.913.49-1.302.48-.428-.008-1.252-.241-1.865-.44-.752-.245-1.349-.374-1.297-.789.027-.216.325-.437.893-.663 3.498-1.524 5.83-2.529 6.998-3.014 3.332-1.386 4.025-1.627 4.476-1.635z" />
      </svg>
    ),
    buildHref: (encodedUrl, encodedTitle) =>
      `https://t.me/share/url?url=${encodedUrl}&text=${encodedTitle}`,
  },
  {
    id: "email",
    labelBn: "ইমেইলে শেয়ার করুন",
    labelEn: "Share via Email",
    shortLabel: "Email",
    pillClass:
      "bg-amber-600/12 hover:bg-amber-600/22 text-amber-800 dark:text-amber-300 border-amber-600/28",
    bubbleClass:
      "bg-amber-600/16 text-amber-900 dark:text-amber-200 border-amber-600/32",
    renderIcon: (_copied, sizeClass = "size-3.5") => <Mail className={`${sizeClass} shrink-0`} />,
    buildHref: (_encodedUrl, encodedTitle, encodedMailBody) =>
      `mailto:?subject=${encodedTitle}&body=${encodedMailBody}`,
  },
  {
    id: "copy",
    labelBn: "লিংক কপি করুন",
    labelEn: "Copy Link",
    shortLabel: "Copy",
    pillClass:
      "bg-background/70 hover:bg-background text-foreground border-border/80",
    bubbleClass:
      "bg-primary/12 text-primary border-primary/25",
    renderIcon: (copied, sizeClass = "size-3.5") =>
      copied ? (
        <Check className={`${sizeClass} text-emerald-700 dark:text-emerald-400 shrink-0`} />
      ) : (
        <Copy className={`${sizeClass} shrink-0`} />
      ),
  },
];

export function SocialShareBar({
  url,
  slug,
  title = "কুরআন অন্বেষা — শব্দে শব্দে বাংলা অনুবাদ ও গবেষণা",
  summary,
  className = "",
  lang = "bn",
  variant = "inline",
  showCounts,
}: SocialShareBarProps) {
  const queryClient = useQueryClient();
  const [copied, setCopied] = useState(false);
  const [isClient, setIsClient] = useState(false);
  const [activeUrl, setActiveUrl] = useState<string>(() => url || "https://www.quraan.bd/");

  const shouldTrackCounts = Boolean(slug) && (showCounts ?? variant !== "inline");
  const normalizedSlug = slug || "";

  useEffect(() => {
    setIsClient(true);
    if (typeof window !== "undefined") {
      if (url && url !== "https://www.quraan.bd/" && url !== "https://www.quraan.bd") {
        setActiveUrl(url);
      } else {
        setActiveUrl(window.location.href);
      }
    }
  }, [url]);

  const { data: shareCounts = EMPTY_SHARE_COUNTS } = useQuery<ShareCounts>({
    queryKey: ["article-shares", normalizedSlug],
    enabled: Boolean(slug) && shouldTrackCounts && isClient,
    queryFn: async () => {
      try {
        const res = await fetch(
          `/api/public/shares?slug=${encodeURIComponent(normalizedSlug)}`,
          { headers: { Accept: "application/json" } },
        );
        if (!res.ok) throw new Error("Failed to load share counts");
        const json = await res.json();
        return {
          facebook: Number(json.facebook) || 0,
          whatsapp: Number(json.whatsapp) || 0,
          x: Number(json.x) || 0,
          telegram: Number(json.telegram) || 0,
          email: Number(json.email) || 0,
          copy: Number(json.copy) || 0,
          total: Number(json.total) || 0,
        };
      } catch {
        return { ...EMPTY_SHARE_COUNTS };
      }
    },
    staleTime: 15000,
  });

  const trackShareMutation = useMutation({
    mutationFn: async (channel: ShareChannel) => {
      if (!normalizedSlug) return null;
      const res = await fetch("/api/public/shares", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        keepalive: true,
        body: JSON.stringify({ slug: normalizedSlug, channel }),
      });
      if (!res.ok) throw new Error("Failed to record share");
      return res.json();
    },
    onMutate: async (channel) => {
      if (!normalizedSlug) return { prev: EMPTY_SHARE_COUNTS };
      await queryClient.cancelQueries({ queryKey: ["article-shares", normalizedSlug] });
      const prev =
        queryClient.getQueryData<ShareCounts>(["article-shares", normalizedSlug]) ||
        shareCounts;
      const next: ShareCounts = {
        ...prev,
        [channel]: (prev[channel] || 0) + 1,
        total: (prev.total || 0) + 1,
      };
      queryClient.setQueryData(["article-shares", normalizedSlug], next);
      return { prev };
    },
    onSuccess: (data) => {
      if (data && normalizedSlug) {
        queryClient.setQueryData<ShareCounts>(["article-shares", normalizedSlug], {
          facebook: Number(data.facebook) || 0,
          whatsapp: Number(data.whatsapp) || 0,
          x: Number(data.x) || 0,
          telegram: Number(data.telegram) || 0,
          email: Number(data.email) || 0,
          copy: Number(data.copy) || 0,
          total: Number(data.total) || 0,
        });
      }
    },
    onError: (_err, _channel, context) => {
      if (context?.prev && normalizedSlug) {
        queryClient.setQueryData(["article-shares", normalizedSlug], context.prev);
      }
    },
  });

  const encodedUrl = encodeURIComponent(activeUrl);
  const encodedTitle = encodeURIComponent(title);
  const mailBodyText = summary
    ? `${title}\n\n${summary}\n\n${activeUrl}`
    : `${title}\n\n${activeUrl}`;
  const encodedMailBody = encodeURIComponent(mailBodyText);

  const formatBubbleCount = (num: number) => {
    const safe = isClient ? Math.max(0, Number(num) || 0) : 0;
    return lang === "bn" ? formatNumberBn(safe) : String(safe);
  };

  const handleTrackChannel = (channel: ShareChannel) => {
    if (!normalizedSlug || !shouldTrackCounts) return;
    trackShareMutation.mutate(channel);
  };

  const handleCopy = () => {
    const targetUrl =
      activeUrl || (typeof window !== "undefined" ? window.location.href : "https://www.quraan.bd/");
    if (typeof navigator !== "undefined" && navigator.clipboard) {
      navigator.clipboard.writeText(targetUrl);
      setCopied(true);
      toast.success(lang === "bn" ? "পোস্টের লিংক কপি করা হয়েছে" : "Post link copied to clipboard");
      setTimeout(() => setCopied(false), 2500);
    }
    handleTrackChannel("copy");
  };

  const getDisplayLabel = (ch: ShareChannelMeta) => {
    if (ch.id === "copy") {
      return copied
        ? lang === "bn"
          ? "কপি!"
          : "Copied!"
        : lang === "bn"
        ? "লিংক কপি"
        : variant === "mobile-bottom"
        ? "Copy"
        : "Copy Link";
    }
    if (ch.id === "email") {
      return lang === "bn" ? "ইমেইল" : "Email";
    }
    return ch.shortLabel;
  };

  const renderChannelButton = (
    ch: ShareChannelMeta,
    mode: "vertical" | "mobile" | "compact-row" | "inline",
  ) => {
    const label = lang === "bn" ? ch.labelBn : ch.labelEn;
    const countVal = formatBubbleCount(shareCounts[ch.id]);
    const isVertical = mode === "vertical";
    const isCompactIcon = isVertical || mode === "compact-row";

    const pillClass =
      mode === "vertical"
        ? `group flex items-center justify-between gap-2.5 px-3.5 py-2.5 rounded-xl border text-xs font-semibold transition-all duration-150 hover:scale-[1.03] active:scale-95 cursor-pointer ${ch.pillClass}`
        : mode === "compact-row"
        ? `inline-flex items-center gap-1 px-2 py-1.5 rounded-xl border text-xs font-semibold transition-all duration-150 hover:scale-[1.03] active:scale-95 cursor-pointer ${ch.pillClass}`
        : mode === "mobile"
        ? `inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-xl border text-xs font-semibold transition-all duration-150 active:scale-95 cursor-pointer ${ch.pillClass}`
        : `inline-flex items-center gap-1 px-2.5 py-1 rounded-md border text-[11px] font-medium transition-colors cursor-pointer ${ch.pillClass}`;

    const bubbleClass =
      mode === "inline"
        ? `inline-flex items-center justify-center min-w-[18px] h-4 px-1 rounded-full border text-[10px] font-bold leading-none tabular-nums ml-0.5 ${ch.bubbleClass}`
        : mode === "vertical"
        ? `inline-flex items-center justify-center min-w-[34px] h-[22px] px-2 rounded-full border text-[11px] font-bold leading-none tabular-nums ${ch.bubbleClass}`
        : `inline-flex items-center justify-center min-w-[20px] h-[18px] px-1.5 rounded-full border text-[10px] font-bold leading-none tabular-nums ${ch.bubbleClass}`;

    const inner = (
      <>
        {ch.renderIcon(ch.id === "copy" ? copied : false, isVertical ? "size-4" : "size-3.5")}
        {!isCompactIcon && <span>{getDisplayLabel(ch)}</span>}
        {shouldTrackCounts && (
          <span data-share-bubble={ch.id} className={bubbleClass}>
            {countVal}
          </span>
        )}
      </>
    );

    const wrapTooltip = (btn: React.ReactNode) =>
      mode === "compact-row" ? (
        <div key={ch.id} className="relative group">
          {btn}
          <div
            role="tooltip"
            className="pointer-events-none opacity-0 transition-all duration-150 absolute left-1/2 -translate-x-1/2 bottom-full mb-2 translate-y-1 group-hover:opacity-100 group-hover:translate-y-0 z-50 whitespace-nowrap rounded-lg border border-[#c4aa82]/70 dark:border-[#b88e58]/45 bg-[#1b1f1d] text-[#f4ede2] dark:bg-[#fbf7f0] dark:text-[#17201c] px-2.5 py-1 text-[10px] font-bold shadow-lg"
          >
            {label}
          </div>
        </div>
      ) : (
        btn
      );

    if (ch.id === "copy") {
      return wrapTooltip(
        <button
          key={ch.id}
          type="button"
          onClick={handleCopy}
          aria-label={label}
          title={label}
          className={pillClass}
        >
          {inner}
        </button>,
      );
    }

    const isEmail = ch.id === "email";
    const href = ch.buildHref?.(encodedUrl, encodedTitle, encodedMailBody) || "#";

    return wrapTooltip(
      <a
        key={ch.id}
        href={href}
        target={isEmail ? undefined : "_blank"}
        rel={isEmail ? undefined : "noopener noreferrer"}
        onClick={() => handleTrackChannel(ch.id)}
        aria-label={label}
        title={label}
        className={pillClass}
      >
        {inner}
      </a>,
    );
  };

  if (variant === "floating-vertical") {
    return (
      <div
        data-share-variant="floating-vertical"
        className={`relative z-20 flex flex-col items-stretch gap-2.5 rounded-2xl border border-border bg-card/95 p-3 shadow-sm backdrop-blur-md transition-colors ${className}`}
      >
        <div className="flex flex-col items-center gap-1 pb-2 border-b border-border/60 text-center">
          <div className="inline-flex items-center gap-1.5 text-[11px] font-bold tracking-wide text-primary">
            <Share2 className="size-3.5 shrink-0" />
            <span>{lang === "bn" ? "শেয়ার" : "Share"}</span>
          </div>
          {shouldTrackCounts && (
            <span
              data-share-total-badge="true"
              className="inline-flex items-center justify-center rounded-full bg-primary/12 text-primary border border-primary/25 px-2.5 py-0.5 text-[11px] font-bold tabular-nums leading-none"
              title={lang === "bn" ? "মোট শেয়ার সংখ্যা" : "Total shares"}
            >
              {formatBubbleCount(shareCounts.total)}
            </span>
          )}
        </div>

        <div className="flex flex-col gap-2">
          {CHANNEL_CONFIGS.map((ch) => renderChannelButton(ch, "vertical"))}
        </div>
      </div>
    );
  }

  if (variant === "embedded-row") {
    return (
      <div
        data-share-variant="embedded-row"
        className={`flex flex-wrap sm:flex-nowrap items-center gap-1.5 shrink-0 ${className}`}
      >
        <div className="inline-flex items-center gap-1 text-xs font-bold tracking-wide text-primary shrink-0 mr-0.5">
          <Share2 className="size-3.5 shrink-0" />
          <span>{lang === "bn" ? "শেয়ার" : "Share"}</span>
          {shouldTrackCounts && (
            <span
              data-share-total-badge="true"
              className="inline-flex items-center justify-center rounded-full bg-primary/12 text-primary border border-primary/25 px-1.5 py-0.5 text-[10px] font-bold tabular-nums leading-none"
              title={lang === "bn" ? "মোট শেয়ার সংখ্যা" : "Total shares"}
            >
              {formatBubbleCount(shareCounts.total)}
            </span>
          )}
        </div>

        <div className="flex flex-wrap sm:flex-nowrap items-center gap-1.5">
          {CHANNEL_CONFIGS.map((ch) => renderChannelButton(ch, "compact-row"))}
        </div>
      </div>
    );
  }

  if (variant === "mobile-bottom") {
    return (
      <div
        data-share-variant="mobile-bottom"
        className={`relative z-20 rounded-2xl border border-border bg-card/95 p-4 shadow-xs space-y-3 transition-colors ${className}`}
      >
        <div className="flex items-center justify-between gap-2 pb-2.5 border-b border-border/60">
          <div className="flex items-center gap-2 text-xs sm:text-sm font-bold text-foreground">
            <Share2 className="size-4 text-primary shrink-0" />
            <span>{lang === "bn" ? "পোস্টটি শেয়ার করুন" : "Share this post"}</span>
          </div>
          {shouldTrackCounts && (
            <span
              data-share-total-badge="true"
              className="inline-flex items-center gap-1 rounded-full bg-primary/12 text-primary border border-primary/25 px-2.5 py-0.5 text-[11px] font-bold tabular-nums"
            >
              <span>{lang === "bn" ? "মোট শেয়ার:" : "Total shares:"}</span>
              <span>{formatBubbleCount(shareCounts.total)}</span>
            </span>
          )}
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {CHANNEL_CONFIGS.map((ch) => renderChannelButton(ch, "mobile"))}
        </div>
      </div>
    );
  }

  return (
    <div className={`flex items-center gap-2 flex-wrap ${className}`}>
      <span className="text-xs font-semibold text-muted-foreground flex items-center gap-1.5 shrink-0">
        <Share2 className="size-3.5 text-primary" />
        <span>{lang === "bn" ? "শেয়ার করুন:" : "Share:"}</span>
      </span>

      <div className="flex items-center gap-1.5 flex-wrap">
        {CHANNEL_CONFIGS.map((ch) => renderChannelButton(ch, "inline"))}
      </div>
    </div>
  );
}
