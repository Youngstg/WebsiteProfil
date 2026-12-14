"use client";

import { useCallback, useEffect, useRef, useState, type CSSProperties } from "react";
import type { Profile, Project } from "@/data/schema";
import {
  chapters,
  chapterMeter,
  chapterStart,
  chapterWeights,
  locateJourney,
  totalJourneyWeight,
  type CharacterPose,
} from "@/lib/levels";
import { MOTION_CSS_VARS } from "@/motion/tokens";
import { Lucky } from "@/components/game/Lucky";
import { Landmark } from "@/components/game/Landmark";
import { InteractiveHUD } from "@/components/game/InteractiveHUD";
import { ChapterContent } from "@/components/game/chapters";

type GameWorldProps = {
  profile: Profile;
  projects: Project[];
};

type UiState = {
  baseIndex: number;
  displayIndex: number;
  progress: number;
  meter: string;
};

type CharState = {
  pose: CharacterPose;
  moving: boolean;
};

/* The world is six viewports wide. At progress 1 the camera has travelled five
   viewports, so the morning (left) has been replaced by the night (right). */
const WORLD_SPAN = 600;
const WORLD_TRAVEL = 500;

function clamp(value: number, min = 0, max = 1) {
  return Math.min(max, Math.max(min, value));
}

function nearestStop(local: number, stops: number[]) {
  let best = 0;
  let bestDistance = Number.POSITIVE_INFINITY;
  stops.forEach((stop, index) => {
    const distance = Math.abs(local - stop);
    if (distance < bestDistance) {
      bestDistance = distance;
      best = index;
    }
  });
  return best;
}

function bucketFor(index: number, local: number) {
  const chapter = chapters[index];
  if (chapter.id === "skills") return nearestStop(local, chapter.dwells);
  if (chapter.id === "work") return nearestStop(local, chapter.dwells);
  if (chapter.id === "projects") return nearestStop(local, chapter.dwells);
  if (chapter.id === "honors") return nearestStop(local, chapter.dwells);
  return 0;
}

