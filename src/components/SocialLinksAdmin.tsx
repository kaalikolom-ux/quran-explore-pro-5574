import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useEffect, useState } from "react";
import {
  ArrowDown,
  ArrowUp,
  ExternalLink,
  Eye,
  Plus,
  RefreshCw,
  RotateCcw,
  Save,
  Share2,
  Trash2,
} from "lucide-react";
import { toast } from "sonner";

import { SOCIAL_PLATFORMS, socialIconFor } from "@/components/SocialLinks";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import {
  DEFAULT_SOCIAL_MEDIA_SETTINGS,
  fetchPublicSettings,
  savePublicSiteSetting,
  useSocialMediaSettings,
  type SocialLinkItem,
  type SocialMediaSettings,
} from "@/lib/site";

const PLATFORM_OPTIONS: Array<{ value: string; label: string; placeholder: string }> = [
  { value: "facebook", label: "Facebook", placeholder: "https://facebook.com/yourpage" },
  { value: "youtube", label: "YouTube", placeholder: "https://youtube.com/@yourchannel" },
  { value: "twitter", label: "Twitter / X", placeholder: "https://x.com/yourhandle" },
  { value: "x", label: "X (Twitter)", placeholder: "https://x.com/yourhandle" },
  { value: "instagram", label: "Instagram", placeholder: "https://instagram.com/yourhandle" },
  { value: "telegram", label: "Telegram", placeholder: "https://t.me/yourchannel" },
  { value: "whatsapp", label: "WhatsApp", placeholder: "https://wa.me/8801XXXXXXXXX" },
  { value: "linkedin", label: "LinkedIn", placeholder: "https://linkedin.com/company/yourpage" },
  { value: "github", label: "GitHub", placeholder: "https://github.com/yourusername" },
  { value: "email", label: "Email", placeholder: "mailto:info@quraan.bd" },
  { value: "website", label: "Website / Custom", placeholder: "https://www.quraan.bd" },
];

function isValidSocialUrl(url: string): boolean {
  const trimmed = url.trim();
  return /^https?:\/\/.+/i.test(trimmed) || /^mailto:.+/i.test(trimmed);
}

