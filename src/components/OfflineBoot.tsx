import { useEffect } from "react";
import { useQueryPersistence } from "../lib/query-persist";
import { useDualSupportSync } from "../lib/dualSupportSync";
import { registerOfflineWorker } from "../lib/pwa";
import { runOneTimeStoragePurge } from "../lib/offline";

export function OfflineBoot() {
  useQueryPersistence();
  useDualSupportSync();

  useEffect(() => {
    if (typeof window !== "undefined") {
      if ("requestIdleCallback" in window) {
        (window as any).requestIdleCallback(() => {
          runOneTimeStoragePurge();
        });
      } else {
        setTimeout(runOneTimeStoragePurge, 2000);
      }
      void registerOfflineWorker();
    }
  }, []);

  return null;
}

export default OfflineBoot;
