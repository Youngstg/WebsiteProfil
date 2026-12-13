"use client";

import { useEffect, useRef, useState } from "react";

const sceneLoaders = {
  hello: () => import("@/scenes/hello"),
  skills: () => import("@/scenes/skills"),
  work: () => import("@/scenes/work"),
  projects: () => import("@/scenes/projects"),
  honors: () => import("@/scenes/honors"),
  contact: () => import("@/scenes/contact"),
} as const;

export type SceneId = keyof typeof sceneLoaders;

const cache = new Map<SceneId, Promise<string>>();

function loadScene(id: SceneId) {
  const existing = cache.get(id);
  if (existing) return existing;
  const promise = sceneLoaders[id]().then((module) => module.default);
  cache.set(id, promise);
  return promise;
}

type SceneProps = {
  id: SceneId;
  role: "current" | "next";
  active: boolean;
  label: string;
  onSpot?: (spot: string) => void;
};

const reactionLabels: Record<string, string> = {
  sun: "The morning sun warms the plaza.",
  cloud: "The cloud drifts across the sky.",
  birds: "The birds take off.",
  clock: "The Jam Gadang clock chimes.",
  flag: "The flag waves.",
  fountain: "The fountain splashes.",
  bubbles: "The bubbles pop.",
  school: "The school of fish scatters.",
  lantern: "The lantern fish glows.",
  camera: "The camera fish flashes.",
  wreck: "The shipwheel turns.",
  chest: "The treasure chest opens.",
  tent: "The base camp tent opens.",
  cabin: "The cabin lamp turns on.",
  radio: "The radio tower sends a signal.",
  hand: "The bionic hand waves.",
  mast: "The network mast pings.",
  summit: "The summit flag snaps in the wind.",
  gate: "The archive gate opens.",
  lift: "The lift cable moves.",
  crane: "The rooftop crane turns.",
  meteor: "A shooting star crosses the sky.",
  balloon: "The balloon sways.",
  telescope: "The telescope finds a star.",
  mailbox: "The mailbox lid opens.",
  lamp: "The lamp flickers warmly.",
  cat: "The cat stretches.",
};

export function Scene({ id, role, active, label, onSpot }: SceneProps) {
  const [svg, setSvg] = useState<string | null>(null);
  const [reaction, setReaction] = useState<string | null>(null);
  const [announcement, setAnnouncement] = useState("");
  const reactionTimer = useRef(0);
  const rootRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let alive = true;
    loadScene(id).then((raw) => {
      if (alive) setSvg(raw);
    });
    return () => {
      alive = false;
    };
  }, [id]);

  useEffect(() => {
    return () => {
      window.clearTimeout(reactionTimer.current);
    };
  }, []);

  function react(spot: string) {
    setAnnouncement(reactionLabels[spot] ?? "The scene reacts.");
    onSpot?.(spot);
    window.clearTimeout(reactionTimer.current);
    setReaction(spot);
    reactionTimer.current = window.setTimeout(() => setReaction(null), 1400);
  }

  function handleClick(event: React.MouseEvent<HTMLDivElement>) {
    const target = (event.target as Element).closest<SVGElement>("[data-spot]");
    if (!target) return;
    react(target.dataset.spot ?? "spot");
  }

  function handleKeyDown(event: React.KeyboardEvent<HTMLDivElement>) {
    if (event.key !== "Enter" && event.key !== " ") return;
    const target = (event.target as Element).closest<SVGElement>("[data-spot]");
    if (!target) return;
    event.preventDefault();
    react(target.dataset.spot ?? "spot");
  }

  return (
    <div
      ref={rootRef}
      className={`ij-scene ij-scene--${id}`}
      data-scene={id}
      data-role={role}
      data-reaction={reaction ?? undefined}
      aria-hidden={active ? undefined : true}
      inert={active ? undefined : true}
      style={{ "--shift-x": 0, "--shift-y": 0 } as React.CSSProperties}
      role="group"
      aria-label={label}
      onClick={handleClick}
      onKeyDown={handleKeyDown}
    >
      {svg ? (
        <div className="ij-scene__art" dangerouslySetInnerHTML={{ __html: svg }} />
      ) : (
        <div className="ij-scene__loading" aria-hidden="true" />
      )}
      <div className="ij-scene__tint" aria-hidden="true" />
      <p className="sr-only" aria-live="polite">
        {announcement}
      </p>
    </div>
  );
}
