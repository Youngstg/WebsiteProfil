"use client";

import dynamic from "next/dynamic";
import { useEffect, useState, useSyncExternalStore } from "react";
import type { Profile, Project } from "@/data/schema";
import { BootScreen } from "@/components/game/BootScreen";

const subscribe = () => () => {};

function getModeSnapshot() {
  if (typeof document === "undefined") return false;
  return document.documentElement.dataset.mode === "game";
}

function getServerSnapshot() {
  return false;
}

const GameWorld = dynamic(
  () => import("@/components/game/GameWorld").then((module) => module.GameWorld),
  {
    ssr: false,
    loading: () => <GameLoading />,
  },
);

function GameLoading() {
  return (
    <div id="game-root">
      <div className="boot-overlay">
        <div className="boot-screen">
          <p className="boot-logo">
            Lucky<span>.</span>
          </p>
          <p className="boot-sub">Preparing the studio…</p>
        </div>
      </div>
    </div>
  );
}

export function GameLoader({
  profile,
  projects,
}: {
  profile: Profile;
  projects: Project[];
}) {
  const enabled = useSyncExternalStore(
    subscribe,
    getModeSnapshot,
    getServerSnapshot,
  );
  const [started, setStarted] = useState(false);

  useEffect(() => {
    if (!enabled) return;
    const classic = document.getElementById("classic-root");
    classic?.setAttribute("inert", "");
    return () => classic?.removeAttribute("inert");
  }, [enabled]);

  useEffect(() => {
    if (!enabled || started) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = previousOverflow;
    };
  }, [enabled, started]);

  if (!enabled) return null;

  if (!started) {
    return (
      <div id="game-root">
        <div id="quest-main" tabIndex={-1}>
          <BootScreen onStart={() => setStarted(true)} />
        </div>
      </div>
    );
  }

  return <GameWorld profile={profile} projects={projects} />;
}
