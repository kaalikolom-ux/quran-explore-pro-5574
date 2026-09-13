package com.wooniche.quran;

import android.content.Intent;
import android.content.res.AssetManager;
import android.graphics.Color;
import android.net.Uri;
import android.os.Build;
import android.os.Bundle;
import android.util.Log;
import android.view.View;
import android.view.Window;
import android.webkit.ConsoleMessage;
import android.webkit.WebChromeClient;
import android.webkit.WebResourceRequest;
import android.webkit.WebResourceResponse;
import android.webkit.WebSettings;
import android.webkit.WebView;
import androidx.activity.OnBackPressedCallback;
import androidx.appcompat.app.AppCompatActivity;
import androidx.webkit.WebViewClientCompat;

import java.io.File;
import java.io.FileInputStream;
import java.io.IOException;
import java.io.InputStream;
import java.util.ArrayList;
import java.util.HashMap;
import java.util.List;
import java.util.Locale;
import java.util.Map;
import java.util.regex.Matcher;
import java.util.regex.Pattern;
import android.os.Environment;

public class MainActivity extends AppCompatActivity {
    private static final String TAG = "QuranExplorer";
    private static final String APP_HOST = "appassets.androidplatform.net";
    private static final String APP_URL = "https://" + APP_HOST + "/";

    private WebView webView;
    private AssetManager assetManager;

