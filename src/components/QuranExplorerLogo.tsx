import React from "react";

interface QuranExplorerLogoProps {
  className?: string;
  size?: "xs" | "sm" | "md" | "lg";
  fill?: string;
  onDarkSurface?: boolean;
}

export function QuranExplorerLogo({
  className = "",
  size = "md",
  fill,
  onDarkSurface = false,
}: QuranExplorerLogoProps) {
  const sizeConfig = {
    xs: {
      title: "text-[10px] sm:text-[11px]",
      sub: "text-[5px] sm:text-[5.5px]",
      gap: "gap-[1.5px]",
    },
    sm: {
      title: "text-[12px] sm:text-[13px]",
      sub: "text-[6px] sm:text-[6.5px]",
      gap: "gap-[1.5px]",
    },
    md: {
      title: "text-[15.5px] sm:text-[17.5px]",
      sub: "text-[7px] sm:text-[8px]",
      gap: "gap-[2px]",
    },
    lg: {
      title: "text-[20px] sm:text-[23px]",
      sub: "text-[9.5px] sm:text-[10.5px]",
      gap: "gap-[2.5px]",
    },
  }[size];

  const titleColor = fill || (onDarkSurface ? "text-[#e5d4bf]" : "text-[#17201c] dark:text-[#e5d4bf]");
  const subColor = fill ? "" : onDarkSurface ? "text-[#e5d4bf]" : "text-[#7a5418] dark:text-[#e5d4bf]";

  return (
    <div
      className={`inline-flex flex-col justify-center leading-none select-none text-left ${sizeConfig.gap} ${className}`}
      role="img"
      aria-label="QURAAN.BD EXPLORER"
    >
      <span
        className={`font-brand-serif font-black uppercase leading-none whitespace-nowrap tracking-[0.04em] drop-shadow-[0_1px_2px_rgba(0,0,0,0.4)] ${sizeConfig.title} ${titleColor}`}
        style={{ letterSpacing: "0.04em", ...(onDarkSurface && !fill ? { color: "#e5d4bf" } : {}) }}
      >
        QURAAN.BD
      </span>
      <span
        className={`font-brand-sans font-bold uppercase leading-none w-full flex justify-between items-center whitespace-nowrap ${sizeConfig.sub} ${subColor}`}
        style={onDarkSurface && !fill ? { color: "#e5d4bf" } : undefined}
        aria-hidden="true"
      >
        <span>E</span>
        <span>X</span>
        <span>P</span>
        <span>L</span>
        <span>O</span>
        <span>R</span>
        <span>E</span>
        <span>R</span>
      </span>
    </div>
  );
}
