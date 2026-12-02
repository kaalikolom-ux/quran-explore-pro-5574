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
  var keydownBound = false;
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
    ".psi-modal-backdrop{position:fixed;inset:0;z-index:2147483647;display:flex;align-items:center;justify-content:center;padding:16px;background:rgba(2,6,23,0.75);backdrop-filter:blur(6px);-webkit-backdrop-filter:blur(6px);opacity:0;animation:psiFadeIn 180ms ease forwards;}",
    ".psi-modal-dialog{width:100%;max-width:780px;max-height:calc(100vh - 28px);overflow-y:auto;background:#0f172a;color:#f8fafc;border:1px solid #334155;border-radius:16px;box-shadow:0 25px 60px -12px rgba(0,0,0,0.75),0 0 0 1px rgba(148,163,184,0.08);padding:18px 20px;transform:translateY(8px) scale(0.985);animation:psiSlideUp 200ms cubic-bezier(0.16,1,0.3,1) forwards;}",
    "@keyframes psiFadeIn{to{opacity:1;}}",
    "@keyframes psiSlideUp{to{transform:translateY(0) scale(1);}}",

    /* Header */
    ".psi-modal-header{display:flex;align-items:flex-start;justify-content:space-between;gap:12px;padding-bottom:12px;border-bottom:1px solid #334155;}",
    ".psi-modal-title-wrap{min-width:0;flex:1;}",
    ".psi-modal-title-row{display:flex;align-items:center;flex-wrap:wrap;gap:10px;}",
    ".psi-modal-bolt{display:inline-flex;align-items:center;justify-content:center;width:30px;height:30px;border-radius:8px;background:rgba(56,189,248,0.14);border:1px solid rgba(56,189,248,0.32);color:#38bdf8;flex-shrink:0;}",
    ".psi-modal-title{font-size:17px;font-weight:700;color:#f8fafc;letter-spacing:-0.01em;line-height:1.25;}",
    ".psi-modal-status-pill{display:inline-flex;align-items:center;gap:5px;border-radius:9999px;padding:3px 10px;font-size:11px;font-weight:700;letter-spacing:0.02em;border:1px solid transparent;}",
    ".psi-status-fast{background:rgba(16,185,129,0.14);color:#34d399;border-color:rgba(16,185,129,0.35);}",
    ".psi-status-moderate{background:rgba(245,158,11,0.14);color:#fbbf24;border-color:rgba(245,158,11,0.35);}",
    ".psi-status-slow{background:rgba(239,68,68,0.15);color:#f87171;border-color:rgba(239,68,68,0.38);}",
    ".psi-modal-subtitle{margin-top:7px;font-size:12px;color:#94a3b8;display:flex;align-items:center;flex-wrap:wrap;gap:6px;line-height:1.4;}",
    ".psi-modal-url{color:#cbd5e1;font-family:ui-monospace,SFMono-Regular,Menlo,Monaco,Consolas,monospace;font-size:11.5px;max-width:440px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;display:inline-block;vertical-align:bottom;}",
    ".psi-modal-sep{color:#475569;}",
    ".psi-modal-chip{background:#1e293b;border:1px solid #334155;border-radius:5px;padding:1px 6px;font-size:11px;font-weight:600;color:#e2e8f0;font-family:ui-monospace,SFMono-Regular,Menlo,Monaco,Consolas,monospace;}",
    ".psi-modal-close{display:inline-flex;align-items:center;justify-content:center;width:32px;height:32px;border-radius:8px;border:1px solid #334155;background:#1e293b;color:#94a3b8;font-size:20px;line-height:1;cursor:pointer;transition:background 150ms ease,color 150ms ease,border-color 150ms ease;flex-shrink:0;}",
    ".psi-modal-close:hover{background:#334155;color:#f8fafc;border-color:#475569;}",
    ".psi-modal-close:focus-visible{outline:2px solid #38bdf8;outline-offset:2px;}",

    /* 4 Summary Cards Grid */
    ".psi-modal-grid{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:10px;margin-top:12px;}",
    ".psi-modal-card{background:#1e293b;border:1px solid #334155;border-radius:12px;padding:11px 12px;display:flex;flex-direction:column;justify-content:space-between;min-width:0;}",
    ".psi-modal-card-label{font-size:10px;font-weight:700;letter-spacing:0.06em;text-transform:uppercase;color:#94a3b8;}",
    ".psi-modal-card-val-row{margin-top:6px;display:flex;align-items:baseline;justify-content:space-between;gap:6px;flex-wrap:wrap;}",
    ".psi-modal-card-val{font-size:20px;font-weight:700;color:#f8fafc;font-variant-numeric:tabular-nums;font-family:ui-monospace,SFMono-Regular,Menlo,Monaco,Consolas,monospace;line-height:1.15;}",
    ".psi-modal-card-sub{margin-top:5px;font-size:10.5px;color:#94a3b8;line-height:1.3;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;}",

    /* Timing Breakdown Card */
    ".psi-modal-breakdown{margin-top:12px;background:#1e293b;border:1px solid #334155;border-radius:12px;padding:13px 15px;}",
    ".psi-modal-breakdown-head{display:flex;align-items:center;justify-content:space-between;gap:12px;padding-bottom:9px;border-bottom:1px solid #334155;flex-wrap:wrap;}",
    ".psi-modal-breakdown-title{font-size:13px;font-weight:700;color:#f8fafc;}",
    ".psi-modal-breakdown-sum{font-size:12px;font-weight:600;color:#cbd5e1;font-family:ui-monospace,SFMono-Regular,Menlo,Monaco,Consolas,monospace;font-variant-numeric:tabular-nums;}",
    ".psi-modal-rows{margin-top:10px;display:flex;flex-direction:column;gap:9px;}",
    ".psi-modal-row{display:flex;flex-direction:column;gap:4px;}",
    ".psi-modal-row-top{display:flex;align-items:center;justify-content:space-between;gap:12px;}",
    ".psi-modal-row-label-wrap{display:flex;align-items:center;gap:8px;min-width:0;}",
    ".psi-modal-row-icon{display:inline-flex;align-items:center;justify-content:center;width:22px;height:22px;border-radius:6px;background:rgba(15,23,42,0.75);border:1px solid #334155;flex-shrink:0;}",
    ".psi-modal-row-label{font-size:12px;font-weight:500;color:#e2e8f0;line-height:1.35;}",
    ".psi-modal-row-sub{font-size:11px;color:#94a3b8;margin-left:4px;}",
    ".psi-modal-row-ms{font-size:12px;font-weight:700;color:#f8fafc;font-family:ui-monospace,SFMono-Regular,Menlo,Monaco,Consolas,monospace;font-variant-numeric:tabular-nums;white-space:nowrap;flex-shrink:0;}",
    ".psi-modal-track{height:6px;width:100%;border-radius:9999px;background:#0f172a;overflow:hidden;border:1px solid rgba(51,65,85,0.7);}",
    ".psi-modal-bar{height:100%;border-radius:9999px;transition:width 360ms cubic-bezier(0.22,1,0.36,1);}",

    /* Bar accent colors */
    ".psi-bar-blue{background:linear-gradient(90deg,#2563eb,#60a5fa);}",
    ".psi-bar-purple{background:linear-gradient(90deg,#7c3aed,#a78bfa);}",
    ".psi-bar-cyan{background:linear-gradient(90deg,#0891b2,#22d3ee);}",
    ".psi-bar-green{background:linear-gradient(90deg,#059669,#34d399);}",
    ".psi-bar-pink{background:linear-gradient(90deg,#db2777,#f472b6);}",

    "@media (max-width:600px){.psi-modal-grid{grid-template-columns:repeat(2,minmax(0,1fr));}.psi-modal-dialog{padding:15px;}}",
    "@media (max-width:480px){.psi-modal-card-val{font-size:19px;}.psi-modal-row-label{font-size:12px;}.psi-tooltip{font-size:11px;padding:6px 9px;}}",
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

    // Fallback: header/nav a containing img logo (e.g. "header a img")
    var headerOrNav = node.closest ? node.closest("header, nav") : null;
    if (headerOrNav) {
      var anchor = node.closest("a");
      if (anchor && headerOrNav.contains(anchor)) {
        if (anchor.querySelector("img")) {
          return anchor;
        }
        // Fallback for first root-pointing link with SVG logo in header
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
    return (b / 1024).toFixed(1) + " KB";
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
    var renderMs = 0;
    if (nav) {
      if (nav.domComplete > 0 && nav.domInteractive > 0 && nav.domComplete >= nav.domInteractive) {
        renderMs = nav.domComplete - nav.domInteractive;
      } else if (rawLoadEnd > 0 && nav.domInteractive > 0 && rawLoadEnd >= nav.domInteractive) {
        renderMs = rawLoadEnd - nav.domInteractive;
      }
    }

    var transferTotal = nav && typeof nav.transferSize === "number" ? nav.transferSize : 0;
    for (var i = 0; i < resources.length; i++) {
      var res = resources[i];
      if (res && typeof res.transferSize === "number") {
        transferTotal += res.transferSize;
      }
    }

    var serverTimingNote = "";
    if (nav && Array.isArray(nav.serverTiming) && nav.serverTiming.length > 0) {
      var stParts = [];
      for (var j = 0; j < Math.min(2, nav.serverTiming.length); j++) {
        var st = nav.serverTiming[j];
        if (!st) continue;
        var stLabel = st.name || st.description || "server";
        var stDur = typeof st.duration === "number" && st.duration > 0 ? " " + Math.round(st.duration) + "ms" : "";
        stParts.push(stLabel + stDur);
      }
      if (stParts.length > 0) {
        serverTimingNote = "Server-Timing: " + stParts.join(", ");
      }
    }

    var statusInfo;
    if (totalLoadMs < 1500) {
      statusInfo = { label: "⚡ Fast", shortLabel: "Fast", className: "psi-status-fast" };
    } else if (totalLoadMs <= 3000) {
      statusInfo = { label: "▲ Moderate", shortLabel: "Moderate", className: "psi-status-moderate" };
    } else {
      statusInfo = { label: "● Slow", shortLabel: "Slow", className: "psi-status-slow" };
    }

    var phaseSumMs = dnsMs + connectMs + ttfbMs + downloadMs + renderMs;

    return {
      url: window.location.href,
      protocol: formatProtocol(nav && nav.nextHopProtocol),
      totalRequests: resources.length + 1,
      totalLoadMs: totalLoadMs,
      totalLoadSec: (totalLoadMs / 1000).toFixed(2) + " s",
      ttfbMs: ttfbMs,
      ttfbFormatted: formatDurationCompact(ttfbMs),
      serverTimingNote: serverTimingNote || "First Byte Response Latency",
      domInteractiveSec: (domInteractiveMs / 1000).toFixed(2) + " s",
      payloadFormatted: formatBytes(transferTotal),
      transferTotalBytes: transferTotal,
      status: statusInfo,
      phaseSumMs: phaseSumMs,
      phases: [
        {
          id: "dns",
          label: "1. DNS Resolution (ডোমেইন আইপি খোঁজা)",
          sub: "",
          ms: dnsMs,
          barClass: "psi-bar-blue",
          color: "#60a5fa",
          icon: '<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><line x1="2" y1="12" x2="22" y2="12"/><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/></svg>',
        },
        {
          id: "tcp",
          label: "2. TCP Connect & SSL Handshake (কানেকশন ও সিকিউরিটি)",
          sub: sslMs > 0 ? "(SSL: " + Math.round(sslMs) + " ms)" : "",
          ms: connectMs,
          barClass: "psi-bar-purple",
          color: "#a78bfa",
          icon: '<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="11" width="18" height="11" rx="2" ry="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/></svg>',
        },
        {
          id: "ttfb",
          label: "3. Server Processing & TTFB (সার্ভার প্রসেসিং ও প্রথম রেসপন্স)",
          sub: "",
          ms: ttfbMs,
          barClass: "psi-bar-cyan",
          color: "#22d3ee",
          icon: '<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="2" width="20" height="8" rx="2" ry="2"/><rect x="2" y="14" width="20" height="8" rx="2" ry="2"/><line x1="6" y1="6" x2="6.01" y2="6"/><line x1="6" y1="18" x2="6.01" y2="18"/></svg>',
        },
        {
          id: "download",
          label: "4. Content Download (HTML ডাটা ট্রান্সফার)",
          sub: "",
          ms: downloadMs,
          barClass: "psi-bar-green",
          color: "#34d399",
          icon: '<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/></svg>',
        },
        {
          id: "render",
          label: "5. DOM Interactive & Page Rendering (ব্রাউজার রেন্ডারিং)",
          sub: "",
          ms: renderMs,
          barClass: "psi-bar-pink",
          color: "#f472b6",
          icon: '<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="18" height="18" rx="2" ry="2"/><line x1="3" y1="9" x2="21" y2="9"/><line x1="9" y1="21" x2="9" y2="9"/></svg>',
        },
      ],
    };
  }

  function closeModal() {
    if (modalBackdropEl && modalBackdropEl.parentNode) {
      modalBackdropEl.parentNode.removeChild(modalBackdropEl);
    }
    modalBackdropEl = null;
    if (document.body) {
      document.body.style.overflow = previousBodyOverflow;
    }
    if (keydownBound) {
      document.removeEventListener("keydown", handleEscKey, true);
      keydownBound = false;
    }
  }

  function handleEscKey(e) {
    if (e.key === "Escape" && modalBackdropEl) {
      e.preventDefault();
      e.stopPropagation();
      closeModal();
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
        var msRounded = Math.round(p.ms);
        var pct = p.ms > 0 ? Math.min(100, Math.max(2.5, (p.ms / denominator) * 100)) : 0;
        return (
          '<div class="psi-modal-row">' +
          '  <div class="psi-modal-row-top">' +
          '    <div class="psi-modal-row-label-wrap">' +
          '      <span class="psi-modal-row-icon" style="color:' + p.color + '">' + p.icon + "</span>" +
          '      <span class="psi-modal-row-label">' +
          escapeHtml(p.label) +
          (p.sub ? '<span class="psi-modal-row-sub">' + escapeHtml(p.sub) + "</span>" : "") +
          "      </span>" +
          "    </div>" +
          '    <span class="psi-modal-row-ms">' + msRounded + " ms</span>" +
          "  </div>" +
          '  <div class="psi-modal-track">' +
          '    <div class="psi-modal-bar ' + p.barClass + '" style="width:' + pct.toFixed(1) + '%"></div>' +
          "  </div>" +
          "</div>"
        );
      })
      .join("");

    var boltSvg =
      '<svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">' +
      '<path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z"/>' +
      "</svg>";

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
      '        <span class="psi-modal-bolt">' + boltSvg + "</span>" +
      '        <h2 class="psi-modal-title">Page Load Speed &amp; Network Inspector</h2>' +
      '        <span class="psi-modal-status-pill ' + metrics.status.className + '">' +
      escapeHtml(metrics.status.label) +
      "        </span>" +
      "      </div>" +
      '      <div class="psi-modal-subtitle">' +
      '        <span class="psi-modal-url" title="' + escapeHtml(metrics.url) + '">' + escapeHtml(metrics.url) + "</span>" +
      '        <span class="psi-modal-sep">•</span>' +
      '        <span class="psi-modal-chip">' + escapeHtml(metrics.protocol) + "</span>" +
      '        <span class="psi-modal-sep">•</span>' +
      '        <span class="psi-modal-chip">' + metrics.totalRequests + " Requests</span>" +
      "      </div>" +
      "    </div>" +
      '    <button type="button" class="psi-modal-close" aria-label="Close Inspector" title="Close (Esc)">&times;</button>' +
      "  </div>" +

      '  <div class="psi-modal-grid">' +
      '    <div class="psi-modal-card">' +
      '      <span class="psi-modal-card-label">TOTAL LOAD TIME</span>' +
      '      <div class="psi-modal-card-val-row">' +
      '        <span class="psi-modal-card-val">' + escapeHtml(metrics.totalLoadSec) + "</span>" +
      '        <span class="psi-modal-status-pill ' + metrics.status.className + '">' + escapeHtml(metrics.status.shortLabel) + "</span>" +
      "      </div>" +
      '      <div class="psi-modal-card-sub">Navigation Load Event</div>' +
      "    </div>" +

      '    <div class="psi-modal-card">' +
      '      <span class="psi-modal-card-label">SERVER TTFB</span>' +
      '      <div class="psi-modal-card-val-row">' +
      '        <span class="psi-modal-card-val">' + escapeHtml(metrics.ttfbFormatted) + "</span>" +
      "      </div>" +
      '      <div class="psi-modal-card-sub" title="' + escapeHtml(metrics.serverTimingNote) + '">' + escapeHtml(metrics.serverTimingNote) + "</div>" +
      "    </div>" +

      '    <div class="psi-modal-card">' +
      '      <span class="psi-modal-card-label">DOM INTERACTIVE</span>' +
      '      <div class="psi-modal-card-val-row">' +
      '        <span class="psi-modal-card-val">' + escapeHtml(metrics.domInteractiveSec) + "</span>" +
      "      </div>" +
      '      <div class="psi-modal-card-sub">DOM Parsed &amp; Ready</div>' +
      "    </div>" +

      '    <div class="psi-modal-card">' +
      '      <span class="psi-modal-card-label">PAGE PAYLOAD</span>' +
      '      <div class="psi-modal-card-val-row">' +
      '        <span class="psi-modal-card-val">' + escapeHtml(metrics.payloadFormatted) + "</span>" +
      "      </div>" +
      '      <div class="psi-modal-card-sub">' +
      (metrics.transferTotalBytes === 0 ? "Served from Cache / 0 B network" : metrics.totalRequests + " Total Transfers") +
      "      </div>" +
      "    </div>" +
      "  </div>" +

      '  <div class="psi-modal-breakdown">' +
      '    <div class="psi-modal-breakdown-head">' +
      '      <span class="psi-modal-breakdown-title">Timing Breakdown (কোথায় কতটুকু সময় ব্যয় হয়েছে)</span>' +
      '      <span class="psi-modal-breakdown-sum">Sum: ' + Math.round(metrics.phaseSumMs) + " ms</span>" +
      "    </div>" +
      '    <div class="psi-modal-rows">' + rowsHtml + "</div>" +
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

    modalBackdropEl.addEventListener("click", function (ev) {
      if (ev.target === modalBackdropEl) {
        closeModal();
      }
    });

    if (!keydownBound) {
      document.addEventListener("keydown", handleEscKey, true);
      keydownBound = true;
    }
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

  window.addEventListener("scroll", hideTooltip, { passive: true });
  window.addEventListener("resize", hideTooltip, { passive: true });

  document.addEventListener(
    "click",
    function (e) {
      var logoEl = resolveClickableLogo(e.target);
      if (!logoEl) return;

      // Ignore modified clicks (Ctrl/Cmd/Middle click to open new tab)
      if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) {
        return;
      }

      e.preventDefault();
      e.stopPropagation();
      if (typeof e.stopImmediatePropagation === "function") {
        e.stopImmediatePropagation();
      }

      hideTooltip();

      // Second click of a rapid double-click: cancel single-click timer cleanly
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
