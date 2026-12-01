package de.organik.lernapp;

import android.app.Activity;
import android.content.Intent;
import android.content.res.Configuration;
import android.graphics.Color;
import android.net.Uri;
import android.os.Build;
import android.os.Bundle;
import android.view.View;
import android.view.Window;
import android.webkit.JavascriptInterface;
import android.webkit.ValueCallback;
import android.webkit.WebChromeClient;
import android.webkit.WebResourceRequest;
import android.webkit.WebSettings;
import android.webkit.WebView;
import android.webkit.WebViewClient;

/**
 * Hülle für die Organik-Lern-App: zeigt die Web-App aus den Assets offline in einer WebView.
 * Kümmert sich um Zurück-Taste, Statusleisten-Farbe, System-Dunkelmodus und
 * verhindert das erzwungene Abdunkeln (Force Dark) von MIUI/HyperOS.
 */
public class MainActivity extends Activity {

    private static final String START_URL = "file:///android_asset/www/index.html";
    private WebView web;

    @Override
    protected void onCreate(Bundle state) {
        super.onCreate(state);
        applyBars(false, "#f3efe6");

        web = new WebView(this);
        web.setBackgroundColor(Color.parseColor("#f3efe6"));
        web.setOverScrollMode(View.OVER_SCROLL_NEVER);
        web.setVerticalScrollBarEnabled(false);
        disableForceDark(web);
        disableForceDark(getWindow().getDecorView());

        WebSettings s = web.getSettings();
        s.setJavaScriptEnabled(true);
        s.setDomStorageEnabled(true);
        s.setDatabaseEnabled(true);
        s.setAllowFileAccess(true);
        s.setAllowContentAccess(false);
        s.setMediaPlaybackRequiresUserGesture(false);
        s.setSupportZoom(false);
        s.setBuiltInZoomControls(false);
        s.setDisplayZoomControls(false);
        // Große Systemschrift (häufig auf Xiaomi) moderat berücksichtigen, ohne das Layout zu sprengen
        float scale = getResources().getConfiguration().fontScale;
        s.setTextZoom(Math.max(90, Math.min(115, Math.round(scale * 100))));

        web.addJavascriptInterface(new Bridge(), "AndroidBridge");
        web.setWebChromeClient(new WebChromeClient());
        web.setWebViewClient(new WebViewClient() {
            // API 24+ (gegen API 23 kompiliert, daher ohne @Override – wird zur Laufzeit trotzdem aufgerufen)
            public boolean shouldOverrideUrlLoading(WebView view, WebResourceRequest request) {
                return openExternal(request.getUrl());
            }

            @SuppressWarnings("deprecation")
            @Override
            public boolean shouldOverrideUrlLoading(WebView view, String url) {
                return openExternal(Uri.parse(url));
            }
        });

        setContentView(web);
        if (state != null && web.restoreState(state) != null) {
            return;
        }
        web.loadUrl(START_URL);
    }

    private boolean openExternal(Uri uri) {
        String scheme = uri.getScheme();
        if ("file".equals(scheme)) return false;
        try {
            startActivity(new Intent(Intent.ACTION_VIEW, uri));
        } catch (Exception ignored) {
        }
        return true;
    }

    /** Ruft per Reflection setForceDarkAllowed(false) auf (API 29+), ohne gegen API 29 kompilieren zu müssen. */
    private static void disableForceDark(View v) {
        if (Build.VERSION.SDK_INT < 29 || v == null) return;
        try {
            View.class.getMethod("setForceDarkAllowed", boolean.class).invoke(v, false);
        } catch (Exception ignored) {
        }
    }

    private boolean systemIsDark() {
        int mode = getResources().getConfiguration().uiMode & Configuration.UI_MODE_NIGHT_MASK;
        return mode == Configuration.UI_MODE_NIGHT_YES;
    }

    private void applyBars(boolean dark, String color) {
        Window w = getWindow();
        int c;
        try {
            c = Color.parseColor(color);
        } catch (Exception e) {
            c = dark ? Color.parseColor("#f3efe6") : Color.parseColor("#f4f5fb");
        }
        w.setStatusBarColor(c);
        w.setNavigationBarColor(c);
        if (Build.VERSION.SDK_INT >= 23) {
            int flags = w.getDecorView().getSystemUiVisibility();
            final int lightStatus = View.SYSTEM_UI_FLAG_LIGHT_STATUS_BAR;
            final int lightNav = 0x00000010; // View.SYSTEM_UI_FLAG_LIGHT_NAVIGATION_BAR (API 26)
            if (dark) {
                flags &= ~lightStatus;
                if (Build.VERSION.SDK_INT >= 26) flags &= ~lightNav;
            } else {
                flags |= lightStatus;
                if (Build.VERSION.SDK_INT >= 26) flags |= lightNav;
            }
            w.getDecorView().setSystemUiVisibility(flags);
        }
        if (web != null) web.setBackgroundColor(c);
    }

    /** Schnittstelle für JavaScript (window.AndroidBridge) */
    private class Bridge {
        @JavascriptInterface
        public void setTheme(final boolean dark, final String color) {
            runOnUiThread(new Runnable() {
                @Override
                public void run() {
                    applyBars(dark, color);
                }
            });
        }

        @JavascriptInterface
        public boolean isSystemDark() {
            return systemIsDark();
        }

        @JavascriptInterface
        public void vibrate(long ms) {
            try {
                android.os.Vibrator v = (android.os.Vibrator) getSystemService(VIBRATOR_SERVICE);
                if (v != null) v.vibrate(Math.min(ms, 300));
            } catch (Exception ignored) {
            }
        }
    }

    @Override
    public void onConfigurationChanged(Configuration newConfig) {
        super.onConfigurationChanged(newConfig);
        if (web != null) {
            web.evaluateJavascript("window.App && App.onSystemTheme && App.onSystemTheme(" + systemIsDark() + ")", null);
        }
    }

    @Override
    public void onBackPressed() {
        if (web == null) {
            super.onBackPressed();
            return;
        }
        web.evaluateJavascript("(window.App && App.back && App.back()) ? 'yes' : 'no'", new ValueCallback<String>() {
            @Override
            public void onReceiveValue(String value) {
                if (value == null || !value.contains("yes")) {
                    // App in den Hintergrund statt beenden – Fortschritt bleibt im Speicher
                    moveTaskToBack(true);
                }
            }
        });
    }

    @Override
    protected void onSaveInstanceState(Bundle out) {
        super.onSaveInstanceState(out);
        if (web != null) web.saveState(out);
    }

    @Override
    protected void onPause() {
        super.onPause();
        if (web != null) web.onPause();
    }

    @Override
    protected void onResume() {
        super.onResume();
        if (web != null) web.onResume();
    }

    @Override
    protected void onDestroy() {
        if (web != null) {
            web.destroy();
            web = null;
        }
        super.onDestroy();
    }
}
