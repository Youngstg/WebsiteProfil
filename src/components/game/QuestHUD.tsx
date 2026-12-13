"use client";

import { useEffect, useRef } from "react";
import { questLevels, type QuestLevelId } from "@/lib/levels";
import { ModeToggle } from "@/components/site/ModeToggle";
import { PixelIcon } from "@/components/ui/PixelIcon";

type QuestHUDProps = {
  activeIndex: number;
  maxSeen: number;
  onJump: (id: QuestLevelId) => void;
};

export function QuestHUD({ activeIndex, maxSeen, onJump }: QuestHUDProps) {
  const levelsRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const nav = levelsRef.current;
    const active = nav?.querySelector<HTMLElement>('[aria-current="step"]');
    if (!nav || !active) return;
    const navRect = nav.getBoundingClientRect();
    const activeRect = active.getBoundingClientRect();
    if (activeRect.left < navRect.left || activeRect.right > navRect.right) {
      nav.scrollBy({
        left: activeRect.left - navRect.left - 8,
        behavior: "smooth",
      });
    }
  }, [activeIndex]);

  return (
    <div className="quest-hud">
      <div className="quest-hud-bar">
        <a
          href="#quest-main"
          className="hud-brand hidden lg:inline-flex"
          aria-label="Lucky Immanuel Sitanggang — back to the top"
        >
          Lucky<span>.</span>
        </a>

        <nav aria-label="Resume chapters" className="quest-hud-levels" ref={levelsRef}>
          {questLevels.map((level, index) => {
            const state =
              index === activeIndex
                ? "active"
                : index < maxSeen
                  ? "seen"
                  : "locked";

            return (
              <button
                key={level.id}
                type="button"
                className="quest-level-tab"
                data-level-id={level.id}
                data-state={state}
                aria-current={index === activeIndex ? "step" : undefined}
                aria-label={`${level.index}. ${level.short} — Chapter ${level.index}: ${level.title}. ${level.description}`}
                onClick={() => onJump(level.id)}
              >
                {level.index}. {level.short}
              </button>
            );
          })}
        </nav>

        <div className="flex shrink-0 items-center gap-1.5">
          <a
            className="pixel-btn pixel-btn--ghost pixel-btn--small hidden sm:inline-flex"
            href="/cv.pdf"
            download
            aria-label="Download CV as PDF"
          >
            <PixelIcon name="download" className="h-3 w-3" />
            CV
          </a>
          <ModeToggle target="classic" label="Classic" />
        </div>

        <div className="quest-progress" aria-hidden="true">
          <div className="quest-progress-fill" />
          <div className="quest-progress-hits">
            {questLevels.map((level) => (
              <button
                key={level.id}
                type="button"
                tabIndex={-1}
                aria-label={`Jump to ${level.title}`}
                onClick={() => onJump(level.id)}
              />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
