"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import type { CharacterPose } from "@/lib/levels";
import { DURATION } from "@/motion/tokens";

const C = {
  ink: "#14122B",
  inkSoft: "#2D2A45",
  cream: "#FBF0DD",
  white: "#FFF9EE",
  yellow: "#FFD23F",
  yellowDeep: "#E7AF2A",
  coral: "#E9836C",
  teal: "#2E9EA8",
  skin: "#E9B891",
  skinShade: "#DDA47C",
  hair: "#241E2E",
  trousers: "#2F3A5C",
  shoe: "#F4E4C8",
  glass: "#BFE8F5",
};

export function Lucky({
  pose = "idle",
  facing = "right",
  moving = false,
  className = "",
}: {
  pose?: CharacterPose;
  facing?: "left" | "right";
  moving?: boolean;
  className?: string;
}) {
  const rootRef = useRef<SVGSVGElement>(null);

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;

    const ctx = gsap.context(() => {
      const q = gsap.utils.selector(root);
      const armL = q(".lucky-arm--left");
      const armR = q(".lucky-arm--right");
      const legL = q(".lucky-leg--left");
      const legR = q(".lucky-leg--right");
      const head = q(".lucky-head");
      const body = q(".lucky-body");
      const chute = q(".lucky-chute");
      const rope = q(".lucky-rope");
      const stick = q(".lucky-stick");
      const lids = q(".lucky-lids");
      const scarf = q(".lucky-scarf");
      const laptop = q(".lucky-laptop");

      gsap.set([armL, armR, legL, legR, head, body, chute, rope, stick, scarf, laptop], {
        transformOrigin: "50% 50%",
      });
      gsap.set(chute, { opacity: 0, y: -18 });
      gsap.set(rope, { opacity: 0 });
      gsap.set(stick, { opacity: 0 });
      gsap.set(lids, { scaleY: 0, transformOrigin: "50% 50%" });
      gsap.set(root, { rotation: 0, y: 0 });
      gsap.set(body, { y: 0, scaleY: 1, rotation: 0 });
      gsap.set(head, { rotation: 0, y: 0 });
      gsap.set([armL, armR], { rotation: 0 });
      gsap.set([legL, legR], { rotation: 0 });
      gsap.set(laptop, { opacity: pose === "idle" || pose === "point" ? 1 : 0 });

      const blend = { duration: DURATION.blend, ease: "power2.out" };

      const breathe = () => {
        gsap.to(body, {
          scaleY: 1.018,
          y: -2,
          duration: 1.5,
          ease: "sine.inOut",
          yoyo: true,
          repeat: -1,
        });
        gsap.to(head, {
          y: -1.5,
          duration: 1.7,
          ease: "sine.inOut",
          yoyo: true,
          repeat: -1,
        });
      };

      const blink = () => {
        const tl = gsap.timeline({ repeat: -1, repeatDelay: 3.4 });
        tl.to(lids, { scaleY: 1, duration: 0.07, ease: "power2.in" })
          .to(lids, { scaleY: 0, duration: 0.1, ease: "power2.out" });
      };

      switch (pose) {
        case "walk": {
          const tl = gsap.timeline({ repeat: -1, yoyo: true, defaults: { duration: 0.32, ease: "sine.inOut" } });
          tl.to(armL, { rotation: 24, ...blend }, 0)
            .to(armR, { rotation: -28, ...blend }, 0)
            .to(legL, { rotation: -20, ...blend }, 0)
            .to(legR, { rotation: 20, ...blend }, 0)
            .to(body, { y: -5, ...blend }, 0)
            .to(head, { rotation: -2, ...blend }, 0);
          break;
        }
        case "wave": {
          gsap.to(armR, { rotation: -138, duration: 0.35, ease: "back.out(1.7)" });
          gsap.to(head, { rotation: -5, duration: 0.35, ease: "power2.out" });
          gsap.to(armR, {
            rotation: -112,
            duration: 0.55,
            ease: "sine.inOut",
            yoyo: true,
            repeat: -1,
            delay: 0.35,
          });
          breathe();
          break;
        }
        case "point": {
          gsap.to(armR, { rotation: -96, duration: 0.4, ease: "power3.out" });
          gsap.to(body, { rotation: 4, duration: 0.4, ease: "power3.out" });
          gsap.to(head, { rotation: 4, duration: 0.4, ease: "power3.out" });
          breathe();
          break;
        }
        case "jump": {
          gsap.to(root, { y: -16, duration: 0.38, ease: "back.out(1.7)" });
          gsap.to(armL, { rotation: 148, ...blend });
          gsap.to(armR, { rotation: -148, ...blend });
          gsap.to(legL, { rotation: 18, ...blend });
          gsap.to(legR, { rotation: -18, ...blend });
          gsap.to(body, { scaleY: 1.05, scaleX: 0.97, ...blend });
          break;
        }
        case "fall": {
          gsap.to(root, { y: 4, duration: 0.5, ease: "power2.out" });
          gsap.to(armL, { rotation: 30, duration: 0.5, ease: "power2.out", yoyo: true, repeat: -1 });
          gsap.to(armR, { rotation: -30, duration: 0.5, ease: "power2.out", yoyo: true, repeat: -1 });
          gsap.to(legL, { rotation: 12, duration: 0.55, ease: "sine.inOut", yoyo: true, repeat: -1 });
          gsap.to(legR, { rotation: -12, duration: 0.55, ease: "sine.inOut", yoyo: true, repeat: -1 });
          break;
        }
        case "swim": {
          gsap.to(root, { rotation: -14, duration: 0.3, ease: "power2.out" });
          const tl = gsap.timeline({ repeat: -1, defaults: { duration: 0.4, ease: "sine.inOut" } });
          tl.to(armL, { rotation: 72, ...blend }, 0)
            .to(armR, { rotation: -58, ...blend }, 0)
            .to(legL, { rotation: -18, ...blend }, 0)
            .to(legR, { rotation: 18, ...blend }, 0.2)
            .to(root, { y: -7, ...blend }, 0);
          break;
        }
        case "climb": {
          gsap.to(stick, { opacity: 1, duration: 0.2 });
          const tl = gsap.timeline({ repeat: -1, defaults: { duration: 0.46, ease: "sine.inOut" } });
          tl.to(armL, { rotation: 152, ...blend }, 0)
            .to(armR, { rotation: -104, ...blend }, 0)
            .to(legL, { rotation: 20, ...blend }, 0)
            .to(legR, { rotation: -16, ...blend }, 0)
            .to(head, { y: -3, ...blend }, 0)
            .to(armL, { rotation: 104, ...blend }, 0.46)
            .to(armR, { rotation: -152, ...blend }, 0.46)
            .to(legL, { rotation: -16, ...blend }, 0.46)
            .to(legR, { rotation: 20, ...blend }, 0.46);
          break;
        }
        case "lift": {
          gsap.to(armL, { rotation: 146, ...blend });
          gsap.to(armR, { rotation: -146, ...blend });
          gsap.to(body, { y: -5, duration: 1.1, ease: "sine.inOut", yoyo: true, repeat: -1 });
          gsap.to(head, { rotation: -3, ...blend });
          break;
        }
        case "balloon": {
          gsap.to(rope, { opacity: 1, duration: 0.3 });
          gsap.to(armL, { rotation: 132, ...blend });
          gsap.to(armR, { rotation: -132, ...blend });
          gsap.to(root, {
            rotation: 2.4,
            duration: 2.2,
            ease: "sine.inOut",
            yoyo: true,
            repeat: -1,
          });
          gsap.to(body, { y: -5, duration: 1.8, ease: "sine.inOut", yoyo: true, repeat: -1 });
          break;
        }
        case "parachute": {
          gsap.to(chute, { opacity: 1, y: 0, duration: 0.45, ease: "power3.out" });
          gsap.to(armL, { rotation: 136, ...blend });
          gsap.to(armR, { rotation: -136, ...blend });
          gsap.to(root, {
            rotation: 3.2,
            duration: 1.8,
            ease: "sine.inOut",
            yoyo: true,
            repeat: -1,
          });
          gsap.to(legL, { rotation: 10, duration: 1.2, ease: "sine.inOut", yoyo: true, repeat: -1 });
          gsap.to(legR, { rotation: -10, duration: 1.2, ease: "sine.inOut", yoyo: true, repeat: -1 });
          break;
        }
        case "celebrate": {
          const tl = gsap.timeline({ repeat: -1, repeatDelay: 0.6 });
          tl.to(root, { y: -18, duration: 0.32, ease: "back.out(1.7)" })
            .to(root, { y: 0, duration: 0.3, ease: "power2.in" })
            .to(armL, { rotation: 156, duration: 0.2 }, 0)
            .to(armR, { rotation: -156, duration: 0.2 }, 0)
            .to(armL, { rotation: 132, duration: 0.2 }, 0.3)
            .to(armR, { rotation: -132, duration: 0.2 }, 0.3);
          break;
        }
        default: {
          breathe();
          blink();
          gsap.to(armL, { rotation: -3, duration: 1.4, ease: "sine.inOut", yoyo: true, repeat: -1 });
          gsap.to(armR, { rotation: 3, duration: 1.4, ease: "sine.inOut", yoyo: true, repeat: -1 });
        }
      }

      if (moving && pose === "idle") {
        gsap.to(body, { y: -4, duration: 0.4, ease: "sine.inOut", yoyo: true, repeat: -1 });
      }
    }, root);

    return () => ctx.revert();
  }, [moving, pose]);

  return (
    <svg
      ref={rootRef}
      viewBox="0 0 220 300"
      className={`lucky ${className}`}
      data-pose={pose}
      data-facing={facing}
      data-moving={moving ? "true" : "false"}
      aria-hidden="true"
      focusable="false"
    >
      <g className="lucky-flip" style={{ transform: facing === "left" ? "scaleX(-1)" : undefined, transformOrigin: "50% 50%" }}>
        <ellipse className="lucky-shadow" cx="110" cy="268" rx="48" ry="9" fill={C.ink} opacity=".16" />

        <g className="lucky-chute">
          <path
            d="M30 54c0-46 36-78 80-78s80 32 80 78c-20-12-38-18-54-18-10 0-18 4-26 12-8-8-16-12-26-12-16 0-34 6-54 18Z"
            fill={C.coral}
          />
          <path d="M54 44c10-24 30-40 56-40s46 16 56 40" fill="none" stroke={C.yellow} strokeWidth="7" opacity=".8" />
          <path d="M62 52 92 108M158 52 128 108M110 18v90" stroke={C.cream} strokeWidth="3" opacity=".75" fill="none" />
        </g>

        <g className="lucky-rope" fill="none" stroke={C.cream} strokeWidth="3" opacity=".85">
          <path d="M82 112C76 70 100 24 110 2M138 112c6-42-18-88-28-110" />
        </g>

        <g className="lucky-stick">
          <path d="M158 118 176 264" stroke={C.inkSoft} strokeWidth="6" strokeLinecap="round" />
          <path d="M170 250c8 4 14 4 20 0" stroke={C.inkSoft} strokeWidth="6" strokeLinecap="round" fill="none" />
        </g>

        <g className="lucky-body">
          <g className="lucky-leg lucky-leg--left">
            <path d="M92 190v54c0 8 4 12 12 12s12-4 12-12v-54" fill={C.trousers} />
            <path d="M90 248c0-8 6-12 14-12h14c8 0 12 4 12 12v6c0 6-4 10-12 10H98c-8 0-8-6-8-16Z" fill={C.shoe} />
            <path d="M98 258h26" stroke={C.ink} strokeWidth="3" strokeLinecap="round" opacity=".25" />
          </g>
          <g className="lucky-leg lucky-leg--right">
            <path d="M122 190v54c0 8 4 12 12 12s12-4 12-12v-54" fill={C.trousers} />
            <path d="M120 248c0-8 6-12 14-12h14c8 0 12 4 12 12v6c0 6-4 10-12 10h-20c-8 0-8-6-8-16Z" fill={C.shoe} />
            <path d="M128 258h26" stroke={C.ink} strokeWidth="3" strokeLinecap="round" opacity=".25" />
          </g>

          <path d="M78 122c0-16 14-28 32-28s32 12 32 28v58c0 14-12 24-32 24s-32-10-32-24Z" fill={C.yellow} />
          <path d="M110 94v110" stroke={C.yellowDeep} strokeWidth="4" opacity=".55" />
          <path d="M86 178c14 8 34 8 48 0" fill="none" stroke={C.yellowDeep} strokeWidth="4" opacity=".6" />
          <g className="lucky-scarf">
            <path d="M84 100c16 8 36 8 52 0l6 18c-20 10-44 10-64 0Z" fill={C.teal} />
            <path d="M88 116c-6 22-14 34-24 42 14 6 28-2 38-28Z" fill={C.teal} opacity=".85" />
          </g>

          <g className="lucky-laptop">
            <rect x="76" y="146" width="68" height="42" rx="8" fill={C.ink} />
            <rect x="81" y="151" width="58" height="32" rx="4" fill={C.glass} />
            <path d="M88 160h22M88 168h34M88 176h16" stroke={C.ink} strokeWidth="2" strokeLinecap="round" opacity=".55" />
            <path d="M70 192h80l6 10H64Z" fill={C.cream} />
            <path d="M84 196h52" stroke={C.ink} strokeWidth="3" strokeLinecap="round" opacity=".35" />
          </g>

          <g className="lucky-arm lucky-arm--left">
            <path d="M82 116c-12 4-18 16-16 30l8 22" fill="none" stroke={C.yellow} strokeWidth="18" strokeLinecap="round" />
            <circle cx="76" cy="170" r="10" fill={C.skin} />
          </g>
          <g className="lucky-arm lucky-arm--right">
            <path d="M138 116c12 4 18 16 16 30l-8 22" fill="none" stroke={C.yellow} strokeWidth="18" strokeLinecap="round" />
            <circle cx="144" cy="170" r="10" fill={C.skin} />
          </g>

          <g className="lucky-head">
            <path d="M76 76c0 26 15 44 34 44s34-18 34-44" fill={C.skinShade} opacity=".55" />
            <circle cx="110" cy="64" r="35" fill={C.skin} />
            <path
              d="M76 62c0-24 16-38 34-38 20 0 34 16 34 38 0 6-2 10-4 12-2-16-12-24-30-24s-28 8-30 24c-2-2-4-6-4-12Z"
              fill={C.hair}
            />
            <path d="M78 48c10-16 26-22 44-20 10 2 18 8 22 18-18-8-46-8-66 2Z" fill={C.hair} />
            <circle cx="126" cy="32" r="12" fill={C.hair} />
            <g className="lucky-glasses">
              <circle cx="95" cy="66" r="11" fill={C.white} opacity=".4" stroke={C.ink} strokeWidth="3" />
              <circle cx="125" cy="66" r="11" fill={C.white} opacity=".4" stroke={C.ink} strokeWidth="3" />
              <path d="M106 66h8" stroke={C.ink} strokeWidth="3" />
            </g>
            <g className="lucky-eyes" fill={C.ink}>
              <circle cx="95" cy="66" r="3.3" />
              <circle cx="125" cy="66" r="3.3" />
            </g>
            <g className="lucky-lids" fill={C.skin}>
              <rect x="88" y="61" width="14" height="10" rx="5" />
              <rect x="118" y="61" width="14" height="10" rx="5" />
            </g>
            <path className="lucky-mouth" d="M103 83c4 3 10 3 14 0" fill="none" stroke={C.ink} strokeWidth="2.5" strokeLinecap="round" />
            <circle cx="85" cy="80" r="4.5" fill={C.coral} opacity=".35" />
            <circle cx="135" cy="80" r="4.5" fill={C.coral} opacity=".35" />
          </g>
        </g>
      </g>
    </svg>
  );
}
