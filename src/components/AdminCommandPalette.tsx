import React, { useEffect, useMemo, useRef, useState } from "react";
import { Cloud, Database, ExternalLink, Search, Smartphone, Sparkles, X } from "lucide-react";

import { ADMIN_NAV_CATEGORIES } from "@/lib/adminNavConfig";
import { Dialog, DialogContent, DialogTitle } from "@/components/ui/dialog";

interface CommandEntry {
  id: string;
  group: string;
  label: string;
  subLabel?: string | undefined;
  keywords: string;
  onSelect: () => void;
  icon: React.ComponentType<{ className?: string }>;
}

interface AdminCommandPaletteProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  activeTab: string;
  onSelectTab: (tab: string) => void;
  onPurgeCloudflare: () => void;
  onFlushRedis: () => void;
  mobileFloatingPopupEnabled: boolean;
  onToggleMobilePopup: () => void;
}

export function AdminCommandPalette({
  open,
  onOpenChange,
  activeTab,
  onSelectTab,
  onPurgeCloudflare,
  onFlushRedis,
  mobileFloatingPopupEnabled,
  onToggleMobilePopup,
}: AdminCommandPaletteProps) {
  const [query, setQuery] = useState("");
  const [selectedIndex, setSelectedIndex] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        onOpenChange(!open);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open, onOpenChange]);

  useEffect(() => {
    if (open) {
      setQuery("");
      setSelectedIndex(0);
      setTimeout(() => inputRef.current?.focus(), 30);
    }
  }, [open]);

  const entries = useMemo<CommandEntry[]>(() => {
    const list: CommandEntry[] = [];

    for (const cat of ADMIN_NAV_CATEGORIES) {
      for (const item of cat.items) {
        list.push({
          id: `tab:${item.tab}`,
          group: cat.title,
          label: item.label,
          subLabel: item.subLabel,
          keywords: `${item.label} ${item.subLabel || ""} ${item.keywords} ${cat.title} ${item.tab}`,
          icon: item.icon,
          onSelect: () => {
            onSelectTab(item.tab);
            onOpenChange(false);
          },
        });
      }
    }

    // Extra direct deep-links for Cloudflare & Export subtabs
    const extraCfTabs = [
      { tab: "cf-visitors", label: "ক্লাউডফ্লেয়ার: ভিজিটর ও দেশ", sub: "Visitors & Geography" },
      { tab: "cf-performance", label: "ক্লাউডফ্লেয়ার: পারফরম্যান্স ও স্পিড", sub: "Latency & Bandwidth" },
      { tab: "cf-security", label: "ক্লাউডফ্লেয়ার: নিরাপত্তা ও থ্রেট", sub: "WAF & Firewall" },
      { tab: "cf-cache", label: "ক্লাউডফ্লেয়ার: ক্যাশ ও ব্যান্ডউইথ", sub: "Hit Ratio & Savings" },
      { tab: "cf-origin", label: "ক্লাউডফ্লেয়ার: অরিজিন ও D1 ওয়ার্কার", sub: "Workers & D1 Limits" },
      { tab: "cf-dns", label: "ক্লাউডফ্লেয়ার: এনিকাস্ট ডিএনএস (DNS)", sub: "DNS Queries & Latency" },
      { tab: "export", label: "পোস্ট এক্সপোর্ট (XML / JSON / CSV)", sub: "Download Articles Archive" },
    ];
    for (const cf of extraCfTabs) {
      list.push({
        id: `extra:${cf.tab}`,
        group: "সরাসরি শর্টকাট",
        label: cf.label,
        subLabel: cf.sub,
        keywords: `${cf.label} ${cf.sub} ${cf.tab}`,
        icon: cf.tab === "export" ? Sparkles : Cloud,
        onSelect: () => {
          onSelectTab(cf.tab);
          onOpenChange(false);
        },
      });
    }

    list.push(
      {
        id: "act:purge-cf",
        group: "দ্রুত অ্যাকশন",
        label: "ক্লাউডফ্লেয়ার এজ ক্যাশ ক্লিয়ার করুন",
        subLabel: "Purge Cloudflare CDN & Browser Cache",
        keywords: "purge cloudflare cache clear ক্যাশ ক্লিয়ার",
        icon: Cloud,
        onSelect: () => {
          onOpenChange(false);
          onPurgeCloudflare();
        },
      },
      {
        id: "act:flush-redis",
        group: "দ্রুত অ্যাকশন",
        label: "রেডিস ও র‍্যাম ক্যাশ ফ্লাশ করুন",
        subLabel: "Flush Redis & In-Memory Cache",
        keywords: "flush redis memory cache clear রেডিস ক্যাশ",
        icon: Database,
        onSelect: () => {
          onOpenChange(false);
          onFlushRedis();
        },
      },
      {
        id: "act:mobile-popup",
        group: "দ্রুত অ্যাকশন",
        label: `মোবাইল ফ্লোটিং পপআপ ${mobileFloatingPopupEnabled ? "বন্ধ" : "চালু"} করুন`,
        subLabel: `বর্তমান অবস্থা: ${mobileFloatingPopupEnabled ? "চালু (ON)" : "বন্ধ (OFF)"}`,
        keywords: "mobile floating popup toggle মোবাইল পপআপ",
        icon: Smartphone,
        onSelect: () => {
          onToggleMobilePopup();
          onOpenChange(false);
        },
      },
      {
        id: "act:visit-site",
        group: "দ্রুত অ্যাকশন",
        label: "লাইভ ওয়েবসাইট ভিজিট করুন (quraan.bd)",
        subLabel: "Open Public Homepage in New Tab",
        keywords: "visit site home live ওয়েবসাইট দেখুন",
        icon: ExternalLink,
        onSelect: () => {
          onOpenChange(false);
          window.open("/", "_blank", "noopener,noreferrer");
        },
      },
    );

    return list;
  }, [
    onSelectTab,
    onOpenChange,
    onPurgeCloudflare,
    onFlushRedis,
    mobileFloatingPopupEnabled,
    onToggleMobilePopup,
  ]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return entries.slice(0, 18);
    return entries.filter((e) => e.keywords.toLowerCase().includes(q)).slice(0, 20);
  }, [entries, query]);

  useEffect(() => {
    setSelectedIndex(0);
  }, [query]);

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "ArrowDown") {
      e.preventDefault();
      setSelectedIndex((prev) => (filtered.length > 0 ? (prev + 1) % filtered.length : 0));
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setSelectedIndex((prev) =>
        filtered.length > 0 ? (prev - 1 + filtered.length) % filtered.length : 0,
      );
    } else if (e.key === "Enter" && filtered[selectedIndex]) {
      e.preventDefault();
      filtered[selectedIndex].onSelect();
    }
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-xl p-0 gap-0 overflow-hidden rounded-2xl border border-[#c4aa82]/60 dark:border-[#b88e58]/40 bg-white dark:bg-[#161b22] shadow-2xl">
        <DialogTitle className="sr-only">এডমিন দ্রুত নেভিগেশন (Quick Jump)</DialogTitle>
        <div className="flex items-center gap-2.5 px-4 py-3 border-b border-border/70 bg-stone-50/70 dark:bg-[#12171f]/80">
          <Search className="size-4 text-[#b07818] dark:text-[#ecd599] shrink-0" />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder="যেকোনো মেনু বা সেটিং খুঁজুন... (যেমন: আয়াত, সোশ্যাল, ক্যাশ, 2FA, SEO)"
            className="flex-1 bg-transparent text-sm text-foreground placeholder:text-muted-foreground focus:outline-none"
          />
          {query && (
            <button
              type="button"
              onClick={() => setQuery("")}
              className="p-1 rounded hover:bg-muted text-muted-foreground cursor-pointer"
              aria-label="Clear search"
            >
              <X className="size-3.5" />
            </button>
          )}
          <kbd className="hidden sm:inline-block px-1.5 py-0.5 text-[10px] font-mono rounded border border-border bg-background text-muted-foreground">
            ESC
          </kbd>
        </div>

        <div className="max-h-[62vh] overflow-y-auto p-2 space-y-1">
          {filtered.length === 0 ? (
            <div className="py-10 text-center text-xs text-muted-foreground">
              &ldquo;{query}&rdquo;-এর সাথে মিলে এমন কোনো মেনু বা অ্যাকশন পাওয়া যায়নি।
            </div>
          ) : (
            filtered.map((entry, idx) => {
              const Icon = entry.icon;
              const isSelected = idx === selectedIndex;
              const isCurrent = entry.id === `tab:${activeTab}`;
              return (
                <button
                  key={entry.id}
                  type="button"
                  onMouseEnter={() => setSelectedIndex(idx)}
                  onClick={entry.onSelect}
                  className={`w-full flex items-center justify-between gap-3 px-3 py-2.5 rounded-xl text-left transition-colors cursor-pointer ${
                    isSelected
                      ? "bg-[#b07818]/12 dark:bg-[#b88e58]/20 text-foreground ring-1 ring-[#b88e58]/40"
                      : "hover:bg-muted/60 text-foreground/90"
                  }`}
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <div
                      className={`size-8 rounded-lg flex items-center justify-center shrink-0 ${
                        isSelected
                          ? "bg-gradient-to-br from-[#b07818] to-[#b88e58] text-white"
                          : "bg-muted text-muted-foreground"
                      }`}
                    >
                      <Icon className="size-4" />
                    </div>
                    <div className="min-w-0">
                      <div className="text-xs font-semibold truncate flex items-center gap-2">
                        <span>{entry.label}</span>
                        {isCurrent && (
                          <span className="text-[10px] font-bold px-1.5 py-0.2 rounded bg-emerald-500/15 text-emerald-600 dark:text-emerald-400">
                            চলমান
                          </span>
                        )}
                      </div>
                      {entry.subLabel && (
                        <div className="text-[11px] text-muted-foreground truncate">
                          {entry.subLabel}
                        </div>
                      )}
                    </div>
                  </div>
                  <span className="text-[10px] font-medium text-muted-foreground bg-muted/70 px-2 py-0.5 rounded-md shrink-0 hidden sm:inline">
                    {entry.group}
                  </span>
                </button>
              );
            })
          )}
        </div>
      </DialogContent>
    </Dialog>
  );
}
