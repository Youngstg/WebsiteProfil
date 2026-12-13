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
          Lucky<span>.</span>
        </p>
        <p className="boot-sub" id="boot-desc">
          Lucky Immanuel Sitanggang
          <br />
          An illustrated interactive résumé · 6 chapters · 28 projects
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
          className="text-[10px] font-bold uppercase leading-6 tracking-[0.16em] text-ink/55"
          role="status"
          aria-live="polite"
        >
          {ready
            ? "The studio is ready"
            : `Preparing the walk… ${filled}/${BLOCKS}`}
        </p>

        {ready ? (
          <button
            ref={startRef}
            type="button"
            className="pixel-btn boot-start"
            onClick={onStart}
          >
            Enter the studio
            <PixelIcon name="arrow-right" className="h-4 w-4" />
          </button>
        ) : (
          <button
            type="button"
            className="pixel-btn boot-start"
            disabled
            aria-label="Preparing the interactive resume"
          >
            Enter the studio
            <PixelIcon name="arrow-right" className="h-4 w-4" />
          </button>
        )}

        <p className="mt-4 text-[12px] leading-6 text-ink/60">
          Use the arrow keys or scroll to walk through six chapters. Click a
          chapter in the top bar to jump anywhere. Every link works with a
          keyboard.
        </p>

        <button type="button" className="boot-skip" onClick={skipToClassic}>
          Skip the walk — open Classic Mode
        </button>
      </div>
    </div>
  );
}
