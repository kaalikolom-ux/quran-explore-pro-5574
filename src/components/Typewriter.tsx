import { useState, useEffect } from "react";

interface TypewriterProps {
  words: string[];
  delayBetweenWords?: number;
  className?: string;
}

export function Typewriter({ words, delayBetweenWords = 2800, className = "" }: TypewriterProps) {
  const [index, setIndex] = useState(0);
  const [isRolling, setIsRolling] = useState(false);

  useEffect(() => {
    if (!words || words.length <= 1) return;
    if (typeof window !== "undefined" && window.innerWidth < 640) return;

    const timer = setInterval(() => {
      // ১. বর্তমান লাইনটি স্মুথলি উপরে রোল আউট ও ফেড আউট হবে
      setIsRolling(true);

      // ২. ৪০০ মিলিসেকেন্ড পর পরবর্তী লাইনটি নিচে থেকে স্মুথলি রোল ইন হবে
      setTimeout(() => {
        setIndex((prev) => (prev + 1) % words.length);
        setIsRolling(false);
      }, 400);
    }, delayBetweenWords);

    return () => clearInterval(timer);
  }, [words, delayBetweenWords]);

  if (!words || words.length === 0) return null;

  return (
    <span className="inline-flex items-center overflow-hidden py-1 min-h-[1.4em]">
      <span
        className={`inline-block transition-all duration-500 ease-out transform ${
          isRolling
            ? "opacity-0 -translate-y-4 scale-98 blur-[1px]"
            : "opacity-100 translate-y-0 scale-100 blur-0"
        } ${className}`}
      >
        {words[index % words.length]}
      </span>
    </span>
  );
}
