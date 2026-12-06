import { createFileRoute, Link, useNavigate, useSearch } from "@tanstack/react-router";
import { useQueryClient } from "@tanstack/react-query";
import { useState, useEffect, useCallback } from "react";
import { toast } from "sonner";
import { z } from "zod";
import { Loader2, ShieldCheck, RefreshCw, Mail, Smartphone, KeyRound, RotateCcw, MessageSquare } from "lucide-react";

import {
  setCachedSession,
  edgeSignIn,
  edgeVerify2Fa,
  edgeSignUp,
  edgeSendSmsOtp,
  edgeVerifySmsOtp,
  edgeGoogleLogin,
  getStoredAuthToken,
  signOutFast,
} from "@/lib/auth";
import { fetchPublicSettings } from "@/lib/site";
import { DEFAULT_GOOGLE_ONE_TAP_CONFIG } from "@/components/GoogleOneTap";
import { usePrefs } from "@/lib/prefs";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

export const Route = createFileRoute("/auth")({
  validateSearch: (search: Record<string, unknown>) => ({
    redirect: typeof search.redirect === "string" ? search.redirect : undefined,
  }),
  head: () => ({
    meta: [
      { title: "সাইন ইন / সাবস্ক্রাইব — কুরআন অন্বেষা" },
      {
        name: "description",
        content: "গুগল বা ইমেইল দিয়ে অ্যাকাউন্ট খুলে কুরআনের সকল কনটেন্ট উপভোগ ও বুকমার্ক করুন।",
      },
      { property: "og:title", content: "সাইন ইন / সাবস্ক্রাইব — কুরআন অন্বেষা" },
      { property: "og:description", content: "বুকমার্ক ও পূর্ণ কনটেন্ট পড়তে অ্যাকাউন্ট খুলুন।" },
    ],
    links: [
      { rel: "canonical", href: "https://www.quraan.bd/auth" },
    ],
  }),
  component: AuthPage,
});

const schema = z.object({
  email: z.string().trim().email().max(255),
  password: z.string().min(6).max(72),
});

interface MathChallenge {
  num1: number;
  num2: number;
  operator: "+" | "-" | "×" | "÷";
  answer: number;
}

function generateMathChallenge(): MathChallenge {
  const operations: Array<"+" | "-" | "×" | "÷"> = ["+", "-", "×", "÷"];
  const op = operations[Math.floor(Math.random() * operations.length)];

  let num1 = 0;
  let num2 = 0;
  let answer = 0;

  if (op === "+") {
    // যোগফল যেন সর্বোচ্চ ৯ হয় (Single Digit: <= 9)
    answer = Math.floor(Math.random() * 8) + 2; // 2..9
    num1 = Math.floor(Math.random() * (answer - 1)) + 1; // 1..(answer-1)
    num2 = answer - num1;
  } else if (op === "-") {
    // বিয়োগফল যেন একক সংখ্যা হয় (>= 0 এবং <= 9)
    num1 = Math.floor(Math.random() * 9) + 1; // 1..9
    num2 = Math.floor(Math.random() * num1); // 0..(num1-1)
    answer = num1 - num2;
  } else if (op === "×") {
    // গুণফল যেন সর্বোচ্চ ৯ হয় (Single Digit: <= 9)
    const pairs = [
      [1, 1], [1, 2], [1, 3], [1, 4], [1, 5], [1, 6], [1, 7], [1, 8], [1, 9],
      [2, 1], [2, 2], [2, 3], [2, 4],
      [3, 1], [3, 2], [3, 3],
      [4, 1], [4, 2],
      [5, 1], [6, 1], [7, 1], [8, 1], [9, 1],
    ];
    const pair = pairs[Math.floor(Math.random() * pairs.length)];
    num1 = pair[0];
    num2 = pair[1];
    answer = num1 * num2;
  } else {
    // ভাগফল যেন পূর্ণ একক সংখ্যা হয় (Single Digit: <= 9)
    const divPairs = [
      [2, 2], [4, 2], [6, 2], [8, 2],
      [3, 3], [6, 3], [9, 3],
      [4, 4], [8, 4],
      [5, 5], [6, 6], [7, 7], [8, 8], [9, 9],
    ];
    const pair = divPairs[Math.floor(Math.random() * divPairs.length)];
    num1 = pair[0];
    num2 = pair[1];
    answer = Math.floor(num1 / num2);
  }

  return { num1, num2, operator: op, answer };
}

function toBnDigits(num: number | string): string {
  const bn = ["০", "১", "২", "৩", "৪", "৫", "৬", "৭", "৮", "৯"];
  return String(num).replace(/\d/g, (d) => bn[parseInt(d, 10)]);
}

function toEnDigits(str: string): string {
  const bn = ["০", "১", "২", "৩", "৪", "৫", "৬", "৭", "৮", "৯"];
  let res = str;
  bn.forEach((b, idx) => {
    res = res.replaceAll(b, String(idx));
  });
  return res;
}

function GoogleIcon() {
  return (
    <svg className="size-4.5" viewBox="0 0 24 24">
      <path
        fill="#4285F4"
        d="M23.745 12.27c0-.7-.06-1.4-.19-2.07H12v4.51h6.6c-.29 1.52-1.14 2.82-2.4 3.68v3.05h3.88c2.27-2.09 3.66-5.17 3.66-9.17Z"
      />
      <path
        fill="#34A853"
        d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.88-3.05c-1.08.72-2.45 1.16-4.05 1.16-3.12 0-5.77-2.1-6.72-4.93H1.25v3.15C3.26 21.36 7.33 24 12 24Z"
      />
      <path
        fill="#FBBC05"
        d="M5.28 14.27c-.25-.72-.38-1.49-.38-2.27s.13-1.55.38-2.27V6.58H1.25C.45 8.18 0 9.98 0 12s.45 3.82 1.25 5.42l4.03-3.15Z"
      />
      <path
        fill="#EA4335"
        d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0 7.33 0 3.26 2.64 1.25 6.58l4.03 3.15c.95-2.83 3.6-4.98 6.72-4.98Z"
      />
    </svg>
  );
}

function AppleIcon() {
  return (
    <svg className="size-4.5 fill-current" viewBox="0 0 24 24">
      <path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.81-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M15.97 6.37c.62-.75 1.04-1.8 0.92-2.85-.9.04-1.98.6-2.62 1.35-.57.65-1.06 1.72-.93 2.75 1.01.08 2.02-.5 2.63-1.25" />
    </svg>
  );
}

