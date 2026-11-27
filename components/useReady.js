"use client";

import { useEffect, useState } from "react";

// The preloader sets <html data-loading> on first visit and fires "preloader:done"
// when it leaves. useReady() is true once the page is actually visible.
export const READY_EVENT = "preloader:done";

export const isLoading = () => typeof document !== "undefined" && document.documentElement.dataset.loading === "1";

export default function useReady(enabled = true) {
  const [ready, setReady] = useState(false);
  useEffect(() => {
    if (!enabled || !isLoading()) {
      setReady(true);
      return;
    }
    const on = () => setReady(true);
    window.addEventListener(READY_EVENT, on, { once: true });
    return () => window.removeEventListener(READY_EVENT, on);
  }, [enabled]);
  return ready;
}
