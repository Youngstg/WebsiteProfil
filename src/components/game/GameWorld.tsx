/* eslint-disable @next/next/no-img-element */
"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import type { Profile, Project } from "@/data/schema";
import { questLevels, type QuestLevelId } from "@/lib/levels";
import { QuestHUD } from "@/components/game/QuestHUD";
import {
  AchievementsLevel,
  ExperienceLevel,
  FinishLevel,
  IntroLevel,
  ProjectsLevel,
  SkillsLevel,
} from "@/components/game/levels";

type GameWorldProps = {
  profile: Profile;
  projects: Project[];
};

type RGB = [number, number, number];

const DAY: RGB[] = [
  [191, 227, 242],
  [226, 241, 234],
  [255, 247, 234],
];
const DUSK: RGB[] = [
  [142, 127, 168],
  [246, 179, 154],
  [255, 227, 189],
];
const NIGHT: RGB[] = [
  [42, 44, 77],
  [56, 58, 99],
  [81, 71, 110],
];

function clamp(value: number, min = 0, max = 1) {
  return Math.min(max, Math.max(min, value));
}

function smoothstep(edge0: number, edge1: number, value: number) {
  const x = clamp((value - edge0) / (edge1 - edge0));
  return x * x * (3 - 2 * x);
}

function mixColor(from: RGB, to: RGB, amount: number) {
  const value = clamp(amount);
  const channels = from.map((channel, index) =>
    Math.round(channel + (to[index] - channel) * value)
      .toString(16)
      .padStart(2, "0"),
  );
  return `#${channels.join("")}`;
}

function skyPalette(progress: number) {
  if (progress < 0.5) {
    const t = smoothstep(0, 0.5, progress);
    return DAY.map((color, index) => mixColor(color, DUSK[index], t));
  }
  const t = smoothstep(0.5, 0.88, progress);
  return DUSK.map((color, index) => mixColor(color, NIGHT[index], t));
}

const levelComponents = {
  intro: IntroLevel,
  skills: SkillsLevel,
  experience: ExperienceLevel,
  projects: ProjectsLevel,
  achievements: AchievementsLevel,
  finish: FinishLevel,
};

