# ProGuard rules for Quran Explorer
-keep class com.notabene.quranexplorer.** { *; }
-keepclassmembers class * {
    @android.webkit.JavascriptInterface <methods>;
}

-keep class androidx.webkit.** { *; }
-dontwarn androidx.webkit.**
