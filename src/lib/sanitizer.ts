export const ALLOWED_TAGS = [
  "address",
  "article",
  "aside",
  "footer",
  "header",
  "h1",
  "h2",
  "h3",
  "h4",
  "h5",
  "h6",
  "hgroup",
  "main",
  "nav",
  "section",
  "blockquote",
  "dd",
  "div",
  "dl",
  "dt",
  "figcaption",
  "figure",
  "hr",
  "li",
  "ol",
  "p",
  "pre",
  "ul",
  "a",
  "abbr",
  "b",
  "bdi",
  "bdo",
  "br",
  "cite",
  "code",
  "data",
  "dfn",
  "em",
  "i",
  "kbd",
  "mark",
  "q",
  "rb",
  "rp",
  "rt",
  "rtc",
  "ruby",
  "s",
  "samp",
  "small",
  "span",
  "strong",
  "sub",
  "sup",
  "time",
  "u",
  "var",
  "wbr",
  "caption",
  "col",
  "colgroup",
  "table",
  "tbody",
  "td",
  "tfoot",
  "th",
  "thead",
  "tr",
  "img",
  "details",
  "summary",
  "del",
  "ins",
];

const ALLOWED_TAGS_SET = new Set(ALLOWED_TAGS);

export const ALLOWED_ATTRIBUTES: Record<string, string[]> = {
  "*": [
    "class",
    "style",
    "id",
    "dir",
    "lang",
    "title",
    "role",
    "data-*",
    "aria-*",
  ],
  a: ["href", "name", "target", "rel", "download"],
  img: ["src", "srcset", "alt", "title", "width", "height", "loading", "sizes", "decoding"],
  th: ["colspan", "rowspan", "scope", "align", "valign"],
  td: ["colspan", "rowspan", "scope", "align", "valign"],
  details: ["open"],
};

const ALLOWED_COMMON_SET = new Set(ALLOWED_ATTRIBUTES["*"]);
const ALLOWED_TAG_ATTRS_MAP = new Map<string, Set<string>>(
  Object.entries(ALLOWED_ATTRIBUTES).map(([k, v]) => [k, new Set(v)])
);

function isAllowedAttr(tag: string, attrName: string): boolean {
  const lower = attrName.toLowerCase();
  if (lower.startsWith("on")) return false;
  if (lower.startsWith("data-") || lower.startsWith("aria-")) return true;
  if (ALLOWED_COMMON_SET.has(lower)) return true;
  const tagAllowed = ALLOWED_TAG_ATTRS_MAP.get(tag);
  return Boolean(tagAllowed && tagAllowed.has(lower));
}

function isSafeUri(tag: string, attrName: string, val: string): boolean {
  const cleaned = val.replace(/[\u0000-\u0020]+/g, "").toLowerCase();
  if (
    cleaned.startsWith("javascript:") ||
    cleaned.startsWith("vbscript:") ||
    cleaned.startsWith("data:text/html")
  ) {
    return false;
  }
  if (cleaned.startsWith("data:")) {
    return tag === "img" && (attrName === "src" || attrName === "srcset") && cleaned.startsWith("data:image/");
  }
  return true;
}

/**
 * Universal security sanitizer to prevent Stored & Reflected XSS
 * Strips all script tags, eval constructs, inline event handlers (onerror, onload, onclick, etc.),
 * and malicious javascript: pseudo-protocols while retaining rich styling, typography, and table markup.
 */
export function sanitizeHtmlContent(dirty: string): string {
  if (!dirty || typeof dirty !== "string") return "";

  // 1. Strip dangerous container blocks and comments completely
  let clean = dirty;
  if (clean.includes("<!--")) {
    clean = clean.replace(/<!--[\s\S]*?-->/g, "");
  }
  if (/<(?:script|style|iframe|object|embed|applet|noscript|meta|link|base|form|input|button|textarea|select)\b/i.test(clean)) {
    clean = clean
      .replace(/<(script|style|iframe|object|embed|applet|noscript)\b[^>]*>[\s\S]*?<\/\1>/gi, "")
      .replace(/<\/?(script|style|iframe|object|embed|applet|noscript|meta|link|base|form|input|button|textarea|select)\b[^>]*\/?>/gi, "");
  }

  if (!clean.includes("<")) return clean;

  // 2. Sanitize remaining HTML tags and attributes
  clean = clean.replace(/<\/?([a-zA-Z][a-zA-Z0-9:-]*)(\s[^>]*)?\/?>/g, (fullMatch, rawTag, rawAttrs) => {
    const tag = String(rawTag).toLowerCase();
    if (!ALLOWED_TAGS_SET.has(tag)) {
      return "";
    }

    const isClosing = fullMatch.startsWith("</");
    if (isClosing) {
      return `</${tag}>`;
    }

    const isSelfClosing =
      fullMatch.endsWith("/>") ||
      tag === "br" ||
      tag === "hr" ||
      tag === "img" ||
      tag === "wbr" ||
      tag === "col";

    if (!rawAttrs || !rawAttrs.trim()) {
      return isSelfClosing && (tag === "br" || tag === "hr" || tag === "img") ? `<${tag} />` : `<${tag}>`;
    }

    const safeAttrs: string[] = [];
    let hasTargetBlank = false;
    let hasRel = false;

    const attrRegex = /([a-zA-Z0-9_:-]+)(?:\s*=\s*(?:"([^"]*)"|'([^']*)'|([^\s"'=<>`]+)))?/g;
    let match: RegExpExecArray | null;
    while ((match = attrRegex.exec(rawAttrs)) !== null) {
      const attrName = match[1].toLowerCase();
      if (!isAllowedAttr(tag, attrName)) continue;

      const rawVal = match[2] ?? match[3] ?? match[4] ?? "";
      if (attrName === "href" || attrName === "src" || attrName === "srcset") {
        if (!isSafeUri(tag, attrName, rawVal)) continue;
      }
      if (attrName === "style") {
        if (/expression\s*\(|javascript\s*:|vbscript\s*:/i.test(rawVal)) continue;
      }

      if (tag === "a" && attrName === "target" && rawVal.toLowerCase() === "_blank") {
        hasTargetBlank = true;
      }
      if (tag === "a" && attrName === "rel") {
        hasRel = true;
        safeAttrs.push(`rel="noopener noreferrer"`);
        continue;
      }

      const escapedVal = rawVal.replace(/"/g, "&quot;");
      safeAttrs.push(`${attrName}="${escapedVal}"`);
    }

    if (tag === "a" && hasTargetBlank && !hasRel) {
      safeAttrs.push(`rel="noopener noreferrer"`);
    }

    const attrStr = safeAttrs.length > 0 ? " " + safeAttrs.join(" ") : "";
    return `<${tag}${attrStr}>`;
  });

  return clean;
}