export function GameWorld({ profile, projects }: GameWorldProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [maxSeen, setMaxSeen] = useState(0);

  const stageRef = useRef<HTMLDivElement>(null);
  const pinRef = useRef<HTMLDivElement>(null);
  const worldRef = useRef<HTMLDivElement>(null);
  const cloudsRef = useRef<HTMLDivElement>(null);
  const farRef = useRef<HTMLDivElement>(null);
  const nearRef = useRef<HTMLDivElement>(null);
  const groundRef = useRef<HTMLDivElement>(null);
  const sunRef = useRef<HTMLImageElement>(null);
  const moonRef = useRef<HTMLImageElement>(null);
  const starsRef = useRef<HTMLDivElement>(null);
  const characterRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<ScrollTrigger | null>(null);
  const activeIndexRef = useRef(0);
  const lastXRef = useRef(0);
  const walkTimerRef = useRef<number | undefined>(undefined);

  useEffect(() => {
    activeIndexRef.current = activeIndex;
  }, [activeIndex]);

  useEffect(() => {
    const classic = document.getElementById("classic-root");
    classic?.setAttribute("inert", "");
    return () => classic?.removeAttribute("inert");
  }, []);

  useEffect(() => {
    window.scrollTo({ top: 0 });
    const frame = requestAnimationFrame(() => {
      stageRef.current?.focus({ preventScroll: true });
      ScrollTrigger.refresh();
    });
    return () => cancelAnimationFrame(frame);
  }, []);

  const jumpTo = useCallback((id: QuestLevelId) => {
    const trigger = triggerRef.current;
    const world = worldRef.current;
    if (!trigger || !world) return;

    const levelElement = world.querySelector<HTMLElement>(
      `[data-level="${id}"]`,
    );
    if (!levelElement) return;

    const viewport = window.innerWidth;
    const distance = Math.max(1, world.scrollWidth - viewport);
    const targetX = clamp(levelElement.offsetLeft - viewport * 0.04, 0, distance);
    const scrollRange = trigger.end - trigger.start;
    const target = trigger.start + (targetX / distance) * scrollRange;

    window.scrollTo({ top: target, behavior: "smooth" });
  }, []);

  useEffect(() => {
    const stage = stageRef.current;
    const pin = pinRef.current;
    const world = worldRef.current;
    if (!stage || !pin || !world) return;

    gsap.registerPlugin(ScrollTrigger);
    ScrollTrigger.config({ ignoreMobileResize: true });

    const trigger = ScrollTrigger.create({
      trigger: stage,
      start: "top top",
      end: () => `+=${Math.max(1, world.scrollWidth - window.innerWidth)}`,
      pin: true,
      scrub: 0.55,
      anticipatePin: 1,
      invalidateOnRefresh: true,
      animation: gsap.to(world, {
        x: () => -Math.max(1, world.scrollWidth - window.innerWidth),
        ease: "none",
      }),
      onUpdate: (self) => {
        const progress = self.progress;
        const viewport = window.innerWidth;
        const distance = Math.max(1, world.scrollWidth - viewport);
        const x = progress * distance;
        const palette = skyPalette(progress);

        pin.style.setProperty("--sky-a", palette[0]);
        pin.style.setProperty("--sky-b", palette[1]);
        pin.style.setProperty("--sky-c", palette[2]);
        stage.style.setProperty("--quest-progress", progress.toFixed(4));

        const night = smoothstep(0.48, 0.82, progress);
        if (starsRef.current) {
          starsRef.current.style.opacity = (night * 0.92).toFixed(3);
        }
        if (sunRef.current) {
          sunRef.current.style.opacity = (
            1 - smoothstep(0.2, 0.62, progress)
          ).toFixed(3);
          sunRef.current.style.transform = `translate(-${(progress * 42).toFixed(
            2,
          )}vw, ${(progress * 16).toFixed(2)}vh)`;
        }
        if (moonRef.current) {
          moonRef.current.style.opacity = smoothstep(0.42, 0.7, progress).toFixed(
            3,
          );
          moonRef.current.style.transform = `translateY(${(
            (1 - progress) * 24
          ).toFixed(2)}vh)`;
        }
        if (cloudsRef.current) {
          cloudsRef.current.style.backgroundPositionX = `${-x * 0.07}px`;
          cloudsRef.current.style.opacity = (
            0.88 - night * 0.5
          ).toFixed(3);
        }
        if (farRef.current) {
          farRef.current.style.backgroundPositionX = `${-x * 0.16}px`;
        }
        if (nearRef.current) {
          nearRef.current.style.backgroundPositionX = `${-x * 0.34}px`;
        }
        if (groundRef.current) {
          groundRef.current.style.backgroundPositionX = `${-x}px`;
        }

        if (characterRef.current) {
          if (x > lastXRef.current + 0.5) {
            characterRef.current.dataset.facing = "right";
          } else if (x < lastXRef.current - 0.5) {
            characterRef.current.dataset.facing = "left";
          }
          characterRef.current.dataset.walking = "true";
          window.clearTimeout(walkTimerRef.current);
          walkTimerRef.current = window.setTimeout(() => {
            if (characterRef.current) {
              characterRef.current.dataset.walking = "false";
            }
          }, 150);
        }
        lastXRef.current = x;

        const focal = x + viewport * 0.36;
        const levels = Array.from(
          world.querySelectorAll<HTMLElement>(".quest-level"),
        );
        let index = 0;
        levels.forEach((level, levelIndex) => {
          if (level.offsetLeft <= focal) index = levelIndex;
        });

        if (index !== activeIndexRef.current) {
          activeIndexRef.current = index;
          setActiveIndex(index);
          setMaxSeen((current) => Math.max(current, index));
        }
      },
    });

    triggerRef.current = trigger;
    ScrollTrigger.refresh();

    return () => {
      window.clearTimeout(walkTimerRef.current);
      trigger.kill();
      triggerRef.current = null;
    };
  }, []);

  useEffect(() => {
    function onKeyDown(event: KeyboardEvent) {
      if (
        event.defaultPrevented ||
        event.metaKey ||
        event.ctrlKey ||
        event.altKey
      ) {
        return;
      }
      const target = event.target as HTMLElement | null;
      if (
        target?.closest(
          "input, textarea, select, [contenteditable='true'], [role='dialog']",
        )
      ) {
        return;
      }

      const current = activeIndexRef.current;
      let next: number | null = null;

      if (
        event.key === "ArrowRight" ||
        event.key === "ArrowDown" ||
        event.key === "PageDown"
      ) {
        next = Math.min(questLevels.length - 1, current + 1);
      } else if (
        event.key === "ArrowLeft" ||
        event.key === "ArrowUp" ||
        event.key === "PageUp"
      ) {
        next = Math.max(0, current - 1);
      } else if (event.key === "Home") {
        next = 0;
      } else if (event.key === "End") {
        next = questLevels.length - 1;
      }

      if (next === null) return;
      event.preventDefault();
      jumpTo(questLevels[next].id);
    }

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [jumpTo]);

  useEffect(() => {
    function onFocusIn(event: FocusEvent) {
      const target = event.target as HTMLElement | null;
      const level = target?.closest<HTMLElement>(".quest-level");
      if (!target || !level) return;
      const rect = target.getBoundingClientRect();
      if (rect.left < 8 || rect.right > window.innerWidth - 8) {
        jumpTo(level.dataset.level as QuestLevelId);
      }
    }

    document.addEventListener("focusin", onFocusIn);
    return () => document.removeEventListener("focusin", onFocusIn);
  }, [jumpTo]);

  return (
    <div id="game-root">
      <div
        ref={stageRef}
        id="quest-main"
        className="quest-stage"
        tabIndex={-1}
        aria-label="Lucky Immanuel Sitanggang — illustrated interactive resume"
      >
        <QuestHUD
          activeIndex={activeIndex}
          maxSeen={maxSeen}
          onJump={jumpTo}
        />

        <div ref={pinRef} className="quest-pin">
          <div className="sky-base" />
          <div ref={starsRef} className="sky-stars" />
          <img
            ref={sunRef}
            src="/world/sun.svg"
            alt=""
            className="sky-celestial sky-sun"
            aria-hidden="true"
          />
          <img
            ref={moonRef}
            src="/world/moon.svg"
            alt=""
            className="sky-celestial sky-moon"
            aria-hidden="true"
          />

          <div
            ref={cloudsRef}
            className="parallax-layer parallax-clouds"
            aria-hidden="true"
          />
          <div
            ref={farRef}
            className="parallax-layer parallax-far"
            aria-hidden="true"
          />
          <div
            ref={nearRef}
            className="parallax-layer parallax-near"
            aria-hidden="true"
          />

          <div ref={worldRef} className="quest-world">
            {questLevels.map((level, index) => {
              const Level = levelComponents[level.id];
              return (
                <section
                  key={level.id}
                  className={`quest-level level-${level.id}`}
                  data-level={level.id}
                  aria-labelledby={`level-${level.id}-title`}
                >
                  <Level
                    profile={profile}
                    projects={projects}
                    seen={maxSeen >= index}
                    onJump={jumpTo}
                  />
                </section>
              );
            })}
          </div>

          <div
            ref={characterRef}
            className="quest-character"
            data-facing="right"
            data-walking="false"
            aria-hidden="true"
          >
            <span className="quest-character__tag">
              {questLevels[activeIndex].title}
            </span>
            <div className="quest-character__window">
              <img
                className="quest-character__img quest-character__img--idle"
                src="/sprites/hero-idle.svg"
                alt=""
                width={256}
                height={64}
                draggable={false}
              />
              <img
                className="quest-character__img quest-character__img--walk"
                src="/sprites/hero-walk.svg"
                alt=""
                width={384}
                height={64}
                draggable={false}
                loading="eager"
              />
            </div>
          </div>

          <div ref={groundRef} className="quest-ground-track" />
        </div>
      </div>
    </div>
  );
}
