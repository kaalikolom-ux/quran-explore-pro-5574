import React from "react";

interface PageHeroBackgroundProps {
  className?: string;
  alt?: string;
  fadeBottom?: boolean;
  fadeTop?: boolean;
  intensity?: "normal" | "subtle";
  loading?: "eager" | "lazy";
}

/**
 * Reusable Hero & Card Background Aura Component
 * Provides authentic, ultra-lightweight Pure CSS atmospheric branding matching Amilus Salihat aesthetic:
 * - 100% Pure CSS ambient glows (0 bytes raster image payload, 0ms decode time)
 * - Seamlessly lets the hexagonal honeycomb pattern show through hero & cards
 * - Dark mode: Soft neutral champagne-alabaster top aura over matte charcoal (#26292e)
 * - Light mode: Subtle emerald & warm cream top glow over champagne sand (#e0ceba)
 * - Perfect 60fps GPU performance across mobile & desktop
 */
export function PageHeroBackground({
  className = "",
  fadeBottom = false,
  fadeTop = false,
  intensity = "normal",
}: PageHeroBackgroundProps) {
  const isSubtle = intensity === "subtle";

  return (
    <div
      className={`page-hero-bg absolute inset-0 z-0 overflow-hidden pointer-events-none select-none ${className}`}
      aria-hidden="true"
    >
      {/* Dark mode: Subtle Amilus Salihat champagne/white radial top glow */}
      <div
        className={`absolute inset-0 hidden dark:block transition-opacity duration-300 ${
          isSubtle ? "opacity-45" : "opacity-90"
        }`}
        style={{
          background:
            "radial-gradient(ellipse 80% 60% at 30% 0%, rgba(255, 255, 255, 0.035) 0%, rgba(224, 206, 186, 0.02) 42%, transparent 72%)",
        }}
      />

      {/* Light mode: Subtle warm matte sandstone top aura over #c9b59c light cards */}
      <div
        className={`absolute inset-0 dark:hidden transition-opacity duration-300 ${
          isSubtle ? "opacity-45" : "opacity-85"
        }`}
        style={{
          background:
            "radial-gradient(ellipse 80% 60% at 50% 0%, rgba(255, 255, 255, 0.16) 0%, rgba(201, 181, 156, 0.14) 45%, transparent 72%)",
        }}
      />

      {/* Optional smooth top fade into transparent/canvas */}
      {fadeTop && (
        <div className="absolute inset-x-0 top-0 h-14 sm:h-20 bg-gradient-to-b from-background/40 to-transparent pointer-events-none" />
      )}

      {/* Optional smooth bottom fade preserving honeycomb clarity */}
      {fadeBottom && (
        <div className="absolute inset-x-0 bottom-0 h-14 sm:h-20 bg-gradient-to-t from-background/35 to-transparent pointer-events-none" />
      )}
    </div>
  );
}
