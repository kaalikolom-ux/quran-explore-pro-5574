import React, { useState } from "react";
import {
  Share2,
  Check,
  Copy,
  Facebook,
  Twitter,
  Send,
  MessageCircle,
  Linkedin,
} from "lucide-react";
import { toast } from "sonner";
import { useSocialMediaSettings } from "@/lib/site";
import { usePrefs } from "@/lib/prefs";

interface SocialShareBarProps {
  title: string;
  url?: string;
  summary?: string;
  className?: string;
}

export function SocialShareBar({
  title,
  url,
  summary,
  className = "",
}: SocialShareBarProps) {
  const { lang } = usePrefs();
  const { data: socialSettings } = useSocialMediaSettings();
  const [copied, setCopied] = useState(false);

  // If admin has disabled post sharing globally
  if (socialSettings && socialSettings.enablePostSharing === false) {
    return null;
  }

  // Get current URL safely
  const shareUrl =
    url || (typeof window !== "undefined" ? window.location.href : "https://wooniche.com");
  const shareTitle = title || "কুরআন অন্বেষা — Quran Explorer";
  const shareText = summary ? `${shareTitle} — ${summary}` : shareTitle;

  const handleCopyLink = async () => {
    try {
      if (navigator?.clipboard?.writeText) {
        await navigator.clipboard.writeText(shareUrl);
      } else {
        const textarea = document.createElement("textarea");
        textarea.value = shareUrl;
        document.body.appendChild(textarea);
        textarea.select();
        document.execCommand("copy");
        document.body.removeChild(textarea);
      }
      setCopied(true);
      toast.success(
        lang === "en"
          ? "Link copied to clipboard!"
          : "পোস্টের লিংক সফলভাবে কপি করা হয়েছে!"
      );
      setTimeout(() => setCopied(false), 2500);
    } catch {
      toast.error(lang === "en" ? "Failed to copy link" : "লিংক কপি করা যায়নি");
    }
  };

  const handleNativeShare = async () => {
    if (navigator.share) {
      try {
        await navigator.share({
          title: shareTitle,
          text: shareText,
          url: shareUrl,
        });
      } catch (err: any) {
        if (err.name !== "AbortError") {
          handleCopyLink();
        }
      }
    } else {
      handleCopyLink();
    }
  };

  const shareLinks = [
    {
      name: "Facebook",
      icon: Facebook,
      href: `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(shareUrl)}`,
      color: "bg-[#1877F2]/10 hover:bg-[#1877F2] text-[#1877F2] hover:text-white border-[#1877F2]/30",
    },
    {
      name: "X (Twitter)",
      icon: Twitter,
      href: `https://twitter.com/intent/tweet?url=${encodeURIComponent(shareUrl)}&text=${encodeURIComponent(shareTitle)}`,
      color: "bg-[#1DA1F2]/10 hover:bg-[#1DA1F2] text-[#1DA1F2] hover:text-white border-[#1DA1F2]/30",
    },
    {
      name: "WhatsApp",
      icon: MessageCircle,
      href: `https://api.whatsapp.com/send?text=${encodeURIComponent(`${shareTitle} ${shareUrl}`)}`,
      color: "bg-[#25D366]/10 hover:bg-[#25D366] text-[#25D366] hover:text-white border-[#25D366]/30",
    },
    {
      name: "Telegram",
      icon: Send,
      href: `https://t.me/share/url?url=${encodeURIComponent(shareUrl)}&text=${encodeURIComponent(shareTitle)}`,
      color: "bg-[#229ED9]/10 hover:bg-[#229ED9] text-[#229ED9] hover:text-white border-[#229ED9]/30",
    },
    {
      name: "LinkedIn",
      icon: Linkedin,
      href: `https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(shareUrl)}`,
      color: "bg-[#0A66C2]/10 hover:bg-[#0A66C2] text-[#0A66C2] hover:text-white border-[#0A66C2]/30",
    },
  ];

  return (
    <div
      className={`rounded-2xl border border-border/70 bg-card/60 p-4 sm:p-5 backdrop-blur-xs shadow-2xs ${className}`}
      role="region"
      aria-label={lang === "en" ? "Share this article" : "পোস্টটি সোশ্যাল মিডিয়ায় শেয়ার করুন"}
    >
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3.5">
        <div className="flex items-center gap-2">
          <div className="flex size-8 items-center justify-center rounded-xl bg-primary/10 text-primary border border-primary/20">
            <Share2 className="size-4" />
          </div>
          <div>
            <h3 className="text-xs sm:text-sm font-bold text-foreground">
              {lang === "en" ? "Share this article" : "পোস্টটি শেয়ার করুন"}
            </h3>
            <p className="text-[11px] text-muted-foreground">
              {lang === "en"
                ? "Spread the knowledge with your friends & family"
                : "বন্ধুবান্ধব ও সামাজিক মাধ্যমে ছড়িয়ে দিন"}
            </p>
          </div>
        </div>

        {/* Share Action Buttons */}
        <div className="flex flex-wrap items-center gap-1.5 sm:gap-2">
          {shareLinks.map((item) => {
            const Icon = item.icon;
            return (
              <a
                key={item.name}
                href={item.href}
                target="_blank"
                rel="noopener noreferrer nofollow"
                aria-label={`${item.name} এ শেয়ার করুন`}
                title={`${item.name} এ শেয়ার করুন`}
                className={`flex size-8.5 sm:size-9 items-center justify-center rounded-xl border transition-all duration-200 hover:scale-110 active:scale-95 cursor-pointer shadow-2xs ${item.color}`}
              >
                <Icon className="size-4" />
              </a>
            );
          })}

          {/* Native Web Share Button (if supported) */}
          {typeof navigator !== "undefined" && "share" in navigator && (
            <button
              type="button"
              onClick={handleNativeShare}
              title={lang === "en" ? "More share options" : "অন্যান্য অ্যাপে শেয়ার করুন"}
              className="hidden sm:flex size-8.5 sm:size-9 items-center justify-center rounded-xl border border-border bg-secondary/80 hover:bg-secondary text-foreground transition-all duration-200 hover:scale-110 active:scale-95 cursor-pointer shadow-2xs"
            >
              <Share2 className="size-4 text-primary" />
            </button>
          )}

          {/* Copy Link Button */}
          <button
            type="button"
            onClick={handleCopyLink}
            title={lang === "en" ? "Copy link" : "পোস্টের লিংক কপি করুন"}
            className={`flex h-8.5 sm:h-9 items-center gap-1.5 px-3 rounded-xl border text-xs font-semibold transition-all duration-200 cursor-pointer shadow-2xs ${
              copied
                ? "bg-emerald-600/15 border-emerald-500/50 text-emerald-600 dark:text-emerald-400"
                : "border-border/80 bg-background/80 hover:bg-secondary text-foreground hover:scale-105 active:scale-95"
            }`}
          >
            {copied ? (
              <>
                <Check className="size-3.5 text-emerald-600 dark:text-emerald-400" />
                <span>{lang === "en" ? "Copied!" : "কপি হয়েছে!"}</span>
              </>
            ) : (
              <>
                <Copy className="size-3.5 text-muted-foreground" />
                <span>{lang === "en" ? "Copy Link" : "লিংক কপি"}</span>
              </>
            )}
          </button>
        </div>
      </div>
    </div>
  );
}
