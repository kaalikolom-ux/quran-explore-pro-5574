import React, { useMemo, useState } from "react";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { Check, Hash, Layers, Loader2, Plus, Tag as TagIcon, X } from "lucide-react";
import { toast } from "sonner";

import { supabase } from "@/integrations/supabase/client";
import { getStoredAuthToken } from "@/lib/auth";
import { localNumber } from "@/lib/quran";
import { cleanEnglishSlug, generateEnglishSlug } from "@/lib/slugHelper";
import { STATIC_ARTICLES_META } from "@/lib/staticArticlesMeta";
import { generateTagSlug } from "@/lib/tagHelper";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

export interface TaxonomyCategoryItem {
  id: string;
  slug: string;
  name_bn: string;
  name_en?: string | null;
  sort_order?: number;
  show_in_menu?: boolean;
  is_restricted?: boolean;
}

/**
 * Splits a comma-separated tag input string into unique cleaned tag names (no leading `#`).
 */
export function parseTagList(rawInput: string): string[] {
  if (!rawInput || typeof rawInput !== "string") return [];
  const seen = new Set<string>();
  const result: string[] = [];

  for (const part of rawInput.split(/[,،]+/)) {
    const clean = part.trim().replace(/^#+/, "").trim();
    if (!clean) continue;
    const key = clean.toLowerCase();
    if (seen.has(key)) continue;
    seen.add(key);
    result.push(clean);
  }
  return result;
}

function createUniqueCategorySlug(
  baseCandidate: string,
  nameBn: string,
  existingSlugs: Set<string>,
): string {
  const cleaned = cleanEnglishSlug(baseCandidate, 5)
    .toLowerCase()
    .replace(/[^a-z0-9-]+/g, "-")
    .replace(/^-+|-+$/g, "");

  if (cleaned && /^[a-z0-9-]+$/.test(cleaned) && !existingSlugs.has(cleaned)) {
    return cleaned;
  }
  return generateTagSlug(nameBn, existingSlugs);
}

interface PostCategorySelectorProps {
  value: string;
  onChange: (categoryId: string) => void;
  categories: TaxonomyCategoryItem[];
  selectId?: string;
  label?: string;
  className?: string;
}

/**
 * Category dropdown paired with an inline quick-create input ("নতুন ক্যাটাগরি নাম..." + "+ তৈরি করুন")
 * for post creation and editing.
 */
export function PostCategorySelector({
  value,
  onChange,
  categories,
  selectId = "article-category",
  label = "ক্যাটাগরি নির্বাচন",
  className = "",
}: PostCategorySelectorProps) {
  const queryClient = useQueryClient();
  const [newCategoryName, setNewCategoryName] = useState("");
  const [isCreating, setIsCreating] = useState(false);

  const handleQuickCreateCategory = async () => {
    const trimmedName = newCategoryName.trim();
    if (!trimmedName || isCreating) return;

    const existingMatch = categories.find((c) => {
      const lower = trimmedName.toLowerCase();
      return (
        c.name_bn?.trim().toLowerCase() === lower ||
        c.name_en?.trim().toLowerCase() === lower ||
        c.slug?.trim().toLowerCase() === lower
      );
    });

    if (existingMatch) {
      onChange(existingMatch.id);
      setNewCategoryName("");
      toast.info(`'${existingMatch.name_bn}' ক্যাটাগরিটি ইতিমধ্যেই রয়েছে এবং নির্বাচিত হয়েছে`);
      return;
    }

    setIsCreating(true);
    try {
      const existingSlugs = new Set(
        categories.map((c) => (c.slug || "").trim().toLowerCase()).filter(Boolean),
      );
      let semanticCandidate = "";
      try {
        semanticCandidate = await generateEnglishSlug(trimmedName, "");
      } catch {}

      const slug = createUniqueCategorySlug(semanticCandidate, trimmedName, existingSlugs);
      const maxSortOrder = categories.reduce(
        (max, c) => (typeof c.sort_order === "number" && c.sort_order > max ? c.sort_order : max),
        0,
      );
      const newId =
        typeof crypto !== "undefined" && typeof crypto.randomUUID === "function"
          ? crypto.randomUUID()
          : `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;

      const payload: TaxonomyCategoryItem = {
        id: newId,
        slug,
        name_bn: trimmedName,
        name_en: null,
        sort_order: maxSortOrder + 1,
        show_in_menu: true,
        is_restricted: false,
      };

      const token = getStoredAuthToken();
      let d1Saved = false;
      let resolvedId = newId;

      try {
        const res = await fetch("/api/public/categories", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
          body: JSON.stringify({ action: "save", ...payload }),
        });
        if (res.ok) {
          const resJson = await res.json().catch(() => null);
          if (resJson?.ok) {
            d1Saved = true;
            if (typeof resJson.id === "string" && resJson.id) {
              resolvedId = resJson.id;
            }
          }
        }
      } catch {}

      let supabaseSaved = false;
      try {
        const { data: sbInserted, error } = await supabase
          .from("categories")
          .upsert({ ...payload, id: resolvedId }, { onConflict: "slug" })
          .select("id")
          .maybeSingle();
        if (!error) {
          supabaseSaved = true;
          if (sbInserted?.id) {
            resolvedId = sbInserted.id;
          }
        }
      } catch {}

      if (!d1Saved && !supabaseSaved) {
        throw new Error("নতুন ক্যাটাগরি ডাটাবেজে সংরক্ষণ করা যায়নি");
      }

      const finalCategory: TaxonomyCategoryItem = { ...payload, id: resolvedId };
      const mergeIntoCache = (prev: TaxonomyCategoryItem[] | undefined) => {
        const current = Array.isArray(prev) ? prev : [];
        if (current.some((c) => c.id === finalCategory.id || c.slug === finalCategory.slug)) {
          return current;
        }
        return [...current, finalCategory];
      };

      queryClient.setQueryData(["categories"], mergeIntoCache);
      queryClient.setQueryData(["admin-categories"], mergeIntoCache);
      queryClient.invalidateQueries({ queryKey: ["admin-categories"] });
      queryClient.invalidateQueries({ queryKey: ["categories-list"] });
      queryClient.invalidateQueries({ queryKey: ["menu-items"] });

      // Bypass browser 60s disk cache on GET /api/public/categories without breaking public CDN caching
      void fetch("/api/public/categories", {
        cache: "no-store",
        headers: { Accept: "application/json" },
      })
        .then((r) => (r.ok ? r.json() : null))
        .then((fresh) => {
          if (Array.isArray(fresh) && fresh.length > 0) {
            queryClient.setQueryData(["categories"], () => mergeIntoCache(fresh));
          }
        })
        .catch(() => {});

      onChange(resolvedId);
      setNewCategoryName("");
      toast.success(`নতুন ক্যাটাগরি তৈরি ও নির্বাচিত হয়েছে: ${trimmedName}`);
    } catch (err: any) {
      toast.error(err?.message || "নতুন ক্যাটাগরি তৈরি করতে সমস্যা হয়েছে");
    } finally {
      setIsCreating(false);
    }
  };

  return (
    <div className={`space-y-2 ${className}`}>
      <Label htmlFor={selectId} className="text-xs font-semibold flex items-center gap-1.5">
        <Layers className="size-3.5 text-muted-foreground" />
        <span>{label}</span>
      </Label>

      <select
        id={selectId}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="h-9 w-full rounded-md border border-input bg-background px-3 text-xs"
      >
        <option value="">কোনো ক্যাটাগরি নেই</option>
        {categories.map((c) => (
          <option key={c.id} value={c.id}>
            {c.name_bn} {c.is_restricted ? "🔒 [সংরক্ষিত]" : ""}
          </option>
        ))}
      </select>

      <div className="flex flex-wrap sm:flex-nowrap items-center gap-2 pt-0.5">
        <Input
          type="text"
          value={newCategoryName}
          onChange={(e) => setNewCategoryName(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === "Enter") {
              e.preventDefault();
              void handleQuickCreateCategory();
            }
          }}
          placeholder="নতুন ক্যাটাগরি নাম..."
          aria-label="নতুন ক্যাটাগরি নাম"
          className="h-9 sm:h-10 flex-1 min-w-[160px] rounded-full border border-border/80 bg-[#fff5e6]/80 dark:bg-muted/35 px-4 text-xs sm:text-sm shadow-2xs"
        />
        <button
          type="button"
          onClick={() => void handleQuickCreateCategory()}
          disabled={!newCategoryName.trim() || isCreating}
          className="inline-flex h-9 sm:h-10 items-center justify-center gap-1.5 rounded-full border border-border/80 bg-background/95 hover:bg-muted/60 px-4 text-xs sm:text-sm font-medium text-foreground shadow-2xs transition-colors cursor-pointer shrink-0 disabled:opacity-55 disabled:cursor-not-allowed"
        >
          {isCreating ? (
            <Loader2 className="size-3.5 animate-spin" />
          ) : (
            <Plus className="size-3.5" />
          )}
          <span>তৈরি করুন</span>
        </button>
      </div>
    </div>
  );
}

interface PostTagsSelectorProps {
  selectedTags: string[];
  onChangeSelectedTags: React.Dispatch<React.SetStateAction<string[]>>;
  pendingTagInput?: string;
  onPendingTagInputChange?: (value: string) => void;
  availableTagsListClassName?: string;
}

/**
 * Multi-tag selector and inline comma-separated tag creator matching the
 * `# ট্যাগসমূহ (Tags — যুক্ত বা নতুন তৈরি করুন)` panel UI.
 */
export function PostTagsSelector({
  selectedTags,
  onChangeSelectedTags,
  pendingTagInput,
  onPendingTagInputChange,
  availableTagsListClassName = "max-h-36",
}: PostTagsSelectorProps) {
  const queryClient = useQueryClient();
  const [internalTagInput, setInternalTagInput] = useState("");
  const [tagSearchQuery, setTagSearchQuery] = useState("");
  const [isAddingTags, setIsAddingTags] = useState(false);

  const tagInputValue = pendingTagInput !== undefined ? pendingTagInput : internalTagInput;
  const setTagInputValue = onPendingTagInputChange ?? setInternalTagInput;

  const allTagsQuery = useQuery({
    queryKey: ["admin-tags-selector-list"],
    queryFn: async () => {
      const { data } = await supabase
        .from("tags")
        .select("id, name_bn, name_en, slug")
        .order("name_bn");
      const dbTags = data || [];
      const dbNames = new Set(dbTags.map((t: any) => (t.name_bn || "").toLowerCase().trim()));

      const extraTags: { id: string; name_bn: string; slug: string }[] = [];
      STATIC_ARTICLES_META.forEach((meta) => {
        if (Array.isArray(meta.tags)) {
          meta.tags.forEach((t: string) => {
            const clean = String(t).trim().replace(/^#/, "");
            if (clean && !dbNames.has(clean.toLowerCase())) {
              dbNames.add(clean.toLowerCase());
              extraTags.push({ id: `meta-${clean}`, name_bn: clean, slug: clean });
            }
          });
        }
      });

      return [...dbTags, ...extraTags];
    },
  });

  const availableTags = allTagsQuery.data || [];

  const filteredAvailableTags = useMemo(() => {
    if (!tagSearchQuery.trim()) return availableTags;
    const q = tagSearchQuery.toLowerCase().trim();
    return availableTags.filter(
      (t: any) =>
        t.name_bn?.toLowerCase().includes(q) ||
        t.name_en?.toLowerCase().includes(q) ||
        t.slug?.toLowerCase().includes(q),
    );
  }, [availableTags, tagSearchQuery]);

  const toggleTagSelection = (tagName: string) => {
    const clean = tagName.trim().replace(/^#+/, "").trim();
    if (!clean) return;
    onChangeSelectedTags((prev) => {
      const exists = prev.some((t) => t.toLowerCase() === clean.toLowerCase());
      return exists
        ? prev.filter((t) => t.toLowerCase() !== clean.toLowerCase())
        : [...prev, clean];
    });
  };

  const handleAddTags = async (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    const parsedTags = parseTagList(tagInputValue);
    if (parsedTags.length === 0 || isAddingTags) return;

    onChangeSelectedTags((prev) => {
      const next = [...prev];
      const existingLower = new Set(prev.map((t) => t.toLowerCase()));
      for (const tag of parsedTags) {
        if (!existingLower.has(tag.toLowerCase())) {
          existingLower.add(tag.toLowerCase());
          next.push(tag);
        }
      }
      return next;
    });
    setTagInputValue("");

    const knownLower = new Set(
      availableTags.map((t: any) => (t.name_bn || "").trim().toLowerCase()).filter(Boolean),
    );
    const existingSlugs = new Set(
      availableTags.map((t: any) => (t.slug || "").trim().toLowerCase()).filter(Boolean),
    );
    const tagsToInsert = parsedTags.filter((tag) => !knownLower.has(tag.toLowerCase()));

    if (tagsToInsert.length > 0) {
      setIsAddingTags(true);
      try {
        const rows = tagsToInsert.map((clean) => {
          const slug = generateTagSlug(clean, existingSlugs);
          existingSlugs.add(slug.toLowerCase());
          return { name_bn: clean, name_en: null, slug };
        });
        await supabase.from("tags").insert(rows);
        queryClient.invalidateQueries({ queryKey: ["admin-tags-selector-list"] });
        queryClient.invalidateQueries({ queryKey: ["admin-tags-list"] });
      } catch {
        // Ignore conflict if tag already exists in DB
      } finally {
        setIsAddingTags(false);
      }
    }

    toast.success(
      parsedTags.length > 1
        ? `${localNumber(parsedTags.length, "bn")}টি ট্যাগ যুক্ত হয়েছে`
        : `ট্যাগ '${parsedTags[0]}' যুক্ত হয়েছে`,
    );
  };

  return (
    <div className="space-y-3 rounded-2xl border border-border/80 bg-card/55 p-4 shadow-2xs">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <Label className="text-xs sm:text-sm font-bold flex items-center gap-1.5 text-foreground">
          <Hash className="size-4 text-[#0f5c4d] dark:text-[#e0ceba]" />
          <span>ট্যাগসমূহ (Tags — যুক্ত বা নতুন তৈরি করুন)</span>
        </Label>
        <span className="text-xs font-medium text-muted-foreground">
          নির্বাচিত: {localNumber(selectedTags.length, "bn")}
        </span>
      </div>

      {/* নতুন ট্যাগ লেখার পিল-ইনপুট ও বাটন (কমা দিয়ে একাধিক ট্যাগ সাপোর্টেড) */}
      <div className="flex flex-wrap sm:flex-nowrap items-center gap-2.5">
        <Input
          type="text"
          placeholder="নতুন ট্যাগ লিখুন (কমা দিয়ে একাধিক: তাফসীর, রমাদান)..."
          aria-label="নতুন ট্যাগ লিখুন"
          value={tagInputValue}
          onChange={(e) => setTagInputValue(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === "Enter") {
              e.preventDefault();
              void handleAddTags();
            }
          }}
          className="h-10 flex-1 min-w-[200px] rounded-full border border-border/80 bg-background/95 px-4 text-xs sm:text-sm shadow-2xs"
        />
        <button
          type="button"
          onClick={() => void handleAddTags()}
          disabled={!tagInputValue.trim() || isAddingTags}
          className="inline-flex h-10 items-center justify-center gap-1.5 rounded-full border border-border/80 bg-background/95 hover:bg-muted/60 px-4 text-xs sm:text-sm font-medium text-foreground shadow-2xs transition-colors cursor-pointer shrink-0 disabled:opacity-55 disabled:cursor-not-allowed"
        >
          {isAddingTags ? (
            <Loader2 className="size-3.5 animate-spin" />
          ) : (
            <Plus className="size-3.5" />
          )}
          <span>ট্যাগ যোগ করুন</span>
        </button>
      </div>

      {/* নির্বাচিত ট্যাগসমূহ (Chips/Badges) */}
      {selectedTags.length > 0 && (
        <div className="flex flex-wrap gap-1.5 items-center p-2.5 rounded-xl bg-background/85 border border-border/70">
          {selectedTags.map((t, idx) => (
            <Badge
              key={`${t}-${idx}`}
              variant="secondary"
              className="text-xs py-1 px-2.5 gap-1.5 font-normal bg-primary/10 text-primary border border-primary/20 hover:bg-primary/20 transition-colors"
            >
              <span>#{t}</span>
              <button
                type="button"
                onClick={() => toggleTagSelection(t)}
                className="hover:text-destructive transition-colors cursor-pointer"
                title="মুছে ফেলুন"
              >
                <X className="size-3" />
              </button>
            </Badge>
          ))}
        </div>
      )}

      {/* বিদ্যমান ট্যাগসমূহ থেকে ক্লিক করে সিলেক্ট করার তালিকা */}
      <div className="space-y-1.5 pt-0.5">
        <div className="flex items-center justify-between text-[11px] text-muted-foreground">
          <span>বিদ্যমান ট্যাগ তালিকা থেকে ক্লিক করে নির্বাচন বা বাদ দিন:</span>
          {availableTags.length > 8 && (
            <input
              type="text"
              placeholder="ট্যাগ ফিল্টার..."
              value={tagSearchQuery}
              onChange={(e) => setTagSearchQuery(e.target.value)}
              className="h-6 w-28 rounded-full border border-border bg-background px-2.5 text-[10px]"
            />
          )}
        </div>

        <div
          className={`flex flex-wrap gap-1.5 overflow-y-auto p-2 rounded-xl border border-border/60 bg-background/60 ${availableTagsListClassName}`}
        >
          {allTagsQuery.isLoading ? (
            <span className="text-[11px] text-muted-foreground">ট্যাগ লোড হচ্ছে...</span>
          ) : filteredAvailableTags.length === 0 ? (
            <span className="text-[11px] text-muted-foreground">
              কোনো ট্যাগ পাওয়া যায়নি। উপরে নতুন ট্যাগ লিখুন।
            </span>
          ) : (
            filteredAvailableTags.map((tagObj: any) => {
              const isSelected = selectedTags.some(
                (t) => t.toLowerCase() === tagObj.name_bn.toLowerCase(),
              );
              return (
                <button
                  key={tagObj.id}
                  type="button"
                  onClick={() => toggleTagSelection(tagObj.name_bn)}
                  className={`text-xs px-2.5 py-1 rounded-full border transition-all cursor-pointer inline-flex items-center gap-1 ${
                    isSelected
                      ? "bg-primary text-primary-foreground border-primary font-medium shadow-2xs"
                      : "bg-background text-foreground/80 border-border hover:bg-muted/70 hover:border-border/80"
                  }`}
                >
                  {isSelected ? (
                    <Check className="size-3 text-primary-foreground" />
                  ) : (
                    <TagIcon className="size-2.5 text-muted-foreground" />
                  )}
                  <span>{tagObj.name_bn}</span>
                </button>
              );
            })
          )}
        </div>
      </div>
    </div>
  );
}
