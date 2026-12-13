"use client";

import { useCallback, useEffect, useMemo, useRef, useState, type CSSProperties } from "react";
import type { Profile, Project } from "@/data/schema";
import {
  chapters,
  chapterById,
  chapterMeter,
  chapterStart,
  chapterWeights,
  characterPaths,
  cameraPaths,
  locateJourney,
  samplePath,
  totalJourneyWeight,
  type CharacterPose,
} from "@/lib/levels";
import { buildProjectFloors } from "@/lib/world";
import { MOTION_CSS_VARS } from "@/motion/tokens";
import { Lucky } from "@/components/game/Lucky";
import { Scene } from "@/components/game/Scene";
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
  transition: boolean;
};

type CharState = {
  pose: CharacterPose;
  facing: "left" | "right";
  moving: boolean;
};

const REST_POSE: Record<(typeof chapters)[number]["id"], CharacterPose> = {
  hello: "idle",
  skills: "swim",
  work: "idle",
  projects: "idle",
  honors: "balloon",
  contact: "idle",
};

const MOBILE_X: Record<(typeof chapters)[number]["id"], number> = {
  hello: 16,
  skills: 16,
  work: 16,
  projects: 16,
  honors: 16,
  contact: 16,
};

const MOBILE_Y: Record<(typeof chapters)[number]["id"], number> = {
  hello: 17,
  skills: 18,
  work: 17,
  projects: 17,
  honors: 15,
  contact: 16,
};

