import { ShieldCheck, RefreshCw } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import type { MathChallenge } from "@/lib/mathVerification";

interface MathVerificationBoxProps {
  id?: string;
  value: string;
  onChange: (value: string) => void;
  onRefresh: () => void;
  challenge: MathChallenge;
  lang: string;
  labelBn?: string;
  labelEn?: string;
}

/**
 * Shared human verification math challenge widget accepting English/Bengali digits and Bengali words.
 */
export function MathVerificationBox({
  id,
  value,
  onChange,
  onRefresh,
  challenge,
  lang,
  labelBn = "নিরাপত্তা যাচাই (Human Verification)",
  labelEn = "Security Verification (Human Verification)",
}: MathVerificationBoxProps) {
  return (
    <div className="space-y-1.5 rounded-xl border border-border/70 bg-muted/20 p-3">
      <div className="flex items-center justify-between text-xs">
        <Label htmlFor={id} className="font-semibold text-foreground flex items-center gap-1.5">
          <ShieldCheck className="size-3.5 text-primary" />
          <span>{lang === "bn" ? labelBn : labelEn}</span>
        </Label>
        <button
          type="button"
          onClick={onRefresh}
          className="text-muted-foreground hover:text-primary transition-colors p-1 cursor-pointer flex items-center gap-1 text-[11px]"
          title={lang === "bn" ? "নতুন প্রশ্ন আনুন" : "Generate new question"}
        >
          <RefreshCw className="size-3" />
          <span>{lang === "bn" ? "নতুন প্রশ্ন" : "Reload"}</span>
        </button>
      </div>

      <div className="flex items-center gap-3 pt-1">
        <div
          data-math-question="true"
          className="flex items-center justify-center rounded-lg bg-card border border-border px-3.5 py-1.5 font-mono text-sm font-bold text-foreground select-none shadow-xs tracking-wider"
        >
          {`${challenge.num1} ${challenge.operator} ${challenge.num2} = ?`}
        </div>
        <Input
          id={id}
          type="text"
          inputMode="text"
          required
          maxLength={20}
          placeholder={lang === "bn" ? "উত্তর লিখুন (যেমন: ৫ বা 5)" : "Enter answer (e.g. 5 or ৫)"}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          className="h-9 text-xs rounded-lg flex-1 font-mono"
        />
      </div>
    </div>
  );
}
