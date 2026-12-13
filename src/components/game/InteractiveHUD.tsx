"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import type { Chapter } from "@/lib/levels";
import { ModeToggle } from "@/components/site/ModeToggle";

type HudIconName = "home" | "fish" | "mountain" | "tower" | "star" | "mail";

const ICON_PATHS: Record<HudIconName, string> = {
  home: "M4 11 12 4l8 7v9h-5v-6H9v6H4z",
  fish: "M3 12c3-4 7-6 11-6 3 0 5 1 7 3-2 2-4 3-7 3-4 0-8-2-11 0Zm18 0 2-4v8Z",
  mountain: "M2 20 9 7l4 7 2-3 7 9H2Zm5-3 2-4 2 4H7Z",
  tower: "M6 21V5h12v16h-4v-4h-4v4H6Zm3-13h2v2H9V8Zm4 0h2v2h-2V8Zm-4 4h2v2H9v-2Zm4 0h2v2h-2v-2Z",
  star: "m12 3 2.7 5.6 6.1.9-4.4 4.3 1 6.1-5.4-2.9-5.4 2.9 1-6.1L3.2 9.5l6.1-.9Z",
  mail: "M3 5h18v14H3zM3 6l9 7 9-7",
};

const CHAPTER_ICON: HudIconName[] = ["home", "fish", "mountain", "tower", "star", "mail"];

