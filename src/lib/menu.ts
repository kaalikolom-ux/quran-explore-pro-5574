import { useQuery } from "@tanstack/react-query";

import { STATIC_CATEGORIES } from "@/lib/staticCategories";

async function getSupabase() {
  const mod = await import("@/integrations/supabase/client");
  return mod.supabase;
}

export type MenuLocation = "header" | "footer";

export function useMenuItems(location: MenuLocation) {
  return useQuery({
    queryKey: ["menu-items", location],
    staleTime: 5 * 60 * 1000,
    queryFn: async () => {
      try {
        const isLocalOrApp =
          typeof window !== "undefined" &&
          (window.location.hostname.includes("androidplatform.net") ||
            window.location.hostname === "localhost" ||
            window.location.protocol === "file:");
        const baseUrl = isLocalOrApp ? "https://www.quraan.bd" : "";
        const anonKey =
          (typeof import.meta !== "undefined" && (import.meta as any).env?.VITE_SUPABASE_PUBLISHABLE_KEY) || "";
        const res = await fetch(
          `${baseUrl}/api/supabase/rest/v1/menu_items?select=id,label_bn,label_en,href,sort_order&location=eq.${encodeURIComponent(location)}&visible=eq.true&order=sort_order.asc`,
          {
            headers: {
              Accept: "application/json",
              ...(anonKey ? { apikey: anonKey, Authorization: `Bearer ${anonKey}` } : {}),
            },
          }
        );
        if (!res.ok) return [];
        const data = await res.json();
        return Array.isArray(data) ? data : [];
      } catch {
        return [];
      }
    },
  });
}

export function useCategories() {
  return useQuery({
    queryKey: ["categories"],
    initialData: STATIC_CATEGORIES as any,
    initialDataUpdatedAt: 0,
    staleTime: 60 * 1000,
    refetchOnMount: "always",
    refetchOnWindowFocus: false,
    queryFn: async () => {
      // 1. Try public API first (Cloudflare D1 Edge)
      let apiCategories: any[] = [];
      try {
        const isLocalOrApp =
          typeof window !== "undefined" &&
          (window.location.hostname.includes("androidplatform.net") ||
            window.location.hostname === "localhost" ||
            window.location.protocol === "file:");
        const baseUrl = isLocalOrApp ? "https://www.quraan.bd" : "";
        const controller = new AbortController();
        const timeout = setTimeout(() => controller.abort(), 4000);
        let res = await fetch(`${baseUrl}/api/public/categories`, {
          signal: controller.signal,
          headers: { Accept: "application/json" },
        });
        if (res.ok) {
          const json = await res.json();
          if (Array.isArray(json) && json.length > 0) {
            apiCategories = json;
          }
        }
        if (apiCategories.length === 0) {
          res = await fetch(`${baseUrl}/api/public/articles`, {
            signal: controller.signal,
            headers: { Accept: "application/json" },
          });
          if (res.ok) {
            const json = await res.json();
            if (json && Array.isArray(json.categories) && json.categories.length > 0) {
              apiCategories = json.categories;
            }
          }
        }
        clearTimeout(timeout);
      } catch (e) {}

      // 2. Direct Supabase query ONLY as fallback when D1 API returned empty
      let data: any[] | null = null;
      if (apiCategories.length === 0) {
        try {
          const supabase = await getSupabase();
          const res = await supabase
            .from("categories")
            .select("id, slug, name_bn, name_en, show_in_menu, sort_order, is_restricted")
            .order("sort_order");
          data = res.data;
        } catch (e) {}
      }
      const rawDbCats = (data && data.length > 0) ? data : apiCategories;
      const merged = [
        ...STATIC_CATEGORIES.filter(
          (sc) => !rawDbCats.some((dc: any) => dc.slug === sc.slug || dc.id === sc.id)
        ).map((sc) => ({
          id: sc.id,
          slug: sc.slug,
          name_bn: sc.name_bn,
          name_en: sc.name_en || null,
          show_in_menu: sc.show_in_menu ?? false,
          sort_order: sc.sort_order || 0,
          is_restricted: sc.is_restricted ?? false,
        })),
        ...rawDbCats,
      ];
      return merged;
    },
  });
}
