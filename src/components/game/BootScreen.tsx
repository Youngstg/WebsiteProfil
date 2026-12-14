"use client";

import { useEffect, useRef } from "react";

function Cloud({ className }: { className: string }) {
  return (
    <svg
      className={`ij-intro__cloud ${className}`}
      viewBox="0 0 220 100"
      aria-hidden="true"
    >
      <g fill="currentColor">
        <circle cx="60" cy="52" r="30" />
        <circle cx="106" cy="38" r="37" />
        <circle cx="152" cy="54" r="29" />
        <rect x="30" y="52" width="152" height="34" rx="17" />
      </g>
    </svg>
  );
}

function Tree({ className }: { className: string }) {
  return (
    <svg
      className={`ij-intro__tree ${className}`}
      viewBox="0 0 220 340"
      aria-hidden="true"
    >
      <rect x="96" y="188" width="28" height="152" rx="9" fill="#a97742" />
      <g fill="currentColor">
        <rect x="16" y="8" width="188" height="208" rx="94" />
        <circle cx="42" cy="208" r="27" />
        <circle cx="84" cy="214" r="25" />
        <circle cx="126" cy="214" r="25" />
        <circle cx="168" cy="208" r="27" />
      </g>
      <g fill="rgba(52, 104, 18, 0.16)">
        <circle cx="84" cy="214" r="25" />
        <circle cx="126" cy="214" r="25" />
        <circle cx="168" cy="208" r="27" />
      </g>
    </svg>
  );
}

function IntroLucky() {
  return (
    <svg
      className="ij-intro__lucky"
      viewBox="0 0 200 300"
      aria-hidden="true"
    >
      <ellipse cx="100" cy="290" rx="54" ry="9" fill="rgba(52, 82, 12, 0.22)" />
      <g>
        <rect x="76" y="204" width="20" height="76" rx="9" fill="#d92b2b" />
        <rect x="104" y="204" width="20" height="76" rx="9" fill="#d92b2b" />
        <rect x="71" y="272" width="31" height="17" rx="8" fill="#a11111" />
        <rect x="98" y="272" width="31" height="17" rx="8" fill="#a11111" />
      </g>
      <g fill="#f2a71b">
        <rect
          x="36"
          y="128"
          width="34"
          height="74"
          rx="17"
          transform="rotate(24 53 165)"
        />
        <rect
          x="130"
          y="128"
          width="34"
          height="74"
          rx="17"
          transform="rotate(-24 147 165)"
        />
      </g>
      <circle cx="38" cy="207" r="12" fill="#f7c7a3" />
      <circle cx="162" cy="207" r="12" fill="#f7c7a3" />
      <rect x="56" y="118" width="88" height="102" rx="26" fill="#f2a71b" />
      <path d="M58 150h84" stroke="#d98a0f" strokeWidth="4" opacity=".35" />
      <path d="M91 158h9v32h20v9H91Z" fill="#d9780f" opacity=".85" />
      <rect x="90" y="106" width="20" height="22" fill="#eeb58f" />
      <circle cx="52" cy="92" r="10" fill="#f7c7a3" />
      <circle cx="148" cy="92" r="10" fill="#f7c7a3" />
      <rect x="56" y="42" width="88" height="84" rx="40" fill="#f7c7a3" />
      <path
        d="M52 78c0-32 22-50 48-50s48 18 48 50c0 8-2 14-6 18-4-14-20-22-42-22s-38 8-42 22c-4-4-6-10-6-18Z"
        fill="#15100f"
      />
      <circle cx="82" cy="92" r="16" fill="#fff" stroke="#241b18" strokeWidth="5" />
      <circle cx="118" cy="92" r="16" fill="#fff" stroke="#241b18" strokeWidth="5" />
      <path d="M98 92h4" stroke="#241b18" strokeWidth="5" />
      <circle cx="82" cy="92" r="4" fill="#241b18" />
      <circle cx="118" cy="92" r="4" fill="#241b18" />
      <path
        d="M88 114c4 8 20 8 24 0"
        fill="none"
        stroke="#b96a4e"
        strokeWidth="3"
        strokeLinecap="round"
      />
      <circle cx="64" cy="108" r="5" fill="#f3a58b" opacity=".6" />
      <circle cx="136" cy="108" r="5" fill="#f3a58b" opacity=".6" />
    </svg>
  );
}

