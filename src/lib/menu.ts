import { useQuery } from "@tanstack/react-query";

import { supabase } from "@/integrations/supabase/client";
import { STATIC_CATEGORIES } from "@/lib/staticArticlesMeta";

export type MenuLocation = "header" | "footer";

export function useMenuItems(location: MenuLocation) {
  return useQuery({
    queryKey: ["menu-items", location],
    staleTime: 5 * 60 * 1000,
    queryFn: async () => {
      const { data, error } = await supabase
        .from("menu_items")
        .select("id, label_bn, label_en, href, sort_order")
        .eq("location", location)
        .eq("visible", true)
        .order("sort_order");
      if (error) throw error;
      return data;
    },
  });
}

export function useCategories() {
  return useQuery({
    queryKey: ["categories"],
    initialData: STATIC_CATEGORIES as any,
    initialDataUpdatedAt: 0,
    staleTime: 10 * 1000,
    refetchOnMount: "always",
    queryFn: async () => {
      const { data, error } = await supabase
        .from("categories")
        .select("id, slug, name_bn, name_en, show_in_menu, sort_order, is_restricted")
        .order("sort_order");
      if (error) {
        console.error("Error fetching categories:", error);
      }
      const rawDbCats = data || [];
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
