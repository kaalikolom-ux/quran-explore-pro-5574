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

import java.io.IOException;
import java.io.InputStream;
import java.util.HashMap;
import java.util.Map;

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
                        return handleAppAsset(url);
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
