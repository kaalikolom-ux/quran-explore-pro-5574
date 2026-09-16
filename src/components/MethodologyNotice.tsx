import React from "react";

interface MethodologyNoticeProps {
  className?: string;
}

export function MethodologyNotice({ className = "" }: MethodologyNoticeProps) {
  return (
    <div className={`w-full ${className}`}>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {/* বাংলা কার্ড */}
        <div className="rounded-2xl border border-border bg-card p-4 sm:p-5 shadow-xs transition-all duration-200 hover:shadow-sm">
          {/* হেডার */}
          <div className="flex items-center justify-between pb-3 mb-3 border-b border-dashed border-border/80">
            <div className="flex items-center gap-2">
              <span className="font-bold text-sm tracking-wider text-emerald-600 dark:text-emerald-400">
                BD
              </span>
              <span className="font-semibold text-sm text-foreground">
                বাংলা
              </span>
            </div>
            <span className="rounded-full bg-muted px-2.5 py-0.5 text-xs font-semibold text-muted-foreground uppercase tracking-wider">
              BN
            </span>
          </div>

          {/* কন্টেন্ট */}
          <p className="text-xs sm:text-sm text-foreground/90 leading-relaxed font-normal text-justify sm:text-left">
            আমরা কঠোরভাবে এই নিয়মটি মেনে চলি যে, কুরআন হলো দিকনির্দেশনা ও নিদর্শনের একটি গ্রন্থ, বিজ্ঞানের একটি পাঠ্যপুস্তক নয়। আমরা পাঠ্যের ওপর বৈজ্ঞানিক তত্ত্বগুলো জোরপূর্বক আরোপ করি না; বরং, আমরা লক্ষ্য করি যেখানে বৈজ্ঞানিক আবিষ্কার আরবি আয়াতগুলোর আক্ষরিক অর্থকে নিশ্চিত করে। আমাদের বিশ্লেষণ সুপ্রতিষ্ঠিত, যাচাইযোগ্য তথ্যের ওপর ভিত্তি করে পরিচালিত হয়, এবং আমরা অনুমাননির্ভর বা অপ্রমাণিত অনুমানগুলো এড়িয়ে চলি।
          </p>
        </div>

        {/* ইংরেজি কার্ড */}
        <div className="rounded-2xl border border-border bg-card p-4 sm:p-5 shadow-xs transition-all duration-200 hover:shadow-sm">
          {/* হেডার */}
          <div className="flex items-center justify-between pb-3 mb-3 border-b border-dashed border-border/80">
            <div className="flex items-center gap-2">
              <span className="font-bold text-sm tracking-wider text-blue-600 dark:text-blue-400">
                GB
              </span>
              <span className="font-semibold text-sm text-foreground font-sans">
                English
              </span>
            </div>
            <span className="rounded-full bg-muted px-2.5 py-0.5 text-xs font-semibold text-muted-foreground uppercase tracking-wider">
              EN
            </span>
          </div>

          {/* কন্টেন্ট */}
          <p className="text-xs sm:text-sm text-foreground/90 leading-relaxed font-normal text-justify sm:text-left font-sans">
            We strictly adhere to the rule that the Qur'an is a book of guidance and signs, not a textbook of science. We do not force scientific theories onto the text; rather, we observe where scientific discovery confirms the literal meaning of the Arabic verses. Our analysis is based on established, verifiable facts, avoiding speculative or unproven hypotheses.
          </p>
        </div>
      </div>
    </div>
  );
}
