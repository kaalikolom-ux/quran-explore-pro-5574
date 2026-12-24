import fs from "node:fs";
import path from "node:path";
import { pathToFileURL } from "node:url";
import zlib from "node:zlib";
import postcss from "postcss";
import { transform as lightningTransform } from "lightningcss";

const CRITICAL_SOURCE_FILES = [
  "src/routes/__root.tsx",
  "src/routes/index.tsx",
  "src/components/HeroMetroBento.tsx",
  "src/components/SiteHeader.tsx",
  "src/components/SiteBottomBar.tsx",
  "src/components/SiteFooter.tsx",
  "src/components/PageHeroBackground.tsx",
  "src/components/SocialShareBar.tsx",
  "src/components/SocialLinks.tsx",
  "src/components/NewsletterForm.tsx",
  "src/components/SparkleCtaNotice.tsx",
  "src/components/Typewriter.tsx",
  "src/components/QuranExplorerLogo.tsx",
  "src/components/QuranLogoBadge.tsx",
  "src/components/ui/button.tsx",
  "src/components/ui/input.tsx",
  "src/lib/designSync.ts",
];

const ALWAYS_KEEP_CLASSES = new Set([
  "dark",
  "theme-sepia",
  "active",
  "group",
  "peer",
  "bg-honeycomb",
  "bg-tech-grid",
  "site-graph-bg",
  "btn-logo",
  "btn-logo-outline",
  "card-soft",
  "quote-card",
  "article-card",
  "hero-3d-compact-card",
  "metro-tile",
  "metro-tile-emerald",
  "metro-tile-teal",
  "metro-tile-gold",
  "metro-tile-red",
  "metro-tile-vault",
  "metro-tile-orange",
  "metro-tile-navy",
  "metro-tile-obsidian",
  "metro-live-slide",
  "metro-arabic",
  "ayah-card-container",
  "sparkle-notice-card",
  "page-hero-bg",
  "quran-word-card",
  "progressive-surah-card",
  "surah-card-link",
  "surah-card-num",
  "surah-card-body",
  "surah-card-title",
  "surah-card-sub",
  "surah-card-ar",
  "section-deferred",
  "golden-active",
  "golden-hover",
  "arabic",
  "font-arabic",
  "font-logo",
  "font-brand-serif",
  "font-brand-sans",
]);

function extractQuotedAndTemplateTokens(content, tokens) {
  let i = 0;
  const len = content.length;
  const addTokens = (text) => {
    for (const part of text.split(/\s+/)) {
      if (
        part.length >= 2 &&
        part.length <= 95 &&
        !/[{};]/.test(part) &&
        !part.startsWith("<") &&
        (!part.includes(",") || part.includes("["))
      ) {
        tokens.add(part);
      }
    }
  };

  while (i < len) {
    const ch = content[i];
    if (ch === "/" && content[i + 1] === "/") {
      const nl = content.indexOf("\n", i + 2);
      i = nl === -1 ? len : nl + 1;
      continue;
    }
    if (ch === "/" && content[i + 1] === "*") {
      const end = content.indexOf("*/", i + 2);
      i = end === -1 ? len : end + 2;
      continue;
    }
    if (ch === '"' || ch === "'") {
      const quote = ch;
      let j = i + 1;
      let buf = "";
      while (j < len && content[j] !== quote && content[j] !== "\n") {
        if (content[j] === "\\" && j + 1 < len) {
          buf += content[j + 1];
          j += 2;
        } else {
          buf += content[j];
          j++;
        }
      }
      if (!buf.includes("http://") && !buf.includes("https://") && !buf.startsWith("./") && !buf.startsWith("../")) {
        addTokens(buf);
      }
      i = j + 1;
      continue;
    }
    if (ch === "`") {
      // Scan template literal, extracting literal text segments while descending cleanly into ${...}
      let j = i + 1;
      let seg = "";
      const stack = [];
      while (j < len) {
        const c = content[j];
        if (stack.length === 0) {
          if (c === "`") {
            addTokens(seg);
            j++;
            break;
          }
          if (c === "\\" && j + 1 < len) {
            seg += content[j + 1];
            j += 2;
            continue;
          }
          if (c === "$" && content[j + 1] === "{") {
            addTokens(seg);
            seg = "";
            stack.push(1);
            j += 2;
            continue;
          }
          seg += c;
          j++;
        } else {
          if (c === "'" || c === '"') {
            const q = c;
            let k = j + 1;
            let inner = "";
            while (k < len && content[k] !== q && content[k] !== "\n") {
              if (content[k] === "\\" && k + 1 < len) {
                inner += content[k + 1];
                k += 2;
              } else {
                inner += content[k];
                k++;
              }
            }
            addTokens(inner);
            j = k + 1;
            continue;
          }
          if (c === "{") stack[stack.length - 1]++;
          else if (c === "}") {
            stack[stack.length - 1]--;
            if (stack[stack.length - 1] === 0) stack.pop();
          }
          j++;
        }
      }
      i = j;
      continue;
    }
    i++;
  }
}

