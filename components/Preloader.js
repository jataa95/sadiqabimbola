"use client";

import { useEffect, useState } from "react";
import { artist } from "@/data/site";
import SplitText from "./SplitText";
import { READY_EVENT } from "./useReady";

export const PRELOAD_KEY = "sa-preloaded";

// Runs in <head> before first paint: decides whether this visit gets the preloader.
export const preloadScript = `try{if(sessionStorage.getItem("${PRELOAD_KEY}")){document.documentElement.dataset.skipPreload="1"}else{document.documentElement.dataset.loading="1"}}catch(e){document.documentElement.dataset.loading="1"}`;

const MIN_MS = 2300; // shortest run, so the strokes can be seen
const MAX_MS = 5000; // never hold visitors longer than this
const STAGES = ["Priming", "Mixing", "Layering", "Scraping", "Signing"];
const STROKES = [
  { color: "bg-accent", width: "100%", shift: "0%", tilt: "-1.5deg" },
  { color: "bg-cobalt", width: "82%", shift: "12%", tilt: "1deg" },
  { color: "bg-sand", width: "90%", shift: "4%", tilt: "-0.5deg" },
];

const ease = (t) => 1 - Math.pow(1 - t, 3);

// First-visit preloader: three palette-knife strokes are dragged across the screen
// as the page loads, then the screen is wiped away in two colours.
export default function Preloader() {
  const [state, setState] = useState("idle"); // idle → run → exit → done
  const [p, setP] = useState(0);

  useEffect(() => {
    const root = document.documentElement;
    if (root.dataset.loading !== "1") {
      setState("done");
      return;
    }
    setState("run");
    document.body.style.overflow = "hidden";

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const minMs = reduced ? 400 : MIN_MS;
    let loaded = document.readyState === "complete";
    const onLoad = () => (loaded = true);
    window.addEventListener("load", onLoad);

    const start = performance.now();
    let raf = 0;
    let shown = 0;
    const tick = (now) => {
      const el = now - start;
      // Time drives the animation; until the page has loaded it parks at 90%.
      let target = ease(Math.min(el / minMs, 1)) * 100;
      if (!loaded && el < MAX_MS) target = Math.min(target, 90);
      shown += (target - shown) * 0.12;
      if (target >= 100 && shown > 99.5) shown = 100;
      setP(shown);
      if (shown < 100) raf = requestAnimationFrame(tick);
      else setTimeout(() => setState("exit"), reduced ? 0 : 250);
    };
    raf = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("load", onLoad);
    };
  }, []);

  useEffect(() => {
    if (state !== "exit") return;
    const root = document.documentElement;
    // Let the page start animating just as the wipe uncovers it.
    const reveal = setTimeout(() => {
      delete root.dataset.loading;
      root.dataset.ready = "1";
      document.body.style.overflow = "";
      try {
        sessionStorage.setItem(PRELOAD_KEY, "1");
      } catch {}
      window.dispatchEvent(new Event(READY_EVENT));
    }, 700);
    const done = setTimeout(() => setState("done"), 1400);
    return () => {
      clearTimeout(reveal);
      clearTimeout(done);
    };
  }, [state]);

  if (state === "done") return null;

  const pct = Math.round(p);
  const stage = STAGES[Math.min(STAGES.length - 1, Math.floor((p / 100) * STAGES.length))];
  const exiting = state === "exit";

  return (
    <div className="preloader fixed inset-0 z-[100]" role="status" aria-live="polite" aria-label={`Loading ${pct}%`}>
      {/* Second colour of the exit wipe */}
      <div className={`absolute inset-0 bg-accent ${exiting ? "pl-wipe" : ""}`} style={{ animationDelay: "240ms" }} aria-hidden />

      <div className={`absolute inset-0 flex flex-col bg-ink px-5 py-5 text-paper ${exiting ? "pl-wipe" : ""}`}>
        <div className="flex justify-between text-sm font-semibold">
          <p className="text-paper/50">(Opening the studio)</p>
          <p className="hidden text-paper/50 sm:block">Impasto · Acrylic · Palette knife</p>
        </div>

        {/* The strokes: the loading bar, in paint */}
        <div className="flex flex-1 flex-col items-center justify-center">
          <div className="w-[min(78vw,620px)] space-y-3 md:space-y-4" aria-hidden>
            {STROKES.map((s, i) => {
              const fill = Math.max(0, Math.min(1, (p - i * 30) / 40));
              return (
                <div key={i} style={{ marginLeft: s.shift, width: s.width, rotate: s.tilt }}>
                  <div
                    className={`pl-stroke h-[clamp(20px,4.2vw,44px)] ${s.color}`}
                    style={{ clipPath: `inset(0 ${100 - fill * 100}% 0 0 round 2px 999px 999px 2px)` }}
                  />
                </div>
              );
            })}
          </div>

          <div className={`mt-10 text-center transition-opacity duration-500 md:mt-14 ${p > 45 ? "opacity-100" : "opacity-0"}`}>
            {p > 45 && (
              <SplitText
                as="p"
                text={artist.name}
                immediate
                waitForReady={false}
                stagger={35}
                className="display text-[12vw] md:text-[6vw]"
              />
            )}
          </div>
        </div>

        <div className="flex items-end justify-between gap-4">
          <p className="caps text-sm md:text-base">
            <span key={stage} className="pop-in inline-block">
              {stage}
            </span>
            <span className="text-paper/40">…</span>
          </p>
          <p className="display tabular-nums text-[24vw] leading-none md:text-[13vw]">
            {String(pct).padStart(3, "0")}
            <span className="align-top text-[0.25em] text-accent">%</span>
          </p>
        </div>
      </div>
    </div>
  );
}
