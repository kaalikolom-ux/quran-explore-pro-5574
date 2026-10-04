import sanitizeHtml from "sanitize-html";

export const ALLOWED_TAGS = Array.from(
  new Set([
    ...sanitizeHtml.defaults.allowedTags,
    "h1",
    "h2",
    "h3",
    "h4",
    "h5",
    "h6",
    "span",
    "img",
    "table",
    "thead",
    "tbody",
    "tfoot",
    "tr",
    "th",
    "td",
    "div",
    "section",
    "article",
    "aside",
    "figure",
    "figcaption",
    "details",
    "summary",
    "mark",
    "sub",
    "sup",
    "del",
    "ins",
    "kbd",
    "small",
    "code",
    "pre",
  ])
);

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
  img: ["src", "srcset", "alt", "title", "width", "height", "loading", "sizes"],
  th: ["colspan", "rowspan", "scope", "align", "valign"],
  td: ["colspan", "rowspan", "scope", "align", "valign"],
  details: ["open"],
};

/**
 * Universal security sanitizer to prevent Stored & Reflected XSS
 * Strips all script tags, eval constructs, inline event handlers (onerror, onload, onclick, etc.),
 * and malicious javascript: pseudo-protocols while retaining rich styling, typography, and table markup.
 */
export function sanitizeHtmlContent(dirty: string): string {
  if (!dirty || typeof dirty !== "string") return "";

  return sanitizeHtml(dirty, {
    allowedTags: ALLOWED_TAGS,
    allowedAttributes: ALLOWED_ATTRIBUTES,
    allowedSchemes: ["http", "https", "mailto", "tel"],
    allowedSchemesByTag: {
      a: ["http", "https", "mailto", "tel"],
      img: ["http", "https", "data"],
    },
    transformTags: {
      a: (tagName, attribs) => {
        if (attribs.target === "_blank") {
          attribs.rel = "noopener noreferrer";
        }
        return { tagName, attribs };
      },
    },
  });
}