function stripConditionalJsxBlocks(content, markers) {
  let result = content;
  for (const marker of markers) {
    let idx;
    while ((idx = result.indexOf(marker)) !== -1) {
      const parenStart = result.indexOf("(", idx + marker.length - 1);
      if (parenStart === -1) break;
      let depth = 0;
      let end = parenStart;
      let inStr = null;
      for (let i = parenStart; i < result.length; i++) {
        const c = result[i];
        if (inStr) {
          if (c === "\\" && i + 1 < result.length) {
            i++;
          } else if (c === inStr) {
            inStr = null;
          }
          continue;
        }
        if (c === '"' || c === "'" || c === "`") {
          inStr = c;
          continue;
        }
        if (c === "(") depth++;
        else if (c === ")") {
          depth--;
          if (depth === 0) {
            end = i + 1;
            break;
          }
        }
      }
      if (end > idx) {
        result = result.slice(0, idx) + result.slice(end);
      } else {
        break;
      }
    }
  }
  return result;
}

function collectClassTokensFromSources() {
  const tokens = new Set(ALWAYS_KEEP_CLASSES);
  for (const relPath of CRITICAL_SOURCE_FILES) {
    const absPath = path.resolve(relPath);
    if (!fs.existsSync(absPath)) continue;
    let content = fs.readFileSync(absPath, "utf-8");
    // Skip error-boundary / 404 JSX inside __root.tsx (keep CleanHeadContent + RootShell + RootComponent)
    if (relPath === "src/routes/__root.tsx") {
      const marker = content.indexOf("function CleanHeadContent");
      if (marker !== -1) {
        content = content.slice(marker);
      }
    } else if (relPath === "src/components/SiteHeader.tsx") {
      content = stripConditionalJsxBlocks(content, [
        "{articlesDropdownOpen &&",
        "{profileDropdownOpen &&",
      ]);
    } else if (relPath === "src/routes/index.tsx") {
      content = stripConditionalJsxBlocks(content, ["{term.trim() &&"]);
    }
    extractQuotedAndTemplateTokens(content, tokens);
  }
  return tokens;
}

const CORE_KEEP_VAR_PREFIXES = [
  "--background",
  "--foreground",
  "--card",
  "--popover",
  "--primary",
  "--secondary",
  "--muted",
  "--accent",
  "--destructive",
  "--border",
  "--input",
  "--ring",
  "--radius",
  "--font-",
  "--shadow-",
  "--gradient-",
  "--chrome",
  "--sparkle-",
];

function isCoreSemanticVar(name) {
  return CORE_KEEP_VAR_PREFIXES.some((p) => name.startsWith(p));
}

