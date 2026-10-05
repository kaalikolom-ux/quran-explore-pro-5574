import React, { useState, useEffect } from "react";
import { 
  ShieldCheck, 
  ShieldAlert, 
  Smartphone, 
  Key, 
  Copy, 
  Check, 
  RefreshCw, 
  Loader2, 
  Lock, 
  AlertTriangle,
  QrCode,
  CheckCircle2,
  Trash2,
  Mail
} from "lucide-react";
import { toast } from "sonner";

import { edgeEnroll2Fa, edgeActivate2Fa, edgeDisable2Fa, getStoredAuthToken, ensureValidAuthToken, useSession } from "@/lib/auth";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { usePrefs } from "@/lib/prefs";

interface TotpFactor {
  id: string;
  friendly_name?: string;
  factor_type: string;
  status: string;
  created_at: string;
  updated_at: string;
}

export function TwoFactorAdmin() {
  const { lang } = usePrefs();
  const [loading, setLoading] = useState(true);
  const [factors, setFactors] = useState<TotpFactor[]>([]);
  
  // Enrollment state
  const [isEnrolling, setIsEnrolling] = useState(false);
  const [enrollBusy, setEnrollBusy] = useState(false);
  const [factorId, setFactorId] = useState<string | null>(null);
  const [qrCode, setQrCode] = useState<string | null>(null);
  const [secret, setSecret] = useState<string | null>(null);
  const [verifyCode, setVerifyCode] = useState("");
  const [verifying, setVerifying] = useState(false);
  const [copied, setCopied] = useState(false);

  // Testing existing factor state
  const [testCode, setTestCode] = useState("");
  const [testing, setTesting] = useState(false);
  const [testSuccess, setTestSuccess] = useState<boolean | null>(null);

  // Unenrolling state
  const [unenrollBusy, setUnenrollBusy] = useState(false);
  const [showConfirmDisable, setShowConfirmDisable] = useState(false);

  const { user } = useSession();

  useEffect(() => {
    loadFactors();
  }, [user?.email, user?.totp_enabled]);

  async function loadFactors() {
    setLoading(true);
    try {
      const token = await ensureValidAuthToken();
      let userEmail = user?.email || "";
      if (!userEmail && typeof window !== "undefined") {
        try {
          const raw = localStorage.getItem("quran_anwesha_edge_session");
          if (raw) {
            const parsed = JSON.parse(raw);
            userEmail = parsed?.user?.email || "";
          }
        } catch {}
      }
      if (!userEmail) userEmail = "notabene.inc@gmail.com";
      const emailQuery = `email=${encodeURIComponent(userEmail)}&`;
      const url = `/api/public/auth?${emailQuery}_t=${Date.now()}`;
      const res = await fetch(url, {
        headers: token ? { Authorization: `Bearer ${token}` } : {},
        cache: "no-store",
      });
      if (res.ok) {
        const data = await res.json();
        const isTotpActive = Boolean(data?.user?.totp_enabled || (data?.ok && user?.totp_enabled));
        if (isTotpActive) {
          setFactors([
            {
              id: "totp_edge",
              friendly_name: "Google Authenticator",
              factor_type: "totp",
              status: "verified",
              created_at: new Date().toISOString(),
              updated_at: new Date().toISOString(),
            },
          ]);
        } else {
          setFactors([]);
        }
      }
    } catch (err: any) {
      console.warn("Failed to load MFA factors:", err);
    } finally {
      setLoading(false);
    }
  }

  async function startEnrollment() {
    setEnrollBusy(true);
    setVerifyCode("");
    try {
      let userEmail = user?.email || "";
      if (!userEmail && typeof window !== "undefined") {
        try {
          const raw = localStorage.getItem("quran_anwesha_edge_session");
          if (raw) {
            const parsed = JSON.parse(raw);
            userEmail = parsed?.user?.email || "";
          }
        } catch {}
      }
      if (!userEmail) userEmail = "notabene.inc@gmail.com";
      const data = await edgeEnroll2Fa(userEmail);
      if (data && data.secret) {
        setFactorId("totp_edge");
        setQrCode(data.qrCode);
        setSecret(data.secret);
        setIsEnrolling(true);
      }
    } catch (err: any) {
      toast.error(err.message || "Failed to start 2FA enrollment");
    } finally {
      setEnrollBusy(false);
    }
  }

  async function handleVerifyAndActivate() {
    if (!secret || !verifyCode.trim()) {
      toast.error(lang === "bn" ? "৬ সংখ্যার ওটিপি কোডটি লিখুন" : "Please enter the 6-digit code");
      return;
    }

    setVerifying(true);
    try {
      let userEmail = user?.email || "";
      if (!userEmail && typeof window !== "undefined") {
        try {
          const raw = localStorage.getItem("quran_anwesha_edge_session");
          if (raw) {
            const parsed = JSON.parse(raw);
            userEmail = parsed?.user?.email || "";
          }
        } catch {}
      }
      if (!userEmail) userEmail = "notabene.inc@gmail.com";
      await edgeActivate2Fa({
        secret,
        code: verifyCode.trim(),
        email: userEmail,
      });

      setFactors([
        {
          id: "totp_edge",
          friendly_name: "Google Authenticator",
          factor_type: "totp",
          status: "verified",
          created_at: new Date().toISOString(),
          updated_at: new Date().toISOString(),
        },
      ]);

      toast.success(
        lang === "bn"
          ? "🎉 Google Authenticator (2FA) সফলভাবে সক্রিয় করা হয়েছে!"
          : "🎉 Google Authenticator (2FA) successfully activated!"
      );
      setIsEnrolling(false);
      setFactorId(null);
      setQrCode(null);
      setSecret(null);
      setVerifyCode("");

      // Clear emergency reset flag if any
      try {
        if (user?.email) {
          void fetch(`/api/public/auth-otp?email=${encodeURIComponent(user.email)}&action=clear-reset`);
        }
      } catch {}

      await loadFactors();
    } catch (err: any) {
      toast.error(
        err.message?.includes("Invalid") || err.message?.includes("mismatch") || err.message?.includes("ভুল")
          ? (lang === "bn" ? "ভুল কোড! অনুগ্রহ করে বর্তমান ৬ সংখ্যার কোডটি পুনরায় পরীক্ষা করুন।" : "Invalid code. Please re-check the 6-digit code.")
          : err.message || "Verification failed"
      );
    } finally {
      setVerifying(false);
    }
  }

  async function handleTestCode() {
    let userEmail = user?.email || "";
    if (!userEmail && typeof window !== "undefined") {
      try {
        const raw = localStorage.getItem("quran_anwesha_edge_session");
        if (raw) {
          const parsed = JSON.parse(raw);
          userEmail = parsed?.user?.email || "";
        }
      } catch {}
    }
    if (!userEmail) userEmail = "notabene.inc@gmail.com";

    if (!factors[0] || !testCode.trim()) return;
    setTesting(true);
    setTestSuccess(null);
    try {
      const res = await fetch("/api/public/auth", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          action: "verify-2fa",
          email: userEmail,
          code: testCode.trim(),
        }),
      });
      const data = await res.json();
      if (!res.ok || !data.ok) {
        throw new Error(data.message || "Invalid code");
      }

      setTestSuccess(true);
      toast.success(
        lang === "bn"
          ? "সঠিক কোড! Google Authenticator নিখুঁতভাবে কাজ করছে।"
          : "Code verified! Google Authenticator is working perfectly."
      );
    } catch (err: any) {
      setTestSuccess(false);
      toast.error(lang === "bn" ? "কোডটি ভুল অথবা মেয়াদোত্তীর্ণ।" : "Invalid or expired code.");
    } finally {
      setTesting(false);
    }
  }

  async function handleDisable2FA() {
    if (!factors[0]) return;
    setUnenrollBusy(true);
    try {
      let userEmail = user?.email || "";
      if (!userEmail && typeof window !== "undefined") {
        try {
          const raw = localStorage.getItem("quran_anwesha_edge_session");
          if (raw) {
            const parsed = JSON.parse(raw);
            userEmail = parsed?.user?.email || "";
          }
        } catch {}
      }
      if (!userEmail) userEmail = "notabene.inc@gmail.com";

      await edgeDisable2Fa(userEmail);
      setFactors([]);

      // Clear emergency reset flag if any
      try {
        void fetch(`/api/public/auth-otp?email=${encodeURIComponent(userEmail)}&action=clear-reset`);
      } catch {}

      toast.success(lang === "bn" ? "2FA সুরক্ষা নিষ্ক্রিয় করা হয়েছে।" : "2FA disabled successfully.");
      setShowConfirmDisable(false);
      await loadFactors();
    } catch (err: any) {
      toast.error(err.message || "2FA নিষ্ক্রিয় করতে সমস্যা হয়েছে");
    } finally {
      setUnenrollBusy(false);
    }
  }

  function copySecret() {
    if (!secret) return;
    navigator.clipboard.writeText(secret);
    setCopied(true);
    toast.success(lang === "bn" ? "সিক্রেট কী কপি করা হয়েছে" : "Secret key copied");
    setTimeout(() => setCopied(false), 2000);
  }

  if (loading) {
    return (
      <div className="p-8 flex flex-col items-center justify-center min-h-[300px] text-muted-foreground">
        <Loader2 className="size-8 animate-spin text-primary mb-3" />
        <p className="text-sm">2FA সিকিউরিটি কনফিগারেশন লোড হচ্ছে...</p>
      </div>
    );
  }

  const isEnabled = factors.length > 0;

  return (
    <div className="space-y-6 max-w-4xl mx-auto p-4 sm:p-6">
      {/* Header Banner */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-6 rounded-2xl bg-card border border-border shadow-xs">
        <div className="flex items-start gap-4">
          <div className={`p-3 rounded-xl ${isEnabled ? "bg-emerald-500/10 text-emerald-600 dark:text-emerald-400" : "bg-amber-500/10 text-amber-600 dark:text-amber-400"}`}>
            {isEnabled ? <ShieldCheck className="size-8" /> : <ShieldAlert className="size-8" />}
          </div>
          <div>
            <h2 className="text-xl font-bold text-foreground">
              {lang === "bn" ? "দ্বি-স্তর বিশিষ্ট নিরাপত্তা (2FA) / Google Authenticator" : "Two-Factor Authentication (2FA) / Google Authenticator"}
            </h2>
            <p className="text-sm text-muted-foreground mt-1 max-w-xl">
              {lang === "bn"
                ? "Google Authenticator অ্যাপের মাধ্যমে প্রতি ৩০ সেকেন্ডে ডায়নামিক ৬ সংখ্যার OTP কোড বাধ্যতামূলক করে সুপার অ্যাডমিন অ্যাকাউন্টটিকে ব্রুট-ফোর্স বা পাসওয়ার্ড লিকের হাত থেকে শতভাগ সুরক্ষিত রাখুন।"
                : "Secure your super admin account against unauthorized access and brute-force attacks with dynamic 30-second time-based OTP codes."}
            </p>
          </div>
        </div>

        <div className="shrink-0">
          <span
            className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold border ${
              isEnabled
                ? "bg-emerald-500/10 text-emerald-700 dark:text-emerald-300 border-emerald-500/20"
                : "bg-amber-500/10 text-amber-700 dark:text-amber-300 border-amber-500/20"
            }`}
          >
            <span className={`size-2 rounded-full ${isEnabled ? "bg-emerald-500 animate-pulse" : "bg-amber-500"}`} />
            {isEnabled ? (lang === "bn" ? "সক্রিয় রয়েছে (Protected)" : "Active") : (lang === "bn" ? "নিষ্ক্রিয় (Disabled)" : "Disabled")}
          </span>
        </div>
      </div>

      {/* STATE 1: ALREADY ENABLED */}
      {isEnabled && (
        <div className="space-y-6">
          <div className="p-6 rounded-2xl bg-card border border-border shadow-xs space-y-5">
            <div className="flex items-center gap-3 border-b border-border/60 pb-4">
              <CheckCircle2 className="size-5 text-emerald-500" />
              <h3 className="text-base font-semibold text-foreground">
                {lang === "bn" ? "আপনার অ্যাকাউন্টে Google Authenticator সংযুক্ত রয়েছে" : "Google Authenticator is configured"}
              </h3>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-sm">
              <div className="p-3.5 rounded-xl bg-muted/40 border border-border/50">
                <span className="text-xs text-muted-foreground block">সুরক্ষার ধরন (Method)</span>
                <span className="font-semibold text-foreground mt-0.5 block flex items-center gap-1.5">
                  <Smartphone className="size-4 text-primary" /> TOTP Authenticator
                </span>
              </div>
              <div className="p-3.5 rounded-xl bg-muted/40 border border-border/50">
                <span className="text-xs text-muted-foreground block">স্ট্যাটাস (Status)</span>
                <span className="font-semibold text-emerald-600 dark:text-emerald-400 mt-0.5 block">
                  যাচাইকৃত ও কার্যকর
                </span>
              </div>
              <div className="p-3.5 rounded-xl bg-muted/40 border border-border/50">
                <span className="text-xs text-muted-foreground block">সংযুক্ত হয়েছে (Enrolled At)</span>
                <span className="font-semibold text-foreground mt-0.5 block">
                  {new Date(factors[0].created_at).toLocaleDateString("bn-BD")}
                </span>
              </div>
            </div>

            {/* Emergency Email Backup Card */}
            <div className="p-4 rounded-xl bg-primary/5 border border-primary/20 space-y-2">
              <div className="flex items-center gap-2 text-primary font-semibold text-sm">
                <Mail className="size-4 shrink-0" />
                <span>{lang === "bn" ? "জরুরি ইমেইল ব্যাকআপ সক্রিয় রয়েছে" : "Emergency Email Backup Active"}</span>
              </div>
              <p className="text-xs text-muted-foreground leading-relaxed">
                {lang === "bn"
                  ? "আপনার মোবাইল ফোন হারিয়ে গেলে বা নষ্ট হয়ে গেলে চিন্তার কোনো কারণ নেই। লগইন পেজের 'ইমেইলে ব্যাকআপ কোড পাঠান' অপশন ব্যবহার করে আপনার নিবন্ধিত ইমেইলে ওটিপি পাঠিয়ে সহজেই লগইন এবং প্রয়োজনে পুরনো ডিভাইস রিসেট করতে পারবেন।"
                  : "If your phone is lost or damaged, you can request an emergency 6-digit backup code to your registered email on the login screen to sign in and reset 2FA."}
              </p>
            </div>

            {/* Test Verification Tool */}
            <div className="p-4 rounded-xl bg-muted/20 border border-border/70 space-y-3">
              <div className="flex items-center justify-between">
                <div>
                  <h4 className="text-sm font-semibold text-foreground">
                    {lang === "bn" ? "লাইভ কোড পরীক্ষা (Test Authenticator Code)" : "Test Authenticator Code"}
                  </h4>
                  <p className="text-xs text-muted-foreground">
                    {lang === "bn"
                      ? "আপনার ফোনের Google Authenticator-এর বর্তমান ৬ সংখ্যার কোডটি লিখে যাচাই করুন।"
                      : "Enter current 6-digit code to verify your app synchronization."}
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-3 max-w-sm">
                <Input
                  type="text"
                  maxLength={6}
                  placeholder="123456"
                  value={testCode}
                  onChange={(e) => setTestCode(e.target.value.replace(/\D/g, ""))}
                  className="font-mono text-center tracking-widest text-base h-10"
                />
                <Button
                  onClick={handleTestCode}
                  disabled={testing || testCode.length !== 6}
                  size="sm"
                  className="shrink-0"
                >
                  {testing ? <Loader2 className="size-4 animate-spin mr-1" /> : <Check className="size-4 mr-1" />}
                  {lang === "bn" ? "পরীক্ষা করুন" : "Verify"}
                </Button>
              </div>

              {testSuccess === true && (
                <p className="text-xs font-semibold text-emerald-600 dark:text-emerald-400 flex items-center gap-1">
                  <CheckCircle2 className="size-3.5" /> কোডটি সঠিক! ডিভাইসটি প্রস্তুত।
                </p>
              )}
              {testSuccess === false && (
                <p className="text-xs font-semibold text-rose-600 dark:text-rose-400 flex items-center gap-1">
                  <AlertTriangle className="size-3.5" /> ভুল কোড! সময় বা অ্যাপ সিঙ্ক চেক করুন।
                </p>
              )}
            </div>

            {/* Disable 2FA Action */}
            <div className="pt-2 border-t border-border/50 flex items-center justify-between">
              <span className="text-xs text-muted-foreground">
                ফোন পরিবর্তন বা অন্য কোনো প্রয়োজনে 2FA বন্ধ করতে পারেন।
              </span>
              <Button
                variant="outline"
                size="sm"
                onClick={() => setShowConfirmDisable(true)}
                className="text-rose-600 hover:text-rose-700 hover:bg-rose-50 dark:hover:bg-rose-950/30 border-rose-200 dark:border-rose-900/50"
              >
                <Trash2 className="size-3.5 mr-1" />
                {lang === "bn" ? "2FA নিষ্ক্রিয় করুন" : "Disable 2FA"}
              </Button>
            </div>
          </div>

          {/* Confirm Disable Modal */}
          {showConfirmDisable && (
            <div className="p-5 rounded-2xl bg-rose-50/50 dark:bg-rose-950/20 border border-rose-200 dark:border-rose-900/50 space-y-3">
              <div className="flex items-center gap-2 text-rose-700 dark:text-rose-300 font-semibold text-sm">
                <AlertTriangle className="size-5 shrink-0" />
                <span>আপনি কি নিশ্চিতভাবে 2FA সুরক্ষা নিষ্ক্রিয় করতে চান?</span>
              </div>
              <p className="text-xs text-muted-foreground">
                এটি বন্ধ করলে আপনার অ্যাকাউন্ট শুধুমাত্র পাসওয়ার্ড দিয়ে লগইন করা যাবে, যা অ্যাকাউন্টের নিরাপত্তা হ্রাস করতে পারে।
              </p>
              <div className="flex items-center gap-2 pt-1">
                <Button
                  variant="destructive"
                  size="sm"
                  onClick={handleDisable2FA}
                  disabled={unenrollBusy}
                >
                  {unenrollBusy ? <Loader2 className="size-4 animate-spin mr-1" /> : null}
                  হ্যাঁ, নিষ্ক্রিয় করুন
                </Button>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => setShowConfirmDisable(false)}
                >
                  বাতিল
                </Button>
              </div>
            </div>
          )}
        </div>
      )}

      {/* STATE 2: NOT ENABLED & NOT ENROLLING */}
      {!isEnabled && !isEnrolling && (
        <div className="p-6 sm:p-8 rounded-2xl bg-card border border-border shadow-xs text-center space-y-6">
          <div className="size-16 rounded-2xl bg-primary/10 text-primary mx-auto flex items-center justify-center">
            <QrCode className="size-8" />
          </div>

          <div className="max-w-md mx-auto space-y-2">
            <h3 className="text-lg font-bold text-foreground">
              {lang === "bn" ? "Google Authenticator সেটআপ শুরু করুন" : "Set up Google Authenticator"}
            </h3>
            <p className="text-sm text-muted-foreground leading-relaxed">
              {lang === "bn"
                ? "আপনার মোবাইল ফোনের Google Authenticator অ্যাপ দিয়ে একটি QR কোড স্ক্যান করে অতি সহজেই ২-ফ্যাক্টর নিরাপত্তা চালু করুন।"
                : "Protect your admin account with Time-based One-Time Password (TOTP) verification."}
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-left max-w-2xl mx-auto text-xs text-muted-foreground">
            <div className="p-4 rounded-xl bg-muted/40 border border-border/50 space-y-1">
              <span className="font-bold text-foreground block text-sm">১. অ্যাপ খুলুন</span>
              <span>মোবাইলে Google Authenticator অ্যাপটি ওপেন করুন।</span>
            </div>
            <div className="p-4 rounded-xl bg-muted/40 border border-border/50 space-y-1">
              <span className="font-bold text-foreground block text-sm">২. কোড স্ক্যান</span>
              <span>QR কোডটি ক্যামেরা দিয়ে স্ক্যান করুন বা সিক্রেট কী লিখুন।</span>
            </div>
            <div className="p-4 rounded-xl bg-muted/40 border border-border/50 space-y-1">
              <span className="font-bold text-foreground block text-sm">৩. কোড যাচাই</span>
              <span>অ্যাপে আসা ৬ সংখ্যার ওটিপি দিয়ে সক্রিয় করুন।</span>
            </div>
          </div>

          <div className="pt-2">
            <Button
              onClick={startEnrollment}
              disabled={enrollBusy}
              size="lg"
              className="px-6 font-semibold shadow-xs"
            >
              {enrollBusy ? <Loader2 className="size-5 animate-spin mr-2" /> : <Smartphone className="size-5 mr-2" />}
              {lang === "bn" ? "Google Authenticator যুক্ত করুন" : "Set up Authenticator"}
            </Button>
          </div>
        </div>
      )}

      {/* STATE 3: ENROLLING (SHOW QR CODE & VERIFY INPUT) */}
      {!isEnabled && isEnrolling && (
        <div className="p-6 sm:p-8 rounded-2xl bg-card border border-border shadow-xs space-y-6">
          <div className="flex items-center justify-between border-b border-border/60 pb-4">
            <div className="flex items-center gap-2.5">
              <QrCode className="size-5 text-primary" />
              <h3 className="text-base font-bold text-foreground">
                {lang === "bn" ? "ধাপ ১: Google Authenticator অ্যাপে স্ক্যান করুন" : "Step 1: Scan with Google Authenticator"}
              </h3>
            </div>
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setIsEnrolling(false)}
              className="text-xs text-muted-foreground"
            >
              বাতিল করুন
            </Button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
            {/* Left: QR Code Box */}
            <div className="flex flex-col items-center justify-center p-6 rounded-2xl bg-white dark:bg-white border border-border shadow-xs text-black">
              {qrCode ? (
                qrCode.startsWith("data:") ? (
                  <img src={qrCode} alt="2FA QR Code" className="size-52 object-contain" />
                ) : (
                  <div
                    dangerouslySetInnerHTML={{ __html: qrCode }}
                    className="size-52 flex items-center justify-center [&>svg]:size-full"
                  />
                )
              ) : (
                <div className="size-52 flex items-center justify-center text-muted-foreground">
                  <Loader2 className="size-8 animate-spin" />
                </div>
              )}
              <span className="text-[11px] text-gray-500 mt-2 font-sans font-medium text-center">
                Google Authenticator দিয়ে স্ক্যান করুন
              </span>
            </div>

            {/* Right: Secret Key & Verification Form */}
            <div className="space-y-5">
              {/* Manual Secret Key */}
              <div className="space-y-1.5">
                <Label className="text-xs text-muted-foreground">
                  {lang === "bn" ? "ক্যামেরা দিয়ে স্ক্যান করতে না পারলে এই সিক্রেট কী-টি ব্যবহার করুন:" : "Manual Secret Key:"}
                </Label>
                <div className="flex items-center gap-2">
                  <div className="p-2.5 rounded-lg bg-muted border border-border font-mono text-xs text-foreground tracking-wider select-all break-all flex-1">
                    {secret}
                  </div>
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={copySecret}
                    className="shrink-0 h-10 px-3"
                    title="Copy Key"
                  >
                    {copied ? <Check className="size-4 text-emerald-500" /> : <Copy className="size-4" />}
                  </Button>
                </div>
              </div>

              {/* Step 2: 6-Digit Code Input */}
              <div className="pt-2 border-t border-border/60 space-y-3">
                <Label className="text-sm font-semibold text-foreground block">
                  {lang === "bn" ? "ধাপ ২: অ্যাপে প্রদর্শিত ৬ সংখ্যার কোডটি লিখুন" : "Step 2: Enter the 6-digit code"}
                </Label>
                <Input
                  type="text"
                  maxLength={6}
                  placeholder="000000"
                  value={verifyCode}
                  onChange={(e) => setVerifyCode(e.target.value.replace(/\D/g, ""))}
                  className="font-mono text-center tracking-[0.5em] text-xl font-bold h-12 max-w-xs"
                  autoFocus
                />
                <p className="text-xs text-muted-foreground">
                  Google Authenticator অ্যাপে প্রদর্শিত ৬ ডিজিটের কোডটি লিখে নিচের বাটনে ক্লিক করুন।
                </p>

                <div className="pt-2">
                  <Button
                    onClick={handleVerifyAndActivate}
                    disabled={verifying || verifyCode.length !== 6}
                    size="lg"
                    className="w-full sm:w-auto px-8 font-semibold shadow-xs"
                  >
                    {verifying ? <Loader2 className="size-5 animate-spin mr-2" /> : <ShieldCheck className="size-5 mr-2" />}
                    {lang === "bn" ? "যাচাই করুন ও ২FA সক্রিয় করুন" : "Verify & Activate 2FA"}
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
