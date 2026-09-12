# ProGuard rules for Quran Explorer
-keepclassmembers class * {
    @android.webkit.JavascriptInterface <methods>;
}

-keep class androidx.webkit.** { *; }
-dontwarn androidx.webkit.**