export function SocialLinksAdmin() {
  const queryClient = useQueryClient();
  const socialQuery = useSocialMediaSettings();
  const [settings, setSettings] = useState<SocialMediaSettings>(DEFAULT_SOCIAL_MEDIA_SETTINGS);

  useEffect(() => {
    if (socialQuery.data) {
      setSettings({
        ...DEFAULT_SOCIAL_MEDIA_SETTINGS,
        ...socialQuery.data,
        links: Array.isArray(socialQuery.data.links)
          ? [...socialQuery.data.links].sort(
              (a, b) => (a.sort_order ?? 999) - (b.sort_order ?? 999)
            )
          : DEFAULT_SOCIAL_MEDIA_SETTINGS.links,
      });
    }
  }, [socialQuery.data]);

  const saveMutation = useMutation({
    mutationFn: async (nextSettings: SocialMediaSettings) => {
      for (const item of nextSettings.links) {
        if (item.enabled && item.url.trim() && !isValidSocialUrl(item.url)) {
          throw new Error(
            `"${item.label || item.platform}" লিংকটি অবশ্যই https:// বা mailto: দিয়ে শুরু হতে হবে।`
          );
        }
      }

      const normalized: SocialMediaSettings = {
        ...nextSettings,
        links: nextSettings.links.map((item, idx) => ({
          ...item,
          platform: item.platform.trim().toLowerCase() || "website",
          label: (item.label || item.platform || "Social").trim(),
          url: item.url.trim(),
          enabled: Boolean(item.enabled && item.url.trim()),
          sort_order: idx + 1,
        })),
      };

      await savePublicSiteSetting("social_media_settings", normalized);
      await fetchPublicSettings(true);
      return normalized;
    },
    onSuccess: (saved) => {
      setSettings(saved);
      queryClient.setQueryData(["site-settings-social-media"], saved);
      queryClient.invalidateQueries({ queryKey: ["site-settings-social-media"] });
      queryClient.invalidateQueries({ queryKey: ["social-links"] });
      queryClient.invalidateQueries({ queryKey: ["admin-social-links"] });
      toast.success("ফুটারের সোশ্যাল মিডিয়া লিংক সফলভাবে আপডেট হয়েছে!");
    },
    onError: (err: Error) => {
      toast.error(err.message || "সোশ্যাল মিডিয়া লিংক সংরক্ষণ করা যায়নি");
    },
  });

  const updateLink = (idx: number, patch: Partial<SocialLinkItem>) => {
    setSettings((prev) => {
      const next = [...prev.links];
      next[idx] = { ...next[idx], ...patch };
      return { ...prev, links: next };
    });
  };

  const moveLink = (idx: number, dir: -1 | 1) => {
    const target = idx + dir;
    if (target < 0 || target >= settings.links.length) return;
    setSettings((prev) => {
      const next = [...prev.links];
      const [moved] = next.splice(idx, 1);
      next.splice(target, 0, moved);
      return {
        ...prev,
        links: next.map((item, i) => ({ ...item, sort_order: i + 1 })),
      };
    });
  };

  const addNewLink = () => {
    setSettings((prev) => ({
      ...prev,
      links: [
        ...prev.links,
        {
          id: `social-custom-${Date.now()}`,
          platform: "website",
          label: "নতুন সোশ্যাল লিংক",
          url: "https://",
          enabled: true,
          sort_order: prev.links.length + 1,
        },
      ],
    }));
  };

  const removeLink = (idx: number) => {
    setSettings((prev) => ({
      ...prev,
      links: prev.links
        .filter((_, i) => i !== idx)
        .map((item, i) => ({ ...item, sort_order: i + 1 })),
    }));
  };

  const previewActive = settings.links.filter(
    (l) => l.enabled && l.url && isValidSocialUrl(l.url)
  );

  return (
    <form
      className="space-y-6"
      onSubmit={(e) => {
        e.preventDefault();
        saveMutation.mutate(settings);
      }}
    >
      {/* ১. লাইভ ফুটার প্রিভিউ ও গ্লোবাল কন্ট্রোল */}
      <div className="rounded-xl border border-border bg-card p-4 sm:p-6 space-y-4 shadow-2xs">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-border/60 pb-3">
          <div>
            <h2 className="text-base font-bold text-foreground flex items-center gap-2">
              <Share2 className="size-4 text-primary" />
              <span>ফুটার সোশ্যাল মিডিয়া লিংক ম্যানেজার</span>
            </h2>
            <p className="text-xs text-muted-foreground mt-0.5">
              ওয়েবসাইটের ফুটারে (সোশ্যাল মিডিয়া সেকশন) ও যোগাযোগ পেজে প্রদর্শিত সকল সোশ্যাল লিংক এখান থেকেই আপডেট, সাজানো এবং চালু/বন্ধ করুন।
            </p>
          </div>
          <div className="flex items-center gap-2.5 shrink-0">
            <Label htmlFor="footer-social-toggle" className="text-xs font-medium cursor-pointer">
              ফুটারে প্রদর্শন করুন
            </Label>
            <Switch
              id="footer-social-toggle"
              checked={settings.showFooterSocial !== false}
              onCheckedChange={(val) =>
                setSettings((prev) => ({ ...prev, showFooterSocial: val }))
              }
            />
          </div>
        </div>

        {/* Live Preview matching SiteFooter */}
        <div className="rounded-lg border border-border/70 bg-background/70 p-4">
          <div className="flex items-center justify-between mb-2">
            <span className="text-[11px] font-semibold text-muted-foreground uppercase tracking-wider flex items-center gap-1.5">
              <Eye className="size-3.5 text-primary" />
              ফুটার লাইভ প্রিভিউ (সোশ্যাল মিডিয়া)
            </span>
            <span className="text-[11px] text-muted-foreground">
              সক্রিয় আইকন: {previewActive.length}টি
            </span>
          </div>

          {settings.showFooterSocial === false ? (
            <p className="text-xs text-amber-600 dark:text-amber-400">
              ফুটার সোশ্যাল আইকন প্রদর্শন বর্তমানে বন্ধ আছে। দেখাতে উপরের সুইচ চালু করুন।
            </p>
          ) : previewActive.length === 0 ? (
            <p className="text-xs text-muted-foreground">
              কোনো সক্রিয় সোশ্যাল লিংক নেই। নিচের তালিকা থেকে লিংক সক্রিয় করুন।
            </p>
          ) : (
            <div className="flex flex-wrap items-center gap-2 pt-1">
              {previewActive.map((item, idx) => {
                const Icon = socialIconFor(item.platform);
                return (
                  <a
                    key={item.id || `${item.platform}-${idx}`}
                    href={item.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    title={`${item.label} (${item.url})`}
                    className="flex size-9 items-center justify-center rounded-xl border border-border/80 bg-card text-muted-foreground hover:text-primary hover:border-primary/40 transition-all"
                  >
                    <Icon className="size-4" />
                  </a>
                );
              })}
            </div>
          )}
        </div>
      </div>

      {/* ২. সোশ্যাল মিডিয়া লিংকের তালিকা ও এডিটর */}
      <div className="rounded-xl border border-border bg-card p-4 sm:p-6 space-y-4 shadow-2xs">
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-border/60 pb-3">
          <div>
            <h3 className="text-sm font-semibold text-foreground">
              প্ল্যাটফর্ম ও ইউআরএল তালিকা ({settings.links.length})
            </h3>
            <p className="text-xs text-muted-foreground">
              পছন্দমতো লিংক এডিট করুন, ↑↓ দিয়ে ক্রম পরিবর্তন করুন এবং ডানপাশের সুইচ দিয়ে ফুটারে চালু/বন্ধ করুন।
            </p>
          </div>
          <div className="flex items-center gap-2">
            <Button
              type="button"
              variant="outline"
              size="sm"
              onClick={() => {
                setSettings((prev) => ({
                  ...prev,
                  links: DEFAULT_SOCIAL_MEDIA_SETTINGS.links,
                }));
                toast.info("ডিফল্ট লিংক লোড হয়েছে — সংরক্ষণ করতে নিচের Save বাটনে ক্লিক করুন");
              }}
              className="h-8 text-xs gap-1.5 cursor-pointer"
            >
              <RotateCcw className="size-3.5" />
              ডিফল্ট রিসেট
            </Button>
            <Button
              type="button"
              variant="outline"
              size="sm"
              onClick={addNewLink}
              className="h-8 text-xs gap-1.5 cursor-pointer"
            >
              <Plus className="size-3.5 text-primary" />
              নতুন লিংক যোগ করুন
            </Button>
          </div>
        </div>

        <div className="space-y-3">
          {settings.links.map((link, idx) => {
            const Icon = socialIconFor(link.platform);
            const platformMeta = PLATFORM_OPTIONS.find(
              (p) => p.value === link.platform.toLowerCase()
            );
            const allPlatformValues = Array.from(
              new Set([
                ...PLATFORM_OPTIONS.map((p) => p.value),
                ...SOCIAL_PLATFORMS,
                link.platform.toLowerCase(),
              ])
            );

            return (
              <div
                key={link.id || `row-${idx}`}
                className="rounded-xl border border-border/80 bg-background/50 p-3 flex flex-col lg:flex-row lg:items-center gap-3 hover:border-primary/40 transition-colors"
              >
                {/* Icon + Platform selector */}
                <div className="flex items-center gap-2.5 lg:w-44 shrink-0">
                  <div className="flex size-9 items-center justify-center rounded-lg border border-primary/20 bg-primary/10 text-primary shrink-0">
                    <Icon className="size-4" />
                  </div>
                  <select
                    aria-label="প্ল্যাটফর্ম"
                    value={link.platform.toLowerCase()}
                    onChange={(e) => {
                      const nextPlat = e.target.value;
                      const opt = PLATFORM_OPTIONS.find((p) => p.value === nextPlat);
                      updateLink(idx, {
                        platform: nextPlat,
                        label:
                          !link.label ||
                          link.label === "নতুন সোশ্যাল লিংক" ||
                          link.label === "Custom Link" ||
                          PLATFORM_OPTIONS.some((p) => p.label === link.label)
                            ? opt?.label || nextPlat
                            : link.label,
                      });
                    }}
                    className="h-8 w-full rounded-md border border-input bg-background px-2 text-xs font-medium"
                  >
                    {allPlatformValues.map((val) => {
                      const opt = PLATFORM_OPTIONS.find((p) => p.value === val);
                      return (
                        <option key={val} value={val}>
                          {opt ? opt.label : val}
                        </option>
                      );
                    })}
                  </select>
                </div>

                {/* Label input */}
                <div className="lg:w-40 shrink-0">
                  <Input
                    value={link.label}
                    onChange={(e) => updateLink(idx, { label: e.target.value })}
                    placeholder="নাম (যেমন: Facebook)"
                    className="h-8 text-xs bg-background"
                  />
                </div>

                {/* URL input */}
                <div className="flex-1 min-w-0">
                  <Input
                    value={link.url}
                    onChange={(e) => updateLink(idx, { url: e.target.value })}
                    placeholder={platformMeta?.placeholder || "https://..."}
                    className="h-8 text-xs bg-background font-mono"
                  />
                </div>

                {/* Controls */}
                <div className="flex items-center justify-end gap-2 shrink-0">
                  <Button
                    type="button"
                    variant="ghost"
                    size="icon"
                    disabled={idx === 0}
                    onClick={() => moveLink(idx, -1)}
                    title="উপরে নিন"
                    className="size-7 cursor-pointer"
                  >
                    <ArrowUp className="size-3.5" />
                  </Button>
                  <Button
                    type="button"
                    variant="ghost"
                    size="icon"
                    disabled={idx === settings.links.length - 1}
                    onClick={() => moveLink(idx, 1)}
                    title="নিচে নিন"
                    className="size-7 cursor-pointer"
                  >
                    <ArrowDown className="size-3.5" />
                  </Button>

                  {link.url && isValidSocialUrl(link.url) && (
                    <a
                      href={link.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      title="লিংক টেস্ট করুন"
                      className="flex size-7 items-center justify-center rounded-md border border-border text-muted-foreground hover:text-primary hover:bg-secondary transition-colors"
                    >
                      <ExternalLink className="size-3.5" />
                    </a>
                  )}

                  <div className="flex items-center gap-1.5 px-1">
                    <Switch
                      checked={link.enabled}
                      onCheckedChange={(val) => updateLink(idx, { enabled: val })}
                    />
                    <span className="text-[11px] font-medium w-10 text-muted-foreground">
                      {link.enabled ? "সক্রিয়" : "বন্ধ"}
                    </span>
                  </div>

                  <Button
                    type="button"
                    variant="ghost"
                    size="icon"
                    onClick={() => removeLink(idx)}
                    title="মুছে ফেলুন"
                    className="size-7 text-muted-foreground hover:text-destructive cursor-pointer"
                  >
                    <Trash2 className="size-3.5" />
                  </Button>
                </div>
              </div>
            );
          })}
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-border/60">
          <p className="text-[11px] text-muted-foreground">
            টিপস: পরিবর্তনের পর নিচের সংরক্ষণ বাটনে ক্লিক করলেই ফুটার ও কন্টাক্ট পেজে সাথে সাথে আপডেট হবে।
          </p>
          <Button
            type="submit"
            disabled={saveMutation.isPending}
            className="h-9 px-5 text-xs font-semibold gap-1.5 cursor-pointer"
          >
            {saveMutation.isPending ? (
              <>
                <RefreshCw className="size-3.5 animate-spin" />
                সংরক্ষণ হচ্ছে...
              </>
            ) : (
              <>
                <Save className="size-3.5" />
                সোশ্যাল লিংক সংরক্ষণ করুন
              </>
            )}
          </Button>
        </div>
      </div>
    </form>
  );
}