function AuthPage() {
  const { t, lang } = usePrefs();
  const search = useSearch({ from: "/auth" });
  const navigate = useNavigate();
  const queryClient = useQueryClient();
  const [mode, setMode] = useState<"in" | "up" | "forgot">("in");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [busy, setBusy] = useState(false);
  const [oauthBusy, setOauthBusy] = useState<"google" | "apple" | null>(null);
  const [sent, setSent] = useState(false);
  const [resetSent, setResetSent] = useState(false);

  // 2FA / Google Authenticator & Emergency Fallback State (Email, SMS, Backup Codes)
  const [showMfa, setShowMfa] = useState(false);
  const [mfaMethod, setMfaMethod] = useState<"authenticator" | "email" | "sms" | "backup">("authenticator");
  const [mfaCode, setMfaCode] = useState("");
  const [mfaBusy, setMfaBusy] = useState(false);
  const [mfaPendingUser, setMfaPendingUser] = useState<any>(null);

  // Email OTP Backup State
  const [emailOtpCode, setEmailOtpCode] = useState("");
  const [emailOtpSent, setEmailOtpSent] = useState(false);
  const [emailOtpSending, setEmailOtpSending] = useState(false);
  const [emailOtpCooldown, setEmailOtpCooldown] = useState(0);
  const [resetMfaOnEmailVerify, setResetMfaOnEmailVerify] = useState(false);

  // Mobile SMS OTP State
  const [smsOtpCode, setSmsOtpCode] = useState("");
  const [smsOtpSent, setSmsOtpSent] = useState(false);
  const [smsOtpSending, setSmsOtpSending] = useState(false);
  const [smsOtpCooldown, setSmsOtpCooldown] = useState(0);

  // Backup Recovery Code State
  const [backupCode, setBackupCode] = useState("");

  // Email OTP Cooldown Timer
  useEffect(() => {
    if (emailOtpCooldown <= 0) return;
    const timer = setInterval(() => {
      setEmailOtpCooldown((c) => (c > 1 ? c - 1 : 0));
    }, 1000);
    return () => clearInterval(timer);
  }, [emailOtpCooldown]);

  // SMS OTP Cooldown Timer
  useEffect(() => {
    if (smsOtpCooldown <= 0) return;
    const timer = setInterval(() => {
      setSmsOtpCooldown((c) => (c > 1 ? c - 1 : 0));
    }, 1000);
    return () => clearInterval(timer);
  }, [smsOtpCooldown]);

  // গণিত সিকিউরিটি ক্যাপচা স্টেট (SSR হাইড্রেশন ম্যাচ রাখতে ডিফল্ট বীজ ব্যবহার, মাউন্টের পর র‍্যান্ডমাইজ)
  const [captcha, setCaptcha] = useState<MathChallenge>({ num1: 3, num2: 4, operator: "+", answer: 7 });
  const [captchaInput, setCaptchaInput] = useState("");

  const refreshCaptcha = useCallback(() => {
    setCaptcha(generateMathChallenge());
    setCaptchaInput("");
  }, []);

  // মোড পরিবর্তন হলে নতুন গণিত ক্যাপচা জেনারেট
  useEffect(() => {
    refreshCaptcha();
  }, [mode, refreshCaptcha]);

  const redirectUrl =
    search.redirect &&
    search.redirect !== "/auth" &&
    search.redirect !== "/admin" &&
    search.redirect !== "/bookmarks"
      ? search.redirect
      : "/";

  // যদি ইউজার আগেই লগইন অবস্থায় থাকে এবং কোনো নির্দিষ্ট redirect বা incoming OAuth token না থাকে, তবে তাকে হোমপেজে রিডাইরেক্ট করা
  useEffect(() => {
    if (typeof window === "undefined") return;
    if (search.redirect) return;

    // Incoming OAuth verification চলছে কিনা যাচাই (যাতে নতুন Google লগইন ব্যাহত না হয়)
    const hash = window.location.hash || "";
    const searchParams = new URLSearchParams(window.location.search);
    const hasIncomingAuth =
      hash.includes("id_token=") ||
      hash.includes("access_token=") ||
      searchParams.has("id_token") ||
      searchParams.has("credential") ||
      sessionStorage.getItem("quran_pending_google_id_token") ||
      localStorage.getItem("quran_pending_google_id_token");

    if (hasIncomingAuth) return;

    const token = getStoredAuthToken();
    if (token) {
      navigate({ to: "/" });
    }
  }, [navigate, search.redirect]);

  // Catch id_token from Google OAuth 2.0 redirect URL hash, query params, or early storage capture
  useEffect(() => {
    if (typeof window === "undefined") return;
    const hash = window.location.hash || "";
    const searchParams = new URLSearchParams(window.location.search);
    let idToken = searchParams.get("id_token") || searchParams.get("credential");
    if (!idToken && hash && hash.includes("id_token=")) {
      const hashParams = new URLSearchParams(hash.replace(/^#/, ""));
      idToken = hashParams.get("id_token");
    }

    // Fallback: Check early captured storage (vital for iOS CriOS / WebKit hash-stripping protection)
    if (!idToken) {
      try {
        idToken =
          sessionStorage.getItem("quran_pending_google_id_token") ||
          localStorage.getItem("quran_pending_google_id_token");
      } catch {}
    }

    let stateVal = searchParams.get("state");
    if (!stateVal && hash && hash.includes("state=")) {
      const hashParams = new URLSearchParams(hash.replace(/^#/, ""));
      stateVal = hashParams.get("state");
    }
    if (!stateVal) {
      try {
        stateVal =
          sessionStorage.getItem("quran_pending_google_state") ||
          localStorage.getItem("quran_pending_google_state");
      } catch {}
    }

    // Clean up stored pending tokens
    try {
      sessionStorage.removeItem("quran_pending_google_id_token");
      sessionStorage.removeItem("quran_pending_google_state");
      localStorage.removeItem("quran_pending_google_id_token");
      localStorage.removeItem("quran_pending_google_state");
    } catch {}

    if (idToken) {
      window.history.replaceState(null, "", window.location.pathname + (window.location.search || ""));
      setOauthBusy("google");
      edgeGoogleLogin(idToken)
        .then((res) => {
          if (res?.ok && res?.user) {
            if (res.user.isAdmin || res.user.role === "admin" || res.user.email?.toLowerCase() === "notabene.inc@gmail.com" || res.user.email?.toLowerCase() === "md.khorshed.alam@gmail.com") {
              queryClient.setQueryData(["is-admin", res.user.id], true);
              localStorage.setItem(`is_admin_${res.user.id}`, "true");
            }
            toast.success(lang === "bn" ? "🎉 গুগল দিয়ে সফলভাবে সাইন-ইন সম্পন্ন হয়েছে!" : "Google Sign-In successful!");
            handlePostLoginRedirect(res.user, stateVal);
          }
        })
        .catch((err: any) => {
          console.error("Google Sign-In Error:", err);
          toast.error(err.message || "গুগল লগইন সম্পন্ন করা যায়নি");
        })
        .finally(() => setOauthBusy(null));
    }
  }, [lang]);

  // Load Google Identity Services script if not already loaded
  useEffect(() => {
    if (typeof window === "undefined") return;
    if (window.google?.accounts?.id) return;
    const existingScript = document.getElementById("google-gsi-client");
    if (!existingScript) {
      const script = document.createElement("script");
      script.id = "google-gsi-client";
      script.src = "https://accounts.google.com/gsi/client";
      script.async = true;
      script.defer = true;
      document.head.appendChild(script);
    }
  }, []);

  function handlePostLoginRedirect(_loggedInUser?: any, customRedirect?: string | null) {
    const rawRedirect = customRedirect || search.redirect;
    if (rawRedirect && rawRedirect !== "/auth") {
      if (rawRedirect.startsWith("/admin")) {
        const isAdmin =
          _loggedInUser?.isAdmin ||
          _loggedInUser?.role === "admin" ||
          _loggedInUser?.email?.toLowerCase() === "notabene.inc@gmail.com";
        if (isAdmin) {
          navigate({ to: "/admin" as any });
          return;
        }
      } else if (rawRedirect.startsWith("/")) {
        navigate({ to: rawRedirect as any });
        return;
      } else {
        window.location.href = rawRedirect;
        return;
      }
    }

    navigate({ to: "/" });
  }

  async function handleOAuthLogin(provider: "google" | "apple") {
    if (provider === "google") {
      try {
        setOauthBusy("google");
        const settings = await fetchPublicSettings().catch(() => ({}));
        const clientId =
          settings?.google_one_tap_settings?.client_id ||
          DEFAULT_GOOGLE_ONE_TAP_CONFIG.client_id ||
          "";

        if (!clientId) {
          toast.error("Google Client ID কনফিগার করা নেই।");
          setOauthBusy(null);
          return;
        }

        // Canonical redirect URI for production & development
        const isLocal = typeof window !== "undefined" && (window.location.hostname === "localhost" || window.location.hostname === "127.0.0.1");
        const redirectUri = isLocal
          ? `${window.location.origin}/auth`
          : "https://www.quraan.bd/auth";

        const stateParam = search.redirect ? encodeURIComponent(search.redirect) : "";
        const nonce = Math.random().toString(36).substring(2);
        const googleAuthUrl = `https://accounts.google.com/o/oauth2/v2/auth?client_id=${encodeURIComponent(clientId.trim())}&redirect_uri=${encodeURIComponent(redirectUri)}&response_type=token%20id_token&scope=openid%20email%20profile&nonce=${nonce}&prompt=select_account${stateParam ? `&state=${stateParam}` : ""}`;

        // Direct OAuth 2.0 navigation on button click (never hangs, never gets suppressed by GSI debounce)
        window.location.href = googleAuthUrl;
        setTimeout(() => setOauthBusy(null), 6000);
      } catch (error: any) {
        toast.error(error.message || "গুগল লগইন শুরু করা যায়নি");
        setOauthBusy(null);
      }
      return;
    }
    toast.error("অ্যাপল লগইন এই মুহূর্তে সমর্থিত নয়।");
  }

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    
    // ১. গণিত সিকিউরিটি ক্যাপচা যাচাইকরণ
    const parsedUserAnswer = parseInt(toEnDigits(captchaInput.trim()), 10);
    if (isNaN(parsedUserAnswer) || parsedUserAnswer !== captcha.answer) {
      toast.error(
        lang === "bn"
          ? "গণিত সিকিউরিটি প্রশ্নের সঠিক উত্তর দিন।"
          : "Please solve the math security question correctly."
      );
      refreshCaptcha();
      return;
    }

    setBusy(true);
    try {
      if (mode === "forgot") {
        const parsedEmail = z.string().trim().email().max(255).safeParse(email);
        if (!parsedEmail.success) throw new Error(parsedEmail.error.issues[0]?.message ?? t("error"));
        const res = await fetch("/api/public/auth", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ action: "request-password-reset", email: parsedEmail.data }),
        });
        const resData = await res.json();
        if (!res.ok || !resData.ok) {
          throw new Error(resData?.error || "পাসওয়ার্ড রিসেট লিংক পাঠানো যায়নি");
        }
        setResetSent(true);
        return;
      }

      const parsed = schema.safeParse({ email, password });
      if (!parsed.success) throw new Error(parsed.error.issues[0]?.message ?? t("error"));

      if (mode === "in") {
        const authRes = await edgeSignIn(parsed.data);

        if (authRes?.mfaRequired) {
          setShowMfa(true);
          setMfaMethod("authenticator");
          setMfaCode("");
          setEmailOtpCode("");
          setEmailOtpSent(false);
          setResetMfaOnEmailVerify(false);
          setSmsOtpCode("");
          setSmsOtpSent(false);
          setBackupCode("");
          setMfaPendingUser({
            email: authRes.email,
            tempToken: authRes.tempToken,
            phone: authRes.phone,
            maskedPhone: authRes.maskedPhone,
            hasPhone: authRes.hasPhone,
            backupCodesCount: authRes.backupCodesCount,
            hasBackupCodes: authRes.hasBackupCodes,
          });
          setBusy(false);
          return;
        }

        if (authRes?.session) {
          setCachedSession(authRes.session);
        }
        const user = authRes?.session?.user || authRes?.user;
        if (user) {
          const isOwner = user.isAdmin || user.role === "admin" || user.email?.toLowerCase() === "notabene.inc@gmail.com" || user.email?.toLowerCase() === "md.khorshed.alam@gmail.com";
          if (isOwner) {
            queryClient.setQueryData(["is-admin", user.id], true);
            if (typeof window !== "undefined") {
              localStorage.setItem(`is_admin_${user.id}`, "true");
            }
          } else {
            queryClient.invalidateQueries({ queryKey: ["is-admin"] });
          }
        }
        toast.success(lang === "bn" ? "লগইন সফল হয়েছে" : "Signed in successfully");
        handlePostLoginRedirect(user);
      } else {
        const regRes = await edgeSignUp(parsed.data);

        if (regRes?.session && regRes?.user) {
          setCachedSession(regRes.session);
          toast.success(lang === "bn" ? "অ্যাকাউন্ট তৈরি ও লগইন সফল হয়েছে" : "Account created and signed in successfully");
          handlePostLoginRedirect(regRes.user);
        } else {
          setSent(true);
        }
      }
    } catch (error) {
      toast.error((error as Error).message);
      refreshCaptcha();
    } finally {
      setBusy(false);
    }
  }

  async function handleMfaVerify(e: React.FormEvent) {
    e.preventDefault();
    if (!mfaCode.trim() || mfaCode.trim().length !== 6) {
      toast.error(lang === "bn" ? "৬ সংখ্যার ওটিপি কোডটি লিখুন" : "Please enter the 6-digit code");
      return;
    }
    setMfaBusy(true);
    try {
      const verifyRes = await edgeVerify2Fa({
        email: mfaPendingUser?.email || email,
        code: mfaCode.trim(),
        tempToken: mfaPendingUser?.tempToken,
      });

      if (verifyRes?.session) {
        setCachedSession(verifyRes.session);
      }
      const user = verifyRes?.session?.user || verifyRes?.user || mfaPendingUser;
      if (user) {
        const isOwner = user.isAdmin || user.role === "admin" || user.email?.toLowerCase() === "notabene.inc@gmail.com" || user.email?.toLowerCase() === "md.khorshed.alam@gmail.com";
        if (isOwner) {
          queryClient.setQueryData(["is-admin", user.id], true);
          if (typeof window !== "undefined") {
            localStorage.setItem(`is_admin_${user.id}`, "true");
          }
        } else {
          queryClient.invalidateQueries({ queryKey: ["is-admin"] });
        }
      }
      toast.success(lang === "bn" ? "2FA যাচাই সফল হয়েছে!" : "2FA verification successful!");
      setShowMfa(false);
      handlePostLoginRedirect(user);
    } catch (err: any) {
      toast.error(
        err.message?.includes("Invalid") || err.message?.includes("mismatch") || err.message?.includes("ভুল")
          ? (lang === "bn" ? "ভুল কোড! আপনার ফোনের Google Authenticator-এর বর্তমান কোডটি লিখুন।" : "Invalid code. Please check your Google Authenticator app.")
          : err.message || "2FA verification failed"
      );
    } finally {
      setMfaBusy(false);
    }
  }

  async function handleSendEmailOtp() {
    const targetEmail = mfaPendingUser?.email || email;
    if (!targetEmail) {
      toast.error(lang === "bn" ? "ইমেইল ঠিকানা পাওয়া যায়নি" : "Email not found");
      return;
    }
    setEmailOtpSending(true);
    try {
      const res = await fetch("/api/public/auth-otp", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ action: "send", email: targetEmail }),
      });
      const data = await res.json();
      if (!res.ok || !data.ok) {
        throw new Error(data.message || data.error || "Failed to send backup code");
      }
      setEmailOtpSent(true);
      setEmailOtpCooldown(60);
      toast.success(
        lang === "bn"
          ? "আপনার ইমেইলে ৬ সংখ্যার জরুরি ব্যাকআপ কোড পাঠানো হয়েছে!"
          : "Backup code sent to your email!"
      );
    } catch (err: any) {
      toast.error(err.message || "Failed to send backup code");
    } finally {
      setEmailOtpSending(false);
    }
  }

  async function handleVerifyEmailOtp(e: React.FormEvent) {
    e.preventDefault();
    const targetEmail = mfaPendingUser?.email || email;
    if (!emailOtpCode.trim() || emailOtpCode.trim().length !== 6) {
      toast.error(lang === "bn" ? "৬ সংখ্যার ওটিপি কোডটি লিখুন" : "Please enter the 6-digit code");
      return;
    }
    setMfaBusy(true);
    try {
      const res = await fetch("/api/public/auth-otp", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          action: "verify",
          email: targetEmail,
          code: emailOtpCode.trim(),
          resetMfa: resetMfaOnEmailVerify,
        }),
      });
      const data = await res.json();
      if (!res.ok || !data.ok) {
        throw new Error(data.message || data.error || "Verification failed");
      }

      if (data.session) {
        setCachedSession(data.session);
      }
      const user = data.session?.user || mfaPendingUser;
      if (user) {
        const isOwner = user.isAdmin || user.role === "admin" || user.email?.toLowerCase() === "notabene.inc@gmail.com" || user.email?.toLowerCase() === "md.khorshed.alam@gmail.com";
        if (isOwner) {
          queryClient.setQueryData(["is-admin", user.id], true);
          if (typeof window !== "undefined") {
            localStorage.setItem(`is_admin_${user.id}`, "true");
          }
        } else {
          queryClient.invalidateQueries({ queryKey: ["is-admin"] });
        }
      }

      toast.success(
        lang === "bn"
          ? "জরুরি ব্যাকআপ ওটিপি সফলভাবে যাচাই হয়েছে!"
          : "Backup OTP verified successfully!"
      );

      if (resetMfaOnEmailVerify) {
        toast.info(
          lang === "bn"
            ? "হারিয়ে যাওয়া ডিভাইসের ২FA রিসেট করা হয়েছে। আপনি অ্যাডমিন সেটিংস থেকে নতুন ডিভাইস যুক্ত করতে পারবেন।"
            : "Lost device 2FA reset. You can register a new device in admin settings."
        );
      }

      setShowMfa(false);
      handlePostLoginRedirect(user);
    } catch (err: any) {
      toast.error(err.message || "Failed to verify backup code");
    } finally {
      setMfaBusy(false);
    }
  }

  async function handleSendSmsOtp() {
    const targetEmail = mfaPendingUser?.email || email;
    if (!targetEmail) {
      toast.error(lang === "bn" ? "ইমেইল ঠিকানা পাওয়া যায়নি" : "Email not found");
      return;
    }
    setSmsOtpSending(true);
    try {
      const data = await edgeSendSmsOtp(targetEmail);
      setSmsOtpSent(true);
      setSmsOtpCooldown(60);
      if (data.maskedPhone) {
        setMfaPendingUser((prev: any) => ({ ...prev, maskedPhone: data.maskedPhone }));
      }
      toast.success(
        data.message ||
        (lang === "bn" ? "আপনার মোবাইলে ৬ সংখ্যার ওটিপি কোড পাঠানো হয়েছে!" : "SMS OTP sent to your phone!")
      );
    } catch (err: any) {
      toast.error(err.message || "Failed to send SMS OTP");
    } finally {
      setSmsOtpSending(false);
    }
  }

  async function handleVerifySmsOtp(e: React.FormEvent) {
    e.preventDefault();
    const targetEmail = mfaPendingUser?.email || email;
    if (!smsOtpCode.trim() || smsOtpCode.trim().length !== 6) {
      toast.error(lang === "bn" ? "৬ সংখ্যার এসএমএস ওটিপি কোডটি লিখুন" : "Please enter the 6-digit SMS code");
      return;
    }
    setMfaBusy(true);
    try {
      const data = await edgeVerifySmsOtp({
        email: targetEmail,
        code: smsOtpCode.trim(),
        tempToken: mfaPendingUser?.tempToken,
      });

      const user = data.session?.user || mfaPendingUser;
      if (user) {
        const isOwner = user.isAdmin || user.role === "admin" || user.email?.toLowerCase() === "notabene.inc@gmail.com" || user.email?.toLowerCase() === "md.khorshed.alam@gmail.com";
        if (isOwner) {
          queryClient.setQueryData(["is-admin", user.id], true);
          if (typeof window !== "undefined") {
            localStorage.setItem(`is_admin_${user.id}`, "true");
          }
        } else {
          queryClient.invalidateQueries({ queryKey: ["is-admin"] });
        }
      }

      toast.success(lang === "bn" ? "মোবাইল এসএমএস ওটিপি সফলভাবে যাচাই হয়েছে!" : "SMS OTP verified successfully!");
      setShowMfa(false);
      handlePostLoginRedirect(user);
    } catch (err: any) {
      toast.error(err.message || "Failed to verify SMS OTP");
    } finally {
      setMfaBusy(false);
    }
  }

  async function handleVerifyBackupCode(e: React.FormEvent) {
    e.preventDefault();
    const targetEmail = mfaPendingUser?.email || email;
    const cleanCode = backupCode.trim().replace(/\s+/g, "");
    if (!cleanCode || cleanCode.length < 8) {
      toast.error(
        lang === "bn"
          ? "৮ অক্ষরের সঠিক ব্যাকআপ রিকভারি কোড লিখুন (যেমন 7K9B-2M4P)"
          : "Please enter the valid 8-character backup code"
      );
      return;
    }
    setMfaBusy(true);
    try {
      const verifyRes = await edgeVerify2Fa({
        email: targetEmail,
        code: cleanCode,
        tempToken: mfaPendingUser?.tempToken,
      });

      if (verifyRes?.session) {
        setCachedSession(verifyRes.session);
      }
      const user = verifyRes?.session?.user || verifyRes?.user || mfaPendingUser;
      if (user) {
        const isOwner = user.isAdmin || user.role === "admin" || user.email?.toLowerCase() === "notabene.inc@gmail.com" || user.email?.toLowerCase() === "md.khorshed.alam@gmail.com";
        if (isOwner) {
          queryClient.setQueryData(["is-admin", user.id], true);
          if (typeof window !== "undefined") {
            localStorage.setItem(`is_admin_${user.id}`, "true");
          }
        } else {
          queryClient.invalidateQueries({ queryKey: ["is-admin"] });
        }
      }

      toast.success(
        lang === "bn"
          ? "এককালীন ব্যাকআপ কোড সফলভাবে যাচাই হয়েছে!"
          : "Backup recovery code verified successfully!"
      );
      setShowMfa(false);
      handlePostLoginRedirect(user);
    } catch (err: any) {
      toast.error(
        err.message?.includes("invalid_code") || err.message?.includes("ভুল")
          ? (lang === "bn" ? "ভুল ব্যাকআপ কোড বা কোডটি ইতিপূর্বে ব্যবহার করা হয়েছে।" : "Invalid or already used backup code.")
          : err.message || "Backup code verification failed"
      );
    } finally {
      setMfaBusy(false);
    }
  }

  const heading = showMfa
    ? (lang === "bn" ? "২-ফ্যাক্টর নিরাপত্তা যাচাই" : "2FA Verification")
    : mode === "in" ? t("signIn") : mode === "up" ? t("createAccount") : t("resetPassword");

  return (
    <div className="mx-auto w-full max-w-md px-4 py-12 sm:py-16">
      <div className="card-soft p-6 sm:p-8 shadow-lg border border-border/80 rounded-2xl bg-card">
        <h1 className="text-2xl font-bold text-foreground font-serif">{heading}</h1>
        <p className="mt-1.5 text-xs text-muted-foreground">
          {showMfa
            ? (lang === "bn"
                ? "Google Authenticator, ইমেইল ওটিপি, মোবাইল SMS বা সংরক্ষিত ব্যাকআপ কোড দিয়ে পরিচয় নিশ্চিত করুন"
                : "Verify identity using Authenticator, Email OTP, SMS OTP, or Backup Recovery Codes")
            : t("signInPrompt")}
        </p>

        {showMfa ? (
          <div className="mt-6 space-y-5">
            {/* 2FA Method 4-Tab Selector */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-1 p-1 bg-muted/60 border border-border/60 rounded-xl text-xs">
              <button
                type="button"
                onClick={() => setMfaMethod("authenticator")}
                className={`flex items-center justify-center gap-1.5 py-2 px-2 rounded-lg transition-all cursor-pointer font-medium ${
                  mfaMethod === "authenticator"
                    ? "bg-card text-foreground shadow-xs font-bold"
                    : "text-muted-foreground hover:text-foreground"
                }`}
                title="Google Authenticator"
              >
                <Smartphone className="size-3.5 shrink-0" />
                <span className="truncate">{lang === "bn" ? "অ্যাপ" : "App"}</span>
              </button>
              <button
                type="button"
                onClick={() => {
                  setMfaMethod("email");
                  if (!emailOtpSent && !emailOtpSending) {
                    void handleSendEmailOtp();
                  }
                }}
                className={`flex items-center justify-center gap-1.5 py-2 px-2 rounded-lg transition-all cursor-pointer font-medium ${
                  mfaMethod === "email"
                    ? "bg-card text-foreground shadow-xs font-bold"
                    : "text-muted-foreground hover:text-foreground"
                }`}
                title="ইমেইল ব্যাকআপ ওটিপি"
              >
                <Mail className="size-3.5 shrink-0 text-primary" />
                <span className="truncate">{lang === "bn" ? "ইমেইল" : "Email"}</span>
              </button>
              <button
                type="button"
                onClick={() => {
                  setMfaMethod("sms");
                  if (!smsOtpSent && !smsOtpSending) {
                    void handleSendSmsOtp();
                  }
                }}
                className={`flex items-center justify-center gap-1.5 py-2 px-2 rounded-lg transition-all cursor-pointer font-medium ${
                  mfaMethod === "sms"
                    ? "bg-card text-foreground shadow-xs font-bold"
                    : "text-muted-foreground hover:text-foreground"
                }`}
                title="মোবাইল এসএমএস ওটিপি"
              >
                <MessageSquare className="size-3.5 shrink-0 text-emerald-500" />
                <span className="truncate">{lang === "bn" ? "এসএমএস" : "SMS"}</span>
              </button>
              <button
                type="button"
                onClick={() => setMfaMethod("backup")}
                className={`flex items-center justify-center gap-1.5 py-2 px-2 rounded-lg transition-all cursor-pointer font-medium ${
                  mfaMethod === "backup"
                    ? "bg-card text-foreground shadow-xs font-bold"
                    : "text-muted-foreground hover:text-foreground"
                }`}
                title="সংরক্ষিত ব্যাকআপ কোড"
              >
                <KeyRound className="size-3.5 shrink-0 text-amber-500" />
                <span className="truncate">{lang === "bn" ? "ব্যাকআপ" : "Backup"}</span>
              </button>
            </div>

            {/* TAB 1: GOOGLE AUTHENTICATOR */}
            {mfaMethod === "authenticator" && (
              <form className="space-y-4" onSubmit={handleMfaVerify}>
                <div className="flex items-center gap-2.5 p-3.5 rounded-xl bg-primary/10 border border-primary/20 text-primary">
                  <ShieldCheck className="size-5 shrink-0" />
                  <div className="text-xs leading-relaxed font-sans">
                    <strong className="block font-semibold">
                      {lang === "bn" ? "Google Authenticator সক্রিয় রয়েছে" : "Google Authenticator Protected"}
                    </strong>
                    <span className="text-muted-foreground">
                      {lang === "bn"
                        ? "আপনার মোবাইল ফোনের Authenticator অ্যাপে প্রদর্শিত ৬ সংখ্যার কোডটি লিখুন।"
                        : "Enter the 6-digit code displayed in your Google Authenticator app."}
                    </span>
                  </div>
                </div>

                <div className="space-y-1.5">
                  <Label htmlFor="mfaCode" className="text-xs font-semibold">
                    {lang === "bn" ? "প্রমাণীকরণ কোড (Authenticator Code)" : "Verification Code"}
                  </Label>
                  <Input
                    id="mfaCode"
                    type="text"
                    maxLength={6}
                    required
                    autoFocus
                    placeholder="123456"
                    value={mfaCode}
                    onChange={(e) => setMfaCode(e.target.value.replace(/\D/g, ""))}
                    className="font-mono text-center tracking-[0.4em] text-xl font-bold h-12 rounded-xl"
                  />
                </div>

                <Button
                  type="submit"
                  disabled={mfaBusy || mfaCode.length !== 6}
                  className="w-full h-11 text-xs sm:text-sm font-semibold rounded-xl shadow-xs cursor-pointer"
                >
                  {mfaBusy ? <Loader2 className="size-4 animate-spin mr-2" /> : <ShieldCheck className="size-4 mr-2" />}
                  {lang === "bn" ? "যাচাই করুন ও প্রবেশ করুন" : "Verify & Sign In"}
                </Button>

                {/* Alternative Recovery Options */}
                <div className="pt-2 flex flex-col items-center gap-1.5 text-xs text-muted-foreground">
                  <span className="text-[11px] font-medium text-foreground/80">
                    {lang === "bn" ? "📱 ফোন সাথে নেই? বিকল্প উপায় বেছে নিন:" : "Phone not available? Try fallback:"}
                  </span>
                  <div className="flex flex-wrap items-center justify-center gap-3">
                    <button
                      type="button"
                      onClick={() => {
                        setMfaMethod("email");
                        if (!emailOtpSent && !emailOtpSending) void handleSendEmailOtp();
                      }}
                      className="inline-flex items-center gap-1 text-primary hover:underline cursor-pointer"
                    >
                      <Mail className="size-3 text-primary" />
                      <span>{lang === "bn" ? "ইমেইল ওটিপি" : "Email OTP"}</span>
                    </button>
                    <span>•</span>
                    <button
                      type="button"
                      onClick={() => {
                        setMfaMethod("sms");
                        if (!smsOtpSent && !smsOtpSending) void handleSendSmsOtp();
                      }}
                      className="inline-flex items-center gap-1 text-emerald-600 dark:text-emerald-400 hover:underline cursor-pointer"
                    >
                      <MessageSquare className="size-3" />
                      <span>{lang === "bn" ? "মোবাইল SMS" : "SMS OTP"}</span>
                    </button>
                    <span>•</span>
                    <button
                      type="button"
                      onClick={() => setMfaMethod("backup")}
                      className="inline-flex items-center gap-1 text-amber-600 dark:text-amber-400 hover:underline cursor-pointer"
                    >
                      <KeyRound className="size-3" />
                      <span>{lang === "bn" ? "ব্যাকআপ কোড" : "Backup Code"}</span>
                    </button>
                  </div>
                </div>
              </form>
            )}

            {/* TAB 2: EMAIL OTP BACKUP */}
            {mfaMethod === "email" && (
              <form className="space-y-4" onSubmit={handleVerifyEmailOtp}>
                <div className="flex items-center gap-2.5 p-3.5 rounded-xl bg-blue-500/10 border border-blue-500/20 text-blue-900 dark:text-blue-200">
                  <Mail className="size-5 shrink-0 text-blue-600 dark:text-blue-400" />
                  <div className="text-xs leading-relaxed font-sans">
                    <strong className="block font-semibold">
                      {lang === "bn" ? "জরুরি ইমেইল ব্যাকআপ ওটিপি" : "Emergency Email Backup OTP"}
                    </strong>
                    <span className="text-muted-foreground">
                      {lang === "bn"
                        ? `আপনার নিবন্ধিত ইমেইলে (${mfaPendingUser?.email || email}) ৬ সংখ্যার কোড পাঠানো হয়েছে।`
                        : `A 6-digit backup code has been sent to ${mfaPendingUser?.email || email}.`}
                    </span>
                  </div>
                </div>

                <div className="space-y-1.5">
                  <Label htmlFor="emailOtpCode" className="text-xs font-semibold">
                    {lang === "bn" ? "ইমেইলে প্রাপ্ত ৬ সংখ্যার ওটিপি কোড" : "6-Digit Email Backup Code"}
                  </Label>
                  <Input
                    id="emailOtpCode"
                    type="text"
                    maxLength={6}
                    required
                    autoFocus
                    placeholder="123456"
                    value={emailOtpCode}
                    onChange={(e) => setEmailOtpCode(e.target.value.replace(/\D/g, ""))}
                    className="font-mono text-center tracking-[0.4em] text-xl font-bold h-12 rounded-xl"
                  />
                </div>

                {/* Lost phone / Reset 2FA Checkbox */}
                <div className="p-3 rounded-xl border border-border/80 bg-muted/30">
                  <label className="flex items-start gap-2.5 cursor-pointer text-xs select-none">
                    <input
                      type="checkbox"
                      checked={resetMfaOnEmailVerify}
                      onChange={(e) => setResetMfaOnEmailVerify(e.target.checked)}
                      className="mt-0.5 rounded border-border size-4 text-primary focus:ring-primary accent-primary cursor-pointer"
                    />
                    <div className="leading-tight">
                      <span className="font-semibold text-foreground">
                        {lang === "bn"
                          ? "📱 আমার মোবাইল হারিয়ে গেছে / নষ্ট হয়ে গেছে"
                          : "My mobile is lost or permanently unavailable"}
                      </span>
                      <p className="text-[11px] text-muted-foreground mt-0.5">
                        {lang === "bn"
                          ? "পূর্বের অথেনটিকেটর ডিভাইস রিসেট করে স্বাভাবিকভাবে প্রবেশ করুন। পরবর্তীতে অ্যাডমিন প্যানেল থেকে নতুন ডিভাইস যুক্ত করতে পারবেন।"
                          : "Reset existing 2FA factor. You can re-enroll a new device in admin settings anytime."}
                      </p>
                    </div>
                  </label>
                </div>

                <Button
                  type="submit"
                  disabled={mfaBusy || emailOtpCode.length !== 6}
                  className="w-full h-11 text-xs sm:text-sm font-semibold rounded-xl shadow-xs cursor-pointer"
                >
                  {mfaBusy ? <Loader2 className="size-4 animate-spin mr-2" /> : <KeyRound className="size-4 mr-2" />}
                  {lang === "bn" ? "যাচাই করুন ও প্রবেশ করুন" : "Verify & Sign In"}
                </Button>

                {/* Resend & Switch option */}
                <div className="flex items-center justify-between text-xs pt-1 px-1">
                  <button
                    type="button"
                    onClick={() => setMfaMethod("authenticator")}
                    className="text-muted-foreground hover:text-foreground cursor-pointer"
                  >
                    ← {lang === "bn" ? "Authenticator অ্যাপ" : "Authenticator App"}
                  </button>

                  <button
                    type="button"
                    disabled={emailOtpSending || emailOtpCooldown > 0}
                    onClick={handleSendEmailOtp}
                    className="text-primary hover:underline cursor-pointer disabled:text-muted-foreground disabled:no-underline font-medium inline-flex items-center gap-1"
                  >
                    <RotateCcw className={`size-3 ${emailOtpSending ? "animate-spin" : ""}`} />
                    <span>
                      {emailOtpSending
                        ? (lang === "bn" ? "পাঠানো হচ্ছে..." : "Sending...")
                        : emailOtpCooldown > 0
                        ? `${lang === "bn" ? "পুনরায় পাঠান" : "Resend"} (${emailOtpCooldown}s)`
                        : (lang === "bn" ? "পুনরায় কোড পাঠান" : "Resend Code")}
                    </span>
                  </button>
                </div>
              </form>
            )}

            {/* TAB 3: MOBILE SMS OTP BACKUP */}
            {mfaMethod === "sms" && (
              <form className="space-y-4" onSubmit={handleVerifySmsOtp}>
                <div className="flex items-center gap-2.5 p-3.5 rounded-xl bg-emerald-500/10 border border-emerald-500/20 text-emerald-900 dark:text-emerald-200">
                  <MessageSquare className="size-5 shrink-0 text-emerald-600 dark:text-emerald-400" />
                  <div className="text-xs leading-relaxed font-sans">
                    <strong className="block font-semibold">
                      {lang === "bn" ? "মোবাইল এসএমএস ওটিপি ভেরিফিকেশন" : "Mobile SMS OTP Verification"}
                    </strong>
                    <span className="text-muted-foreground">
                      {lang === "bn"
                        ? `আপনার নিবন্ধিত মোবাইল নম্বর (${mfaPendingUser?.maskedPhone || "মোবাইল"})-এ ৬ সংখ্যার ওটিপি পাঠানো হয়েছে।`
                        : `A 6-digit verification code has been sent via SMS to ${mfaPendingUser?.maskedPhone || "your phone"}.`}
                    </span>
                  </div>
                </div>

                <div className="space-y-1.5">
                  <Label htmlFor="smsOtpCode" className="text-xs font-semibold">
                    {lang === "bn" ? "এসএমএসে প্রাপ্ত ৬ সংখ্যার ওটিপি কোড" : "6-Digit SMS Verification Code"}
                  </Label>
                  <Input
                    id="smsOtpCode"
                    type="text"
                    maxLength={6}
                    required
                    autoFocus
                    placeholder="123456"
                    value={smsOtpCode}
                    onChange={(e) => setSmsOtpCode(e.target.value.replace(/\D/g, ""))}
                    className="font-mono text-center tracking-[0.4em] text-xl font-bold h-12 rounded-xl"
                  />
                </div>

                <Button
                  type="submit"
                  disabled={mfaBusy || smsOtpCode.length !== 6}
                  className="w-full h-11 text-xs sm:text-sm font-semibold rounded-xl shadow-xs cursor-pointer bg-emerald-600 hover:bg-emerald-700 text-white"
                >
                  {mfaBusy ? <Loader2 className="size-4 animate-spin mr-2" /> : <ShieldCheck className="size-4 mr-2" />}
                  {lang === "bn" ? "এসএমএস কোড যাচাই ও প্রবেশ" : "Verify SMS & Sign In"}
                </Button>

                {/* Resend & Switch option */}
                <div className="flex items-center justify-between text-xs pt-1 px-1">
                  <button
                    type="button"
                    onClick={() => setMfaMethod("authenticator")}
                    className="text-muted-foreground hover:text-foreground cursor-pointer"
                  >
                    ← {lang === "bn" ? "Authenticator অ্যাপ" : "Authenticator App"}
                  </button>

                  <button
                    type="button"
                    disabled={smsOtpSending || smsOtpCooldown > 0}
                    onClick={handleSendSmsOtp}
                    className="text-emerald-600 dark:text-emerald-400 hover:underline cursor-pointer disabled:text-muted-foreground disabled:no-underline font-medium inline-flex items-center gap-1"
                  >
                    <RotateCcw className={`size-3 ${smsOtpSending ? "animate-spin" : ""}`} />
                    <span>
                      {smsOtpSending
                        ? (lang === "bn" ? "পাঠানো হচ্ছে..." : "Sending...")
                        : smsOtpCooldown > 0
                        ? `${lang === "bn" ? "পুনরায় পাঠান" : "Resend"} (${smsOtpCooldown}s)`
                        : (lang === "bn" ? "পুনরায় কোড পাঠান" : "Resend SMS")}
                    </span>
                  </button>
                </div>
              </form>
            )}

            {/* TAB 4: ONE-TIME BACKUP RECOVERY CODE */}
            {mfaMethod === "backup" && (
              <form className="space-y-4" onSubmit={handleVerifyBackupCode}>
                <div className="flex items-center gap-2.5 p-3.5 rounded-xl bg-amber-500/10 border border-amber-500/20 text-amber-900 dark:text-amber-200">
                  <KeyRound className="size-5 shrink-0 text-amber-600 dark:text-amber-400" />
                  <div className="text-xs leading-relaxed font-sans">
                    <strong className="block font-semibold">
                      {lang === "bn" ? "এককালীন ব্যাকআপ রিকভারি কোড" : "One-Time Backup Recovery Code"}
                    </strong>
                    <span className="text-muted-foreground">
                      {lang === "bn"
                        ? "আপনার সংরক্ষিত ৮-সংখ্যার যেকোনো একটি ব্যাকআপ কোড লিখুন (যেমন: 7K9B-2M4P)। প্রতিটি কোড কেবল একবারই ব্যবহারযোগ্য।"
                        : "Enter one of your saved 8-character backup codes (e.g. 7K9B-2M4P). Each code can only be used once."}
                    </span>
                  </div>
                </div>

                <div className="space-y-1.5">
                  <Label htmlFor="backupCode" className="text-xs font-semibold">
                    {lang === "bn" ? "৮-সংখ্যার ব্যাকআপ কোড" : "8-Character Backup Recovery Code"}
                  </Label>
                  <Input
                    id="backupCode"
                    type="text"
                    maxLength={10}
                    required
                    autoFocus
                    placeholder="XXXX-XXXX"
                    value={backupCode}
                    onChange={(e) => setBackupCode(e.target.value.toUpperCase())}
                    className="font-mono text-center tracking-widest text-lg font-bold h-12 rounded-xl uppercase"
                  />
                </div>

                <Button
                  type="submit"
                  disabled={mfaBusy || backupCode.trim().length < 8}
                  className="w-full h-11 text-xs sm:text-sm font-semibold rounded-xl shadow-xs cursor-pointer bg-amber-600 hover:bg-amber-700 text-white"
                >
                  {mfaBusy ? <Loader2 className="size-4 animate-spin mr-2" /> : <KeyRound className="size-4 mr-2" />}
                  {lang === "bn" ? "ব্যাকআপ কোড দিয়ে প্রবেশ করুন" : "Sign In with Backup Code"}
                </Button>

                <div className="pt-1 text-center">
                  <button
                    type="button"
                    onClick={() => setMfaMethod("authenticator")}
                    className="text-xs text-muted-foreground hover:text-foreground cursor-pointer"
                  >
                    ← {lang === "bn" ? "Google Authenticator অ্যাপে ফিরে যান" : "Back to Authenticator App"}
                  </button>
                </div>
              </form>
            )}

            <button
              type="button"
              onClick={() => {
                setShowMfa(false);
                setMfaCode("");
                setEmailOtpCode("");
                void signOutFast();
              }}
              className="w-full text-center text-xs text-muted-foreground hover:text-foreground pt-2 cursor-pointer"
            >
              ← {lang === "bn" ? "লগইন পেজে ফিরে যান" : "Back to Sign In"}
            </button>
          </div>
        ) : (
          <>
            {/* ও-অথ (OAuth) অটো লগইন / সাইন-আপ বাটনসমূহ */}
            {mode !== "forgot" && (
              <div className="mt-6 space-y-3">
                {/* গুগল ওয়ান-ক্লিক বাটন */}
                <button
                  type="button"
                  disabled={busy || !!oauthBusy}
                  onClick={() => handleOAuthLogin("google")}
                  className="w-full h-11 rounded-xl border border-border bg-background hover:bg-muted/50 text-foreground font-semibold text-xs sm:text-sm flex items-center justify-center gap-3 transition-all duration-200 hover:scale-[1.01] active:scale-[0.99] shadow-xs cursor-pointer disabled:opacity-50"
                >
                  {oauthBusy === "google" ? (
                    <Loader2 className="size-4 animate-spin text-primary" />
                  ) : (
                    <GoogleIcon />
                  )}
                  <span>
                    {lang === "bn" ? "Google অ্যাকাউন্ট দিয়ে প্রবেশ করুন" : "Continue with Google"}
                  </span>
                </button>

                {/* বিভাজক দাগ */}
                <div className="relative my-5 flex items-center justify-center">
                  <div className="w-full border-t border-border" />
                  <span className="absolute bg-card px-3 text-[11px] font-medium text-muted-foreground uppercase tracking-wider">
                    {lang === "bn" ? "অথবা ইমেইল দিয়ে" : "Or with email"}
                  </span>
                </div>
              </div>
            )}

            {sent ? (
              <p className="mt-6 rounded-xl border border-primary/30 bg-primary/5 p-4 text-xs leading-relaxed text-foreground">
                {t("email")}: <strong className="text-primary">{email}</strong> — আপনার ইমেইলে একটি কনফার্মেশন লিংক পাঠানো হয়েছে। অনুগ্রহ করে লিংকটি ক্লিক করে সক্রিয় করুন।
              </p>
        ) : resetSent ? (
          <p className="mt-6 rounded-xl border border-primary/30 bg-primary/5 p-4 text-xs leading-relaxed text-foreground">
            {t("resetSent")}
          </p>
        ) : (
          <form className="space-y-4" onSubmit={submit}>
            <div className="space-y-1.5">
              <Label htmlFor="email" className="text-xs">{t("email")}</Label>
              <Input
                id="email"
                type="email"
                required
                maxLength={255}
                placeholder="name@example.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="h-10 text-xs rounded-xl"
              />
            </div>

            {mode !== "forgot" && (
              <div className="space-y-1.5">
                <Label htmlFor="password" className="text-xs">{t("password")}</Label>
                <Input
                  id="password"
                  type="password"
                  required
                  minLength={6}
                  maxLength={72}
                  placeholder="••••••••"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="h-10 text-xs rounded-xl"
                />
              </div>
            )}

            {/* গণিত সিকিউরিটি ক্যাপচা (Math Security Logic: একক সংখ্যা যোগ, বিয়োগ, গুণ, ভাগ) */}
            <div className="space-y-1.5 rounded-xl border border-border/70 bg-muted/20 p-3">
              <div className="flex items-center justify-between text-xs">
                <Label htmlFor="captcha" className="font-semibold text-foreground flex items-center gap-1.5">
                  <ShieldCheck className="size-3.5 text-primary" />
                  <span>{lang === "bn" ? "নিরাপত্তা প্রশ্ন (Human Verification)" : "Security Question (Verification)"}</span>
                </Label>
                <button
                  type="button"
                  onClick={refreshCaptcha}
                  className="text-muted-foreground hover:text-primary transition-colors p-1 cursor-pointer flex items-center gap-1 text-[11px]"
                  title={lang === "bn" ? "নতুন প্রশ্ন আনুন" : "Generate new question"}
                >
                  <RefreshCw className="size-3" />
                  <span>{lang === "bn" ? "নতুন প্রশ্ন" : "Reload"}</span>
                </button>
              </div>

              <div className="flex items-center gap-3 pt-1">
                <div className="flex items-center justify-center rounded-lg bg-card border border-border px-3.5 py-1.5 font-mono text-sm font-bold text-foreground select-none shadow-xs tracking-wider">
                  {`${captcha.num1} ${captcha.operator} ${captcha.num2} = ?`}
                </div>
                <Input
                  id="captcha"
                  type="text"
                  inputMode="numeric"
                  required
                  maxLength={2}
                  placeholder={lang === "bn" ? "উত্তর লিখুন (যেমন: 5)" : "Enter answer (e.g. 5)"}
                  value={captchaInput}
                  onChange={(e) => setCaptchaInput(e.target.value)}
                  className="h-9 text-xs rounded-lg flex-1 font-mono"
                />
              </div>
            </div>

            <Button
              type="submit"
              className="w-full h-10 rounded-xl bg-primary hover:bg-primary/90 text-primary-foreground font-semibold text-xs cursor-pointer shadow-sm transition-all"
              disabled={busy || !!oauthBusy}
            >
              {busy ? (
                <Loader2 className="size-4 animate-spin mr-2" />
              ) : null}
              {mode === "in" ? t("signIn") : mode === "up" ? t("createAccount") : t("sendResetLink")}
            </Button>
          </form>
        )}

        {mode === "in" && !resetSent && (
          <button
            type="button"
            className="mt-4 w-full text-xs text-muted-foreground hover:text-primary hover:underline cursor-pointer text-center"
            onClick={() => {
              setSent(false);
              setResetSent(false);
              setMode("forgot");
            }}
          >
            {t("forgotPassword")}
          </button>
        )}

        <button
          type="button"
          className="mt-3 w-full text-xs font-semibold text-primary hover:underline cursor-pointer text-center"
          onClick={() => {
            setSent(false);
            setResetSent(false);
            setMode((m) => (m === "in" ? "up" : "in"));
          }}
        >
          {mode === "in" ? t("noAccount") : mode === "up" ? t("haveAccount") : t("backToSignIn")}
        </button>
      </>
    )}

    <div className="mt-6 pt-4 border-t border-border/50 text-center">
          <Link to="/" className="text-xs text-muted-foreground hover:text-primary transition-colors">
            ← {t("home")}
          </Link>
        </div>
      </div>
    </div>
  );
}