    @Override
    protected void onCreate(Bundle savedInstanceState) {
        super.onCreate(savedInstanceState);

        try {
            assetManager = getAssets();

            // System bar dark theme styling (#020817)
            Window window = getWindow();
            window.setStatusBarColor(Color.parseColor("#020817"));
            window.setNavigationBarColor(Color.parseColor("#020817"));
            if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.R) {
                window.setDecorFitsSystemWindows(true);
            }

            // Enable Chrome DevTools remote debugging
            WebView.setWebContentsDebuggingEnabled(true);

            // Initialize WebView
            webView = new WebView(this);
            webView.setBackgroundColor(Color.parseColor("#020817"));
            setContentView(webView);

            configureWebSettings();
            configureWebViewClients();
            configureBackNavigation();

            // Load offline application root ("/")
            webView.loadUrl(APP_URL);
        } catch (Throwable t) {
            Log.e(TAG, "Fatal error initializing MainActivity", t);
        }
    }

    private void configureWebSettings() {
        if (webView == null) return;
        WebSettings ws = webView.getSettings();
        ws.setJavaScriptEnabled(true);
        ws.setDomStorageEnabled(true);
        ws.setDatabaseEnabled(true);
        ws.setAllowFileAccess(true);
        ws.setAllowContentAccess(true);
        ws.setMediaPlaybackRequiresUserGesture(false);
        ws.setCacheMode(WebSettings.LOAD_DEFAULT);
        ws.setMixedContentMode(WebSettings.MIXED_CONTENT_ALWAYS_ALLOW);
        ws.setJavaScriptCanOpenWindowsAutomatically(true);

        // Performance & smoothness
        webView.setLayerType(View.LAYER_TYPE_HARDWARE, null);

        // Auto-download full surah MP3 to Download/quran folder
        webView.setDownloadListener((url, userAgent, contentDisposition, mimetype, contentLength) -> {
            try {
                android.app.DownloadManager.Request request = new android.app.DownloadManager.Request(Uri.parse(url));
                request.setMimeType(mimetype != null ? mimetype : "audio/mpeg");
                String cookies = android.webkit.CookieManager.getInstance().getCookie(url);
                if (cookies != null) request.addRequestHeader("cookie", cookies);
                if (userAgent != null) request.addRequestHeader("User-Agent", userAgent);
                request.setDescription("Quran Explorer Offline MP3");

                String filename = android.webkit.URLUtil.guessFileName(url, contentDisposition, mimetype);
                request.setTitle(filename);
                request.setNotificationVisibility(android.app.DownloadManager.Request.VISIBILITY_VISIBLE_NOTIFY_COMPLETED);

                File quranDir = new File(Environment.getExternalStoragePublicDirectory(Environment.DIRECTORY_DOWNLOADS), "quran");
                if (!quranDir.exists()) {
                    quranDir.mkdirs();
                }
                request.setDestinationInExternalPublicDir(Environment.DIRECTORY_DOWNLOADS, "quran/" + filename);

                android.app.DownloadManager dm = (android.app.DownloadManager) getSystemService(DOWNLOAD_SERVICE);
                if (dm != null) {
                    dm.enqueue(request);
                    android.widget.Toast.makeText(getApplicationContext(), "MP3 ডাউনলোড শুরু হয়েছে (Download/quran ফোল্ডারে সংরক্ষিত হবে)", android.widget.Toast.LENGTH_LONG).show();
                }
            } catch (Exception e) {
                Log.e(TAG, "DownloadListener error", e);
            }
        });
    }

    private void configureWebViewClients() {
        if (webView == null) return;

        webView.setWebChromeClient(new WebChromeClient() {
            @Override
            public boolean onConsoleMessage(ConsoleMessage consoleMessage) {
                if (consoleMessage != null) {
                    Log.d(TAG + "JS", consoleMessage.message() + " [" + consoleMessage.sourceId() + ":" + consoleMessage.lineNumber() + "]");
                }
                return true;
            }
        });

        webView.setWebViewClient(new WebViewClientCompat() {
            @Override
            public WebResourceResponse shouldInterceptRequest(WebView view, WebResourceRequest request) {
                if (request == null || request.getUrl() == null) {
                    return null;
                }

                try {
                    Uri url = request.getUrl();
                    String host = url.getHost();

                    if (APP_HOST.equalsIgnoreCase(host)) {
                        WebResourceResponse assetResp = handleAppAsset(url);
                        if (assetResp != null) {
                            return assetResp;
                        }
                    }

                    // Intercept Quran MP3 audio requests and stream directly from device storage (Download, quran, etc.)
                    WebResourceResponse localAudio = handleLocalQuranAudio(url);
                    if (localAudio != null) {
                        return localAudio;
                    }

                    return super.shouldInterceptRequest(view, request);
                } catch (Throwable t) {
                    Log.e(TAG, "Error intercepting request: " + request.getUrl(), t);
                    return null;
                }
            }

            @Override
            public boolean shouldOverrideUrlLoading(WebView view, WebResourceRequest request) {
                if (request == null || request.getUrl() == null) return false;

                Uri url = request.getUrl();
                String host = url.getHost();

                // Keep local app navigation inside the WebView
                if (APP_HOST.equalsIgnoreCase(host)) {
                    return false;
                }

                // Open external links in system browser
                try {
                    Intent intent = new Intent(Intent.ACTION_VIEW, url);
                    startActivity(intent);
                    return true;
                } catch (Exception e) {
                    return false;
                }
            }
        });
    }

    /**
     * Resolves and serves assets directly from the APK's assets folder with strict MIME types and CORS headers.
     * Supports SPA route fallback to index.html.
     */
    private WebResourceResponse handleAppAsset(Uri uri) {
        String path = uri.getPath();
        if (path == null || path.isEmpty() || path.equals("/") || path.equals("/index.html")) {
            path = "index.html";
        }

        if (path.startsWith("/")) {
            path = path.substring(1);
        }

        // 1. Try opening exact asset path
        InputStream is = null;
        String assetPath = path;
        try {
            is = assetManager.open(assetPath);
        } catch (IOException ignored) {
            // 2. SPA client-side route fallback: if no file extension (e.g. surah/1, lexicon, settings, bookmarks)
            if (!assetPath.contains(".")) {
                try {
                    is = assetManager.open("index.html");
                    assetPath = "index.html";
                } catch (IOException e) {
                    Log.e(TAG, "Failed to open index.html SPA fallback", e);
                }
            }
        }

        if (is == null) {
            // Online Fallback: If device is online and asset was missing or dynamically split, stream from remote host
            try {
                java.net.URL onlineUrl = new java.net.URL("https://wooniche.com/" + path);
                java.net.HttpURLConnection conn = (java.net.HttpURLConnection) onlineUrl.openConnection();
                conn.setConnectTimeout(5000);
                conn.setReadTimeout(10000);
                conn.setRequestProperty("User-Agent", "QuranExplorerApp/3.0.6");
                int respCode = conn.getResponseCode();
                if (respCode >= 200 && respCode < 300) {
                    is = conn.getInputStream();
                    Log.i(TAG, "Serving asset via online network fallback: " + path);
                }
            } catch (Throwable netErr) {
                Log.w(TAG, "Online fallback unavailable for: " + path);
            }
        }

        if (is == null) {
            Log.w(TAG, "Asset not found: " + path);
            return null;
        }

        String mime = getMimeType(assetPath);
        Map<String, String> headers = new HashMap<>();
        headers.put("Access-Control-Allow-Origin", "*");
        headers.put("Access-Control-Allow-Methods", "GET, HEAD, OPTIONS");

        // Use null encoding for binary resources (fonts, images), UTF-8 for text
        String encoding = isBinaryType(mime) ? null : "UTF-8";

        return new WebResourceResponse(mime, encoding, 200, "OK", headers, is);
    }

    /**
     * Automatically intercepts requests for Quran MP3 recitations and checks if matching files
     * are stored on the device (Download, Download/quran, /sdcard/quran, or app private storage).
     */
    private WebResourceResponse handleLocalQuranAudio(Uri uri) {
        String urlStr = uri.toString();
        String path = uri.getPath();
        if (path == null) return null;

        boolean isAudioTarget = urlStr.contains("mp3quran.net") || path.endsWith(".mp3") || path.contains("/quran/audio/");
        if (!isAudioTarget) return null;

        String surahNum = null;
        Pattern pattern = Pattern.compile("(?:^|[^0-9])([0-9]{1,3})\\.mp3", Pattern.CASE_INSENSITIVE);
        Matcher matcher = pattern.matcher(path);
        if (matcher.find()) {
            int num = Integer.parseInt(matcher.group(1));
            surahNum = String.format(Locale.US, "%03d", num);
        }

        if (surahNum == null) return null;

        List<File> candidates = new ArrayList<>();

        // 1. Android Public Downloads directory (/storage/emulated/0/Download/)
        try {
            File downloadDir = Environment.getExternalStoragePublicDirectory(Environment.DIRECTORY_DOWNLOADS);
            if (downloadDir != null && downloadDir.exists()) {
                candidates.add(new File(downloadDir, "Surah_" + surahNum + ".mp3"));
                candidates.add(new File(downloadDir, surahNum + ".mp3"));
                candidates.add(new File(downloadDir, "quran/" + surahNum + ".mp3"));
                candidates.add(new File(downloadDir, "quran/Surah_" + surahNum + ".mp3"));
                candidates.add(new File(downloadDir, "quran/audio/" + surahNum + ".mp3"));

                File[] files = downloadDir.listFiles();
                if (files != null) {
                    for (File f : files) {
                        if (f.isFile() && f.getName().toLowerCase().startsWith("surah_" + surahNum) && f.getName().toLowerCase().endsWith(".mp3")) {
                            candidates.add(f);
                        }
                    }
                }
            }
        } catch (Throwable t) {
            Log.w(TAG, "Could not list Download directory: " + t.getMessage());
        }

        // 2. /sdcard/quran/
        File sdcardQuran = new File("/sdcard/quran");
        if (sdcardQuran.exists()) {
            candidates.add(new File(sdcardQuran, surahNum + ".mp3"));
            candidates.add(new File(sdcardQuran, "Surah_" + surahNum + ".mp3"));
            candidates.add(new File(sdcardQuran, "audio/" + surahNum + ".mp3"));
        }

        // 3. App-specific external storage (No permissions required)
        try {
            File extDir = getExternalFilesDir(null);
            if (extDir != null && extDir.exists()) {
                candidates.add(new File(extDir, "quran/audio/" + surahNum + ".mp3"));
                candidates.add(new File(extDir, "quran/" + surahNum + ".mp3"));
                candidates.add(new File(extDir, "Surah_" + surahNum + ".mp3"));
            }
        } catch (Throwable ignored) {}

        // 4. App-specific internal storage
        try {
            File intDir = getFilesDir();
            if (intDir != null && intDir.exists()) {
                candidates.add(new File(intDir, "quran/audio/" + surahNum + ".mp3"));
                candidates.add(new File(intDir, "quran/" + surahNum + ".mp3"));
                candidates.add(new File(intDir, "Surah_" + surahNum + ".mp3"));
            }
        } catch (Throwable ignored) {}

        for (File f : candidates) {
            if (f != null && f.exists() && f.isFile() && f.length() > 5000) {
                try {
                    Log.i(TAG, "Serving local Quran audio for surah " + surahNum + " from: " + f.getAbsolutePath());
                    Map<String, String> headers = new HashMap<>();
                    headers.put("Access-Control-Allow-Origin", "*");
                    headers.put("Access-Control-Allow-Methods", "GET, HEAD, OPTIONS");
                    headers.put("Accept-Ranges", "bytes");
                    headers.put("Content-Type", "audio/mpeg");
                    headers.put("Content-Length", String.valueOf(f.length()));
                    return new WebResourceResponse("audio/mpeg", null, 200, "OK", headers, new FileInputStream(f));
                } catch (Exception e) {
                    Log.w(TAG, "Error opening local audio file: " + f.getAbsolutePath(), e);
                }
            }
        }

        return null;
    }

    private static boolean isBinaryType(String mime) {
        return mime.startsWith("image/") || mime.startsWith("font/") || mime.startsWith("audio/");
    }

    private static String getMimeType(String path) {
        String lower = path.toLowerCase();
        if (lower.endsWith(".js") || lower.endsWith(".mjs")) return "application/javascript";
        if (lower.endsWith(".css")) return "text/css";
        if (lower.endsWith(".json")) return "application/json";
        if (lower.endsWith(".html") || lower.endsWith(".htm")) return "text/html";
        if (lower.endsWith(".woff2")) return "font/woff2";
        if (lower.endsWith(".woff")) return "font/woff";
        if (lower.endsWith(".ttf")) return "font/ttf";
        if (lower.endsWith(".svg")) return "image/svg+xml";
        if (lower.endsWith(".png")) return "image/png";
        if (lower.endsWith(".webp")) return "image/webp";
        if (lower.endsWith(".jpg") || lower.endsWith(".jpeg")) return "image/jpeg";
        if (lower.endsWith(".ico")) return "image/x-icon";
        if (lower.endsWith(".mp3")) return "audio/mpeg";
        return "application/octet-stream";
    }

    private void configureBackNavigation() {
        getOnBackPressedDispatcher().addCallback(this, new OnBackPressedCallback(true) {
            @Override
            public void handleOnBackPressed() {
                if (webView != null && webView.canGoBack()) {
                    webView.goBack();
                } else {
                    setEnabled(false);
                    getOnBackPressedDispatcher().onBackPressed();
                }
            }
        });
    }

    @Override
    protected void onResume() {
        super.onResume();
        if (webView != null) webView.onResume();
    }

    @Override
    protected void onPause() {
        super.onPause();
        if (webView != null) webView.onPause();
    }

    @Override
    protected void onDestroy() {
        if (webView != null) {
            webView.destroy();
            webView = null;
        }
        super.onDestroy();
    }
}
