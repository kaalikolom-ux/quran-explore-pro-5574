import { useMutation } from "@tanstack/react-query";
import { useState } from "react";
import { toast } from "sonner";
import { z } from "zod";

import { supabase } from "@/integrations/supabase/client";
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

      // Tier 1: Try secure RPC function (immune to RLS issues)
      try {
        const { data: rpcData, error: rpcError } = await (supabase.rpc as any)("subscribe_newsletter", {
          p_email: cleanEmail,
        });
        if (!rpcError && rpcData?.success) {
          return true;
        }
      } catch {
        // Fall through
      }

      // Tier 2: Try direct table insert
      const { error: insertError } = await supabase
        .from("newsletter_subscribers")
        .insert({ email: cleanEmail });

      if (!insertError) return true;

      if (insertError.code === "23505" || insertError.message?.toLowerCase().includes("duplicate")) {
        return true;
      }

      // Tier 3: Fallback to server route (service-role)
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

      throw new Error(resJson?.error || insertError.message || "সাবস্ক্রিপশন ব্যর্থ হয়েছে");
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