function collectReferencedCssVarsAndAnimations(root) {
  const vars = new Set();
  const anims = new Set();
  const scanText = (text) => {
    for (const m of text.matchAll(/var\(\s*(--[A-Za-z0-9_-]+)/g)) {
      vars.add(m[1]);
    }
  };

  root.each((node) => {
    if (node.type === "atrule" && node.name === "layer" && (node.params === "theme" || node.params === "properties")) {
      return;
    }
    if (node.type === "atrule" && (node.name === "property" || node.name === "keyframes")) {
      return;
    }
    scanText(node.toString());
    node.walkDecls?.((decl) => {
      if (decl.prop === "animation" || decl.prop === "animation-name") {
        for (const m of decl.value.matchAll(/\b([a-zA-Z_-][a-zA-Z0-9_-]*)\b/g)) {
          anims.add(m[1]);
        }
      }
    });
  });

  // Also preserve any var(--name) inside CRITICAL_SOURCE_FILES inline styles
  for (const relPath of CRITICAL_SOURCE_FILES) {
    const absPath = path.resolve(relPath);
    if (!fs.existsSync(absPath)) continue;
    scanText(fs.readFileSync(absPath, "utf-8"));
  }
  return { vars, anims };
}

function pruneUnusedVarDecls(container, referencedVars) {
  container.walkDecls((decl) => {
    if (decl.prop.startsWith("--") && !isCoreSemanticVar(decl.prop) && !referencedVars.has(decl.prop)) {
      decl.remove();
    }
  });
  container.walkRules((rule) => {
    if (!rule.nodes || rule.nodes.length === 0) rule.remove();
  });
  container.walkAtRules((atRule) => {
    if (!atRule.nodes || atRule.nodes.length === 0) atRule.remove();
  });
}

function unescapeCssClass(escapedName) {
  return escapedName
    .replace(/\\([0-9a-fA-F]{1,6})\s?/g, (_, hex) =>
      String.fromCodePoint(parseInt(hex, 16)),
    )
    .replace(/\\(.)/g, "$1");
}

function selectorUsesKnownClasses(selector, classSet) {
  const classes = [...selector.matchAll(/\.((?:\\.|[a-zA-Z0-9_-])+)/g)].map((m) =>
    unescapeCssClass(m[1]),
  );
  if (classes.length === 0) return true;
  return classes.every((cls) => classSet.has(cls));
}

function pruneUtilityContainer(container, classSet) {
  container.each((node) => {
    if (node.type === "rule") {
      const selectors = node.selectors || [];
      const keep = selectors.some((sel) => selectorUsesKnownClasses(sel, classSet));
      if (!keep) node.remove();
    } else if (node.type === "atrule") {
      pruneUtilityContainer(node, classSet);
      if (!node.nodes || node.nodes.length === 0) node.remove();
    }
  });
}

const OFF_HOME_SELECTOR_FRAGMENTS = [
  "#adminmenu",
  "#wpbody",
  ".admin-scroll",
  ".glossary-",
  ".prose",
  ".article-card",
  ".article-rich-container",
  ".ayah-card-container",
];

function pruneOffHomeCustomNode(node) {
  if (node.type === "rule") {
    const kept = (node.selectors || []).filter(
      (sel) => !OFF_HOME_SELECTOR_FRAGMENTS.some((frag) => sel.includes(frag)),
    );
    if (kept.length === 0) {
      node.remove();
      return true;
    }
    if (kept.length !== (node.selectors || []).length) {
      node.selectors = kept;
    }
    return false;
  }
  if (node.type === "atrule" && node.name === "font-face") {
    const declText = node.toString();
    if (
      declText.includes("Noto Sans Bengali") ||
      declText.includes("noto-sans-bengali-latin-v33") ||
      (/font-family\s*:\s*["']?Amiri["']?\s*(?:;|})/.test(declText) && !declText.includes("Amiri Home"))
    ) {
      node.remove();
      return true;
    }
  }
  return false;
}

export function generateCriticalHomeCss() {
  const assetsDir = path.resolve(".output/public/assets");
  if (!fs.existsSync(assetsDir)) {
    console.warn("[critical-css] .output/public/assets not found; skipping.");
    return;
  }

  const cssFile = fs
    .readdirSync(assetsDir)
    .find((f) => /^styles-.*\.css$/i.test(f));
  if (!cssFile) {
    console.warn("[critical-css] No styles-*.css found in .output/public/assets.");
    return;
  }

  const rawCss = fs.readFileSync(path.join(assetsDir, cssFile), "utf-8");
  const classTokens = collectClassTokensFromSources();
  const root = postcss.parse(rawCss);

  root.each((node) => {
    if (node.type === "atrule" && node.name === "layer" && node.params === "utilities") {
      pruneUtilityContainer(node, classTokens);
    } else {
      pruneOffHomeCustomNode(node);
    }
  });

  // Second pass: prune unreferenced theme/tw CSS variables, @property, and @keyframes
  const { vars: referencedVars, anims: referencedAnims } =
    collectReferencedCssVarsAndAnimations(root);

  root.each((node) => {
    if (
      node.type === "atrule" &&
      node.name === "layer" &&
      (node.params === "theme" || node.params === "properties")
    ) {
      pruneUnusedVarDecls(node, referencedVars);
      if (!node.nodes || node.nodes.length === 0) node.remove();
    } else if (node.type === "atrule" && node.name === "property") {
      const propName = (node.params || "").trim();
      if (propName.startsWith("--") && !isCoreSemanticVar(propName) && !referencedVars.has(propName)) {
        node.remove();
      }
    } else if (node.type === "atrule" && node.name === "keyframes") {
      const kfName = (node.params || "").trim();
      if (kfName && !referencedAnims.has(kfName)) {
        node.remove();
      }
    }
  });

  const prunedCss = root.toString();
  const minified = lightningTransform({
    filename: "critical-home.css",
    code: Buffer.from(prunedCss, "utf-8"),
    minify: true,
  }).code.toString("utf-8");

  const outPath = path.resolve(".output/public/critical-home.css");
  fs.writeFileSync(outPath, minified, "utf-8");
  const brLen = zlib.brotliCompressSync(minified).length;
  console.log(
    `[critical-css] Generated .output/public/critical-home.css (${rawCss.length} -> ${minified.length} bytes raw, ${brLen} bytes brotli)`,
  );
}

if (process.argv[1] && import.meta.url === pathToFileURL(path.resolve(process.argv[1])).href) {
  generateCriticalHomeCss();
}
