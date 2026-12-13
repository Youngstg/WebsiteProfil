"use client";

import { useEffect, useRef, useState } from "react";
import { Lucky } from "@/components/game/Lucky";

const STEPS = 16;

export function BootScreen({ onStart }: { onStart: () => void }) {
  const [filled, setFilled] = useState(0);
  const [ready, setReady] = useState(false);
  const startRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    let count = 0;
    const timer = window.setInterval(() => {
      count += 1;
      setFilled(count);
      if (count >= STEPS) {
        window.clearInterval(timer);
        setReady(true);
      }
    }, 55);
    return () => window.clearInterval(timer);
  }, []);

  useEffect(() => {
    if (ready) startRef.current?.focus();
  }, [ready]);

  function openClassic() {
    try {
      window.localStorage.setItem("pq-mode", "classic");
    } catch {
      // A query parameter still forces classic mode without storage.
    }
    const url = new URL(window.location.href);
    url.searchParams.set("mode", "classic");
    window.location.assign(url.toString());
  }

  return (
    <div
      className="ij-boot"
      role="dialog"
      aria-modal="true"
      aria-labelledby="boot-title"
      aria-describedby="boot-desc"
    >
      <span className="ij-boot__sun" aria-hidden="true" />
      <span className="ij-boot__hill ij-boot__hill--back" aria-hidden="true" />
      <span className="ij-boot__hill" aria-hidden="true" />
      <span className="ij-boot__cloud ij-boot__cloud--a" aria-hidden="true" />
      <span className="ij-boot__cloud ij-boot__cloud--b" aria-hidden="true" />
      <span className="ij-boot__bird ij-boot__bird--a" aria-hidden="true" />

      <div className="ij-boot__card">
        <div className="ij-boot__lucky" aria-hidden="true">
          <Lucky pose="wave" facing="right" />
        </div>
        <h1 id="boot-title">
          Lucky<span>.</span>
        </h1>
        <p id="boot-desc">
          Sebuah resume interaktif bergambar: enam level, satu perjalanan dari
          Jam Gadang sampai langit malam.
        </p>

        <div className="ij-boot__bar" aria-hidden="true">
          {Array.from({ length: STEPS }, (_, index) => (
            <span
              key={index}
              className={index < filled ? "is-on" : undefined}
            />
          ))}
        </div>

        <p className="ij-boot__status" role="status" aria-live="polite">
          {ready
            ? "Siap berjalan."
            : `Menyiapkan dunia… ${filled}/${STEPS}`}
        </p>

        <button
          ref={startRef}
          type="button"
          className="ij-button ij-button--ink"
          onClick={onStart}
          disabled={!ready}
        >
          Enter the studio
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <path
              d="M5 12h14m0 0-6-6m6 6-6 6"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </button>

        <button type="button" className="ij-boot__skip" onClick={openClassic}>
          Lewati animasi — buka Classic Mode
        </button>

        <p className="ij-boot__meta">
          <span>6 chapters</span>
          <span aria-hidden="true">·</span>
          <span>28 projects</span>
          <span aria-hidden="true">·</span>
          <span>Keyboard ready</span>
        </p>
      </div>
    </div>
  );
}