export function GameWorld({ profile, projects }: GameWorldProps) {
  const [ui, setUi] = useState<UiState>({
    baseIndex: 0,
    displayIndex: 0,
    progress: 0,
    meter: chapterMeter(chapters[0], 0),
  });
  const [content, setContent] = useState({ index: 0, bucket: 0 });
  const [char, setChar] = useState<CharState>({
    pose: "idle",
    moving: false,
  });
  const [debug] = useState(
    () =>
      typeof window !== "undefined" &&
      new URLSearchParams(window.location.search).get("debug") === "1",
  );

  const rootRef = useRef<HTMLDivElement>(null);
  const progressRef = useRef(0);
  const contentRef = useRef(content);
  const charRef = useRef(char);
  const idleTimer = useRef(0);
  const frame = useRef(0);
  const lastUiUpdate = useRef(0);
  const restored = useRef(false);

  useEffect(() => {
    contentRef.current = content;
  }, [content]);

  useEffect(() => {
    charRef.current = char;
  }, [char]);

  useEffect(() => {
    const classic = document.getElementById("classic-root");
    classic?.setAttribute("inert", "");
    document.documentElement.dataset.mode = "game";
    return () => classic?.removeAttribute("inert");
  }, []);

  const scrollRange = useCallback(() => {
    return Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
  }, []);

  const jumpTo = useCallback(
    (index: number, local = 0) => {
      const chapter = chapters[clamp(index, 0, chapters.length - 1)];
      if (!chapter) return;
      const raw = chapterStart(chapters.indexOf(chapter));
      const weight = chapterWeights[chapter.id] / totalJourneyWeight;
      /* Land just inside the chapter: smooth scrolling can stop a hair short of
         an exact boundary, which would leave the previous chapter active. */
      const safeLocal = Math.max(local, 0.012);
      const target = (raw + weight * clamp(safeLocal)) * scrollRange();
      window.scrollTo({ top: target, behavior: "smooth" });
    },
    [scrollRange],
  );

  const savePosition = useCallback(() => {
    try {
      sessionStorage.setItem("ij-return-progress", progressRef.current.toFixed(6));
      sessionStorage.setItem("ij-started", "1");
    } catch {
      // Private modes can block storage; navigation still works.
    }
  }, []);

  useEffect(() => {
    const stage = rootRef.current;
    if (!stage) return;
    const stageEl = stage as HTMLDivElement;

    const params = new URLSearchParams(window.location.search);
    const returning = params.get("return") === "1";
    let saved: number | null = null;
    try {
      const value = sessionStorage.getItem("ij-return-progress");
      if (value) saved = Number(value);
    } catch {
      saved = null;
    }

    const restore = () => {
      if (restored.current) return;
      restored.current = true;
      const max = scrollRange();
      if (saved !== null && Number.isFinite(saved)) {
        window.scrollTo({ top: clamp(saved) * max, behavior: "instant" });
        try {
          sessionStorage.removeItem("ij-return-progress");
        } catch {
          // Ignore storage failures.
        }
        const url = new URL(window.location.href);
        url.searchParams.delete("return");
        window.history.replaceState(null, "", url);
      } else if (!returning) {
        window.scrollTo({ top: 0, behavior: "instant" });
      }
      update();
    };

    function update() {
      frame.current = 0;
      const max = scrollRange();
      const progress = clamp(window.scrollY / max);
      progressRef.current = progress;
      const location = locateJourney(progress);
      const displayIndex = location.index;
      const displayChapter = chapters[displayIndex];
      const displayLocal = location.local;

      stageEl.dataset.chapter = displayChapter.id;
      stageEl.dataset.theme = displayIndex >= 3 ? "dark" : "light";
      stageEl.style.setProperty("--journey", progress.toFixed(4));
      stageEl.style.setProperty(
        "--world-x",
        `${(-progress * (WORLD_TRAVEL / WORLD_SPAN) * 100).toFixed(4)}%`,
      );

      const nextPose: CharacterPose = charRef.current.moving ? "walk" : "idle";
      if (nextPose !== charRef.current.pose) {
        const nextChar: CharState = {
          pose: nextPose,
          moving: charRef.current.moving,
        };
        charRef.current = nextChar;
        setChar(nextChar);
      }

      const bucket = bucketFor(displayIndex, displayLocal);
      if (
        contentRef.current.index !== displayIndex ||
        contentRef.current.bucket !== bucket
      ) {
        contentRef.current = { index: displayIndex, bucket };
        setContent({ index: displayIndex, bucket });
      }

      const meter = chapterMeter(displayChapter, displayLocal);
      const now = performance.now();
      if (now - lastUiUpdate.current > 110 || displayIndex !== ui.baseIndex) {
        lastUiUpdate.current = now;
        const nextUi: UiState = {
          baseIndex: location.index,
          displayIndex,
          progress,
          meter,
        };
        setUi((previous) => {
          if (
            previous.baseIndex === nextUi.baseIndex &&
            previous.displayIndex === nextUi.displayIndex &&
            Math.abs(previous.progress - nextUi.progress) < 0.0005 &&
            previous.meter === nextUi.meter
          ) {
            return previous;
          }
          return nextUi;
        });
      }
    }

    const schedule = () => {
      window.clearTimeout(idleTimer.current);
      idleTimer.current = window.setTimeout(() => {
        if (!charRef.current.moving) return;
        const nextChar: CharState = {
          ...charRef.current,
          moving: false,
          pose: "idle",
        };
        charRef.current = nextChar;
        setChar(nextChar);
      }, 320);
      if (!charRef.current.moving) {
        const nextChar: CharState = {
          ...charRef.current,
          moving: true,
          pose: "walk",
        };
        charRef.current = nextChar;
        setChar(nextChar);
      }
      if (!frame.current) frame.current = requestAnimationFrame(update);
    };

    const onResize = () => schedule();
    const onScroll = () => schedule();

    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onResize);
    const restoreTimer = window.setTimeout(restore, 60);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onResize);
      window.clearTimeout(restoreTimer);
      window.clearTimeout(idleTimer.current);
      if (frame.current) cancelAnimationFrame(frame.current);
    };
    // The journey engine is intentionally mounted once.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (event.defaultPrevented || event.metaKey || event.ctrlKey || event.altKey) return;
      const target = event.target as HTMLElement | null;
      if (
        target?.closest(
          "input, textarea, select, button[type='submit'], [contenteditable='true'], [role='dialog']",
        )
      ) {
        return;
      }
      const current = contentRef.current.index;
      let next: number | null = null;
      if (event.key === "ArrowDown" || event.key === "ArrowRight" || event.key === "PageDown") {
        next = Math.min(chapters.length - 1, current + 1);
      } else if (event.key === "ArrowUp" || event.key === "ArrowLeft" || event.key === "PageUp") {
        next = Math.max(0, current - 1);
      } else if (event.key === "Home") {
        next = 0;
      } else if (event.key === "End") {
        next = chapters.length - 1;
      } else if (/^[1-6]$/.test(event.key)) {
        next = Number(event.key) - 1;
      }
      if (next === null) return;
      event.preventDefault();
      jumpTo(next);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [jumpTo]);

  const activeChapter = chapters[content.index] ?? chapters[0];
  const theme = content.index >= 3 ? "dark" : "light";
  const spacerHeight = `${(totalJourneyWeight + 1) * 100}svh`;

  return (
    <div
      id="ij-top"
      ref={rootRef}
      className={`ij-root${debug ? " is-debug" : ""}`}
      data-chapter={activeChapter.id}
      data-theme={theme}
      data-pose={char.pose}
      style={
        {
          ...MOTION_CSS_VARS,
          "--spacer-height": spacerHeight,
        } as CSSProperties
      }
    >
      <div className="ij-stage">
        <div className="ij-world" aria-hidden="true">
          <div className="ij-sky">
            <span className="ij-sky__sun" />
            <span className="ij-sky__moon" />
            <span className="ij-sky__stars" />
          </div>
        </div>

        {chapters.map((chapter) => (
          <Landmark
            key={chapter.id}
            id={chapter.id}
            active={chapter.id === activeChapter.id}
          />
        ))}

        <div
          className="ij-character"
          data-pose={char.pose}
          data-moving={char.moving ? "true" : "false"}
        >
          <span className="ij-character__body">
            <Lucky pose={char.pose} moving={char.moving} />
          </span>
          <span className="ij-character__shadow" aria-hidden="true" />
        </div>

        <div className="ij-content" key={activeChapter.id}>
          <ChapterContent
            profile={profile}
            projects={projects}
            activeIndex={content.index}
            bucket={content.bucket}
            onJumpChapter={jumpTo}
            onJumpStop={jumpTo}
            onSavePosition={savePosition}
          />
        </div>

        <p className="sr-only" aria-live="polite">
          {activeChapter.title} — {activeChapter.eyebrow}.
        </p>

        <div className="ij-debug" aria-hidden={!debug}>
          <p><b>debug</b> ?debug=1</p>
          <dl>
            <div><dt>chapter</dt><dd>{activeChapter.id}</dd></div>
            <div><dt>index</dt><dd>{ui.displayIndex} / 5</dd></div>
            <div><dt>base</dt><dd>{ui.baseIndex}</dd></div>
            <div><dt>bucket</dt><dd>{content.bucket}</dd></div>
            <div><dt>progress</dt><dd>{ui.progress.toFixed(3)}</dd></div>
            <div><dt>meter</dt><dd>{ui.meter}</dd></div>
            <div><dt>pose</dt><dd>{char.pose}</dd></div>
          </dl>
        </div>
      </div>

      <InteractiveHUD
        chapters={chapters}
        activeIndex={content.index}
        progress={ui.progress}
        meter={ui.meter}
        directionLabel={activeChapter.directionLabel}
        onJump={jumpTo}
      />

      <div className="ij-spacer" style={{ height: spacerHeight }} aria-hidden="true" />
    </div>
  );
}
