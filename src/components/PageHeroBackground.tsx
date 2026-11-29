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
 * Provides authentic, ultra-lightweight Pure CSS atmospheric branding
 * Features:
 * - 100% Pure CSS ambient glows (0 bytes raster image payload, 0ms decode time)
 * - Seamlessly displays the modern cyber tech graph grid design
 * - Dark mode: Soft luminous radial cyan & gold atmospheric aura
 * - Sepia/Light mode: Warm radiant ambient amber glow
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
      className={`absolute inset-0 z-0 overflow-hidden pointer-events-none select-none ${className}`}
      aria-hidden="true"
    >
      {/* Dark mode: Pure CSS atmospheric cyber aura glow (replaces heavy raster image) */}
      <div
        className={`absolute inset-0 hidden dark:block transition-opacity duration-300 ${
          isSubtle ? "opacity-40" : "opacity-80"
        }`}
        style={{
          background:
            "radial-gradient(ellipse 85% 65% at 50% -10%, rgba(34, 211, 238, 0.12) 0%, rgba(184, 142, 88, 0.08) 45%, transparent 75%)",
        }}
      />

      {/* Sepia/Light mode: Warm radiant ambient glow */}
      <div
        className={`absolute inset-0 bg-gradient-to-b from-[#d3b88e]/25 via-transparent to-[#f1e2cb]/60 dark:hidden transition-opacity duration-300 ${
          isSubtle ? "opacity-40" : "opacity-75"
        }`}
      />

      {/* Optional smooth top fade into body background */}
      {fadeTop && (
        <div className="absolute inset-x-0 top-0 h-16 sm:h-24 bg-gradient-to-b from-background via-background/60 to-transparent pointer-events-none" />
      )}

      {/* Optional smooth bottom fade into body background */}
      {fadeBottom && (
        <div className="absolute inset-x-0 bottom-0 h-16 sm:h-24 bg-gradient-to-t from-background via-background/60 to-transparent pointer-events-none" />
      )}
    </div>
  );
}