export function HudIcon({ name, className = "" }: { name: string; className?: string }) {
  const path = ICON_PATHS[(name as HudIconName) in ICON_PATHS ? (name as HudIconName) : "home"];
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true" focusable="false">
      <path
        d={path}
        fill={name === "fish" || name === "mail" ? "none" : "currentColor"}
        stroke="currentColor"
        strokeWidth="1.7"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function DirectionIcon({ direction }: { direction: Chapter["direction"] }) {
  if (direction === "dive" || direction === "descend") {
    return (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path d="M12 3v16m0 0 6-6m-6 6-6-6" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    );
  }
  if (direction === "climb" || direction === "rise") {
    return (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path d="M12 21V5m0 0 6 6m-6-6-6 6" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M3 12h16m0 0-6-6m6 6-6 6" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

type Props = {
  chapters: Chapter[];
  activeIndex: number;
  progress: number;
  meter: string;
  directionLabel: string;
  onJump: (index: number) => void;
};

export function InteractiveHUD({
  chapters,
  activeIndex,
  progress,
  meter,
  directionLabel,
  onJump,
}: Props) {
  const [headerOpen, setHeaderOpen] = useState(false);
  const [railOpen, setRailOpen] = useState(true);
  const [menuOpen, setMenuOpen] = useState(false);
  const [isMobile, setIsMobile] = useState(false);
  const headerTimer = useRef(0);
  const railTimer = useRef(0);
  const lastY = useRef(0);
  const upward = useRef(0);
  const keyboardReveal = useRef(false);

  const scheduleHeaderHide = useCallback((delay = 2000) => {
    window.clearTimeout(headerTimer.current);
    if (keyboardReveal.current) return;
    headerTimer.current = window.setTimeout(() => setHeaderOpen(false), delay);
  }, []);

  const openHeader = useCallback(() => {
    setHeaderOpen(true);
    scheduleHeaderHide();
  }, [scheduleHeaderHide]);

  const scheduleRailCollapse = useCallback(() => {
    window.clearTimeout(railTimer.current);
    railTimer.current = window.setTimeout(() => setRailOpen(false), 3000);
  }, []);

  useEffect(() => {
    const query = window.matchMedia("(max-width: 767px)");
    const sync = () => setIsMobile(query.matches);
    sync();
    query.addEventListener("change", sync);
    return () => query.removeEventListener("change", sync);
  }, []);

  useEffect(() => {
    scheduleRailCollapse();
    return () => window.clearTimeout(railTimer.current);
  }, [activeIndex, scheduleRailCollapse]);

  useEffect(() => {
    lastY.current = window.scrollY;
    let raf = 0;

    const onScroll = () => {
      if (raf) return;
      raf = requestAnimationFrame(() => {
        raf = 0;
        const y = window.scrollY;
        const delta = y - lastY.current;
        lastY.current = y;
        if (keyboardReveal.current) return;
        if (y < 8) {
          setHeaderOpen(true);
          scheduleHeaderHide(2600);
          return;
        }
        if (delta < 0) {
          upward.current += Math.abs(delta);
          if (upward.current > 40) {
            openHeader();
            upward.current = 0;
          }
        } else if (delta > 0) {
          upward.current = 0;
          setHeaderOpen(false);
        }
      });
    };
    const onMove = (event: PointerEvent) => {
      if (event.clientY <= 48) openHeader();
    };
    const onKey = (event: KeyboardEvent) => {
      if (event.key.toLowerCase() !== "m" || event.metaKey || event.ctrlKey || event.altKey) return;
      const target = event.target as HTMLElement | null;
      if (target?.closest("input, textarea, select, [contenteditable='true']")) return;
      event.preventDefault();
      const next = !headerOpen;
      keyboardReveal.current = next;
      setHeaderOpen(next);
      if (next) window.clearTimeout(headerTimer.current);
      else scheduleHeaderHide(0);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("pointermove", onMove, { passive: true });
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("keydown", onKey);
      cancelAnimationFrame(raf);
    };
  }, [headerOpen, openHeader, scheduleHeaderHide]);

  useEffect(() => {
    if (!headerOpen) keyboardReveal.current = false;
  }, [headerOpen]);

  useEffect(() => {
    if (!menuOpen) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setMenuOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [menuOpen]);

  const active = chapters[activeIndex];

  return (
    <>
      {!isMobile ? (
        <header
          className={`ij-header ${headerOpen ? "is-open" : ""}`}
          onMouseEnter={() => {
            window.clearTimeout(headerTimer.current);
            setHeaderOpen(true);
          }}
          onMouseLeave={() => scheduleHeaderHide(1200)}
          onFocusCapture={() => {
            keyboardReveal.current = true;
            setHeaderOpen(true);
          }}
        >
          <button
            type="button"
            className="ij-header__handle"
            aria-label={headerOpen ? "Hide navigation" : "Show navigation"}
            aria-expanded={headerOpen}
            onClick={() => {
              keyboardReveal.current = !headerOpen;
              setHeaderOpen((value) => !value);
            }}
          >
            <span />
          </button>
          <div className="ij-header__bar">
            <a href="#ij-top" className="ij-logo" aria-label="Lucky — back to the start">
              Lucky<span>.</span>
            </a>
            <div className="ij-header__actions">
              <a className="ij-header__link" href="/cv.pdf" download>
                CV
              </a>
              <ModeToggle target="classic" label="Classic" />
            </div>
          </div>
        </header>
      ) : null}

      <aside
        className={`ij-rail ${railOpen ? "is-open" : "is-compact"}`}
        aria-label="Levels"
        onPointerEnter={() => {
          window.clearTimeout(railTimer.current);
          setRailOpen(true);
        }}
        onPointerLeave={scheduleRailCollapse}
        onFocusCapture={() => {
          window.clearTimeout(railTimer.current);
          setRailOpen(true);
        }}
        onBlurCapture={scheduleRailCollapse}
      >
        <span className="ij-rail__progress" aria-hidden="true">
          <span style={{ transform: `scaleY(${Math.max(0.02, progress)})` }} />
        </span>
        {chapters.map((chapter, index) => {
          const isActive = index === activeIndex;
          return (
            <button
              key={chapter.id}
              type="button"
              className="ij-rail__item"
              data-ij-level={chapter.id}
              aria-current={isActive ? "step" : undefined}
              aria-label={`${chapter.title}. ${chapter.eyebrow}. ${chapter.directionLabel}.`}
              onClick={() => {
                onJump(index);
                scheduleRailCollapse();
              }}
            >
              <span className="ij-rail__icon">
                <HudIcon name={CHAPTER_ICON[index]} />
              </span>
              {isActive ? (
                <>
                  <span className="ij-rail__label">{chapter.title}</span>
                  <span className="ij-rail__meter" aria-hidden="true">
                    <i style={{ height: `${Math.max(8, Math.min(100, progress * 100))}%` }} />
                  </span>
                  <span className="ij-rail__value">{meter}</span>
                </>
              ) : null}
            </button>
          );
        })}
      </aside>

      <div className="ij-direction" aria-hidden="true">
        <span className="ij-direction__icon">
          <DirectionIcon direction={active.direction} />
        </span>
        <span>
          <b>{directionLabel}</b>
          <em>{meter}</em>
        </span>
      </div>

      <button
        type="button"
        className="ij-mobile-menu"
        aria-label="Open level menu"
        aria-expanded={menuOpen}
        onClick={() => setMenuOpen(true)}
      >
        <span />
        <span />
        <span />
      </button>

      <nav className="ij-mobile-bar" aria-label="Levels">
        {chapters.map((chapter, index) => (
          <button
            key={chapter.id}
            type="button"
            className="ij-mobile-bar__item"
            data-ij-level={chapter.id}
            aria-current={index === activeIndex ? "step" : undefined}
            aria-label={chapter.title}
            onClick={() => onJump(index)}
          >
            <HudIcon name={CHAPTER_ICON[index]} />
          </button>
        ))}
        <span className="ij-mobile-bar__progress" aria-hidden="true">
          <span style={{ transform: `scaleX(${Math.max(0.01, progress)})` }} />
        </span>
      </nav>

      {menuOpen ? (
        <div className="ij-menu" role="dialog" aria-modal="true" aria-label="Level menu">
          <button
            type="button"
            className="ij-menu__backdrop"
            aria-label="Close menu"
            onClick={() => setMenuOpen(false)}
          />
          <div className="ij-menu__sheet">
            <div className="ij-menu__head">
              <p className="ij-logo">
                Lucky<span>.</span>
              </p>
              <button
                type="button"
                className="ij-menu__close"
                aria-label="Close menu"
                onClick={() => setMenuOpen(false)}
              >
                ×
              </button>
            </div>
            <ul className="ij-menu__levels">
              {chapters.map((chapter, index) => (
                <li key={chapter.id}>
                  <button
                    type="button"
                    aria-current={index === activeIndex ? "step" : undefined}
                    onClick={() => {
                      onJump(index);
                      setMenuOpen(false);
                    }}
                  >
                    <span>{String(index + 1).padStart(2, "0")}</span>
                    <b>{chapter.title}</b>
                    <em>{chapter.directionLabel}</em>
                  </button>
                </li>
              ))}
            </ul>
            <div className="ij-menu__actions">
              <a className="ij-button ij-button--ink" href="/cv.pdf" download>
                Download CV
              </a>
              <ModeToggle target="classic" label="Classic Mode" />
            </div>
          </div>
        </div>
      ) : null}
    </>
  );
}
