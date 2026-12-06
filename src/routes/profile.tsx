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
  Check,
  Loader2,
  Sliders,
  Trash2,
  ExternalLink,
  RotateCcw,
  Languages,
  Sun,
  Moon,
  Minus,
  Plus,
} from "lucide-react";
import { toast } from "sonner";

import { useSession, useIsAdmin, signOutFast } from "@/lib/auth";
import { useBookmarks, type BookmarkTarget } from "@/lib/bookmarks";
import {
  usePrefs,
  type AudioPlaybackMode,
  type DisplayLayers,
} from "@/lib/prefs";
import { type WordByWordMode } from "@/lib/wordMeaningHelper";
import { formatNumberBn } from "@/lib/visitorTracker";
import { Button } from "@/components/ui/button";
import { PageHeroBackground } from "@/components/PageHeroBackground";

const PROFILE_DISPLAY_LAYERS: { key: keyof DisplayLayers; bn: string; en: string }[] = [
  { key: "showArabic", bn: "আরবি পাঠ", en: "Arabic Text" },
  { key: "showWordByWord", bn: "শব্দে শব্দে অর্থ", en: "Word by Word" },
  { key: "showTransliteration", bn: "উচ্চারণ নির্দেশিকা", en: "Transliteration" },
  { key: "showModernBn", bn: "কুরআন অন্বেষা (বাং)", en: "Modern (BN)" },
  { key: "showModernEn", bn: "কুরআন অন্বেষা (En)", en: "Modern (EN)" },
  { key: "showScientificBn", bn: "বিজ্ঞানভিত্তিক (বাং)", en: "Scientific (BN)" },
  { key: "showConventionalBn", bn: "আক্ষরিক বাংলা", en: "Literal (BN)" },
  { key: "showLexicon", bn: "অভিধান ও শব্দকোষ", en: "Lexicon" },
  { key: "showMetaData", bn: "আয়াত মেটাডাটা", en: "Ayah Metadata" },
];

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
  const {
    prefs,
    lang,
    themeMode,
    setThemeMode,
    updatePref,
    isLayerAllowed,
    cloudPrefStatus,
    lastCloudSavedAt,
    saveUserPrefsToCloud,
    resetUserPrefs,
  } = usePrefs();
  const { user, loading } = useSession();
  const { isAdmin } = useIsAdmin();
  const { bookmarks, removeBookmark } = useBookmarks();
  const queryClient = useQueryClient();
  const navigate = useNavigate();

  const handleSaveAccountSettings = async () => {
    const ok = await saveUserPrefsToCloud();
    if (ok) {
      toast.success(
        lang === "bn"
          ? "আপনার প্রোফাইল সেটিংস আলাদাভাবে অ্যাকাউন্টে সংরক্ষিত হয়েছে!"
          : "Your personal settings have been saved to your account!"
      );
    } else {
      toast.error(
        lang === "bn"
          ? "অ্যাকাউন্টে সেটিংস সেভ করতে সমস্যা হয়েছে।"
          : "Failed to save settings to your account."
      );
    }
  };

  const handleResetAccountSettings = async () => {
    const ok = await resetUserPrefs();
    if (ok) {
      toast.success(
        lang === "bn"
          ? "আপনার অ্যাকাউন্ট সেটিংস ডিফল্ট অবস্থায় রিসেট হয়েছে।"
          : "Account settings reset to defaults."
      );
    }
  };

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
    user.user_metadata?.["display_name"] ||
    user.user_metadata?.["name"] ||
    (user.email ? user.email.split("@")[0] : lang === "bn" ? "পাঠক" : "Reader");
  const avatarInitial = (displayName?.[0] || user.email?.[0] || "U").toUpperCase();
  const avatarUrl =
    typeof user.user_metadata?.["avatar_url"] === "string" ? user.user_metadata["avatar_url"] : null;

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
                <span
                  data-testid="profile-cloud-sync-badge"
                  className={`inline-flex items-center gap-1 rounded-full border px-2.5 py-0.5 text-[11px] font-semibold ${
                    cloudPrefStatus === "saved"
                      ? "border-emerald-500/30 bg-emerald-500/10 text-emerald-700 dark:text-emerald-300"
                      : cloudPrefStatus === "saving" || cloudPrefStatus === "loading"
                      ? "border-amber-500/30 bg-amber-500/10 text-amber-700 dark:text-amber-300"
                      : "border-border bg-secondary/70 text-muted-foreground"
                  }`}
                >
                  {cloudPrefStatus === "saving" || cloudPrefStatus === "loading" ? (
                    <>
                      <Loader2 className="size-3 animate-spin" />
                      <span>{lang === "bn" ? "সিঙ্ক হচ্ছে..." : "Syncing..."}</span>
                    </>
                  ) : (
                    <>
                      <Check className="size-3" />
                      <span>{lang === "bn" ? "অ্যাকাউন্টে সংরক্ষিত" : "Account Synced"}</span>
                    </>
                  )}
                </span>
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
        {/* আমার সংরক্ষিত সেটিংস (অ্যাকাউন্ট-ভিত্তিক আলাদা সেটিংস) */}
        <section
          aria-labelledby="profile-saved-settings-heading"
          className="rounded-2xl border border-border/80 bg-card p-4 sm:p-5 shadow-xs space-y-4"
        >
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-3 border-b border-border/60">
            <div className="space-y-0.5">
              <h2
                id="profile-saved-settings-heading"
                className="text-base sm:text-lg font-bold font-serif text-foreground flex items-center gap-2"
              >
                <Sliders className="size-4 text-primary" />
                <span>{lang === "bn" ? "আমার ব্যক্তিগত সেটিংস (অ্যাকাউন্টে সংরক্ষিত)" : "My Personal Account Settings"}</span>
              </h2>
              <p className="text-xs text-muted-foreground">
                {lang === "bn"
                  ? "আপনার পছন্দের ভাষা, ফন্ট সাইজ, শব্দার্থ মোড ও অনুবাদ লেয়ার আলাদাভাবে এই অ্যাকাউন্টে সংরক্ষিত থাকবে।"
                  : "Customize language, font sizes, word-by-word mode, and display layers saved separately to your account."}
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2 shrink-0">
              <Button
                type="button"
                size="sm"
                onClick={handleSaveAccountSettings}
                disabled={cloudPrefStatus === "saving"}
                data-testid="profile-save-settings-btn"
                className="h-8 gap-1.5 text-xs cursor-pointer"
              >
                {cloudPrefStatus === "saving" ? (
                  <Loader2 className="size-3.5 animate-spin" />
                ) : (
                  <Check className="size-3.5" />
                )}
                <span>{lang === "bn" ? "অ্যাকাউন্টে সেভ করুন" : "Save to Account"}</span>
              </Button>

              <Button
                type="button"
                size="sm"
                variant="outline"
                onClick={handleResetAccountSettings}
                className="h-8 gap-1 text-xs cursor-pointer"
                title={lang === "bn" ? "ডিফল্ট সেটিংসে ফিরুন" : "Reset to defaults"}
              >
                <RotateCcw className="size-3" />
                <span>{lang === "bn" ? "রিসেট" : "Reset"}</span>
              </Button>
            </div>
          </div>

          {/* ভাষা, থিম, ও ফন্ট সাইজ কন্ট্রোল */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div className="rounded-xl border border-border/60 bg-background/60 p-3 flex items-center justify-between gap-2">
              <div className="flex items-center gap-2 text-xs font-semibold text-foreground">
                <Languages className="size-4 text-primary" />
                <span>{lang === "bn" ? "অ্যাপের ভাষা" : "Interface Language"}</span>
              </div>
              <div className="inline-flex rounded-lg border border-border bg-secondary/60 p-0.5 text-[11px] font-semibold">
                {(["bn", "en"] as const).map((code) => (
                  <button
                    key={code}
                    type="button"
                    onClick={() => updatePref("lang", code)}
                    className={`px-2.5 py-1 rounded-md cursor-pointer transition-colors ${
                      lang === code
                        ? "bg-primary text-primary-foreground shadow-2xs"
                        : "text-muted-foreground hover:text-foreground"
                    }`}
                  >
                    {code === "bn" ? "বাংলা" : "English"}
                  </button>
                ))}
              </div>
            </div>

            <div className="rounded-xl border border-border/60 bg-background/60 p-3 flex items-center justify-between gap-2">
              <div className="flex items-center gap-2 text-xs font-semibold text-foreground">
                {themeMode === "dark" ? (
                  <Moon className="size-4 text-primary" />
                ) : (
                  <Sun className="size-4 text-primary" />
                )}
                <span>{lang === "bn" ? "থিম মোড" : "Theme Mode"}</span>
              </div>
              <div className="inline-flex rounded-lg border border-border bg-secondary/60 p-0.5 text-[11px] font-semibold">
                <button
                  type="button"
                  onClick={() => setThemeMode("sepia")}
                  className={`px-2.5 py-1 rounded-md cursor-pointer transition-colors ${
                    themeMode === "sepia"
                      ? "bg-[#0f5c4d] text-white shadow-2xs"
                      : "text-muted-foreground hover:text-foreground"
                  }`}
                >
                  {lang === "bn" ? "লাইট" : "Light"}
                </button>
                <button
                  type="button"
                  onClick={() => setThemeMode("dark")}
                  className={`px-2.5 py-1 rounded-md cursor-pointer transition-colors ${
                    themeMode === "dark"
                      ? "bg-primary text-primary-foreground shadow-2xs"
                      : "text-muted-foreground hover:text-foreground"
                  }`}
                >
                  {lang === "bn" ? "ডার্ক" : "Dark"}
                </button>
              </div>
            </div>

            <div className="rounded-xl border border-border/60 bg-background/60 p-3 flex items-center justify-between gap-2">
              <span className="text-xs font-semibold text-foreground">
                {lang === "bn" ? "আরবি ফন্ট সাইজ" : "Arabic Font Size"}
              </span>
              <div className="inline-flex items-center gap-1.5">
                <button
                  type="button"
                  aria-label="Decrease Arabic font size"
                  onClick={() => updatePref("arabicFontSize", Math.max(14, prefs.arabicFontSize - 2))}
                  className="size-7 rounded-lg border border-border bg-card hover:bg-secondary flex items-center justify-center cursor-pointer"
                >
                  <Minus className="size-3.5" />
                </button>
                <span className="min-w-11 text-center font-mono text-xs font-bold text-foreground">
                  {prefs.arabicFontSize}px
                </span>
                <button
                  type="button"
                  aria-label="Increase Arabic font size"
                  onClick={() => updatePref("arabicFontSize", Math.min(44, prefs.arabicFontSize + 2))}
                  className="size-7 rounded-lg border border-border bg-card hover:bg-secondary flex items-center justify-center cursor-pointer"
                >
                  <Plus className="size-3.5" />
                </button>
              </div>
            </div>

            <div className="rounded-xl border border-border/60 bg-background/60 p-3 flex items-center justify-between gap-2">
              <span className="text-xs font-semibold text-foreground">
                {lang === "bn" ? "অনুবাদ ফন্ট সাইজ" : "Translation Font Size"}
              </span>
              <div className="inline-flex items-center gap-1.5">
                <button
                  type="button"
                  aria-label="Decrease translation font size"
                  onClick={() => updatePref("translationFontSize", Math.max(10, prefs.translationFontSize - 1))}
                  className="size-7 rounded-lg border border-border bg-card hover:bg-secondary flex items-center justify-center cursor-pointer"
                >
                  <Minus className="size-3.5" />
                </button>
                <span className="min-w-11 text-center font-mono text-xs font-bold text-foreground">
                  {prefs.translationFontSize}px
                </span>
                <button
                  type="button"
                  aria-label="Increase translation font size"
                  onClick={() => updatePref("translationFontSize", Math.min(28, prefs.translationFontSize + 1))}
                  className="size-7 rounded-lg border border-border bg-card hover:bg-secondary flex items-center justify-center cursor-pointer"
                >
                  <Plus className="size-3.5" />
                </button>
              </div>
            </div>

            <div className="rounded-xl border border-border/60 bg-background/60 p-3 flex items-center justify-between gap-2">
              <label htmlFor="profile-wbw-mode" className="text-xs font-semibold text-foreground">
                {lang === "bn" ? "শব্দে শব্দে অর্থ মোড" : "Word-by-Word Mode"}
              </label>
              <select
                id="profile-wbw-mode"
                value={prefs.wordByWordMode || "conventional"}
                onChange={(e) => updatePref("wordByWordMode", e.target.value as WordByWordMode)}
                className="h-7 rounded-lg border border-border bg-card px-2 text-xs font-semibold text-foreground cursor-pointer"
              >
                <option value="conventional">{lang === "bn" ? "প্রচলিত" : "Conventional"}</option>
                <option value="modern">{lang === "bn" ? "কুরআন অন্বেষা" : "Qur'an Explorer"}</option>
                <option value="scientific">{lang === "bn" ? "বিজ্ঞানভিত্তিক" : "Scientific"}</option>
              </select>
            </div>

            <div className="rounded-xl border border-border/60 bg-background/60 p-3 flex items-center justify-between gap-2">
              <label htmlFor="profile-audio-mode" className="text-xs font-semibold text-foreground">
                {lang === "bn" ? "অডিও প্লেব্যাক মোড" : "Audio Playback Mode"}
              </label>
              <select
                id="profile-audio-mode"
                value={prefs.audioPlaybackMode || "arabic_only"}
                onChange={(e) => updatePref("audioPlaybackMode", e.target.value as AudioPlaybackMode)}
                className="h-7 rounded-lg border border-border bg-card px-2 text-xs font-semibold text-foreground cursor-pointer"
              >
                <option value="arabic_only">{lang === "bn" ? "শুধু আরবী" : "Arabic Only"}</option>
                <option value="arabic_and_translation">{lang === "bn" ? "আরবী + অনুবাদ" : "Arabic + Translation"}</option>
                <option value="translation_only">{lang === "bn" ? "অনুবাদ শুধু" : "Translation Only"}</option>
              </select>
            </div>
          </div>

          {/* ডিসপ্লে লেয়ার চেকবক্সসমূহ */}
          {(() => {
            const allowedProfileLayers = PROFILE_DISPLAY_LAYERS.filter((layer) =>
              isLayerAllowed(layer.key, isAdmin)
            );
            if (allowedProfileLayers.length === 0) return null;
            return (
              <div className="space-y-2 pt-1">
                <p className="text-[11px] font-bold uppercase tracking-wider text-muted-foreground">
                  {lang === "bn" ? "পছন্দের প্রদর্শন লেয়ারসমূহ" : "Preferred Display Layers"}
                </p>
                <div className="flex flex-wrap gap-1.5">
                  {allowedProfileLayers.map((layer) => {
                    const checked = Boolean(prefs[layer.key]);
                    return (
                      <label
                        key={layer.key}
                        className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-xs font-medium cursor-pointer select-none transition-all ${
                          checked
                            ? "border-[#0f5c4d]/35 bg-[#0f5c4d]/10 text-[#0f5c4d] dark:border-primary/40 dark:bg-primary/15 dark:text-foreground"
                            : "border-border bg-background/60 text-muted-foreground hover:text-foreground"
                        }`}
                      >
                        <input
                          type="checkbox"
                          checked={checked}
                          onChange={() => updatePref(layer.key, !prefs[layer.key])}
                          className="sr-only"
                        />
                        <span
                          aria-hidden="true"
                          className={`inline-flex size-3.5 items-center justify-center rounded-[4px] border ${
                            checked
                              ? "border-[#0f5c4d] bg-[#0f5c4d] text-white dark:border-primary dark:bg-primary dark:text-primary-foreground"
                              : "border-muted-foreground/50 bg-transparent"
                          }`}
                        >
                          {checked && <Check className="size-2.5 stroke-[3]" />}
                        </span>
                        <span>{lang === "bn" ? layer.bn : layer.en}</span>
                      </label>
                    );
                  })}
                </div>
              </div>
            );
          })()}

          <div className="flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-border/50 text-[11px] text-muted-foreground">
            <span>
              {lastCloudSavedAt
                ? lang === "bn"
                  ? `সর্বশেষ অ্যাকাউন্ট সিঙ্ক: ${new Date(lastCloudSavedAt).toLocaleString("bn-BD")}`
                  : `Last account sync: ${new Date(lastCloudSavedAt).toLocaleString("en-US")}`
                : lang === "bn"
                ? "যেকোনো পরিবর্তন স্বয়ংক্রিয়ভাবে অ্যাকাউন্টে সেভ হবে"
                : "Changes sync automatically to your account"}
            </span>
            <Link
              to="/settings"
              className="inline-flex items-center gap-1 font-semibold text-primary hover:underline"
            >
              <Settings className="size-3" />
              <span>{lang === "bn" ? "সকল বিস্তারিত সেটিংস (/settings)" : "All Detailed Settings"}</span>
            </Link>
          </div>
        </section>

        {/* আমার সংরক্ষিত বুকমার্কসমূহ */}
        <section
          aria-labelledby="profile-bookmarks-heading"
          className="rounded-2xl border border-border/80 bg-card p-4 sm:p-5 shadow-xs space-y-3.5"
        >
          <div className="flex flex-wrap items-center justify-between gap-2 pb-2.5 border-b border-border/60">
            <h2
              id="profile-bookmarks-heading"
              className="text-base sm:text-lg font-bold font-serif text-foreground flex items-center gap-2"
            >
              <Bookmark className="size-4 text-amber-600 dark:text-amber-400" />
              <span>{lang === "bn" ? "আমার বুকমার্কসমূহ" : "My Bookmarks"}</span>
              <span className="inline-flex items-center rounded-full bg-amber-500/12 text-amber-700 dark:text-amber-300 border border-amber-500/25 px-2 py-0.5 text-[11px] font-bold">
                {lang === "bn" ? `${formatNumberBn(bookmarks.length)}টি` : bookmarks.length}
              </span>
            </h2>
            <Link
              to="/bookmarks"
              className="inline-flex items-center gap-1 text-xs font-semibold text-primary hover:underline"
            >
              <span>{lang === "bn" ? "সব বুকমার্ক দেখুন" : "View All Bookmarks"}</span>
              <ExternalLink className="size-3" />
            </Link>
          </div>

          {bookmarks.length === 0 ? (
            <div className="rounded-xl border border-dashed border-border bg-background/50 p-6 text-center space-y-2.5">
              <Bookmark className="mx-auto size-8 text-muted-foreground/40" />
              <p className="text-xs sm:text-sm text-muted-foreground">
                {lang === "bn"
                  ? "আপনার অ্যাকাউন্টে এখনো কোনো সুরা, আয়াত বা আর্টিকেল বুকমার্ক করা হয়নি।"
                  : "No surahs, ayahs, or articles bookmarked in your account yet."}
              </p>
              <Button asChild size="sm" variant="outline">
                <Link to="/surah/$id" params={{ id: "1" }}>
                  {lang === "bn" ? "কুরআন পাঠ শুরু করুন" : "Start Reading Qur'an"}
                </Link>
              </Button>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              {bookmarks.slice(0, 8).map((b: BookmarkTarget, index: number) => {
                const isArticle = b.kind === "article";
                const isAyah = b.kind === "ayah";
                const badge = isArticle
                  ? lang === "bn"
                    ? "আর্টিকেল"
                    : "Article"
                  : isAyah
                  ? lang === "bn"
                    ? `আয়াত ${b.surah}:${b.ayah}`
                    : `Ayah ${b.surah}:${b.ayah}`
                  : lang === "bn"
                  ? `সুরা ${b.surah}`
                  : `Surah ${b.surah}`;

                return (
                  <div
                    key={`profile-bm-${b.kind}-${index}`}
                    className="group flex items-center justify-between gap-2 rounded-xl border border-border/70 bg-background/60 p-3 hover:border-primary/40 transition-colors"
                  >
                    {isArticle ? (
                      <Link
                        to="/articles/$slug"
                        params={{ slug: b.slug }}
                        className="min-w-0 flex-1 space-y-0.5"
                      >
                        <span className="inline-block text-[10px] font-semibold text-amber-700 dark:text-amber-300">
                          {badge}
                        </span>
                        <p className="text-xs sm:text-sm font-bold text-foreground truncate group-hover:text-primary">
                          {b.label}
                        </p>
                      </Link>
                    ) : (
                      <Link
                        to="/surah/$id"
                        params={{ id: String(b.surah) }}
                        {...(isAyah && b.ayah
                          ? { search: { ayah: Number(b.ayah) }, hash: `ayah-${b.ayah}` }
                          : { search: {} })}
                        className="min-w-0 flex-1 space-y-0.5"
                      >
                        <span className="inline-block text-[10px] font-semibold text-amber-700 dark:text-amber-300">
                          {badge}
                        </span>
                        <p className="text-xs sm:text-sm font-bold text-foreground truncate group-hover:text-primary">
                          {b.label}
                        </p>
                      </Link>
                    )}

                    <button
                      type="button"
                      onClick={() => removeBookmark(b)}
                      aria-label={lang === "bn" ? "বুকমার্ক সরান" : "Remove bookmark"}
                      title={lang === "bn" ? "বুকমার্ক সরান" : "Remove bookmark"}
                      className="p-1.5 rounded-lg text-muted-foreground hover:text-destructive hover:bg-destructive/10 transition-colors cursor-pointer shrink-0"
                    >
                      <Trash2 className="size-3.5" />
                    </button>
                  </div>
                );
              })}
            </div>
          )}
        </section>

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
