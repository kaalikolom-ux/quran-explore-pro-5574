import fs from "node:fs";
import path from "node:path";
import { transformSync } from "esbuild";
import { generateCriticalHomeCss } from "./generate-critical-css.mjs";

export function normalizeHeadersFile(filePath) {
  if (!fs.existsSync(filePath)) {
    console.warn(`[normalize-headers] File not found: ${filePath}`);
    return;
  }

  const raw = fs.readFileSync(filePath, "utf-8");
  const lines = raw.split(/\r?\n/);

  // Group by path pattern
  const sections = new Map();
  let currentPath = null;
  const pathOrder = [];

  for (const line of lines) {
    const trimmed = line.trim();
    if (!trimmed || trimmed.startsWith("#")) {
      continue;
    }

    if (!line.startsWith(" ") && !line.startsWith("\t")) {
      // New path section
      currentPath = trimmed;
      if (!sections.has(currentPath)) {
        sections.set(currentPath, new Map());
        pathOrder.push(currentPath);
      }
    } else if (currentPath) {
      // Header for currentPath
      const colonIdx = trimmed.indexOf(":");
      if (colonIdx > 0) {
        const headerName = trimmed.slice(0, colonIdx).trim();
        const headerValue = trimmed.slice(colonIdx + 1).trim();
        const lowerKey = headerName.toLowerCase();

        const headersMap = sections.get(currentPath);
        // If header already exists for this path, do not duplicate
        if (!headersMap.has(lowerKey)) {
          headersMap.set(lowerKey, { originalName: headerName, value: headerValue });
        } else {
          // If existing header is shorter or missing immutable, pick the richer one
          const existing = headersMap.get(lowerKey);
          if (headerValue.length > existing.value.length || headerValue.includes("immutable")) {
            headersMap.set(lowerKey, { originalName: headerName, value: headerValue });
          }
        }
      }
    }
  }

  // Ensure hashed static assets have explicit 1-year immutable Cache-Control, Expires, and CORS
  const immutablePaths = [
    "/assets/*",
    "/fonts/*",
    "/*.webmanifest",
  ];

  for (const pathKey of immutablePaths) {
    if (sections.has(pathKey)) {
      const m = sections.get(pathKey);
      m.set("cache-control", {
        originalName: "Cache-Control",
        value: "public, max-age=31536000, immutable",
      });
      m.set("expires", {
        originalName: "Expires",
        value: "Thu, 31 Dec 2037 23:59:59 GMT",
      });
      m.set("access-control-allow-origin", {
        originalName: "Access-Control-Allow-Origin",
        value: "*",
      });
    }
  }

  // /data/* contains dynamic Quran & article JSON data — must revalidate so updates are instant
  if (sections.has("/data/*")) {
    const m = sections.get("/data/*");
    m.set("cache-control", {
      originalName: "Cache-Control",
      value: "public, max-age=0, must-revalidate",
    });
    m.set("cloudflare-cdn-cache-control", {
      originalName: "Cloudflare-CDN-Cache-Control",
      value: "no-cache",
    });
    m.set("access-control-allow-origin", {
      originalName: "Access-Control-Allow-Origin",
      value: "*",
    });
    m.delete("expires");
  }

  // Remove overlapping redundant wildcard rules that cause duplicate or conflicting Cache-Control in Cloudflare
  const redundantRules = [
    "/*.woff2", "/*.woff", "/*.ttf",
    "/*.png", "/*.jpg", "/*.jpeg", "/*.webp", "/*.svg", "/*.gif", "/*.avif", "/*.ico"
  ];
  for (const rule of redundantRules) {
    if (sections.has(rule)) {
      sections.delete(rule);
      const idx = pathOrder.indexOf(rule);
      if (idx !== -1) pathOrder.splice(idx, 1);
    }
  }

  // Ensure HTML entry pages and SEO discovery files are never cached long-term at Cloudflare Edge
  const htmlRoutes = [
    "/",
    "/surah/*",
    "/dictionary/*",
    "/topics/*",
    "/articles/*",
    "/sitemap.xml",
    "/sitemap-main.xml",
    "/sitemap-ayahs-1.xml",
    "/sitemap-ayahs-2.xml",
    "/sitemap2.xml",
    "/robots.txt",
    "/llms.txt",
    "/llms-full.txt",
    "/psi-logo-inspector.js",
  ];
  for (const hr of htmlRoutes) {
    if (sections.has(hr)) {
      const m = sections.get(hr);
      m.set("cache-control", {
        originalName: "Cache-Control",
        value: "public, max-age=0, must-revalidate",
      });
      m.set("cloudflare-cdn-cache-control", {
        originalName: "Cloudflare-CDN-Cache-Control",
        value: "no-cache",
      });
    }
  }

  // Ensure root OG social share images and article OG images are revalidated so social preview updates propagate immediately
  const ogImageRoutes = [
    "/og-preview-v3.jpg",
    "/og-preview-v3.png",
    "/og-preview-v2.jpg",
    "/og-preview-v2.png",
    "/og-preview-golden.jpg",
    "/og-preview-golden.png",
    "/og-image.jpg",
    "/og-image.png",
    "/og-preview.jpg",
    "/og-preview.png",
    "/og/*",
    "/og/articles/*",
  ];
  for (const ogRoute of ogImageRoutes) {
    if (!sections.has(ogRoute)) {
      sections.set(ogRoute, new Map());
      pathOrder.unshift(ogRoute);
    }
    const m = sections.get(ogRoute);
    m.set("cache-control", {
      originalName: "Cache-Control",
      value: "public, max-age=86400, s-maxage=604800",
    });
    m.delete("cloudflare-cdn-cache-control");
    m.set("access-control-allow-origin", {
      originalName: "Access-Control-Allow-Origin",
      value: "*",
    });
    m.delete("expires");
  }

  // Rebuild output
  const outputLines = [];
  for (const p of pathOrder) {
    outputLines.push(p);
    const headersMap = sections.get(p);
    for (const { originalName, value } of headersMap.values()) {
      outputLines.push(`  ${originalName}: ${value}`);
    }
    outputLines.push("");
  }

  const result = outputLines.join("\n").trim() + "\n";
  fs.writeFileSync(filePath, result, "utf-8");
  console.log(`[normalize-headers] Successfully deduplicated and normalized: ${filePath}`);
}

const targetPath = path.resolve(".output/public/_headers");
if (fs.existsSync(targetPath)) {
  normalizeHeadersFile(targetPath);
}

const publicPath = path.resolve("public/_headers");
if (fs.existsSync(publicPath)) {
  normalizeHeadersFile(publicPath);
}

// Minify public runtime scripts copied verbatim into .output/public during build
const inspectorBuiltPath = path.resolve(".output/public/psi-logo-inspector.js");
if (fs.existsSync(inspectorBuiltPath)) {
  try {
    const rawJs = fs.readFileSync(inspectorBuiltPath, "utf-8");
    const result = transformSync(rawJs, {
      loader: "js",
      minify: true,
      target: "es2020",
    });
    fs.writeFileSync(inspectorBuiltPath, result.code, "utf-8");
    console.log(
      `[normalize-headers] Minified psi-logo-inspector.js (${rawJs.length} -> ${result.code.length} bytes)`
    );
  } catch (err) {
    console.warn("[normalize-headers] Failed to minify psi-logo-inspector.js:", err?.message || err);
  }
}

try {
  generateCriticalHomeCss();
} catch (err) {
  console.warn("[normalize-headers] Critical CSS generation notice:", err?.message || err);
}
