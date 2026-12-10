"use client";

import { useEffect, useRef, useState } from "react";
import { PixelIcon } from "@/components/ui/PixelIcon";

const BLOCKS = 16;

export function BootScreen({ onStart }: { onStart: () => void }) {
  const [filled, setFilled] = useState(0);
  const [ready, setReady] = useState(false);
  const startRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    let count = 0;
    const timer = window.setInterval(() => {
      count += 1;
      setFilled(count);
      if (count >= BLOCKS) {
        window.clearInterval(timer);
        setReady(true);
      }
    }, 70);

    return () => window.clearInterval(timer);
  }, []);

  useEffect(() => {
    if (ready) startRef.current?.focus();
  }, [ready]);

  function skipToClassic() {
    try {
      window.localStorage.setItem("pq-mode", "classic");
    } catch {
      // The query parameter still forces classic mode without storage.
    }
    const url = new URL(window.location.href);
    url.searchParams.set("mode", "classic");
    window.location.assign(url.toString());
  }

  return (
    <div
      className="boot-overlay"
      role="dialog"
      aria-modal="true"
      aria-labelledby="boot-title"
      aria-describedby="boot-desc"
    >
      <div className="boot-screen">
        <p className="boot-logo" id="boot-title">
          PIXEL QUEST
        </p>
        <p className="boot-sub" id="boot-desc">
          LUCKY IMMANUEL SITANGGANG
          <br />
          INTERACTIVE RESUME · 6 LEVELS · 28 PROJECTS
        </p>

        <div className="boot-bar" aria-hidden="true">
          {Array.from({ length: BLOCKS }, (_, index) => (
            <span
              key={index}
              className={`boot-block ${index < filled ? "is-on" : ""}`}
            />
          ))}
        </div>

        <p
          className="font-pixel text-[8px] leading-6 text-cream/70"
          role="status"
          aria-live="polite"
        >
          {ready
            ? "SYSTEM READY · SAVE FILE FOUND"
            : `LOADING… ${filled}/${BLOCKS}`}
        </p>

        {ready ? (
          <button
            ref={startRef}
            type="button"
            className="pixel-btn boot-start"
            onClick={onStart}
          >
            <PixelIcon name="play" className="h-3.5 w-3.5" />
            PRESS START
          </button>
        ) : (
          <button
            type="button"
            className="pixel-btn boot-start"
            disabled
            aria-label="Loading the game"
          >
            <PixelIcon name="play" className="h-3.5 w-3.5" />
            PRESS START
          </button>
        )}

        <p className="mt-4 text-[11px] leading-5 text-cream/55">
          Arrow keys move one level. Click a checkpoint to jump. Nothing
          auto-plays, and every link works with a keyboard.
        </p>

        <button type="button" className="boot-skip" onClick={skipToClassic}>
          Skip the game — open Classic Mode
        </button>
      </div>
    </div>
  );
}
