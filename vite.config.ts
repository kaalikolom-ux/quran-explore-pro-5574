import { defineConfig } from "vite";
import path from "node:path";
import viteReact from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";
import tsConfigPaths from "vite-tsconfig-paths";
import { tanstackStart } from "@tanstack/react-start/plugin/vite";
import { nitro } from "nitro/vite";

export default defineConfig(({ command }) => ({
  plugins: [
    tsConfigPaths({ projects: ["./tsconfig.json"] }),
    tailwindcss(),
    tanstackStart({
      server: { entry: "server" },
      importProtection: {
        behavior: "error",
        client: {
          files: ["**/server/**"],
          specifiers: ["server-only"],
        },
      },
    }),
    ...(command === "build"
      ? [
          nitro({
            defaultPreset: "cloudflare-module",
            routeRules: {
              "/": {
                headers: {
                  "cache-control": "public, max-age=120, s-maxage=86400, stale-while-revalidate=604800",
                  "cloudflare-cdn-cache-control": "max-age=86400, stale-while-revalidate=604800",
                },
              },
              "/surah/**": {
                headers: {
                  "cache-control": "public, max-age=120, s-maxage=86400, stale-while-revalidate=604800",
                  "cloudflare-cdn-cache-control": "max-age=86400, stale-while-revalidate=604800",
                },
              },
              "/articles/**": {
                headers: {
                  "cache-control": "public, max-age=120, s-maxage=86400, stale-while-revalidate=604800",
                  "cloudflare-cdn-cache-control": "max-age=86400, stale-while-revalidate=604800",
                },
              },
              "/assets/**": {
                headers: {
                  "cache-control": "public, max-age=31536000, immutable",
                  "expires": "Thu, 31 Dec 2037 23:59:59 GMT",
                },
              },
              "/fonts/**": {
                headers: {
                  "cache-control": "public, max-age=31536000, immutable",
                  "expires": "Thu, 31 Dec 2037 23:59:59 GMT",
                },
              },
              "/data/**": {
                headers: {
                  "cache-control": "public, max-age=31536000, immutable",
                  "expires": "Thu, 31 Dec 2037 23:59:59 GMT",
                },
              },
            },
          }),
        ]
      : []),
    viteReact(),
  ],
  define: {
    __BUILD_ID__: JSON.stringify(Date.now().toString()),
  },
  resolve: {
    alias: {
      "@": path.resolve("./src"),
    },
    dedupe: [
      "react",
      "react-dom",
      "react/jsx-runtime",
      "react/jsx-dev-runtime",
      "@tanstack/react-query",
      "@tanstack/query-core",
    ],
  },
  optimizeDeps: {
    include: [
      "react",
      "react-dom",
      "react/jsx-runtime",
      "react/jsx-dev-runtime",
    ],
  },
  build: {
    sourcemap: false,
    rollupOptions: {
      output: {
        manualChunks(id) {
          const normId = id.replace(/\\/g, "/").toLowerCase();
          if (normId.includes("node_modules")) {
            // 2. Pure React runtime only (matches real React packages, ignores sub-frameworks)
            if (
              ((normId.includes("node_modules/react/") || normId.includes("/react/")) &&
                !normId.includes("@tiptap") &&
                !normId.includes("@tanstack") &&
                !normId.includes("@radix-ui")) ||
              normId.includes("react-dom") ||
              normId.includes("react-is") ||
              normId.includes("scheduler") ||
              normId.includes("use-sync-external-store")
            ) {
              return "vendor-react";
            }
            if (normId.includes("@tanstack")) {
              return "vendor-tanstack";
            }
            if (normId.includes("@radix-ui") || normId.includes("radix-ui")) {
              return "vendor-radix";
            }
            if (normId.includes("jszip")) {
              return "vendor-zip";
            }
            if (normId.includes("lucide")) {
              return "vendor-icons";
            }
            if (normId.includes("@supabase") || normId.includes("/supabase")) {
              return "vendor-supabase";
            }
          }
          if (normId.includes("staticarticlesdata")) {
            return "data-static-articles";
          }
          if (normId.includes("staticarticlesmeta")) {
            return "data-articles-meta";
          }
          if (normId.includes("surahconsistencydata")) {
            return "data-surah-consistency";
          }
        },
      },
    },
  },
}));