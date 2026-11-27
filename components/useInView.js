"use client";

import { useEffect, useRef, useState } from "react";
import useReady from "./useReady";

// True once the element has scrolled into view (stays true).
// `immediate` elements show on mount — after the preloader has gone, unless waitForReady is false.
export default function useInView({ immediate = false, margin = "0px 0px -10% 0px", waitForReady = true } = {}) {
  const ref = useRef(null);
  const [inView, setInView] = useState(false);
  const ready = useReady(waitForReady);

  useEffect(() => {
    if (!ready) return;
    if (immediate) {
      const id = requestAnimationFrame(() => setInView(true));
      return () => cancelAnimationFrame(id);
    }
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true);
          io.disconnect();
        }
      },
      { rootMargin: margin }
    );
    io.observe(el);
    return () => io.disconnect();
  }, [immediate, margin, ready]);

  return [ref, inView];
}
