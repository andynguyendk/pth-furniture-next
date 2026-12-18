"use client";

import { useState, useCallback } from "react";

type ARStatus = "idle" | "checking" | "supported" | "unsupported" | "active" | "error";

interface ARState {
  status: ARStatus;
  error: string | null;
  launch: (modelUrl: string) => Promise<void>;
  isSupported: boolean;
}

// ─── Web-based AR via model-viewer / WebXR ────────────────────────────────────
// Strategy:
//   iOS Safari  → Quick Look (.usdz) — native, no library needed
//   Android     → Scene Viewer via intent URL (.glb)
//   Fallback    → model-viewer WebComponent with WebXR
//
// No app install required — works from the mobile browser.

export function useAR(): ARState {
  const [status, setStatus] = useState<ARStatus>("idle");
  const [error, setError] = useState<string | null>(null);

  const isIOS = () =>
    typeof navigator !== "undefined" &&
    /iPad|iPhone|iPod/.test(navigator.userAgent);

  const isAndroid = () =>
    typeof navigator !== "undefined" &&
    /Android/.test(navigator.userAgent);

  const supportsWebXR = () =>
    typeof navigator !== "undefined" && "xr" in navigator;

  const isSupported =
    typeof window !== "undefined" &&
    (isIOS() || isAndroid() || supportsWebXR());

  const launch = useCallback(async (modelUrl: string) => {
    setStatus("checking");
    setError(null);

    try {
      // iOS → Quick Look AR (native, most reliable)
      if (isIOS()) {
        const usdzUrl = modelUrl.replace(".glb", ".usdz");
        const anchor = document.createElement("a");
        anchor.setAttribute("rel", "ar");
        anchor.setAttribute("href", usdzUrl);

        const img = document.createElement("img");
        anchor.appendChild(img);
        document.body.appendChild(anchor);
        anchor.click();
        document.body.removeChild(anchor);

        setStatus("active");
        return;
      }

      // Android → Scene Viewer intent
      if (isAndroid()) {
        const intentUrl =
          `intent://arvr.google.com/scene-viewer/1.0` +
          `?file=${encodeURIComponent(modelUrl)}` +
          `&mode=ar_preferred` +
          `&title=PTH+Furniture` +
          `#Intent;scheme=https;package=com.google.android.googlequicksearchbox;` +
          `action=android.intent.action.VIEW;` +
          `S.browser_fallback_url=${encodeURIComponent(modelUrl)};end;`;

        window.location.href = intentUrl;
        setStatus("active");
        return;
      }

      // WebXR fallback — inject model-viewer web component
      if (supportsWebXR()) {
        await loadModelViewer();
        const mv = document.createElement("model-viewer") as HTMLElement & {
          activateAR: () => void;
        };
        mv.setAttribute("src", modelUrl);
        mv.setAttribute("ar", "");
        mv.setAttribute("ar-modes", "webxr scene-viewer quick-look");
        mv.setAttribute("style", "position:fixed;inset:0;z-index:9999;width:100%;height:100%;background:#000");
        document.body.appendChild(mv);

        mv.addEventListener("ar-status", (e: Event) => {
          const detail = (e as CustomEvent).detail;
          if (detail.status === "failed") {
            setError("AR session failed. Please try on a supported device.");
            setStatus("error");
            document.body.removeChild(mv);
          }
        });

        setTimeout(() => mv.activateAR?.(), 500);
        setStatus("active");
        return;
      }

      setStatus("unsupported");
      setError("Your device does not support AR. Try on iOS Safari or Android Chrome.");
    } catch (err) {
      setStatus("error");
      setError(err instanceof Error ? err.message : "AR launch failed");
    }
  }, []);

  return { status, error, launch, isSupported };
}

// Lazy-load the model-viewer web component only when needed
async function loadModelViewer(): Promise<void> {
  if (typeof customElements !== "undefined" && customElements.get("model-viewer")) return;
  // Load model-viewer from CDN at runtime — avoids webpack bundling issues
  await new Promise<void>((resolve) => {
    const script = document.createElement("script");
    script.type = "module";
    script.src = "https://ajax.googleapis.com/ajax/libs/model-viewer/3.5.0/model-viewer.min.js";
    script.onload = () => resolve();
    script.onerror = () => resolve(); // fail gracefully
    document.head.appendChild(script);
  });
}
