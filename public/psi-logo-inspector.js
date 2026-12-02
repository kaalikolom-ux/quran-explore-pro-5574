/**
 * Global Self-Contained Logo Smart Navigation Tooltip & Page Load Speed Inspector
 * Zero dependencies • Shadow DOM CSS isolation • Browser Performance API v2
 */
(function () {
  "use strict";

  if (typeof window === "undefined" || typeof document === "undefined") return;
  if (window.__PSI_LOGO_INSPECTOR_INIT__) return;
  window.__PSI_LOGO_INSPECTOR_INIT__ = true;

  var DBLCLICK_WINDOW_MS = 250;
  var LOGO_SELECTOR = "[data-site-logo], .navbar-brand, #logo, .logo";
  var HOST_ID = "psi-logo-inspector-host";

  var clickTimer = null;
  var activeLogoEl = null;
  var hoverLogoEl = null;
  var shadowRoot = null;
  var tooltipEl = null;
  var modalBackdropEl = null;
  var previousBodyOverflow = "";
  var lastPointerType = "mouse";

  var ENCAPSULATED_CSS = [
    ":host{all:initial;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,'Noto Sans Bengali',Helvetica,Arial,sans-serif;color-scheme:dark;}",
    "*,*::before,*::after{box-sizing:border-box;margin:0;padding:0;}",

    /* Hover Tooltip */
    ".psi-tooltip{position:fixed;z-index:2147483646;pointer-events:none;background:#0f172a;color:#f8fafc;border:1px solid #334155;border-radius:8px;padding:7px 11px;font-size:12px;font-weight:500;line-height:1.35;white-space:nowrap;box-shadow:0 12px 30px -6px rgba(2,6,23,0.65),0 0 0 1px rgba(148,163,184,0.08);opacity:0;transform:translateY(-3px);transition:opacity 110ms ease,transform 110ms ease;visibility:hidden;}",
    ".psi-tooltip.psi-tooltip-visible{opacity:1;transform:translateY(0);visibility:visible;}",
    ".psi-tooltip-arrow{position:absolute;top:-5px;left:24px;width:8px;height:8px;background:#0f172a;border-left:1px solid #334155;border-top:1px solid #334155;transform:rotate(45deg);}",

    /* Modal Backdrop & Shell */
    ".psi-modal-backdrop{position:fixed;inset:0;z-index:2147483647;display:flex;align-items:center;justify-content:center;padding:16px;background:rgba(2,6,23,0.78);backdrop-filter:blur(6px);-webkit-backdrop-filter:blur(6px);opacity:0;animation:psiFadeIn 180ms ease forwards;}",
    ".psi-modal-dialog{width:100%;max-width:760px;max-height:calc(100vh - 32px);overflow-y:auto;scrollbar-width:thin;scrollbar-color:#334155 transparent;background:#0b1220;color:#f8fafc;border:1px solid #1e293b;border-radius:16px;box-shadow:0 25px 60px -12px rgba(0,0,0,0.82),0 0 0 1px rgba(148,163,184,0.08);padding:20px 22px;transform:translateY(8px) scale(0.985);animation:psiSlideUp 200ms cubic-bezier(0.16,1,0.3,1) forwards;}",
    ".psi-modal-dialog::-webkit-scrollbar{width:7px;}",
    ".psi-modal-dialog::-webkit-scrollbar-track{background:transparent;}",
    ".psi-modal-dialog::-webkit-scrollbar-thumb{background:#334155;border-radius:9999px;}",
    "@keyframes psiFadeIn{to{opacity:1;}}",
    "@keyframes psiSlideUp{to{transform:translateY(0) scale(1);}}",

    /* Header */
    ".psi-modal-header{display:flex;align-items:flex-start;justify-content:space-between;gap:12px;padding-bottom:14px;border-bottom:1px solid #1e293b;}",
    ".psi-modal-title-wrap{min-width:0;flex:1;}",
    ".psi-modal-title-row{display:flex;align-items:center;flex-wrap:wrap;gap:10px;}",
    ".psi-modal-bolt{display:inline-flex;align-items:center;justify-content:center;font-size:18px;line-height:1;color:#fb923c;flex-shrink:0;}",
    ".psi-modal-title{font-size:17px;font-weight:700;color:#f8fafc;letter-spacing:-0.01em;line-height:1.25;}",
    ".psi-modal-status-pill{display:inline-flex;align-items:center;gap:5px;border-radius:9999px;padding:3px 10px;font-size:11px;font-weight:700;letter-spacing:0.01em;border:1px solid transparent;}",
    ".psi-status-fast{background:rgba(16,185,129,0.12);color:#34d399;border-color:rgba(16,185,129,0.4);}",
    ".psi-status-moderate{background:rgba(245,158,11,0.12);color:#fbbf24;border-color:rgba(245,158,11,0.45);}",
    ".psi-status-slow{background:rgba(239,68,68,0.14);color:#f87171;border-color:rgba(239,68,68,0.45);}",
    ".psi-modal-subtitle{margin-top:6px;font-size:12px;color:#94a3b8;display:flex;align-items:center;flex-wrap:wrap;gap:6px;line-height:1.4;}",
    ".psi-modal-url{color:#38bdf8;font-size:12px;max-width:460px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;display:inline-block;vertical-align:bottom;}",
    ".psi-modal-sep{color:#475569;}",
    ".psi-modal-meta-txt{color:#94a3b8;font-size:12px;font-weight:500;}",
    ".psi-modal-close{display:inline-flex;align-items:center;justify-content:center;width:32px;height:32px;border-radius:8px;border:1px solid #334155;background:#111c31;color:#94a3b8;font-size:19px;line-height:1;cursor:pointer;transition:background 150ms ease,color 150ms ease,border-color 150ms ease;flex-shrink:0;}",
    ".psi-modal-close:hover{background:#1e293b;color:#f8fafc;border-color:#475569;}",
    ".psi-modal-close:focus-visible{outline:2px solid #38bdf8;outline-offset:2px;}",

    /* 4 Summary Cards Grid */
    ".psi-modal-grid{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:12px;margin-top:14px;}",
    ".psi-modal-card{background:#111a2c;border:1px solid #1e293b;border-radius:10px;padding:14px;display:flex;flex-direction:column;justify-content:space-between;min-width:0;}",
    ".psi-modal-card-label{font-size:10.5px;font-weight:700;letter-spacing:0.05em;text-transform:uppercase;color:#94a3b8;}",
    ".psi-modal-card-val{margin-top:6px;font-size:24px;font-weight:800;font-variant-numeric:tabular-nums;line-height:1.15;letter-spacing:-0.02em;}",
    ".psi-val-white{color:#f8fafc;}",
    ".psi-val-cyan{color:#38bdf8;}",
    ".psi-val-purple{color:#c084fc;}",
    ".psi-val-green{color:#34d399;}",
    ".psi-val-amber{color:#fbbf24;}",
    ".psi-val-red{color:#f87171;}",
    ".psi-modal-card-sub{margin-top:6px;font-size:11px;color:#94a3b8;line-height:1.3;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;}",
    ".psi-sub-fast{color:#34d399;font-weight:600;}",
    ".psi-sub-moderate{color:#fbbf24;font-weight:600;}",
    ".psi-sub-slow{color:#f87171;font-weight:600;}",

    /* Shared Section Box */
    ".psi-modal-section{margin-top:14px;background:#0f172a;border:1px solid #1e293b;border-radius:12px;padding:16px;}",
    ".psi-modal-section-head{display:flex;align-items:center;justify-content:space-between;gap:12px;padding-bottom:10px;margin-bottom:12px;border-bottom:1px solid rgba(51,65,85,0.55);flex-wrap:wrap;}",
    ".psi-modal-section-title{font-size:13.5px;font-weight:700;color:#f8fafc;display:flex;align-items:center;gap:7px;}",
    ".psi-modal-section-right{font-size:12px;font-weight:600;color:#94a3b8;font-family:ui-monospace,SFMono-Regular,Menlo,Monaco,Consolas,monospace;font-variant-numeric:tabular-nums;}",

    /* Timing Breakdown Rows */
    ".psi-modal-rows{display:flex;flex-direction:column;gap:10px;}",
    ".psi-modal-row{display:flex;flex-direction:column;gap:5px;}",
    ".psi-modal-row-top{display:flex;align-items:center;justify-content:space-between;gap:12px;}",
    ".psi-modal-row-label{font-size:12.5px;font-weight:500;color:#e2e8f0;line-height:1.35;display:flex;align-items:center;gap:6px;min-width:0;}",
    ".psi-modal-row-ms{font-size:12px;font-weight:700;color:#f8fafc;font-family:ui-monospace,SFMono-Regular,Menlo,Monaco,Consolas,monospace;font-variant-numeric:tabular-nums;white-space:nowrap;flex-shrink:0;}",
    ".psi-modal-row-ms-accent{color:#38bdf8;}",
    ".psi-modal-track{height:6px;width:100%;border-radius:9999px;background:#1e293b;overflow:hidden;}",
    ".psi-modal-bar{height:100%;border-radius:9999px;transition:width 360ms cubic-bezier(0.22,1,0.36,1);}",
    ".psi-bar-blue{background:#38bdf8;}",
    ".psi-bar-purple{background:#a78bfa;}",
    ".psi-bar-cyan{background:#22d3ee;}",
    ".psi-bar-green{background:#34d399;}",
    ".psi-bar-amber{background:#fbbf24;}",
    ".psi-bar-pink{background:#f472b6;}",
    ".psi-spa-notice{margin-top:10px;background:rgba(245,158,11,0.1);border:1px solid rgba(245,158,11,0.35);border-radius:8px;padding:8px 12px;font-size:11.5px;line-height:1.45;color:#fde68a;}",

    /* Slowest Resources Table */
    ".psi-res-table-wrap{width:100%;overflow-x:auto;}",
    ".psi-res-table{width:100%;border-collapse:collapse;font-size:12px;}",
    ".psi-res-table th{text-align:left;font-size:10px;font-weight:700;letter-spacing:0.06em;text-transform:uppercase;color:#64748b;padding:0 8px 10px 8px;border-bottom:1px solid #1e293b;}",
    ".psi-res-table th.psi-align-right,.psi-res-table td.psi-align-right{text-align:right;}",
    ".psi-res-table td{padding:9px 8px;border-bottom:1px solid rgba(30,41,59,0.75);vertical-align:middle;}",
    ".psi-res-table tr:last-child td{border-bottom:none;}",
    ".psi-res-name{color:#e2e8f0;font-weight:500;max-width:300px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;display:block;}",
    ".psi-res-badge{display:inline-block;padding:2px 7px;border-radius:5px;font-size:10px;font-weight:700;letter-spacing:0.04em;text-transform:uppercase;font-family:ui-monospace,SFMono-Regular,Menlo,Monaco,Consolas,monospace;}",
    ".psi-type-img{background:rgba(16,185,129,0.16);color:#34d399;}",
    ".psi-type-link{background:rgba(59,130,246,0.18);color:#60a5fa;}",
    ".psi-type-script{background:rgba(245,158,11,0.16);color:#fbbf24;}",
    ".psi-type-fetch{background:rgba(168,85,247,0.18);color:#c084fc;}",
    ".psi-type-font{background:rgba(236,72,153,0.16);color:#f472b6;}",
    ".psi-type-other{background:rgba(100,116,139,0.22);color:#94a3b8;}",
    ".psi-res-size{color:#94a3b8;font-family:ui-monospace,SFMono-Regular,Menlo,Monaco,Consolas,monospace;font-size:11.5px;white-space:nowrap;}",
    ".psi-res-cached{font-style:italic;color:#64748b;}",
    ".psi-res-dur{font-weight:700;font-family:ui-monospace,SFMono-Regular,Menlo,Monaco,Consolas,monospace;font-variant-numeric:tabular-nums;white-space:nowrap;}",
    ".psi-dur-slow{color:#f87171;}",
    ".psi-dur-warn{color:#fbbf24;}",
    ".psi-dur-ok{color:#38bdf8;}",
    ".psi-res-empty{padding:12px 4px;text-align:center;color:#94a3b8;font-size:12px;}",

    /* Diagnostic Insight Callout */
    ".psi-analysis-box{margin-top:14px;background:rgba(30,58,138,0.22);border:1px solid rgba(59,130,246,0.45);border-radius:10px;padding:12px 14px;font-size:12.5px;line-height:1.6;color:#cbd5e1;}",
    ".psi-analysis-lead{font-weight:700;color:#93c5fd;}",

    /* Footer */
    ".psi-modal-footer{margin-top:16px;padding-top:14px;border-top:1px solid #1e293b;display:flex;align-items:center;justify-content:space-between;gap:12px;flex-wrap:wrap;}",
    ".psi-shortcut-hint{font-size:11.5px;color:#64748b;display:flex;align-items:center;gap:6px;flex-wrap:wrap;}",
    ".psi-kbd{background:#1e293b;border:1px solid #334155;border-radius:5px;padding:2px 7px;font-size:11px;font-weight:600;color:#cbd5e1;font-family:ui-monospace,SFMono-Regular,Menlo,Monaco,Consolas,monospace;}",
    ".psi-footer-actions{display:flex;align-items:center;gap:10px;}",
    ".psi-btn{display:inline-flex;align-items:center;gap:6px;border-radius:8px;padding:8px 14px;font-size:12.5px;font-weight:600;cursor:pointer;transition:background 150ms ease,border-color 150ms ease,color 150ms ease;font-family:inherit;}",
    ".psi-btn-secondary{background:#1e293b;border:1px solid #334155;color:#e2e8f0;}",
    ".psi-btn-secondary:hover{background:#334155;border-color:#475569;color:#ffffff;}",
    ".psi-btn-primary{background:#2563eb;border:1px solid #3b82f6;color:#ffffff;}",
    ".psi-btn-primary:hover{background:#1d4ed8;border-color:#2563eb;}",
    ".psi-btn:focus-visible{outline:2px solid #38bdf8;outline-offset:2px;}",

    "@media (max-width:600px){.psi-modal-grid{grid-template-columns:repeat(2,minmax(0,1fr));}.psi-modal-dialog{padding:14px;}}",
    "@media (max-width:480px){.psi-modal-card-val{font-size:20px;}.psi-res-name{max-width:140px;}.psi-tooltip{font-size:11px;padding:6px 9px;}}",
  ].join("\n");

  function ensureShadowHost() {
    if (shadowRoot && document.contains(shadowRoot.host)) return shadowRoot;
    var existing = document.getElementById(HOST_ID);
    if (existing && existing.shadowRoot) {
      shadowRoot = existing.shadowRoot;
      return shadowRoot;
    }
    var host = document.createElement("div");
    host.id = HOST_ID;
    shadowRoot = host.attachShadow({ mode: "open" });

    var styleEl = document.createElement("style");
    styleEl.textContent = ENCAPSULATED_CSS;
    shadowRoot.appendChild(styleEl);

    (document.body || document.documentElement).appendChild(host);
    return shadowRoot;
  }

  function escapeHtml(str) {
    return String(str == null ? "" : str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function resolveClickableLogo(node) {
    if (!node || node.nodeType !== 1) return null;

    var direct = node.closest ? node.closest(LOGO_SELECTOR) : null;
    if (direct) {
      var wrapper = direct.closest("a, button");
      return wrapper || direct;
    }

    var headerOrNav = node.closest ? node.closest("header, nav") : null;
    if (headerOrNav) {
      var anchor = node.closest("a");
      if (anchor && headerOrNav.contains(anchor)) {
        if (anchor.querySelector("img")) {
          return anchor;
        }
        var href = anchor.getAttribute("href") || "";
        if ((href === "/" || href === "./") && anchor.querySelector("svg")) {
          var firstHome = headerOrNav.querySelector('a[href="/"], a[href="./"]');
          if (firstHome === anchor) return anchor;
        }
      }
    }

    return null;
  }

  function isBengaliPreferred() {
    try {
      var prefsRaw = localStorage.getItem("quran_explorer_unified_prefs_v1");
      if (prefsRaw) {
        var prefs = JSON.parse(prefsRaw);
        if (prefs && prefs.lang === "en") return false;
        if (prefs && prefs.lang === "bn") return true;
      }
    } catch (e) {}
    var htmlLang = (document.documentElement.getAttribute("lang") || "").toLowerCase();
    return htmlLang.indexOf("bn") === 0;
  }

  function getTooltipText() {
    return isBengaliPreferred()
      ? "সিঙ্গেল ক্লিক: হোম পেইজ | ডাবল ক্লিক: স্পিড ইন্সপেক্টর"
      : "Single-click: Home | Double-click: Page Speed Inspector";
  }

  function suppressNativeTitle(el) {
    if (!el || !el.getAttribute) return;
    var t = el.getAttribute("title");
    if (t) {
      if (!el.getAttribute("aria-label")) {
        el.setAttribute("aria-label", t);
      }
      el.setAttribute("data-psi-orig-title", t);
      el.removeAttribute("title");
    }
  }

  function ensureTooltipEl() {
    var root = ensureShadowHost();
    if (tooltipEl && root.contains(tooltipEl)) return tooltipEl;
    tooltipEl = document.createElement("div");
    tooltipEl.className = "psi-tooltip";
    tooltipEl.setAttribute("role", "tooltip");
    tooltipEl.innerHTML =
      '<span class="psi-tooltip-arrow" aria-hidden="true"></span><span class="psi-tooltip-text"></span>';
    root.appendChild(tooltipEl);
    return tooltipEl;
  }

  function showTooltip(logoEl) {
    if (!logoEl || lastPointerType === "touch") return;
    if (modalBackdropEl) return;

    suppressNativeTitle(logoEl);
    var tip = ensureTooltipEl();
    var textNode = tip.querySelector(".psi-tooltip-text");
    if (textNode) {
      textNode.textContent = getTooltipText();
    }

    var rect = logoEl.getBoundingClientRect();
    tip.style.left = "0px";
    tip.style.top = "0px";
    tip.classList.add("psi-tooltip-visible");

    var tipRect = tip.getBoundingClientRect();
    var vw = window.innerWidth || document.documentElement.clientWidth || 1024;
    var vh = window.innerHeight || document.documentElement.clientHeight || 768;

    var left = Math.max(10, Math.min(rect.left, vw - tipRect.width - 10));
    var top = rect.bottom + 9;
    var arrow = tip.querySelector(".psi-tooltip-arrow");
    if (top + tipRect.height > vh - 8 && rect.top - tipRect.height - 9 > 8) {
      top = rect.top - tipRect.height - 9;
      if (arrow) arrow.style.display = "none";
    } else if (arrow) {
      arrow.style.display = "block";
      var anchorCenter = rect.left + Math.min(rect.width, 44) * 0.5;
      var arrowLeft = Math.max(14, Math.min(anchorCenter - left - 4, tipRect.width - 20));
      arrow.style.left = arrowLeft + "px";
    }

    tip.style.left = Math.round(left) + "px";
    tip.style.top = Math.round(top) + "px";
  }

  function hideTooltip() {
    if (tooltipEl) {
      tooltipEl.classList.remove("psi-tooltip-visible");
    }
    hoverLogoEl = null;
  }

  function resolveHomeHref(logoEl) {
    if (!logoEl) return "/";
    var anchor = logoEl.tagName === "A" ? logoEl : logoEl.closest("a");
    if (anchor) {
      var raw = anchor.getAttribute("href");
      if (raw && raw.trim()) return raw.trim();
    }
    return "/";
  }

  function navigateHome(logoEl) {
    var href = resolveHomeHref(logoEl);
    try {
      var target = new URL(href, window.location.origin);
      var current = new URL(window.location.href);
      if (
        target.origin === current.origin &&
        target.pathname === current.pathname &&
        target.search === current.search &&
        (!target.hash || target.hash === current.hash)
      ) {
        window.scrollTo({ top: 0, behavior: "smooth" });
        return;
      }
    } catch (e) {}
    window.location.href = href;
  }

  function formatBytes(bytes) {
    var b = Number(bytes) || 0;
    if (b >= 1024 * 1024) return (b / (1024 * 1024)).toFixed(2) + " MB";
    if (b >= 1024) return Math.round(b / 1024) + " KB";
    if (b > 0) return b + " B";
    return "0 KB";
  }

  function formatProtocol(raw) {
    if (!raw || typeof raw !== "string") return "HTTP";
    var lower = raw.toLowerCase();
    if (lower.indexOf("h3") === 0) return "H3";
    if (lower === "h2") return "H2";
    return raw.toUpperCase();
  }

  function formatDurationCompact(ms) {
    if (ms >= 1000) return (ms / 1000).toFixed(2) + " s";
    return Math.round(ms) + " ms";
  }

  function extractResourceName(rawUrl) {
    if (!rawUrl) return "(unknown)";
    try {
      var u = new URL(rawUrl, window.location.href);
      var segs = u.pathname.split("/").filter(Boolean);
      var last = segs.length > 0 ? segs[segs.length - 1] : u.hostname;
      if (u.search) {
        last += u.search.length <= 26 ? u.search : u.search.slice(0, 22) + "…";
      }
      return last || u.pathname || rawUrl;
    } catch (e) {
      return String(rawUrl);
    }
  }

  function normalizeOriginPath(rawUrl) {
    try {
      var u = new URL(rawUrl, window.location.href);
      return u.origin + u.pathname;
    } catch (e) {
      return String(rawUrl || "");
    }
  }

  function extractShortPath(rawUrl) {
    try {
      var u = new URL(rawUrl, window.location.href);
      return u.pathname || "/";
    } catch (e) {
      return "/";
    }
  }

  function classifyResourceType(initiatorType, rawUrl) {
    var t = String(initiatorType || "other").toLowerCase();
    if (t === "img" || /\.(png|jpe?g|webp|svg|gif|avif|ico)(\?|$)/i.test(rawUrl || "")) {
      return { label: "IMG", badgeClass: "psi-type-img" };
    }
    if (t === "link" || t === "css" || /\.css(\?|$)/i.test(rawUrl || "")) {
      return { label: "LINK", badgeClass: "psi-type-link" };
    }
    if (t === "script" || /\.(m?js)(\?|$)/i.test(rawUrl || "")) {
      return { label: "SCRIPT", badgeClass: "psi-type-script" };
    }
    if (t === "fetch" || t === "xmlhttprequest") {
      return { label: "FETCH", badgeClass: "psi-type-fetch" };
    }
    if (/\.(woff2?|ttf|otf)(\?|$)/i.test(rawUrl || "")) {
      return { label: "FONT", badgeClass: "psi-type-font" };
    }
    return { label: t.toUpperCase().slice(0, 8) || "OTHER", badgeClass: "psi-type-other" };
  }

  function collectPerformanceMetrics() {
    var perf = window.performance;
    var navEntries =
      perf && typeof perf.getEntriesByType === "function"
        ? perf.getEntriesByType("navigation")
        : [];
    var nav = navEntries && navEntries.length > 0 ? navEntries[0] : null;
    var resources =
      perf && typeof perf.getEntriesByType === "function"
        ? perf.getEntriesByType("resource") || []
        : [];

    var startTime = nav && typeof nav.startTime === "number" ? nav.startTime : 0;
    var rawLoadEnd = nav && nav.loadEventEnd > 0 ? nav.loadEventEnd : 0;
    var totalLoadMs = 0;
    if (nav) {
      if (rawLoadEnd > 0) {
        totalLoadMs = Math.max(0, rawLoadEnd - startTime);
      } else if (nav.duration > 0) {
        totalLoadMs = nav.duration;
      } else if (nav.domComplete > 0) {
        totalLoadMs = Math.max(0, nav.domComplete - startTime);
      } else {
        totalLoadMs = perf && typeof perf.now === "function" ? perf.now() : 0;
      }
    } else {
      totalLoadMs = perf && typeof perf.now === "function" ? perf.now() : 0;
    }

    var dnsMs = nav
      ? Math.max(0, (nav.domainLookupEnd || 0) - (nav.domainLookupStart || 0))
      : 0;
    var connectMs = nav
      ? Math.max(0, (nav.connectEnd || 0) - (nav.connectStart || 0))
      : 0;
    var sslMs =
      nav &&
      nav.secureConnectionStart > 0 &&
      nav.connectEnd >= nav.secureConnectionStart
        ? nav.connectEnd - nav.secureConnectionStart
        : 0;
    var ttfbMs = nav
      ? Math.max(0, (nav.responseStart || 0) - (nav.requestStart || 0))
      : 0;
    var downloadMs = nav
      ? Math.max(0, (nav.responseEnd || 0) - (nav.responseStart || 0))
      : 0;
    var domInteractiveMs = nav
      ? Math.max(0, (nav.domInteractive || 0) - startTime)
      : 0;
    var parseBlockingMs =
      nav && nav.domInteractive > 0 && nav.responseEnd > 0 && nav.domInteractive >= nav.responseEnd
        ? nav.domInteractive - nav.responseEnd
        : 0;
    var renderMs = 0;
    if (nav) {
      var endMarker = rawLoadEnd > 0 ? rawLoadEnd : nav.domComplete || 0;
      if (endMarker > 0 && nav.domInteractive > 0 && endMarker >= nav.domInteractive) {
        renderMs = endMarker - nav.domInteractive;
      }
    }

    var isSpaNavigated = Boolean(
      nav && nav.name && normalizeOriginPath(nav.name) !== normalizeOriginPath(window.location.href)
    );
    var navOriginPath = nav && nav.name ? extractShortPath(nav.name) : "/";

    var transferTotal = nav && typeof nav.transferSize === "number" ? nav.transferSize : 0;
    var hiddenCorsCount = 0;
    var cachedResourcesCount = 0;
    var sortedResources = [];

    for (var i = 0; i < resources.length; i++) {
      var res = resources[i];
      if (!res) continue;
      var tSize = typeof res.transferSize === "number" ? res.transferSize : 0;
      var eSize = typeof res.encodedBodySize === "number" ? res.encodedBodySize : 0;
      var dSize = typeof res.decodedBodySize === "number" ? res.decodedBodySize : 0;
      transferTotal += tSize;

      var isCrossOrigin = false;
      try {
        isCrossOrigin = new URL(res.name, window.location.href).origin !== window.location.origin;
      } catch (e) {}

      var sizeLabel;
      var sizeClassExtra = "";
      if (tSize > 0) {
        sizeLabel = formatBytes(tSize);
      } else if (eSize > 0 || dSize > 0) {
        cachedResourcesCount++;
        sizeLabel = "cached (" + formatBytes(eSize || dSize) + ")";
        sizeClassExtra = " psi-res-cached";
      } else if (res.responseStatus === 204) {
        sizeLabel = "0 B (204)";
        sizeClassExtra = " psi-res-cached";
      } else if (isCrossOrigin) {
        hiddenCorsCount++;
        sizeLabel = "external (CORS)";
        sizeClassExtra = " psi-res-cached";
      } else {
        cachedResourcesCount++;
        sizeLabel = "cached";
        sizeClassExtra = " psi-res-cached";
      }

      var dur = typeof res.duration === "number" ? Math.max(0, res.duration) : 0;
      sortedResources.push({
        fullUrl: res.name || "",
        name: extractResourceName(res.name),
        typeInfo: classifyResourceType(res.initiatorType, res.name),
        transferSize: tSize,
        sizeLabel: sizeLabel,
        sizeClassExtra: sizeClassExtra,
        durationMs: dur,
        durationLabel: formatDurationCompact(dur),
      });
    }

    sortedResources.sort(function (a, b) {
      return b.durationMs - a.durationMs;
    });
    var slowestResources = sortedResources.slice(0, 7);

    var serverTimingShort = "";
    var serverTimingDetail = "";
    if (nav && Array.isArray(nav.serverTiming) && nav.serverTiming.length > 0) {
      var stParts = [];
      var stTimed = "";
      for (var j = 0; j < Math.min(3, nav.serverTiming.length); j++) {
        var st = nav.serverTiming[j];
        if (!st) continue;
        var stName = st.description || st.name || "Server";
        var hasDur = typeof st.duration === "number" && st.duration > 0;
        var label = hasDur ? stName + ": " + Math.round(st.duration) + "ms" : stName;
        stParts.push(label);
        if (hasDur && !stTimed) stTimed = label;
      }
      if (stParts.length > 0) {
        serverTimingShort = stTimed || stParts.join(", ");
        serverTimingDetail = stParts.join(", ");
      }
    }

    var statusInfo;
    if (totalLoadMs < 1500) {
      statusInfo = {
        label: "⚡ Fast",
        shortLabel: "⚡ Fast",
        className: "psi-status-fast",
        subClass: "psi-sub-fast",
      };
    } else if (totalLoadMs <= 3000) {
      statusInfo = {
        label: "▲ Moderate",
        shortLabel: "▲ Moderate",
        className: "psi-status-moderate",
        subClass: "psi-sub-moderate",
      };
    } else {
      statusInfo = {
        label: "● Slow",
        shortLabel: "● Slow",
        className: "psi-status-slow",
        subClass: "psi-sub-slow",
      };
    }

    var phaseSumMs = dnsMs + connectMs + ttfbMs + downloadMs + parseBlockingMs + renderMs;
    var sumFormatted = "Sum: " + formatDurationCompact(phaseSumMs);

    // Dynamic Bengali performance insight summary
    var insights = [];
    if (totalLoadMs < 1500) {
      insights.push("পেজ লোড অত্যন্ত দ্রুত হয়েছে।");
    } else if (totalLoadMs <= 3000) {
      insights.push("পেজ লোডে কিছুটা বেশি সময় লেগেছে, অ্যাসেট ক্যাশিং ও স্ক্রিপ্ট সাইজ পরীক্ষা করুন।");
    } else {
      insights.push("পেজ লোড তুলনামূলকভাবে ধীর হয়েছে, বড় স্ক্রিপ্ট ও ইমেজ অপ্টিমাইজ করুন।");
    }

    if (ttfbMs < 300) {
      insights.push("সার্ভার রেসপন্স (TTFB) দ্রুত।");
    } else if (ttfbMs <= 800) {
      insights.push("সার্ভার রেসপন্সে মাঝারি সময় লেগেছে।");
    } else {
      insights.push("সার্ভার রেসপন্সে বিলম্ব হচ্ছে (TTFB > 800ms)।");
    }

    if (parseBlockingMs > 800) {
      insights.push("HTML পার্সিং ও স্ক্রিপ্ট এক্সিকিউশনে " + formatDurationCompact(parseBlockingMs) + " ব্যয় হয়েছে।");
    }
    if (dnsMs <= 5) {
      insights.push("ডোমেইন ক্যাশিং কার্যকর রয়েছে।");
    }
    if (hiddenCorsCount > 0) {
      insights.push(hiddenCorsCount + "টি থার্ড-পার্টি রিসোর্সের সাইজ CORS-এর কারণে ব্রাউজার গোপন রেখেছে।");
    } else if (cachedResourcesCount > 0 && resources.length > 0 && cachedResourcesCount === resources.length) {
      insights.push("অ্যাসেটগুলো ব্রাউজার ক্যাশ থেকে পরিবেশিত হয়েছে।");
    }

    return {
      url: window.location.href,
      isSpaNavigated: isSpaNavigated,
      navOriginPath: navOriginPath,
      protocol: formatProtocol(nav && nav.nextHopProtocol),
      totalRequests: resources.length + 1,
      totalLoadMs: totalLoadMs,
      totalLoadSec: (totalLoadMs / 1000).toFixed(2) + " s",
      ttfbMs: ttfbMs,
      ttfbFormatted: formatDurationCompact(ttfbMs),
      serverTimingCardSub: serverTimingShort || "Server Response",
      serverTimingRowNote: serverTimingDetail,
      domInteractiveSec: (domInteractiveMs / 1000).toFixed(2) + " s",
      payloadFormatted: formatBytes(transferTotal),
      transferTotalBytes: transferTotal,
      hiddenCorsCount: hiddenCorsCount,
      status: statusInfo,
      phaseSumMs: phaseSumMs,
      sumFormatted: sumFormatted,
      slowestResources: slowestResources,
      analysisText: insights.join(" "),
      phases: [
        {
          id: "dns",
          label: "1. 🌐 DNS Resolution (ডোমেইন আইপি খোঁজা)",
          rightText: Math.round(dnsMs) + " ms",
          ms: dnsMs,
          barClass: "psi-bar-blue",
          accent: false,
        },
        {
          id: "tcp",
          label: "2. 🔒 TCP Connect & SSL Handshake (কানেকশন ও সিকিউরিটি)",
          rightText:
            Math.round(connectMs) + " ms" + (sslMs > 0 ? " (SSL: " + Math.round(sslMs) + "ms)" : ""),
          ms: connectMs,
          barClass: "psi-bar-purple",
          accent: false,
        },
        {
          id: "ttfb",
          label: "3. ⚡ Server Processing & TTFB (সার্ভার প্রসেসিং ও প্রথম রেসপন্স)",
          rightText:
            Math.round(ttfbMs) + " ms" + (serverTimingDetail ? " • " + serverTimingDetail : ""),
          ms: ttfbMs,
          barClass: "psi-bar-cyan",
          accent: true,
        },
        {
          id: "download",
          label: "4. 📦 Content Download (HTML ডাটা ট্রান্সফার)",
          rightText: Math.round(downloadMs) + " ms",
          ms: downloadMs,
          barClass: "psi-bar-green",
          accent: false,
        },
        {
          id: "parse",
          label: "5. 🧩 HTML Parse & Blocking Scripts (পার্সিং ও স্ক্রিপ্ট)",
          rightText: Math.round(parseBlockingMs) + " ms",
          ms: parseBlockingMs,
          barClass: "psi-bar-amber",
          accent: false,
        },
        {
          id: "render",
          label: "6. ⚙️ DOM Complete & Subresources (ইমেজ ও পেইজ রেন্ডারিং)",
          rightText: Math.round(renderMs) + " ms",
          ms: renderMs,
          barClass: "psi-bar-pink",
          accent: false,
        },
      ],
    };
  }

  function buildCopySummary(metrics) {
    var lines = [
      "Page Load Speed & Network Inspector Report",
      "URL: " + metrics.url,
      "Protocol: " + metrics.protocol + " | Requests: " + metrics.totalRequests + " | Status: " + metrics.status.shortLabel,
      "Total Load Time: " + metrics.totalLoadSec,
      "Server TTFB: " + metrics.ttfbFormatted + (metrics.serverTimingRowNote ? " (" + metrics.serverTimingRowNote + ")" : ""),
      "DOM Interactive: " + metrics.domInteractiveSec,
      "Page Payload: " + metrics.payloadFormatted + (metrics.hiddenCorsCount > 0 ? " (" + metrics.hiddenCorsCount + " external CORS sizes hidden)" : ""),
      (metrics.isSpaNavigated ? "SPA Note: Initial document timing reflects " + metrics.navOriginPath : ""),
      "",
      "Timing Breakdown:",
    ];
    for (var i = 0; i < metrics.phases.length; i++) {
      lines.push("  " + metrics.phases[i].label + ": " + metrics.phases[i].rightText);
    }
    if (metrics.slowestResources.length > 0) {
      lines.push("", "Slowest Loaded Resources:");
      for (var r = 0; r < metrics.slowestResources.length; r++) {
        var res = metrics.slowestResources[r];
        lines.push(
          "  - " + res.name + " [" + res.typeInfo.label + "] (" + res.sizeLabel + "): " + res.durationLabel
        );
      }
    }
    lines.push("", "Analysis: " + metrics.analysisText);
    return lines.join("\n");
  }

  function closeModal() {
    if (modalBackdropEl && modalBackdropEl.parentNode) {
      modalBackdropEl.parentNode.removeChild(modalBackdropEl);
    }
    modalBackdropEl = null;
    if (document.body) {
      document.body.style.overflow = previousBodyOverflow;
    }
  }

  function openInspectorModal() {
    hideTooltip();
    closeModal();

    var metrics = collectPerformanceMetrics();
    var root = ensureShadowHost();
    var denominator = Math.max(metrics.totalLoadMs, metrics.phaseSumMs, 1);

    var rowsHtml = metrics.phases
      .map(function (p) {
        var pct = p.ms > 0 ? Math.min(100, Math.max(2.5, (p.ms / denominator) * 100)) : 0;
        return (
          '<div class="psi-modal-row">' +
          '  <div class="psi-modal-row-top">' +
          '    <span class="psi-modal-row-label">' + escapeHtml(p.label) + "</span>" +
          '    <span class="psi-modal-row-ms' + (p.accent ? " psi-modal-row-ms-accent" : "") + '">' +
          escapeHtml(p.rightText) +
          "    </span>" +
          "  </div>" +
          '  <div class="psi-modal-track">' +
          '    <div class="psi-modal-bar ' + p.barClass + '" style="width:' + pct.toFixed(1) + '%"></div>' +
          "  </div>" +
          "</div>"
        );
      })
      .join("");

    var tableRowsHtml =
      metrics.slowestResources.length > 0
        ? metrics.slowestResources
            .map(function (res) {
              var durClass =
                res.durationMs >= 800
                  ? "psi-dur-slow"
                  : res.durationMs >= 300
                  ? "psi-dur-warn"
                  : "psi-dur-ok";
              return (
                "<tr>" +
                '  <td><span class="psi-res-name" title="' + escapeHtml(res.fullUrl) + '">' + escapeHtml(res.name) + "</span></td>" +
                '  <td><span class="psi-res-badge ' + res.typeInfo.badgeClass + '">' + escapeHtml(res.typeInfo.label) + "</span></td>" +
                '  <td class="psi-align-right psi-res-size' + res.sizeClassExtra + '">' + escapeHtml(res.sizeLabel) + "</td>" +
                '  <td class="psi-align-right psi-res-dur ' + durClass + '">' + escapeHtml(res.durationLabel) + "</td>" +
                "</tr>"
              );
            })
            .join("")
        : '<tr><td colspan="4" class="psi-res-empty">No external subresources recorded for this navigation.</td></tr>';

    var spaNoticeHtml = metrics.isSpaNavigated
      ? '<div class="psi-spa-notice">⚠️ <strong>SPA নেভিগেশন নোট:</strong> এই সাইটটি রিলোড ছাড়াই পেইজ পরিবর্তন করেছে। উপরের Load Time ও TTFB প্রাথমিক ডকুমেন্ট (<code>' +
        escapeHtml(metrics.navOriginPath) +
        "</code>) থেকে নেওয়া; শুধু বর্তমান পেইজের নতুন ডকুমেন্ট টাইমিং দেখতে পেইজ রিফ্রেশ (F5) করুন।</div>"
      : "";

    var payloadSubtext =
      metrics.hiddenCorsCount > 0
        ? metrics.hiddenCorsCount + " external CORS hidden"
        : metrics.transferTotalBytes === 0
        ? "Served from Cache"
        : "Measured transfers";

    modalBackdropEl = document.createElement("div");
    modalBackdropEl.className = "psi-modal-backdrop";
    modalBackdropEl.setAttribute("role", "dialog");
    modalBackdropEl.setAttribute("aria-modal", "true");
    modalBackdropEl.setAttribute("aria-label", "Page Load Speed & Network Inspector");

    modalBackdropEl.innerHTML =
      '<div class="psi-modal-dialog">' +
      '  <div class="psi-modal-header">' +
      '    <div class="psi-modal-title-wrap">' +
      '      <div class="psi-modal-title-row">' +
      '        <span class="psi-modal-bolt" aria-hidden="true">⚡</span>' +
      '        <h2 class="psi-modal-title">Page Load Speed &amp; Network Inspector</h2>' +
      '        <span class="psi-modal-status-pill ' + metrics.status.className + '">' +
      escapeHtml(metrics.status.label) +
      "        </span>" +
      "      </div>" +
      '      <div class="psi-modal-subtitle">' +
      '        <span class="psi-modal-url" title="' + escapeHtml(metrics.url) + '">' + escapeHtml(metrics.url) + "</span>" +
      '        <span class="psi-modal-sep">•</span>' +
      '        <span class="psi-modal-meta-txt">' + escapeHtml(metrics.protocol) + "</span>" +
      '        <span class="psi-modal-sep">•</span>' +
      '        <span class="psi-modal-meta-txt">' + metrics.totalRequests + " Requests</span>" +
      "      </div>" +
      "    </div>" +
      '    <button type="button" class="psi-modal-close" aria-label="Close Inspector" title="Close (Esc)">&times;</button>' +
      "  </div>" +
      spaNoticeHtml +

      '  <div class="psi-modal-grid">' +
      '    <div class="psi-modal-card">' +
      '      <span class="psi-modal-card-label">TOTAL LOAD TIME</span>' +
      '      <div class="psi-modal-card-val psi-val-white">' + escapeHtml(metrics.totalLoadSec) + "</div>" +
      '      <div class="psi-modal-card-sub ' + metrics.status.subClass + '">' + escapeHtml(metrics.status.shortLabel) + "</div>" +
      "    </div>" +

      '    <div class="psi-modal-card">' +
      '      <span class="psi-modal-card-label">SERVER TTFB</span>' +
      '      <div class="psi-modal-card-val psi-val-cyan">' + escapeHtml(metrics.ttfbFormatted) + "</div>" +
      '      <div class="psi-modal-card-sub" title="' + escapeHtml(metrics.serverTimingCardSub) + '">' + escapeHtml(metrics.serverTimingCardSub) + "</div>" +
      "    </div>" +

      '    <div class="psi-modal-card">' +
      '      <span class="psi-modal-card-label">DOM INTERACTIVE</span>' +
      '      <div class="psi-modal-card-val psi-val-purple">' + escapeHtml(metrics.domInteractiveSec) + "</div>" +
      '      <div class="psi-modal-card-sub">UI Interactive</div>' +
      "    </div>" +

      '    <div class="psi-modal-card">' +
      '      <span class="psi-modal-card-label">PAGE PAYLOAD</span>' +
      '      <div class="psi-modal-card-val psi-val-green">' + escapeHtml(metrics.payloadFormatted) + "</div>" +
      '      <div class="psi-modal-card-sub">' + escapeHtml(payloadSubtext) + "</div>" +
      "    </div>" +
      "  </div>" +

      '  <div class="psi-modal-section">' +
      '    <div class="psi-modal-section-head">' +
      '      <span class="psi-modal-section-title">⏱️ Timing Breakdown (কোথায় কতটুকু সময় ব্যয় হয়েছে)</span>' +
      '      <span class="psi-modal-section-right">' + escapeHtml(metrics.sumFormatted) + "</span>" +
      "    </div>" +
      '    <div class="psi-modal-rows">' + rowsHtml + "</div>" +
      "  </div>" +

      '  <div class="psi-modal-section">' +
      '    <div class="psi-modal-section-head">' +
      '      <span class="psi-modal-section-title">🐌 Slowest Loaded Resources (সবচেয়ে ধীরগতির অ্যাসেটসমূহ)</span>' +
      "    </div>" +
      '    <div class="psi-res-table-wrap">' +
      '      <table class="psi-res-table">' +
      "        <thead>" +
      "          <tr>" +
      "            <th>RESOURCE NAME</th>" +
      "            <th>TYPE</th>" +
      '            <th class="psi-align-right">SIZE</th>' +
      '            <th class="psi-align-right">DURATION</th>' +
      "          </tr>" +
      "        </thead>" +
      "        <tbody>" + tableRowsHtml + "</tbody>" +
      "      </table>" +
      "    </div>" +
      "  </div>" +

      '  <div class="psi-analysis-box">' +
      '    <span class="psi-analysis-lead">💡 পারফরম্যান্স বিশ্লেষণ:</span> ' +
      escapeHtml(metrics.analysisText) +
      "  </div>" +

      '  <div class="psi-modal-footer">' +
      '    <div class="psi-shortcut-hint">Shortcut: <span class="psi-kbd">Shift + P</span> or Double-Click Logo</div>' +
      '    <div class="psi-footer-actions">' +
      '      <button type="button" class="psi-btn psi-btn-secondary psi-copy-report-btn">📋 Copy Report</button>' +
      '      <button type="button" class="psi-btn psi-btn-primary psi-done-btn">Done</button>' +
      "    </div>" +
      "  </div>" +
      "</div>";

    root.appendChild(modalBackdropEl);

    if (document.body) {
      previousBodyOverflow = document.body.style.overflow || "";
      document.body.style.overflow = "hidden";
    }

    var closeBtn = modalBackdropEl.querySelector(".psi-modal-close");
    if (closeBtn) {
      closeBtn.addEventListener("click", function (ev) {
        ev.stopPropagation();
        closeModal();
      });
      closeBtn.focus();
    }

    var doneBtn = modalBackdropEl.querySelector(".psi-done-btn");
    if (doneBtn) {
      doneBtn.addEventListener("click", function (ev) {
        ev.stopPropagation();
        closeModal();
      });
    }

    var copyBtn = modalBackdropEl.querySelector(".psi-copy-report-btn");
    if (copyBtn) {
      copyBtn.addEventListener("click", function (ev) {
        ev.stopPropagation();
        var summaryText = buildCopySummary(metrics);
        var setCopied = function () {
          copyBtn.textContent = "✓ Copied!";
          window.setTimeout(function () {
            if (copyBtn) copyBtn.textContent = "📋 Copy Report";
          }, 1800);
        };
        if (navigator.clipboard && typeof navigator.clipboard.writeText === "function") {
          navigator.clipboard.writeText(summaryText).then(setCopied).catch(function () {});
        } else {
          try {
            var ta = document.createElement("textarea");
            ta.value = summaryText;
            ta.style.position = "fixed";
            ta.style.opacity = "0";
            document.body.appendChild(ta);
            ta.select();
            document.execCommand("copy");
            document.body.removeChild(ta);
            setCopied();
          } catch (err) {}
        }
      });
    }

    modalBackdropEl.addEventListener("click", function (ev) {
      if (ev.target === modalBackdropEl) {
        closeModal();
      }
    });
  }

  function isEditableTarget(e) {
    var path = typeof e.composedPath === "function" ? e.composedPath() : [e.target];
    for (var i = 0; i < path.length; i++) {
      var el = path[i];
      if (!el || el.nodeType !== 1) continue;
      var tag = el.tagName;
      if (tag === "INPUT" || tag === "TEXTAREA" || tag === "SELECT" || el.isContentEditable) {
        return true;
      }
    }
    return false;
  }

  /* Global Delegated Event Listeners (Capture Phase for Zero Conflict) */
  document.addEventListener(
    "pointerdown",
    function (e) {
      lastPointerType = e.pointerType || "mouse";
      if (lastPointerType === "touch") {
        hideTooltip();
      }
    },
    true
  );

  document.addEventListener(
    "mouseover",
    function (e) {
      var logoEl = resolveClickableLogo(e.target);
      if (logoEl) {
        if (hoverLogoEl !== logoEl) {
          hoverLogoEl = logoEl;
          showTooltip(logoEl);
        }
      } else if (hoverLogoEl) {
        hideTooltip();
      }
    },
    true
  );

  document.addEventListener(
    "mouseout",
    function (e) {
      if (!hoverLogoEl) return;
      var related = e.relatedTarget;
      if (!related || !hoverLogoEl.contains(related)) {
        hideTooltip();
      }
    },
    true
  );

  document.addEventListener(
    "focusin",
    function (e) {
      var logoEl = resolveClickableLogo(e.target);
      if (logoEl) {
        lastPointerType = "keyboard";
        hoverLogoEl = logoEl;
        showTooltip(logoEl);
      }
    },
    true
  );

  document.addEventListener(
    "focusout",
    function (e) {
      if (hoverLogoEl && (!e.relatedTarget || !hoverLogoEl.contains(e.relatedTarget))) {
        hideTooltip();
      }
    },
    true
  );

  document.addEventListener(
    "keydown",
    function (e) {
      if (e.key === "Escape" && modalBackdropEl) {
        e.preventDefault();
        e.stopPropagation();
        closeModal();
        return;
      }

      if (
        (e.key === "P" || e.key === "p") &&
        e.shiftKey &&
        !e.ctrlKey &&
        !e.metaKey &&
        !e.altKey &&
        !isEditableTarget(e)
      ) {
        e.preventDefault();
        openInspectorModal();
      }
    },
    true
  );

  window.addEventListener("scroll", hideTooltip, { passive: true });
  window.addEventListener("resize", hideTooltip, { passive: true });

  document.addEventListener(
    "click",
    function (e) {
      var logoEl = resolveClickableLogo(e.target);
      if (!logoEl) return;

      if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) {
        return;
      }

      e.preventDefault();
      e.stopPropagation();
      if (typeof e.stopImmediatePropagation === "function") {
        e.stopImmediatePropagation();
      }

      hideTooltip();

      if (e.detail >= 2 || clickTimer !== null) {
        if (clickTimer !== null) {
          clearTimeout(clickTimer);
          clickTimer = null;
        }
        if (e.detail === 0) {
          navigateHome(logoEl);
        }
        return;
      }

      activeLogoEl = logoEl;
      clickTimer = window.setTimeout(function () {
        var targetLogo = activeLogoEl || logoEl;
        clickTimer = null;
        activeLogoEl = null;
        navigateHome(targetLogo);
      }, DBLCLICK_WINDOW_MS);
    },
    true
  );

  document.addEventListener(
    "dblclick",
    function (e) {
      var logoEl = resolveClickableLogo(e.target);
      if (!logoEl) return;

      e.preventDefault();
      e.stopPropagation();
      if (typeof e.stopImmediatePropagation === "function") {
        e.stopImmediatePropagation();
      }

      if (clickTimer !== null) {
        clearTimeout(clickTimer);
        clickTimer = null;
      }
      activeLogoEl = null;
      openInspectorModal();
    },
    true
  );
})();