const SPOT_COPY: Record<string, string> = {
  sun: "Matahari pagi menghangatkan alun-alun.",
  cloud: "Awan bergeser pelan di atas Jam Gadang.",
  birds: "Burung-burung terbang dari menara.",
  clock: "Jam Gadang berdentang.",
  fountain: "Air mancur memercik.",
  flag: "Bendera berkibar.",
  bubbles: "Gelembung-gelembung pecah.",
  school: "Sekolah ikan berpencar.",
  lantern: "Ikan lentera menyala.",
  camera: "Ikan kamera memotret.",
  wreck: "Kemudi kapal berputar.",
  chest: "Peti harta terbuka.",
  tent: "Tenda base camp terbuka.",
  cabin: "Lampu kabin menyala.",
  radio: "Menara radio mengirim sinyal.",
  hand: "Tangan bionik melambai.",
  mast: "Mast jaringan berdenyut.",
  summit: "Bendera puncak berkibar.",
  gate: "Gerbang arsip terbuka.",
  lift: "Lift bergerak.",
  crane: "Derek atap berputar.",
  meteor: "Bintang jatuh melintas.",
  balloon: "Balon bergoyang.",
  telescope: "Teleskop menemukan bintang.",
  mailbox: "Tutup kotak surat terbuka.",
  lamp: "Lampu menyala hangat.",
  cat: "Kucing meregang.",
};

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
    transition: false,
  });
  const [content, setContent] = useState({ index: 0, bucket: 0 });
  const [char, setChar] = useState<CharState>({
    pose: "walk",
    facing: "right",
    moving: true,
  });
  const [toast, setToast] = useState("");
  const [debug] = useState(
    () =>
      typeof window !== "undefined" &&
      new URLSearchParams(window.location.search).get("debug") === "1",
  );

  const rootRef = useRef<HTMLDivElement>(null);
  const characterRef = useRef<HTMLDivElement>(null);
  const progressRef = useRef(0);
  const contentRef = useRef(content);
  const charRef = useRef(char);
  const idleTimer = useRef(0);
  const toastTimer = useRef(0);
  const frame = useRef(0);
  const lastUiUpdate = useRef(0);
  const restored = useRef(false);

  const floors = useMemo(() => buildProjectFloors(projects), [projects]);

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
      const target = (raw + weight * clamp(local)) * scrollRange();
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

  const showSpot = useCallback((spot: string) => {
    setToast(SPOT_COPY[spot] ?? "Dunia bereaksi.");
    window.clearTimeout(toastTimer.current);
    toastTimer.current = window.setTimeout(() => setToast(""), 2200);
  }, []);

  useEffect(() => {
    const stage = rootRef.current;
    if (!stage) return;
    const stageEl = stage as HTMLDivElement;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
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
      const inTransition = location.transition !== null;
      const displayIndex =
        inTransition && location.transition! >= 0.5
          ? Math.min(chapters.length - 1, location.index + 1)
          : location.index;
      const displayChapter = chapters[displayIndex];
      const displayLocal = inTransition
        ? location.transition! >= 0.5
          ? 0
          : 1
        : location.local;
      const blend = inTransition ? clamp(location.transition!) : 0;
      const nextChapter = inTransition
        ? chapters[Math.min(chapters.length - 1, location.index + 1)]
        : null;

      stageEl.dataset.chapter = displayChapter.id;
      stageEl.dataset.transitionKind = inTransition
        ? chapterById[nextChapter!.id].id
        : "";
      stageEl.style.setProperty("--scene-blend", blend.toFixed(4));
      stageEl.style.setProperty(
        "--transition-mix",
        (Math.sin(blend * Math.PI) * 0.94).toFixed(4),
      );

      const cameraKey = samplePath(characterPaths[displayChapter.id], displayLocal);
      const cameraTrack = cameraPaths[displayChapter.id];
      const cameraTravel = samplePath(cameraTrack, displayLocal);
      const travelOrigin = cameraTrack[0];
      const viewportWidth = window.innerWidth;
      const mobile = viewportWidth < 768;
      const x = mobile
        ? MOBILE_X[displayChapter.id]
        : viewportWidth < 900
          ? Math.max(cameraKey.x, 88)
          : cameraKey.x;
      const y = mobile ? MOBILE_Y[displayChapter.id] : cameraKey.y;
      if (characterRef.current) {
        characterRef.current.style.left = `${x}vw`;
        characterRef.current.style.top = `${y}vh`;
        characterRef.current.dataset.facing = cameraKey.facing;
      }
      const travelScale = mobile ? 0.45 : 1;
      stageEl.style.setProperty(
        "--cam-x",
        ((cameraTravel.x - travelOrigin.x) * travelScale).toFixed(2),
      );
      stageEl.style.setProperty(
        "--cam-y",
        ((cameraTravel.y - travelOrigin.y) * travelScale).toFixed(2),
      );

      const rest = REST_POSE[displayChapter.id];
      const nextChar: CharState = {
        pose: charRef.current.moving ? cameraKey.pose : rest,
        facing: cameraKey.facing,
        moving: charRef.current.moving,
      };
      if (
        nextChar.pose !== charRef.current.pose ||
        nextChar.facing !== charRef.current.facing ||
        nextChar.moving !== charRef.current.moving
      ) {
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
      if (
        now - lastUiUpdate.current > 110 ||
        displayIndex !== ui.baseIndex ||
        inTransition !== ui.transition
      ) {
        lastUiUpdate.current = now;
        const nextUi: UiState = {
          baseIndex: location.index,
          displayIndex,
          progress,
          meter,
          transition: inTransition,
        };
        setUi((previous) => {
          if (
            previous.baseIndex === nextUi.baseIndex &&
            previous.displayIndex === nextUi.displayIndex &&
            previous.transition === nextUi.transition &&
            Math.abs(previous.progress - nextUi.progress) < 0.0005 &&
            previous.meter === nextUi.meter
          ) {
            return previous;
          }
          return nextUi;
        });
      }

      if (!reduced) {
        stageEl.style.setProperty("--char-bob", `${(Math.sin(progress * 40) * 1.4).toFixed(2)}px`);
      }
    }

    const schedule = () => {
      window.clearTimeout(idleTimer.current);
      idleTimer.current = window.setTimeout(() => {
        if (!characterRef.current) return;
        const chapter = chapters[contentRef.current.index];
        const rest = REST_POSE[chapter.id];
        if (charRef.current.moving) {
          const nextChar = { ...charRef.current, moving: false, pose: rest };
          charRef.current = nextChar;
          setChar(nextChar);
        }
      }, 300);
      if (charRef.current.moving === false) {
        const chapter = chapters[contentRef.current.index];
        const nextChar = {
          ...charRef.current,
          moving: true,
          pose: chapter.id === "skills" ? ("swim" as const) : ("walk" as const),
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

  useEffect(() => {
    return () => {
      window.clearTimeout(toastTimer.current);
    };
  }, []);

  const activeChapter = chapters[content.index] ?? chapters[0];
  const incomingIndex = ui.transition
    ? Math.min(chapters.length - 1, ui.baseIndex + 1)
    : null;
  const sceneIndexes = (() => {
    if (ui.transition && incomingIndex !== null) {
      return [ui.baseIndex, incomingIndex];
    }
    const display = content.index;
    const neighbor = display >= chapters.length - 1 ? display - 1 : display + 1;
    return neighbor >= 0 ? [display, neighbor] : [display];
  })();
  const activeSceneChapter =
    ui.transition && ui.baseIndex < (incomingIndex ?? 0)
      ? chapters[ui.baseIndex]
      : chapters[content.index];

  const spacerHeight = `${(totalJourneyWeight + 1) * 100}svh`;

  return (
    <div
      id="ij-top"
      ref={rootRef}
      className={`ij-root${debug ? " is-debug" : ""}`}
      data-chapter="hello"
      data-pose={char.pose}
      style={
        {
          ...MOTION_CSS_VARS,
          "--spacer-height": spacerHeight,
        } as CSSProperties
      }
    >
      <div className="ij-stage">
        <div className="ij-sky" aria-hidden="true">
          <span className="ij-sky__sun" />
          <span className="ij-sky__moon" />
          <span className="ij-sky__stars" />
          <span className="ij-shooting-star ij-shooting-star--a" />
          <span className="ij-shooting-star ij-shooting-star--b" />
          <span className="ij-sky__haze" />
        </div>

        <div className="ij-scenes">
          {sceneIndexes.map((index) => {
            const chapter = chapters[index];
            const role =
              ui.transition && incomingIndex !== null
                ? index === ui.baseIndex
                  ? "current"
                  : "next"
                : index === content.index
                  ? "current"
                  : "next";
            return (
              <Scene
                key={chapter.id}
                id={chapter.id}
                role={role}
                active={role === "current" && !(ui.transition && index !== ui.baseIndex)}
                label={`${chapter.sceneTitle} — ${chapter.title}`}
                onSpot={showSpot}
              />
            );
          })}
        </div>

        <div
          className="ij-character"
          ref={characterRef}
          data-pose={char.pose}
          data-moving={char.moving ? "true" : "false"}
          style={{ left: "12vw", top: "42vh" }}
        >
          <span className="ij-character__bubble">
            {activeSceneChapter.title}
            <em>{activeSceneChapter.directionLabel}</em>
          </span>
          <span className="ij-character__body">
            <Lucky pose={char.pose} facing={char.facing} moving={char.moving} />
          </span>
          <span className="ij-character__shadow" aria-hidden="true" />
        </div>

        <div className="ij-content" key={`${activeChapter.id}-${content.bucket}`}>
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

        <div className="ij-transition" aria-hidden="true">
          <span className="ij-transition__disc" />
          <span className="ij-transition__ring" />
          <span className="ij-transition__word" data-for="skills">Menyelam</span>
          <span className="ij-transition__word" data-for="work">Naik ke permukaan</span>
          <span className="ij-transition__word" data-for="projects">Naik lift</span>
          <span className="ij-transition__word" data-for="honors">Terbang</span>
          <span className="ij-transition__word" data-for="contact">Turun dengan parasut</span>
          <span className="ij-transition__bubbles">
            {Array.from({ length: 8 }, (_, index) => (
              <i key={index} style={{ "--i": index } as CSSProperties} />
            ))}
          </span>
        </div>

        <div className="ij-toast" role="status" aria-live="polite">
          {toast}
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
            <div><dt>transition</dt><dd>{ui.transition ? "yes" : "no"}</dd></div>
            <div><dt>scenes</dt><dd>{sceneIndexes.length}</dd></div>
            <div><dt>floors</dt><dd>{floors.length}</dd></div>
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
