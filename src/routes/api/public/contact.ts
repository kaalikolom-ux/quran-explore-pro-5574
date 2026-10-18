import { d1SaveContactMessage } from "@/lib/d1";
import { createFileRoute } from "@tanstack/react-router";
import { z } from "zod";

const bodySchema = z.object({
  name: z.string().trim().min(1).max(120),
  email: z.string().trim().email().max(255),
  subject: z.string().trim().max(200).optional().default(""),
  message: z.string().trim().min(1).max(4000),
  token: z.string().trim().max(3000).optional().default(""),
});

export const Route = createFileRoute("/api/public/contact")({
  server: {
    handlers: {
      POST: async ({ request }) => {
        let parsed;
        try {
          parsed = bodySchema.parse(await request.json());
        } catch {
          return Response.json({ error: "invalid_input" }, { status: 400 });
        }

        // 1. Get turnstile settings from D1
        let turnstile: Record<string, any> = {};
        let secret = "";
        try {
          const { d1GetSiteSettings } = await import("@/lib/d1");
          const d1Settings = await d1GetSiteSettings(["turnstile", "turnstile_secret"]);
          turnstile = d1Settings["turnstile"] || {};
          secret = String(d1Settings["turnstile_secret"]?.secret_key ?? "");
        } catch {}

        if (turnstile["enabled"] && secret) {
          if (!parsed.token) {
            return Response.json({ error: "captcha_required" }, { status: 400 });
          }
          const form = new URLSearchParams({ secret, response: parsed.token });
          const ip = request.headers.get("cf-connecting-ip");
          if (ip) form.set("remoteip", ip);
          const verify = await fetch(
            "https://challenges.cloudflare.com/turnstile/v0/siteverify",
            { method: "POST", body: form },
          );
          const result = (await verify.json()) as { success?: boolean };
          if (!result.success) {
            return Response.json({ error: "captcha_failed" }, { status: 400 });
          }
        }

        // 2. Save directly to Cloudflare D1 (0-2ms latency)
        let d1Ok = false;
        try {
          const res = await d1SaveContactMessage({
            name: parsed.name,
            email: parsed.email,
            subject: parsed.subject || undefined,
            message: parsed.message,
          });
          if (res?.success) d1Ok = true;
        } catch (d1Err) {
          console.warn("Failed to save contact message to D1:", d1Err);
        }

        if (!d1Ok) {
          return Response.json({ error: "store_failed" }, { status: 500 });
        }

        return Response.json({ ok: true, emailSent: true });
      },
    },
  },
});
