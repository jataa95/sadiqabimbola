"use client";

import Image from "next/image";
import Link from "next/link";
import { useCallback, useEffect, useRef, useState } from "react";
import useReady from "./useReady";

const DURATION = 6500; // ms each painting stays up
const ZOOM = 3; // loupe magnification
const R = 90; // loupe radius (px)

// A framed painting that changes with a diagonal "palette knife" wipe.
// On devices with a mouse, a loupe follows the pointer and magnifies the paint surface.
export default function HeroPainting({ slides }) {
  const [active, setActive] = useState(0);
  const [prev, setPrev] = useState(null);
  const [paused, setPaused] = useState(false);
  const [loupe, setLoupe] = useState(null);
  const [canLoupe, setCanLoupe] = useState(false);
  const frame = useRef(null);
  const ready = useReady();

  const go = useCallback(
    (n) => {
      setActive((a) => {
        if (n === a) return a;
        setPrev(a);
        return n;
      });
    },
    []
  );

  useEffect(() => {
    setCanLoupe(window.matchMedia("(pointer: fine)").matches);
  }, []);

  useEffect(() => {
    if (!ready || paused || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = setTimeout(() => go((active + 1) % slides.length), DURATION);
    return () => clearTimeout(id);
  }, [active, paused, ready, go, slides.length]);

  const onMove = (e) => {
    if (!canLoupe || !frame.current) return;
    const s = slides[active].image;
    const box = frame.current.getBoundingClientRect();
    const x = e.clientX - box.left;
    const y = e.clientY - box.top;
    // The image is object-cover: work out its rendered size and offset.
    const scale = Math.max(box.width / s.width, box.height / s.height);
    const rw = s.width * scale;
    const rh = s.height * scale;
    const ox = (box.width - rw) / 2;
    const oy = (box.height - rh) / 2;
    setLoupe({
      x,
      y,
      size: `${rw * ZOOM}px ${rh * ZOOM}px`,
      pos: `${-((x - ox) * ZOOM - R)}px ${-((y - oy) * ZOOM - R)}px`,
    });
  };

  const s = slides[active];

  return (
    <div onMouseEnter={() => setPaused(true)} onMouseLeave={() => { setPaused(false); setLoupe(null); }}>
      <Link
        href={`/work/${s.slug}`}
        ref={frame}
        onPointerMove={onMove}
        aria-label={`View ${s.title}`}
        className={`relative block aspect-[4/5] w-full overflow-hidden bg-sand md:ml-auto md:h-[calc(100svh-13rem)] md:min-h-[420px] md:w-auto ${canLoupe ? "cursor-none" : ""}`}
        data-cursor-hide
      >
        {slides.map((sl, i) => (
          <div
            key={sl.slug}
            className={`absolute inset-0 ${i === active ? "knife-in z-20" : i === prev ? "z-10" : "opacity-0"}`}
          >
            <Image
              src={sl.image.src}
              alt={sl.image.alt}
              fill
              preload={i === 0}
              sizes="(min-width: 768px) 42vw, 100vw"
              className={`object-cover ${i === active ? "hero-settle" : ""}`}
            />
          </div>
        ))}

        {loupe && (
          <div
            className="pointer-events-none absolute z-30 rounded-full shadow-[0_20px_40px_-10px_rgba(0,0,0,0.6)] ring-2 ring-paper"
            style={{
              width: R * 2,
              height: R * 2,
              left: loupe.x - R,
              top: loupe.y - R,
              backgroundImage: `url(${s.image.src})`,
              backgroundSize: loupe.size,
              backgroundPosition: loupe.pos,
              backgroundRepeat: "no-repeat",
            }}
            aria-hidden
          >
            <span className="absolute -bottom-7 left-1/2 -translate-x-1/2 whitespace-nowrap text-xs font-semibold text-paper mix-blend-difference">
              ×{ZOOM}
            </span>
          </div>
        )}
      </Link>

      {/* Caption + controls */}
      <div className="mt-4 flex items-start justify-between gap-4 text-sm font-semibold md:ml-auto">
        <div key={active} className="fade-up">
          <p>{s.title}</p>
          <p className="text-mute">
            {s.medium}, {s.year}
          </p>
        </div>
        <div className="flex items-center gap-3">
          <span className="tabular-nums text-mute">
            {String(active + 1).padStart(2, "0")} / {String(slides.length).padStart(2, "0")}
          </span>
          <div className="flex gap-1.5">
            {slides.map((sl, i) => (
              <button
                key={sl.slug}
                type="button"
                onClick={() => go(i)}
                aria-label={`Show ${sl.title}`}
                className="relative h-[3px] w-8 cursor-pointer overflow-hidden bg-ink/15"
              >
                {i === active && (
                  <span
                    key={active}
                    className={`hero-progress absolute inset-0 bg-accent ${paused ? "[animation-play-state:paused]" : ""}`}
                    style={{ animationDuration: `${DURATION}ms` }}
                  />
                )}
                {i < active && <span className="absolute inset-0 bg-ink/50" />}
              </button>
            ))}
          </div>
        </div>
      </div>
      {canLoupe && <p className="mt-2 hidden text-xs font-semibold text-mute md:block">Hover the painting to look closer at the paint.</p>}
    </div>
  );
}
