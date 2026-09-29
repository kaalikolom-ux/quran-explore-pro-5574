import fs from "node:fs";
import path from "node:path";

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

  // Ensure /assets/* has explicit Cache-Control and Expires
  if (sections.has("/assets/*")) {
    const m = sections.get("/assets/*");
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

  // Ensure /fonts/* has explicit Cache-Control and Expires
  if (sections.has("/fonts/*")) {
    const m = sections.get("/fonts/*");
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

  // Ensure /data/* has explicit Cache-Control and Expires
  if (sections.has("/data/*")) {
    const m = sections.get("/data/*");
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
