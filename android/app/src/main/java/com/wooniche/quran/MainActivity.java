package com.wooniche.quran;

import android.content.Intent;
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
import androidx.webkit.WebViewAssetLoader;
import androidx.webkit.WebViewClientCompat;

import java.io.InputStream;
import java.util.HashMap;
import java.util.Map;

public class MainActivity extends AppCompatActivity {
    private static final String TAG = "QuranExplorer";
    private static final String APP_HOST = "appassets.androidplatform.net";
    private static final String APP_URL = "https://" + APP_HOST + "/index.html";

    private WebView webView;
    private WebViewAssetLoader assetLoader;

    @Override
    protected void onCreate(Bundle savedInstanceState) {
        super.onCreate(savedInstanceState);

        try {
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

            // Configure modern Asset Loader for 100% offline local serving
            assetLoader = new WebViewAssetLoader.Builder()
                    .setDomain(APP_HOST)
                    .addPathHandler("/", new WebViewAssetLoader.AssetsPathHandler(this))
                    .build();

            configureWebSettings();
            configureWebViewClients();
            configureBackNavigation();

            // Load pre-rendered offline application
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

        // Performance & smoothness
        webView.setLayerType(View.LAYER_TYPE_HARDWARE, null);
    }

    private void configureWebViewClients() {
        if (webView == null) return;

        // Log JavaScript console output to Logcat for complete visibility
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
                if (request == null || request.getUrl() == null || assetLoader == null) {
                    return null;
                }

                try {
                    Uri url = request.getUrl();
                    String host = url.getHost();

                    if (APP_HOST.equalsIgnoreCase(host)) {
                        // 1. Strip query parameters (e.g. ?v=...)
                        Uri cleanUri = url.buildUpon().clearQuery().build();
                        WebResourceResponse resp = assetLoader.shouldInterceptRequest(cleanUri);

                        if (resp != null) {
                            return enhanceResponse(cleanUri, resp);
                        }

                        // 2. SPA client-side route fallback (e.g. /surah/1, /lexicon, /bookmarks)
                        String path = url.getPath();
                        if (path != null && !path.contains(".")) {
                            Uri indexUri = Uri.parse("https://" + APP_HOST + "/index.html");
                            WebResourceResponse indexResp = assetLoader.shouldInterceptRequest(indexUri);
                            if (indexResp != null) {
                                return enhanceResponse(indexUri, indexResp);
                            }
                        }
                    }

                    return assetLoader.shouldInterceptRequest(url);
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

                // Open external links (contact, external links) in system browser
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
     * Ensures strict MIME types required by modern Chromium ES Modules and adds CORS headers.
     * Guaranteed never to throw IllegalArgumentException (statusCode always valid >= 100, reasonPhrase non-empty).
     */
    private WebResourceResponse enhanceResponse(Uri uri, WebResourceResponse resp) {
        if (uri == null || resp == null) return resp;

        try {
            String path = uri.getPath();
            if (path == null) return resp;

            String mime = resp.getMimeType();
            if (path.endsWith(".js") || path.endsWith(".mjs")) {
                mime = "application/javascript";
            } else if (path.endsWith(".css")) {
                mime = "text/css";
            } else if (path.endsWith(".json")) {
                mime = "application/json";
            } else if (path.endsWith(".html")) {
                mime = "text/html";
            } else if (path.endsWith(".woff2")) {
                mime = "font/woff2";
            } else if (path.endsWith(".svg")) {
                mime = "image/svg+xml";
            } else if (path.endsWith(".png")) {
                mime = "image/png";
            } else if (path.endsWith(".webp")) {
                mime = "image/webp";
            }

            Map<String, String> headers = resp.getResponseHeaders();
            if (headers == null) {
                headers = new HashMap<>();
            } else {
                headers = new HashMap<>(headers);
            }
            headers.put("Access-Control-Allow-Origin", "*");
            headers.put("Access-Control-Allow-Methods", "GET, HEAD, OPTIONS");

            int statusCode = resp.getStatusCode();
            if (statusCode < 100 || statusCode > 599 || (statusCode >= 300 && statusCode < 400)) {
                statusCode = 200;
            }

            String reasonPhrase = resp.getReasonPhrase();
            if (reasonPhrase == null || reasonPhrase.trim().isEmpty()) {
                reasonPhrase = "OK";
            }

            String encoding = resp.getEncoding();
            if (encoding == null || encoding.trim().isEmpty()) {
                encoding = "UTF-8";
            }

            return new WebResourceResponse(
                    mime,
                    encoding,
                    statusCode,
                    reasonPhrase,
                    headers,
                    resp.getData()
            );
        } catch (Throwable t) {
            Log.e(TAG, "Failed to enhance response for: " + uri, t);
            return resp;
        }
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
