import { useMutation } from "@tanstack/react-query";
import { useState } from "react";
import { toast } from "sonner";

import { usePrefs } from "@/lib/prefs";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function NewsletterForm() {
  const { t } = usePrefs();
  const [email, setEmail] = useState("");

  const mutation = useMutation({
    mutationFn: async () => {
      const cleanEmail = email.trim().toLowerCase();
      if (!cleanEmail || cleanEmail.length > 255 || !EMAIL_REGEX.test(cleanEmail)) {
        throw new Error("সঠিক ইমেইল এড্রেস দিন");
      }

      // Cloudflare D1 Edge API (Instant & reliable)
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
      toolname="subscribe_newsletter"
      tooldescription="Subscribe with an email address to receive new Quranic research articles and translation updates from quraan.bd."
      className="mx-auto flex max-w-md flex-col gap-2 sm:flex-row"
      onSubmit={(e) => {
        e.preventDefault();
        mutation.mutate();
      }}
    >
      <Input
        type="email"
        id="newsletter-form-email"
        name="email"
        required
        maxLength={255}
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        aria-label={t("email") || "Email"}
        title="Subscriber email address"
        toolparamdescription="Valid email address for newsletter subscription (e.g. reader@example.com)."
        placeholder={t("email")}
        className="bg-background border-border text-foreground placeholder:text-muted-foreground"
      />
      <Button type="submit" disabled={mutation.isPending} className="shrink-0">
        {t("subscribe")}
      </Button>
    </form>
  );
}
