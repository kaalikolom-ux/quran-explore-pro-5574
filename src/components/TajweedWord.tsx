import React, { useMemo } from "react";
import { tokenizeTajweedWord, TAJWEED_RULES, type TajweedRuleType, type TajweedRuleInfo } from "@/lib/tajweedEngine";

interface TajweedWordProps {
  text: string;
  nextWordText?: string;
  isAyahEnd?: boolean;
  showTajweed?: boolean;
  className?: string;
  lang?: "bn" | "en";
  onSelectRule?: (rule: TajweedRuleInfo) => void;
}

export const TajweedWord: React.FC<TajweedWordProps> = ({
  text,
  nextWordText = "",
  isAyahEnd = false,
  showTajweed = true,
  className = "",
  lang = "bn",
  onSelectRule
}) => {
  if (!text) return null;

  // If Tajweed coloring is turned off, render standard Arabic text directly
  if (!showTajweed) {
    return <span className={className}>{text}</span>;
  }

  const segments = useMemo(
    () => tokenizeTajweedWord(text, nextWordText, isAyahEnd),
    [text, nextWordText, isAyahEnd]
  );

  return (
    <span className={`inline-block ${className}`}>
      {segments.map((seg, idx) => {
        if (!seg.rule || !seg.ruleInfo) {
          return <React.Fragment key={idx}>{seg.text}</React.Fragment>;
        }

        const info = seg.ruleInfo;
        const titleText = lang === "bn"
          ? `${info.nameBn}: ${info.summaryBn}`
          : `${info.nameEn}: ${info.summaryEn}`;

        return (
          <span
            key={idx}
            className={info.className}
            title={titleText}
            onClick={(e) => {
              if (onSelectRule) {
                e.stopPropagation();
                onSelectRule(info);
              }
            }}
          >
            {seg.text}
          </span>
        );
      })}
    </span>
  );
};

export default TajweedWord;
