"use client";

import { useEffect, useRef, useState } from "react";

type Target = React.RefObject<Element | null>;

/**
 * Measures the screen-space distance between an element and the mascot.
 * Used for object reactions when the character walks, swims, or climbs near
 * a mailbox, treasure chest, clock, or constellation.
 */
export function useProximity(ref: Target, radius = 180, enabled = true) {
  const [distance, setDistance] = useState(Number.POSITIVE_INFINITY);
  const frameRef = useRef(0);

  useEffect(() => {
    if (!enabled) {
      return;
    }
    const target = ref.current;
    if (!target) return;

    let alive = true;
    const measure = () => {
      frameRef.current = 0;
      if (!alive) return;
      const character = document.querySelector(".ij-character");
      if (!character) return;
      const a = target.getBoundingClientRect();
      const b = character.getBoundingClientRect();
      if (!a.width || !b.width) return;
      const dx = a.left + a.width / 2 - (b.left + b.width / 2);
      const dy = a.top + a.height / 2 - (b.top + b.height / 2);
      setDistance(Math.round(Math.hypot(dx, dy)));
    };
    const schedule = () => {
      if (frameRef.current) return;
      frameRef.current = requestAnimationFrame(measure);
    };

    measure();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    const timer = window.setInterval(measure, 700);
    return () => {
      alive = false;
      if (frameRef.current) cancelAnimationFrame(frameRef.current);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      window.clearInterval(timer);
    };
  }, [enabled, radius, ref]);

  return {
    distance,
    near: enabled && distance <= radius,
    radius,
  };
}
