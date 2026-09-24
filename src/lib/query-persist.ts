import { useEffect } from "react";
import { useQueryClient } from "@tanstack/react-query";
import { persistQueryClient } from "@tanstack/react-query-persist-client";
import { createAsyncStoragePersister } from "@tanstack/query-async-storage-persister";
import { get, set, del } from "idb-keyval";

/**
 * Keeps the Quran query cache in IndexedDB so already-read surahs render
 * without a network connection.
 */
export function useQueryPersistence() {
  const queryClient = useQueryClient();

  useEffect(() => {
    // Purge legacy query cache
    try {
      del("quran-onbesha-query-cache").catch(() => {});
    } catch {}

    // Invalidate categories and articles immediately upon app mount so fresh visibility & latest articles are always fetched
    queryClient.invalidateQueries({ queryKey: ["categories"] });
    queryClient.invalidateQueries({ queryKey: ["categories-list"] });
    queryClient.invalidateQueries({ queryKey: ["articles"] });
    queryClient.invalidateQueries({ queryKey: ["admin-articles"] });
    queryClient.invalidateQueries({ queryKey: ["article-single-detail"] });

    const persister = createAsyncStoragePersister({
      storage: {
        getItem: (key) => get<string>(key).then((v) => v ?? null),
        setItem: (key, value) => set(key, value),
        removeItem: (key) => del(key),
      },
      key: "quran-onbesha-query-cache-v2",
      throttleTime: 2000,
    });

    const [unsubscribe] = persistQueryClient({
      queryClient,
      persister,
      maxAge: 1000 * 60 * 60 * 24 * 365,
      dehydrateOptions: {
        shouldDehydrateQuery: (query) => {
          const key = String(query.queryKey[0] || "");
          return (
            query.state.status === "success" &&
            (
              key === "quran" ||
              key === "verse-translations" ||
              key === "articles" ||
              key === "admin-articles" ||
              key === "article-single-detail" ||
              key === "global-search-articles" ||
              key === "authors-list" ||
              key === "wp-admin-articles-summary"
            )
          );
        },
      },
    });

    return unsubscribe;
  }, [queryClient]);
}
