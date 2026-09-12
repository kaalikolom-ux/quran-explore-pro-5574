package com.wooniche.quran;

import android.content.Intent;
import android.graphics.Color;
import android.net.Uri;
import android.os.Build;
import android.os.Bundle;
import android.view.View;
import android.view.Window;
import android.webkit.WebResourceRequest;
import android.webkit.WebResourceResponse;
import android.webkit.WebSettings;
import android.webkit.WebView;
import androidx.activity.OnBackPressedCallback;
import androidx.appcompat.app.AppCompatActivity;
import androidx.webkit.WebViewAssetLoader;
import androidx.webkit.WebViewClientCompat;

public class MainActivity extends AppCompatActivity {
    private WebView webView;
    private WebViewAssetLoader assetLoader;
    private static final String APP_HOST = "appassets.androidplatform.net";
    private static final String APP_URL = "https://" + APP_HOST + "/index.html";

    @Override
    protected void onCreate(Bundle savedInstanceState) {
        super.onCreate(savedInstanceState);

        // Configure system bars for dark theme (#020817)
        Window window = getWindow();
        window.setStatusBarColor(Color.parseColor("#020817"));
        window.setNavigationBarColor(Color.parseColor("#020817"));
        if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.R) {
            window.setDecorFitsSystemWindows(true);
        }

        // Initialize WebView
        webView = new WebView(this);
        webView.setBackgroundColor(Color.parseColor("#020817"));
        setContentView(webView);

        // Configure modern Asset Loader for 100% offline asset serving
        assetLoader = new WebViewAssetLoader.Builder()
                .setDomain(APP_HOST)
                .addPathHandler("/", new WebViewAssetLoader.AssetsPathHandler(this))
                .build();

        configureWebSettings();
        configureWebViewClient();
        configureBackNavigation();

        // Load offline application entrypoint
        webView.loadUrl(APP_URL);
    }

    private void configureWebSettings() {
        WebSettings ws = webView.getSettings();
        ws.setJavaScriptEnabled(true);
        ws.setDomStorageEnabled(true); // Enables IndexedDB and localStorage
        ws.setDatabaseEnabled(true);
        ws.setAllowFileAccess(true);
        ws.setAllowContentAccess(true);
        ws.setMediaPlaybackRequiresUserGesture(false);
        ws.setCacheMode(WebSettings.LOAD_DEFAULT);
        
        // Optimize rendering performance
        webView.setLayerType(View.LAYER_TYPE_HARDWARE, null);
    }

    private void configureWebViewClient() {
        webView.setWebViewClient(new WebViewClientCompat() {
            @Override
            public WebResourceResponse shouldInterceptRequest(WebView view, WebResourceRequest request) {
                Uri url = request.getUrl();
                String host = url.getHost();

                if (APP_HOST.equalsIgnoreCase(host)) {
                    // 1. Strip query parameters (e.g., /data/quran/surahs/1.json?v=...)
                    Uri cleanUri = url.buildUpon().clearQuery().build();
                    WebResourceResponse response = assetLoader.shouldInterceptRequest(cleanUri);
                    if (response != null) {
                        return response;
                    }

                    // 2. Single Page Application (SPA) routing fallback
                    // If the path doesn't contain a file extension, serve index.html
                    String path = url.getPath();
                    if (path != null && !path.contains(".")) {
                        Uri indexUri = Uri.parse("https://" + APP_HOST + "/index.html");
                        return assetLoader.shouldInterceptRequest(indexUri);
                    }
                }

                return assetLoader.shouldInterceptRequest(url);
            }

            @Override
            public boolean shouldOverrideUrlLoading(WebView view, WebResourceRequest request) {
                Uri url = request.getUrl();
                String host = url.getHost();

                // Keep local app navigation inside the WebView
                if (APP_HOST.equalsIgnoreCase(host)) {
                    return false;
                }

                // Open external links (e.g. wooniche.com/contact, email, external docs) in external browser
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
