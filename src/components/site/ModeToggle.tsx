"use client";

import { PixelIcon } from "@/components/ui/PixelIcon";

type ModeToggleProps = {
  target: "game" | "classic";
  label: string;
  className?: string;
};

function setMode(target: "game" | "classic") {
  try {
    window.localStorage.setItem("pq-mode", target);
  } catch {
    // Storage can be unavailable in private modes; the query parameter still works.
  }
  const url = new URL(window.location.href);
  url.searchParams.set("mode", target);
  window.location.assign(url.toString());
}

export function ModeToggle({ target, label, className = "" }: ModeToggleProps) {
  return (
    <button
      type="button"
      onClick={() => setMode(target)}
      className={`pixel-btn pixel-btn--ghost pixel-btn--small ${className}`}
      aria-label={`${label} — reload the portfolio in ${target} layout`}
    >
      <PixelIcon
        name={target === "game" ? "gamepad" : "monitor"}
        className="h-3.5 w-3.5"
      />
      {label}
    </button>
  );
}
