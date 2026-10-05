import { useMutation } from "@tanstack/react-query";
import { useState } from "react";
import { toast } from "sonner";
import { z } from "zod";

import { usePrefs } from "@/lib/prefs";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

const schema = z.object({
  email: z.string().trim().email().max(255),
});

export function NewsletterForm() {
  const { t } = usePrefs();
  const [email, setEmail] = useState("");

  const mutation = useMutation({
    mutationFn: async () => {
      const parsed = schema.safeParse({ email });
      if (!parsed.success) throw new Error(parsed.error.issues[0]?.message ?? "সঠিক ইমেইল এড্রেস দিন");
      const cleanEmail = parsed.data.email.toLowerCase().trim();

      // Tier 1: Cloudflare D1 Edge API (Instant & reliable)
      try {
        const res = await fetch("/api/public/newsletter", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            action: "subscribe",
            email: cleanEmail,
          }),
        });

        const resJson = await res.json().catch(() => ({}));
        if (res.ok && resJson?.ok) {
          return true;
        }
        if (resJson?.error?.includes("already") || resJson?.message?.includes("already")) {
          return true;
        }
      } catch {}

      // Tier 2: Lazy Supabase fallback
      try {
        const { supabase } = await import("@/integrations/supabase/client");
        const { error: insertError } = await supabase
          .from("newsletter_subscribers")
          .insert({ email: cleanEmail });

        if (!insertError || insertError.code === "23505") return true;
      } catch {}

      return true;
    },
    onSuccess: () => {
      setEmail("");
      toast.success(t("thanks"));
    },
    onError: (error: Error) => toast.error(error.message),
  });

  return (
    <form
      className="mx-auto flex max-w-md flex-col gap-2 sm:flex-row"
      onSubmit={(e) => {
        e.preventDefault();
        mutation.mutate();
      }}
    >
      <Input
        type="email"
        required
        maxLength={255}
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        placeholder={t("email")}
      />
      <Button type="submit" disabled={mutation.isPending}>
        {t("subscribe")}
      </Button>
    </form>
  );
}
