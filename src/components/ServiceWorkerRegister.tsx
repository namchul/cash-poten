"use client";

import { useEffect } from "react";

export default function ServiceWorkerRegister() {
  useEffect(() => {
    if (typeof window === "undefined") return;
    if (!("serviceWorker" in navigator)) return;
    if (window.location.hostname === "localhost") return;
    const timer = window.setTimeout(() => {
      navigator.serviceWorker.register("/sw.js").catch(() => {
        /* 등록 실패는 앱 동작에 영향을 주지 않는다 */
      });
    }, 1200);
    return () => window.clearTimeout(timer);
  }, []);

  return null;
}
