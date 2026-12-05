import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { useQueryClient } from "@tanstack/react-query";
import {
  CircleUserRound,
  Mail,
  ShieldCheck,
  Bookmark,
  Settings,
  Download,
  LayoutGrid,
  LogIn,
  LogOut,
  BookOpen,
  Sparkles,
} from "lucide-react";
import { toast } from "sonner";

import { useSession, useIsAdmin, signOutFast } from "@/lib/auth";
import { useBookmarks } from "@/lib/bookmarks";
import { usePrefs } from "@/lib/prefs";
import { formatNumberBn } from "@/lib/visitorTracker";
import { Button } from "@/components/ui/button";
import { PageHeroBackground } from "@/components/PageHeroBackground";

export const Route = createFileRoute("/profile")({
  head: () => ({
    meta: [
      { title: "প্রোফাইল — কুরআন অন্বেষা | Quran Explorer" },
      { name: "robots", content: "noindex, nofollow" },
      {
        name: "description",
        content: "আপনার কুরআন অন্বেষা প্রোফাইল, বুকমার্ক, পঠন সেটিংস ও অ্যাকাউন্ট তথ্য।",
      },
    ],
  }),
  component: ProfilePage,
});

function ProfilePage() {
  const { lang } = usePrefs();
  const { user, loading } = useSession();
  const { isAdmin } = useIsAdmin();
  const { bookmarks } = useBookmarks();
  const queryClient = useQueryClient();
  const navigate = useNavigate();

  const handleLogout = async () => {
    await signOutFast(queryClient);
    toast.success(lang === "bn" ? "লগআউট সফল হয়েছে" : "Logged out successfully");
    navigate({ to: "/" });
  };

  if (loading) {
    return (
      <div className="min-h-[60vh] flex items-center justify-center">
        <div className="size-8 rounded-full border-2 border-primary border-t-transparent animate-spin" />
      </div>
    );
  }

  if (!user) {
    return (
      <div className="min-h-[70vh] flex items-center justify-center px-4 py-12">
        <div className="w-full max-w-md rounded-2xl border border-border/80 bg-card p-6 sm:p-8 text-center shadow-lg space-y-5">
          <div className="mx-auto size-16 rounded-full bg-primary/10 text-primary flex items-center justify-center border border-primary/20">
            <CircleUserRound className="size-9" />
          </div>
          <div className="space-y-1.5">
            <h1 className="text-xl font-bold font-serif text-foreground">
              {lang === "bn" ? "অ্যাকাউন্টে সাইন ইন করুন" : "Sign In to Your Profile"}
            </h1>
            <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
              {lang === "bn"
                ? "আপনার প্রোফাইল, বুকমার্ক ও ব্যক্তিগত সেটিংস দেখতে অনুগ্রহ করে লগইন করুন।"
                : "Sign in to view your profile details, saved bookmarks, and reading settings."}
            </p>
          </div>
          <Button asChild className="w-full gap-2">
            <Link to="/auth" search={{ redirect: "/profile" }}>
              <LogIn className="size-4" />
              <span>{lang === "bn" ? "লগইন / সাইন ইন করুন" : "Sign In"}</span>
            </Link>
          </Button>
        </div>
      </div>
    );
  }

  const displayName =
    user.user_metadata?.display_name ||
    user.user_metadata?.name ||
    (user.email ? user.email.split("@")[0] : lang === "bn" ? "পাঠক" : "Reader");
  const avatarInitial = (displayName?.[0] || user.email?.[0] || "U").toUpperCase();
  const avatarUrl =
    typeof user.user_metadata?.avatar_url === "string" ? user.user_metadata.avatar_url : null;

  return (
    <div className="min-h-screen bg-transparent text-foreground pb-16">
      <section className="relative overflow-hidden border-b border-border bg-[var(--gradient-hero)] pt-6 sm:pt-10 pb-8 sm:pb-12 contain-paint">
        <PageHeroBackground alt="প্রোফাইল — কুরআন অন্বেষা" fadeBottom />

        <div className="relative z-10 mx-auto max-w-3xl px-4">
          <div className="flex flex-col sm:flex-row sm:items-center gap-4 sm:gap-5">
            {avatarUrl ? (
              <img
                src={avatarUrl}
                alt={displayName}
                className="size-16 sm:size-20 rounded-2xl object-cover border-2 border-primary/35 shadow-sm shrink-0"
                referrerPolicy="no-referrer"
              />
            ) : (
              <div className="size-16 sm:size-20 rounded-2xl bg-gradient-to-br from-[#0f5c4d] to-[#0a463a] dark:from-[#b88e58] dark:to-[#8e5a07] text-white dark:text-[#0b0f13] flex items-center justify-center text-2xl sm:text-3xl font-bold shadow-sm shrink-0 select-none">
                {avatarInitial}
              </div>
            )}

            <div className="min-w-0 flex-1 space-y-1.5">
              <div className="flex flex-wrap items-center gap-2">
                <span className="inline-flex items-center gap-1 rounded-full border border-primary/25 bg-primary/10 px-2.5 py-0.5 text-[11px] font-semibold text-primary">
                  <CircleUserRound className="size-3" />
                  <span>
                    {isAdmin
                      ? lang === "bn"
                        ? "সুপার অ্যাডমিন"
                        : "Super Admin"
                      : lang === "bn"
                      ? "নিবন্ধিত সদস্য"
                      : "Member"}
                  </span>
                </span>
                {user.totp_enabled && (
                  <span className="inline-flex items-center gap-1 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-2.5 py-0.5 text-[11px] font-semibold text-emerald-700 dark:text-emerald-300">
                    <ShieldCheck className="size-3" />
                    <span>{lang === "bn" ? "২FA সক্রিয়" : "2FA Enabled"}</span>
                  </span>
                )}
              </div>

              <h1 className="text-2xl sm:text-3xl font-bold font-serif text-foreground truncate">
                {displayName}
              </h1>

              {user.email && (
                <p className="flex items-center gap-1.5 text-xs sm:text-sm text-muted-foreground truncate">
                  <Mail className="size-3.5 shrink-0 text-primary/80" />
                  <span className="truncate">{user.email}</span>
                </p>
              )}
            </div>
          </div>
        </div>
      </section>

      <div className="mx-auto max-w-3xl px-4 py-6 sm:py-8 space-y-6">
        {/* দ্রুত শর্টকাট গ্রিড */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
          <Link
            to="/bookmarks"
            className="group flex items-center gap-3.5 rounded-2xl border border-border/80 bg-card p-4 hover:border-primary/45 hover:bg-primary/[0.03] transition-colors shadow-2xs"
          >
            <div className="size-11 rounded-xl bg-amber-500/10 text-amber-600 dark:text-amber-400 flex items-center justify-center shrink-0">
              <Bookmark className="size-5" />
            </div>
            <div className="min-w-0 flex-1">
              <p className="text-sm font-bold text-foreground">
                {lang === "bn" ? "বুকমার্কসমূহ" : "Bookmarks"}
              </p>
              <p className="text-xs text-muted-foreground">
                {lang === "bn"
                  ? `${formatNumberBn(bookmarks.length)}টি সংরক্ষিত আইটেম`
                  : `${bookmarks.length} saved items`}
              </p>
            </div>
          </Link>

          <Link
            to="/settings"
            className="group flex items-center gap-3.5 rounded-2xl border border-border/80 bg-card p-4 hover:border-primary/45 hover:bg-primary/[0.03] transition-colors shadow-2xs"
          >
            <div className="size-11 rounded-xl bg-primary/10 text-primary flex items-center justify-center shrink-0">
              <Settings className="size-5" />
            </div>
            <div className="min-w-0 flex-1">
              <p className="text-sm font-bold text-foreground">
                {lang === "bn" ? "পঠন ও ডিসপ্লে সেটিংস" : "Reading & Display Settings"}
              </p>
              <p className="text-xs text-muted-foreground">
                {lang === "bn" ? "থিম, ফন্ট ও অনুবাদ লেয়ার" : "Theme, fonts & translation layers"}
              </p>
            </div>
          </Link>

          <Link
            to="/download"
            className="group flex items-center gap-3.5 rounded-2xl border border-border/80 bg-card p-4 hover:border-primary/45 hover:bg-primary/[0.03] transition-colors shadow-2xs"
          >
            <div className="size-11 rounded-xl bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 flex items-center justify-center shrink-0">
              <Download className="size-5" />
            </div>
            <div className="min-w-0 flex-1">
              <p className="text-sm font-bold text-foreground">
                {lang === "bn" ? "অফলাইন অ্যাপ ও ডাউনলোড" : "Offline App & Downloads"}
              </p>
              <p className="text-xs text-muted-foreground">
                {lang === "bn" ? "অ্যান্ড্রয়েড অ্যাপ ও অফলাইন প্যাক" : "Android APK & offline resources"}
              </p>
            </div>
          </Link>

          <Link
            to="/surah/$id"
            params={{ id: "1" }}
            className="group flex items-center gap-3.5 rounded-2xl border border-border/80 bg-card p-4 hover:border-primary/45 hover:bg-primary/[0.03] transition-colors shadow-2xs"
          >
            <div className="size-11 rounded-xl bg-blue-500/10 text-blue-600 dark:text-sky-300 flex items-center justify-center shrink-0">
              <BookOpen className="size-5" />
            </div>
            <div className="min-w-0 flex-1">
              <p className="text-sm font-bold text-foreground">
                {lang === "bn" ? "কুরআন পাঠ শুরু করুন" : "Read Al-Qur'an"}
              </p>
              <p className="text-xs text-muted-foreground">
                {lang === "bn" ? "শব্দে শব্দে উচ্চারণ ও রূট অনুসন্ধান" : "Word-by-word audio & root lookup"}
              </p>
            </div>
          </Link>

          {isAdmin && (
            <>
              <Link
                to="/admin"
                search={{ tab: "dashboard" } as any}
                className="group flex items-center gap-3.5 rounded-2xl border border-amber-500/30 bg-amber-500/[0.05] p-4 hover:border-amber-500/50 transition-colors shadow-2xs"
              >
                <div className="size-11 rounded-xl bg-amber-500/15 text-amber-600 dark:text-amber-300 flex items-center justify-center shrink-0">
                  <LayoutGrid className="size-5" />
                </div>
                <div className="min-w-0 flex-1">
                  <p className="text-sm font-bold text-foreground">
                    {lang === "bn" ? "অ্যাডমিন ড্যাশবোর্ড" : "Admin Dashboard"}
                  </p>
                  <p className="text-xs text-muted-foreground">
                    {lang === "bn" ? "আর্টিকেল, অনুবাদ ও সাইট নিয়ন্ত্রণ" : "Manage articles, content & site"}
                  </p>
                </div>
              </Link>

              <Link
                to="/admin"
                search={{ tab: "2fa-security" } as any}
                className="group flex items-center gap-3.5 rounded-2xl border border-border/80 bg-card p-4 hover:border-primary/45 transition-colors shadow-2xs"
              >
                <div className="size-11 rounded-xl bg-teal-500/10 text-teal-600 dark:text-teal-300 flex items-center justify-center shrink-0">
                  <Sparkles className="size-5" />
                </div>
                <div className="min-w-0 flex-1">
                  <p className="text-sm font-bold text-foreground">
                    {lang === "bn" ? "২-ফ্যাক্টর নিরাপত্তা" : "2FA Security Settings"}
                  </p>
                  <p className="text-xs text-muted-foreground">
                    {lang === "bn" ? "অ্যাকাউন্ট নিরাপত্তা ও ব্যাকআপ কোড" : "Authenticator & recovery codes"}
                  </p>
                </div>
              </Link>
            </>
          )}
        </div>

        {/* লগআউট কার্ড */}
        <div className="rounded-2xl border border-destructive/25 bg-card p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <p className="text-sm font-semibold text-foreground">
              {lang === "bn" ? "সেশন পরিচালনা" : "Session Management"}
            </p>
            <p className="text-xs text-muted-foreground">
              {lang === "bn"
                ? "নিরাপদে বর্তমান ডিভাইস থেকে লগআউট করতে নিচের বাটনে ক্লিক করুন।"
                : "Sign out safely from your account on this device."}
            </p>
          </div>
          <Button
            type="button"
            variant="outline"
            onClick={handleLogout}
            className="gap-2 border-destructive/40 text-destructive hover:bg-destructive hover:text-white cursor-pointer shrink-0"
          >
            <LogOut className="size-4" />
            <span>{lang === "bn" ? "লগআউট" : "Log out"}</span>
          </Button>
        </div>
      </div>
    </div>
  );
}