export function BootScreen({ onStart }: { onStart: () => void }) {
  const dialogRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    dialogRef.current?.focus({ preventScroll: true });
  }, []);

  useEffect(() => {
    let done = false;
    const start = () => {
      if (done) return;
      done = true;
      onStart();
    };
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "ArrowDown" || event.key === "PageDown") {
        event.preventDefault();
        start();
      }
    };
    const onWheel = (event: WheelEvent) => {
      if (Math.abs(event.deltaY) > 0) start();
    };
    window.addEventListener("keydown", onKeyDown);
    window.addEventListener("wheel", onWheel, { passive: true });
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      window.removeEventListener("wheel", onWheel);
    };
  }, [onStart]);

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
      ref={dialogRef}
      className="ij-boot ij-intro"
      role="dialog"
      aria-modal="true"
      aria-labelledby="boot-title"
      aria-describedby="boot-desc"
      tabIndex={-1}
    >
      <h1 id="boot-title" className="ij-intro__name">
        <span className="ij-intro__line ij-intro__line--lucky">Lucky</span>
        <span className="ij-intro__line ij-intro__line--immanuel">Immanuel</span>
      </h1>

      <div className="ij-intro__ribbon" aria-hidden="true">
        <svg viewBox="0 0 560 120" preserveAspectRatio="none">
          <path d="M0 30h52l-20 30 20 30H0l20-30Z" fill="#a10f13" />
          <path d="M560 30h-52l20 30-20 30h52l-20-30Z" fill="#a10f13" />
          <path d="M28 14h504v92H28Z" fill="#d71920" />
          <path d="M28 14h504v10H28Z" fill="#f13a3d" />
          <path d="M28 96h504v10H28Z" fill="#a10f13" />
          <path d="M28 14l18 12v68l-18 12Z" fill="#b31217" />
          <path d="M532 14l-18 12v68l18 12Z" fill="#b31217" />
        </svg>
        <span>Interactive Resume of</span>
      </div>

      <Cloud className="ij-intro__cloud--a" />
      <Cloud className="ij-intro__cloud--b" />
      <Cloud className="ij-intro__cloud--c" />

      <svg
        className="ij-intro__pyramid"
        viewBox="0 0 300 400"
        preserveAspectRatio="none"
        aria-hidden="true"
      >
        <polygon points="0,400 150,0 300,400" fill="#c9a26c" />
        <polygon points="150,0 300,400 210,400" fill="#a07a45" />
      </svg>

      <Tree className="ij-intro__tree--left" />
      <Tree className="ij-intro__tree--left-mid" />
      <Tree className="ij-intro__tree--left-small" />
      <Tree className="ij-intro__tree--right" />
      <Tree className="ij-intro__tree--right-mid" />
      <Tree className="ij-intro__tree--right-small" />

      <div className="ij-intro__ground" aria-hidden="true">
        <span className="ij-intro__soil" />
        <span className="ij-intro__grass" />
      </div>

      <IntroLucky />

      <p className="ij-intro__prompt-wrap">
        <button
          type="button"
          className="ij-intro__prompt"
          onClick={onStart}
          aria-label="Mulai berjalan"
        >
          <span className="ij-intro__prompt-desktop">
            {"Scroll down mouse OR press keyboard's down-arrow"}
          </span>
          <span className="ij-intro__prompt-mobile">
            Tap or swipe to start the journey
          </span>
        </button>
      </p>

      <p id="boot-desc" className="sr-only">
        Tekan panah bawah, scroll, atau tombol mulai untuk memasuki perjalanan
        interaktif.
      </p>

      <button type="button" className="ij-intro__classic" onClick={openClassic}>
        Classic Mode
      </button>
    </div>
  );
}
