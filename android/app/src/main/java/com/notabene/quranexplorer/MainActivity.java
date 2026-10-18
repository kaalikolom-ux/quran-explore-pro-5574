package com.notabene.quranexplorer;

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
import android.webkit.JavascriptInterface;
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
import java.io.FileOutputStream;
import java.io.IOException;
import java.io.InputStream;
import java.io.OutputStream;
import java.util.ArrayList;
import java.util.HashMap;
import java.util.List;
import java.util.Locale;
import java.util.Map;
import java.util.regex.Matcher;
import android.net.ConnectivityManager;
import android.net.Network;
import android.net.NetworkCapabilities;
import android.net.NetworkInfo;
import java.util.regex.Pattern;
import android.os.Environment;

public class MainActivity extends AppCompatActivity {
    private static final String TAG = "QuranExplorer";
    private static final String APP_HOST = "appassets.androidplatform.net";
    private static final String LOCAL_OFFLINE_URL = "https://" + APP_HOST + "/";
    private static final String LIVE_ONLINE_URL = "https://quraan.bd/";
    private static final String APP_URL = LOCAL_OFFLINE_URL;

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

            // Clear WebView cache on app upgrade to prevent stale cached bundles
            try {
                android.content.SharedPreferences sp = getSharedPreferences("app_version_tracker", MODE_PRIVATE);
                int currentVersion = getPackageManager().getPackageInfo(getPackageName(), 0).versionCode;
                int lastVersion = sp.getInt("last_seen_version", -1);
                if (lastVersion != currentVersion) {
                    webView.clearCache(true);
                    sp.edit().putInt("last_seen_version", currentVersion).apply();
                    Log.i(TAG, "New app version detected (" + currentVersion + "). WebView cache cleared successfully.");
                }
            } catch (Throwable ignored) {}

            configureWebSettings();
            configureWebViewClients();
            configureBackNavigation();

