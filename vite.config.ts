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
          if (id.includes("node_modules")) {
            if (id.includes("@tiptap") || id.includes("prosemirror") || id.includes("markdown-it")) {
              return "vendor-editor";
            }
            if (id.includes("jszip")) {
              return "vendor-zip";
            }
            if (id.includes("lucide-react")) {
              return "vendor-icons";
            }
            if (id.includes("@supabase")) {
              return "vendor-supabase";
            }
            return "vendor";
          }
          if (id.includes("staticArticlesData")) {
            return "data-static-articles";
          }
          if (id.includes("surahConsistencyData")) {
            return "data-surah-consistency";
          }
        },
      },
    },
  },
}));