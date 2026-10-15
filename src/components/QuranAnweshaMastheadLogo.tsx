import React from "react";
import { QAF_PATH_24 } from "./QuranLogoBadge";
import { usePrefs } from "@/lib/prefs";

export interface QuranAnweshaMastheadLogoProps {
  variant?: "classic" | "gold" | "adaptive";
  size?: "xs" | "sm" | "md" | "lg";
  withTagline?: boolean;
  tornPaper?: boolean;
  preTitle?: string;
  tagline?: string;
  className?: string;
  style?: React.CSSProperties;
}

export function QuranAnweshaMastheadLogo({
  variant = "adaptive",
  size = "md",
  withTagline = false,
  tornPaper = true,
  preTitle,
  tagline,
  className = "",
  style,
}: QuranAnweshaMastheadLogoProps) {
  const idPrefix = React.useId().replace(/:/g, "");

  // Safe access to themeMode from usePrefs
  let currentTheme: "dark" | "sepia" = "dark";
  let currentLang: "bn" | "en" = "bn";
  try {
    const prefs = usePrefs();
    if (prefs?.themeMode) currentTheme = prefs.themeMode;
    if (prefs?.lang) currentLang = prefs.lang;
  } catch {
    // Fallback if rendered outside context
  }

  // স্বয়ংক্রিয় থিম অ্যাডাপ্টেশন: ডার্ক মোডে Gold, লাইট/সেপিয়া মোডে Classic
  const resolvedVariant =
    variant === "adaptive"
      ? currentTheme === "dark"
        ? "gold"
        : "classic"
      : variant;

  const resolvedPreTitle =
    preTitle !== undefined
      ? preTitle
      : currentLang === "en"
      ? "THE HOLY"
      : "পবিত্র";

  const resolvedTagline =
    tagline !== undefined
      ? tagline
      : currentLang === "en"
      ? "FREEDOM OF THOUGHT & DIVINE WISDOM"
      : "স্বা ধী ন  চি ন্ত নে র  মু ক্ত  ম ঞ্চ";

  // স্কেল কনফিগারেশন
  const dimensions = {
    xs: { height: withTagline ? 36 : 28 },
    sm: { height: withTagline ? 46 : 36 },
    md: { height: withTagline ? 60 : 44 },
    lg: { height: withTagline ? 96 : 72 },
  }[size];

  // ছেঁড়া কাগজের খাঁজকাটা রূপরেখা (Torn Paper Jagged Contour Path)
  const tornPaperPath = `
    M -5,38 
    Q 15,26 34,44 L 56,31 Q 78,48 100,36 L 124,46 Q 146,30 168,43 L 192,28 Q 214,48 238,34 L 264,48 Q 286,32 308,44 L 332,29 Q 354,49 378,35 L 402,48 Q 424,31 446,43 L 470,29 Q 492,48 516,34 L 542,49 Q 564,32 586,43 L 610,28 Q 632,48 656,35 L 680,48 Q 702,32 724,43 L 745,34
    L 745,196
    Q 724,185 702,201 L 680,188 Q 656,204 632,191 L 610,205 Q 586,188 564,200 L 542,187 Q 516,203 492,189 L 470,203 Q 446,188 424,201 L 402,186 Q 378,202 354,188 L 332,204 Q 308,187 286,201 L 264,186 Q 238,203 214,187 L 192,204 Q 168,189 146,202 L 124,187 Q 100,204 78,188 L 56,202 Q 34,187 15,204 L -5,192 Z
  `;

  return (
    <div
      style={{ height: dimensions.height, ...style }}
      className={`inline-flex items-center shrink-0 select-none ${className}`}
      role="img"
      aria-label={`${resolvedPreTitle ? resolvedPreTitle + " " : ""}কুরআন অন্বেষা`}
    >
      <svg
        viewBox="0 0 740 230"
        className="h-full w-auto max-h-full max-w-full drop-shadow-sm transition-transform duration-200"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          {/* Classic Gold Rim Gradient */}
          <linearGradient id={`${idPrefix}-classicGoldRim`} x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#f7df72" />
            <stop offset="30%" stopColor="#e5b839" />
            <stop offset="70%" stopColor="#ffd85e" />
            <stop offset="100%" stopColor="#c9951c" />
          </linearGradient>

          {/* Luxury Gold Rim Gradient */}
          <linearGradient id={`${idPrefix}-goldLuxeRim`} x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#fff0bd" />
            <stop offset="25%" stopColor="#d4af37" />
            <stop offset="50%" stopColor="#fdf3cf" />
            <stop offset="75%" stopColor="#b88e58" />
            <stop offset="100%" stopColor="#966b26" />
          </linearGradient>

          {/* Gold Letter Gradient */}
          <linearGradient id={`${idPrefix}-goldLetterGrad`} x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#fff8db" />
            <stop offset="40%" stopColor="#ecd599" />
            <stop offset="100%" stopColor="#b88e58" />
          </linearGradient>

          {/* Filters */}
          <filter id={`${idPrefix}-tornShadowClassic`} x="-5%" y="-5%" width="110%" height="110%">
            <feDropShadow dx="0" dy="4" stdDeviation="4" floodColor="#000000" floodOpacity="0.4" />
          </filter>

          <filter id={`${idPrefix}-tornGlowGold`} x="-10%" y="-10%" width="120%" height="120%">
            <feDropShadow dx="0" dy="2" stdDeviation="5" floodColor="#b88e58" floodOpacity="0.35" />
          </filter>

          <filter id={`${idPrefix}-textShadowClassic`} x="-10%" y="-10%" width="120%" height="120%">
            <feDropShadow dx="0" dy="1.5" stdDeviation="1.5" floodColor="#000000" floodOpacity="0.25" />
          </filter>

          <path id={`${idPrefix}-paperShape`} d={tornPaperPath} />
        </defs>

        {/* ======================================================== */}
        {/* ভ্যারিয়েন্ট: CLASSIC (পার্পল ব্যাকগ্রাউন্ড ও শুভ্র ছেঁড়া কাগজ) */}
        {/* ======================================================== */}
        {resolvedVariant === "classic" && (
          <g>
            {tornPaper ? (
              <>
                <rect width="740" height="230" fill="#250942" rx="10" />
                <use
                  href={`#${idPrefix}-paperShape`}
                  fill="none"
                  stroke={`url(#${idPrefix}-classicGoldRim)`}
                  strokeWidth="8.5"
                  filter={`url(#${idPrefix}-tornShadowClassic)`}
                />
                <use href={`#${idPrefix}-paperShape`} fill="none" stroke="#fff3b0" strokeWidth="2" />
                <use href={`#${idPrefix}-paperShape`} fill="#ffffff" />
              </>
            ) : null}

            <g transform="translate(18, 0)">
              {resolvedPreTitle && (
                <text x="82" y="78" fontFamily="'Noto Sans Bengali', sans-serif" fontSize="20" fontWeight="700" fill="#301054">
                  {resolvedPreTitle}
                </text>
              )}
              <g filter={`url(#${idPrefix}-textShadowClassic)`}>
                <text x="70" y="146" fontFamily="'Noto Sans Bengali', serif" fontSize="70" fontWeight="900" fill="#2b0d4d" letterSpacing="-1">
                  কুরআন
                </text>
              </g>
              <g transform="translate(322, 88)">
                <rect x="0" y="0" width="62" height="62" fill="none" stroke="#00945e" strokeWidth="6.5" rx="3" />
                <rect x="13" y="13" width="36" height="36" fill="#e51b31" rx="1.5" />
              </g>
              <g filter={`url(#${idPrefix}-textShadowClassic)`}>
                <text x="408" y="146" fontFamily="'Noto Sans Bengali', serif" fontSize="70" fontWeight="900" fill="#2b0d4d" letterSpacing="-1">
                  অন্বেষা
                </text>
              </g>
              {withTagline && (
                <text x="352" y="184" fontFamily="'Hind Siliguri', sans-serif" fontSize="15" fontWeight="600" fill="#583f73" textAnchor="middle" letterSpacing="7">
                  {resolvedTagline}
                </text>
              )}
            </g>
          </g>
        )}

        {/* ======================================================== */}
        {/* ভ্যারিয়েন্ট: GOLD (অবসিডিয়ান ব্যাকগ্রাউন্ড ও সোনালী খাঁজকাটা কাগজ) */}
        {/* ======================================================== */}
        {resolvedVariant === "gold" && (
          <g>
            {tornPaper ? (
              <>
                <rect width="740" height="230" fill="#080c10" rx="10" />
                <use
                  href={`#${idPrefix}-paperShape`}
                  fill="none"
                  stroke={`url(#${idPrefix}-goldLuxeRim)`}
                  strokeWidth="8"
                  filter={`url(#${idPrefix}-tornGlowGold)`}
                />
                <use href={`#${idPrefix}-paperShape`} fill="none" stroke="#fff8dc" strokeWidth="1.8" />
                <use href={`#${idPrefix}-paperShape`} fill="#131922" />
              </>
            ) : null}

            <g transform="translate(18, 0)">
              {resolvedPreTitle && (
                <text x="82" y="78" fontFamily="'Noto Sans Bengali', sans-serif" fontSize="20" fontWeight="700" fill="#ecd599">
                  {resolvedPreTitle}
                </text>
              )}
              <g filter={`url(#${idPrefix}-tornGlowGold)`}>
                <text x="70" y="146" fontFamily="'Noto Sans Bengali', serif" fontSize="70" fontWeight="900" fill={`url(#${idPrefix}-goldLetterGrad)`} letterSpacing="-1">
                  কুরআন
                </text>
              </g>
              <g transform="translate(322, 88)">
                <rect x="0" y="0" width="62" height="62" fill="#18212c" stroke={`url(#${idPrefix}-goldLuxeRim)`} strokeWidth="4.5" rx="7" />
                <g transform="translate(14, 13) scale(1.4)" fill={`url(#${idPrefix}-goldLetterGrad)`}>
                  <path d={QAF_PATH_24} />
                </g>
              </g>
              <g filter={`url(#${idPrefix}-tornGlowGold)`}>
                <text x="408" y="146" fontFamily="'Noto Sans Bengali', serif" fontSize="70" fontWeight="900" fill={`url(#${idPrefix}-goldLetterGrad)`} letterSpacing="-1">
                  অন্বেষা
                </text>
              </g>
              {withTagline && (
                <text x="352" y="184" fontFamily="'Hind Siliguri', sans-serif" fontSize="15" fontWeight="600" fill="#c4aa79" textAnchor="middle" letterSpacing="7">
                  {resolvedTagline}
                </text>
              )}
            </g>
          </g>
        )}
      </svg>
    </div>
  );
}