            // Load application: Live website if online (for instant zero-reinstall updates), or local bundled assets if offline
            if (isNetworkAvailable()) {
                Log.i(TAG, "Device is online. Loading live evergreen web app: " + LIVE_ONLINE_URL);
                webView.loadUrl(LIVE_ONLINE_URL);
            } else {
                Log.i(TAG, "Device is offline. Loading bundled local assets: " + LOCAL_OFFLINE_URL);
                webView.loadUrl(LOCAL_OFFLINE_URL);
            }
        } catch (Throwable t) {
            Log.e(TAG, "Fatal error initializing MainActivity", t);
        }
    }

    private boolean isNetworkAvailable() {
        try {
            ConnectivityManager cm = (ConnectivityManager) getSystemService(CONNECTIVITY_SERVICE);
            if (cm == null) return false;
            if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.M) {
                Network net = cm.getActiveNetwork();
                if (net == null) return false;
                NetworkCapabilities caps = cm.getNetworkCapabilities(net);
                return caps != null && caps.hasCapability(NetworkCapabilities.NET_CAPABILITY_INTERNET);
            } else {
                NetworkInfo ni = cm.getActiveNetworkInfo();
                return ni != null && ni.isConnected();
            }
        } catch (Throwable t) {
            return false;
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
        ws.setAllowFileAccessFromFileURLs(true);
        ws.setAllowUniversalAccessFromFileURLs(true);
        ws.setMediaPlaybackRequiresUserGesture(false);
        ws.setCacheMode(WebSettings.LOAD_DEFAULT);
        ws.setMixedContentMode(WebSettings.MIXED_CONTENT_ALWAYS_ALLOW);
        ws.setJavaScriptCanOpenWindowsAutomatically(true);
        ws.setSupportMultipleWindows(true);

        // Remove '; wv' from default user agent string so Google OAuth does not block with 403 disallowed_useragent
        String defaultUa = ws.getUserAgentString();
        if (defaultUa != null && defaultUa.contains("; wv")) {
            ws.setUserAgentString(defaultUa.replace("; wv", ""));
        }

        // Performance & smoothness
        webView.setLayerType(View.LAYER_TYPE_HARDWARE, null);

        // Register Native Quran Audio Bridge for 100% offline auto-save and playback
        webView.addJavascriptInterface(new QuranNativeBridge(), "QuranNative");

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

            @Override
            public boolean onCreateWindow(WebView view, boolean isDialog, boolean isUserGesture, android.os.Message resultMsg) {
                WebView newWebView = new WebView(MainActivity.this);
                WebSettings newWs = newWebView.getSettings();
                newWs.setJavaScriptEnabled(true);
                newWs.setDomStorageEnabled(true);
                newWs.setSupportMultipleWindows(true);
                String ua = view.getSettings().getUserAgentString();
                if (ua != null) newWs.setUserAgentString(ua);

                android.app.Dialog dialog = new android.app.Dialog(MainActivity.this, android.R.style.Theme_Black_NoTitleBar_Fullscreen);
                dialog.setContentView(newWebView);
                dialog.show();

                newWebView.setWebChromeClient(new WebChromeClient() {
                    @Override
                    public void onCloseWindow(WebView window) {
                        try {
                            dialog.dismiss();
                        } catch (Exception ignored) {}
                    }
                });

                newWebView.setWebViewClient(new WebViewClientCompat() {
                    @Override
                    public boolean shouldOverrideUrlLoading(WebView v, WebResourceRequest req) {
                        if (req != null && req.getUrl() != null) {
                            String h = req.getUrl().getHost();
                            if (h != null && (h.contains("quraan.bd") || h.contains("appassets.androidplatform.net"))) {
                                webView.loadUrl(req.getUrl().toString());
                                try {
                                    dialog.dismiss();
                                } catch (Exception ignored) {}
                                return true;
                            }
                        }
                        return false;
                    }
                });

                WebView.WebViewTransport transport = (WebView.WebViewTransport) resultMsg.obj;
                transport.setWebView(newWebView);
                resultMsg.sendToTarget();
                return true;
            }
        });

        webView.setWebViewClient(new WebViewClientCompat() {
            @Override
            public void onReceivedError(WebView view, WebResourceRequest request, androidx.webkit.WebResourceErrorCompat error) {
                if (request != null && request.isForMainFrame()) {
                    Uri failedUrl = request.getUrl();
                    String host = failedUrl != null ? failedUrl.getHost() : null;
                    if (host != null && (host.contains("quraan.bd") || host.contains("wooniche.com") || host.contains("localhost"))) {
                        Log.w(TAG, "Live host network failure: " + failedUrl + ". Seamlessly falling back to local offline assets.");
                        String path = failedUrl.getPath();
                        if (path == null) path = "";
                        String offlineFallback = LOCAL_OFFLINE_URL + (path.startsWith("/") ? path.substring(1) : path);
                        view.post(() -> view.loadUrl(offlineFallback));
                    }
                }
            }

            @Override
            public void onReceivedError(WebView view, int errorCode, String description, String failingUrl) {
                if (failingUrl != null && (failingUrl.contains("quraan.bd") || failingUrl.contains("wooniche.com") || failingUrl.contains("localhost"))) {
                    Log.w(TAG, "Legacy network failure (" + errorCode + ": " + description + "). Falling back to local offline assets.");
                    view.post(() -> view.loadUrl(LOCAL_OFFLINE_URL));
                }
            }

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
                    WebResourceResponse localAudio = handleLocalQuranAudio(url, request.getRequestHeaders());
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
                String urlStr = url.toString().toLowerCase();

                // Open APK downloads in system browser so Android package installer can handle it if user requests manual file
                if (urlStr.endsWith(".apk") || urlStr.contains(".apk?")) {
                    try {
                        Intent intent = new Intent(Intent.ACTION_VIEW, url);
                        startActivity(intent);
                        return true;
                    } catch (Exception ignored) {}
                }

                // Keep local app navigation and Google authentication inside the WebView
                if (host == null || APP_HOST.equalsIgnoreCase(host) || "localhost".equalsIgnoreCase(host) || "quraan.bd".equalsIgnoreCase(host) || "www.quraan.bd".equalsIgnoreCase(host) || "wooniche.com".equalsIgnoreCase(host) || "www.wooniche.com".equalsIgnoreCase(host) || host.contains("accounts.google.com") || host.contains("google.com")) {
                    return false;
                }

                // NEVER let the WebView navigate to an audio file or raw MP3 stream (which turns the screen black with default player)!
                // NEVER launch external browser for audio!
                if (urlStr.endsWith(".mp3") || urlStr.contains(".mp3?") || urlStr.contains("mp3quran.net") || urlStr.contains("everyayah.com") || urlStr.contains("/data/quran/audio/")) {
                    Log.i(TAG, "Suppressed top-level navigation to audio URL: " + urlStr);
                    return true; // Cancel navigation! Screen will never go black
                }

                // Open regular external links in system browser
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
                java.net.URL onlineUrl = new java.net.URL("https://quraan.bd/" + path);
                java.net.HttpURLConnection conn = (java.net.HttpURLConnection) onlineUrl.openConnection();
                conn.setConnectTimeout(5000);
                conn.setReadTimeout(10000);
                conn.setRequestProperty("User-Agent", "QuranExplorerApp/3.3.8");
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
     * Finds all candidate audio file locations on the device for a given surah.
     */
    private List<File> getAudioCandidateFiles(String surahNum) {
        List<File> candidates = new ArrayList<>();
        int sInt = 0;
        try { sInt = Integer.parseInt(surahNum); } catch (Exception ignored) {}
        String sUnpadded = String.valueOf(sInt);

        // 1. App-specific internal hidden storage (getFilesDir()/quran)
        try {
            File intDir = getFilesDir();
            if (intDir != null) {
                candidates.add(new File(intDir, "quran/" + surahNum + ".mp3"));
                candidates.add(new File(intDir, "quran/" + sUnpadded + ".mp3"));
                candidates.add(new File(intDir, "quran/audio/" + surahNum + ".mp3"));
                candidates.add(new File(intDir, "quran/Surah_" + surahNum + ".mp3"));
            }
        } catch (Throwable ignored) {}

        // 2. App-specific external hidden storage (getExternalFilesDir("quran"))
        try {
            File extQuran = getExternalFilesDir("quran");
            if (extQuran != null) {
                candidates.add(new File(extQuran, surahNum + ".mp3"));
                candidates.add(new File(extQuran, sUnpadded + ".mp3"));
                candidates.add(new File(extQuran, "Surah_" + surahNum + ".mp3"));
            }
            File extRoot = getExternalFilesDir(null);
            if (extRoot != null) {
                candidates.add(new File(extRoot, "quran/" + surahNum + ".mp3"));
                candidates.add(new File(extRoot, "quran/" + sUnpadded + ".mp3"));
                candidates.add(new File(extRoot, "quran/audio/" + surahNum + ".mp3"));
                candidates.add(new File(extRoot, "Surah_" + surahNum + ".mp3"));
            }
        } catch (Throwable ignored) {}

        // 3. Android Public Downloads directory (/storage/emulated/0/Download/)
        try {
            File downloadDir = Environment.getExternalStoragePublicDirectory(Environment.DIRECTORY_DOWNLOADS);
            if (downloadDir != null && downloadDir.exists()) {
                candidates.add(new File(downloadDir, "quran/" + surahNum + ".mp3"));
                candidates.add(new File(downloadDir, "quran/" + sUnpadded + ".mp3"));
                candidates.add(new File(downloadDir, "quran/Surah_" + surahNum + ".mp3"));
                candidates.add(new File(downloadDir, "quran/audio/" + surahNum + ".mp3"));
                candidates.add(new File(downloadDir, "Surah_" + surahNum + ".mp3"));
                candidates.add(new File(downloadDir, surahNum + ".mp3"));
            }
        } catch (Throwable ignored) {}

        // 4. /sdcard/quran/
        try {
            File sdcardQuran = new File("/sdcard/quran");
            if (sdcardQuran.exists()) {
                candidates.add(new File(sdcardQuran, surahNum + ".mp3"));
                candidates.add(new File(sdcardQuran, sUnpadded + ".mp3"));
                candidates.add(new File(sdcardQuran, "Surah_" + surahNum + ".mp3"));
                candidates.add(new File(sdcardQuran, "audio/" + surahNum + ".mp3"));
            }
        } catch (Throwable ignored) {}

        return candidates;
    }

    private static void copyFile(File src, File dst) {
        try (InputStream in = new FileInputStream(src);
             OutputStream out = new FileOutputStream(dst)) {
            byte[] buf = new byte[8192];
            int len;
            while ((len = in.read(buf)) != -1) {
                out.write(buf, 0, len);
            }
        } catch (Throwable ignored) {}
    }

    /**
     * Automatically intercepts requests for Quran MP3 recitations and checks if matching files
     * are stored on the device (Download, Download/quran, /sdcard/quran, or app private storage).
     * Fully supports HTTP Range requests (206 Partial Content) for seamless seeking and playback.
     */
    private WebResourceResponse handleLocalQuranAudio(Uri uri, Map<String, String> reqHeaders) {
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

        List<File> candidates = getAudioCandidateFiles(surahNum);

        for (File f : candidates) {
            if (f != null && f.exists() && f.isFile() && f.length() > 5000) {
                try {
                    long totalLength = f.length();
                    long rangeStart = 0;
                    long rangeEnd = totalLength - 1;
                    boolean isRange = false;

                    String rangeHeader = null;
                    if (reqHeaders != null) {
                        for (Map.Entry<String, String> entry : reqHeaders.entrySet()) {
                            if ("Range".equalsIgnoreCase(entry.getKey())) {
                                rangeHeader = entry.getValue();
                                break;
                            }
                        }
                    }

                    if (rangeHeader != null && rangeHeader.startsWith("bytes=")) {
                        String[] parts = rangeHeader.substring(6).split("-");
                        try {
                            rangeStart = Long.parseLong(parts[0]);
                            if (parts.length > 1 && !parts[1].trim().isEmpty()) {
                                rangeEnd = Long.parseLong(parts[1].trim());
                            }
                            if (rangeEnd >= totalLength) {
                                rangeEnd = totalLength - 1;
                            }
                            isRange = true;
                        } catch (NumberFormatException ignored) {}
                    }

                    long contentLength = rangeEnd - rangeStart + 1;
                    FileInputStream fis = new FileInputStream(f);
                    if (rangeStart > 0) {
                        fis.skip(rangeStart);
                    }

                    Map<String, String> headers = new HashMap<>();
                    headers.put("Access-Control-Allow-Origin", "*");
                    headers.put("Access-Control-Allow-Methods", "GET, HEAD, OPTIONS");
                    headers.put("Accept-Ranges", "bytes");
                    headers.put("Content-Type", "audio/mpeg");
                    headers.put("Content-Length", String.valueOf(contentLength));

                    if (isRange) {
                        headers.put("Content-Range", "bytes " + rangeStart + "-" + rangeEnd + "/" + totalLength);
                        Log.i(TAG, "Serving local Quran audio (206 Partial Content) surah " + surahNum + " bytes " + rangeStart + "-" + rangeEnd + "/" + totalLength + " from: " + f.getAbsolutePath());
                        return new WebResourceResponse("audio/mpeg", null, 206, "Partial Content", headers, fis);
                    } else {
                        Log.i(TAG, "Serving local Quran audio (200 OK) surah " + surahNum + " (" + totalLength + " bytes) from: " + f.getAbsolutePath());
                        return new WebResourceResponse("audio/mpeg", null, 200, "OK", headers, fis);
                    }
                } catch (Exception e) {
                    Log.w(TAG, "Error opening local audio file: " + f.getAbsolutePath(), e);
                }
            }
        }

        return null;
    }

    /**
     * JavaScript Interface exposed to the WebView for seamless offline audio management.
     */
    public class QuranNativeBridge {
        @JavascriptInterface
        public boolean isSurahAudioSaved(int surahId) {
            String surahNum = String.format(Locale.US, "%03d", surahId);
            List<File> candidates = getAudioCandidateFiles(surahNum);
            for (File f : candidates) {
                if (f != null && f.exists() && f.isFile() && f.length() > 5000) {
                    return true;
                }
            }
            return false;
        }

        @JavascriptInterface
        public void downloadSurahAudio(final int surahId, final String remoteUrl) {
            runOnUiThread(() -> {
                try {
                    android.widget.Toast.makeText(MainActivity.this, "শুধুমাত্র সুরা " + surahId + " MP3 ডাউনলোড শুরু হয়েছে...", android.widget.Toast.LENGTH_SHORT).show();
                } catch (Throwable ignored) {}
            });
            new Thread(() -> {
                boolean success = false;
                try {
                    String surahNum = String.format(Locale.US, "%03d", surahId);

                    // 1. Hidden app private storage directory (with .nomedia so hidden from phone gallery/players)
                    File quranDir = new File(getFilesDir(), "quran");
                    if (!quranDir.exists()) quranDir.mkdirs();
                    File nomedia = new File(quranDir, ".nomedia");
                    if (!nomedia.exists()) nomedia.createNewFile();

                    File targetFile = new File(quranDir, surahNum + ".mp3");
                    File tempFile = new File(quranDir, surahNum + ".tmp");

                    // High-speed CDN mirror fallback list
                    String[] mirrors = new String[] {
                        "https://download.quranicaudio.com/quran/mishaari_raashid_al_3afaasee/" + surahNum + ".mp3",
                        (remoteUrl != null && !remoteUrl.isEmpty()) ? remoteUrl : "https://server8.mp3quran.net/afs/" + surahNum + ".mp3",
                        "https://server8.mp3quran.net/afs/" + surahNum + ".mp3"
                    };

                    for (String mirrorUrl : mirrors) {
                        try {
                            if (tempFile.exists()) tempFile.delete();

                            java.net.URL url = new java.net.URL(mirrorUrl);
                            java.net.HttpURLConnection conn = (java.net.HttpURLConnection) url.openConnection();
                            conn.setConnectTimeout(8000);
                            conn.setReadTimeout(25000);
                            conn.setRequestProperty("User-Agent", "Mozilla/5.0 QuranExplorer/3.3.8");
                            int code = conn.getResponseCode();
                            if (code >= 200 && code < 300) {
                                try (InputStream in = conn.getInputStream();
                                     FileOutputStream out = new FileOutputStream(tempFile)) {
                                    byte[] buffer = new byte[8192];
                                    int len;
                                    while ((len = in.read(buffer)) != -1) {
                                        out.write(buffer, 0, len);
                                    }
                                }

                                if (tempFile.exists() && tempFile.length() > 5000) {
                                    if (targetFile.exists()) targetFile.delete();
                                    tempFile.renameTo(targetFile);

                                    // Also save to app-specific external storage (quran folder)
                                    try {
                                        File extDir = getExternalFilesDir("quran");
                                        if (extDir != null) {
                                            if (!extDir.exists()) extDir.mkdirs();
                                            new File(extDir, ".nomedia").createNewFile();
                                            copyFile(targetFile, new File(extDir, surahNum + ".mp3"));
                                        }
                                    } catch (Throwable ignored) {}

                                    // Also save to public Downloads/quran/ folder
                                    try {
                                        File pubQuran = new File(Environment.getExternalStoragePublicDirectory(Environment.DIRECTORY_DOWNLOADS), "quran");
                                        if (!pubQuran.exists()) pubQuran.mkdirs();
                                        copyFile(targetFile, new File(pubQuran, "Surah_" + surahNum + ".mp3"));
                                        copyFile(targetFile, new File(pubQuran, surahNum + ".mp3"));
                                    } catch (Throwable ignored) {}

                                    success = true;
                                    Log.i(TAG, "Successfully downloaded from mirror " + mirrorUrl + " -> " + targetFile.getAbsolutePath() + " (" + targetFile.length() + " bytes)");
                                    break; // Successfully downloaded, stop checking mirrors
                                }
                            }
                        } catch (Throwable mirrorErr) {
                            Log.w(TAG, "Mirror failed: " + mirrorUrl + ", trying next...", mirrorErr);
                        }
                    }
                } catch (Throwable t) {
                    Log.e(TAG, "Error downloading surah audio " + surahId, t);
                    success = false;
                }

                final boolean finalSuccess = success;
                runOnUiThread(() -> {
                    try {
                        if (finalSuccess) {
                            android.widget.Toast.makeText(MainActivity.this, "সুরা " + surahId + " MP3 ডাউনলোড সম্পন্ন! ('quran' ফোল্ডারে সংরক্ষিত)", android.widget.Toast.LENGTH_SHORT).show();
                        } else {
                            android.widget.Toast.makeText(MainActivity.this, "সুরা " + surahId + " MP3 ডাউনলোড করা যায়নি। সংযোগ চেক করুন।", android.widget.Toast.LENGTH_SHORT).show();
                        }
                    } catch (Throwable ignored) {}
                    if (webView != null) {
                        webView.evaluateJavascript("window.onSurahAudioDownloaded && window.onSurahAudioDownloaded(" + surahId + ", " + finalSuccess + ");", null);
                    }
                });
            }).start();
        }

        @JavascriptInterface
        public String getSurahAudioUrl(int surahId) {
            String surahNum = String.format(Locale.US, "%03d", surahId);
            return "https://" + APP_HOST + "/data/quran/audio/" + surahNum + ".mp3";
        }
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
