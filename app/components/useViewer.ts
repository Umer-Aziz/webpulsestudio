"use client";

import { useEffect, useState } from "react";

const tag = "model-viewer";
const scriptId = "webpulse-model-viewer-script";

// Let the first paint through before starting the shared WebGL runtime.
export function useViewer(enabled = true) {
  const [ready, setReady] = useState(false);
  useEffect(() => {
    if (!enabled || ready) return;
    let active = true;
    let idle: number | undefined;
    let timer: number | undefined;
    const start = () => {
      if (!active) return;
      if (!customElements.get(tag) && !document.getElementById(scriptId)) {
        const script = document.createElement("script");
        script.id = scriptId;
        script.type = "module";
        script.src = "https://cdn.jsdelivr.net/npm/@google/model-viewer@4.4.0/dist/model-viewer.min.js";
        script.onerror = () => script.remove();
        document.head.appendChild(script);
      }
      customElements.whenDefined(tag).then(() => {
        if (active) setReady(true);
      });
    };
    const frame = requestAnimationFrame(() => {
      if (typeof window.requestIdleCallback === "function") {
        idle = window.requestIdleCallback(start, { timeout: 700 });
      } else {
        timer = window.setTimeout(start, 60);
      }
    });
    return () => {
      active = false;
      cancelAnimationFrame(frame);
      if (idle !== undefined) window.cancelIdleCallback(idle);
      window.clearTimeout(timer);
    };
  }, [enabled, ready]);
  return ready;
}
