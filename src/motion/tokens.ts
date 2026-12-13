/**
 * Motion tokens. Every duration, easing, stagger, and travel distance used by
 * Interactive Mode lives here; components and CSS read from these values.
 */
export const DURATION = {
  micro: 0.2,
  blend: 0.15,
  idleReturn: 0.3,
  entrance: 0.6,
  scene: 1.2,
  header: 0.25,
  reaction: 1.1,
} as const;

export const EASE = {
  pop: "back.out(1.7)",
  settle: "power3.out",
  float: "sine.inOut",
  snap: "power4.out",
  none: "none",
} as const;

export const STAGGER = {
  min: 0.08,
  max: 0.12,
} as const;

/** Camera parallax ratios per scene layer. */
export const PARALLAX = {
  sky: 0.1,
  far: 0.3,
  mid: 0.6,
  main: 1,
  fg: 1.4,
} as const;

/** Shared travel distances (in CSS px unless noted). */
export const DISTANCE = {
  hair: 4,
  bob: 6,
  sway: 10,
  drift: 18,
  rise: 24,
  bubble: 32,
  splash: 44,
  chute: 72,
  balloon: 96,
} as const;

/** CSS mirror of the tokens, applied once on the interactive root. */
export const MOTION_CSS_VARS = {
  "--t-micro": `${DURATION.micro}s`,
  "--t-blend": `${DURATION.blend}s`,
  "--t-idle": `${DURATION.idleReturn}s`,
  "--t-entrance": `${DURATION.entrance}s`,
  "--t-scene": `${DURATION.scene}s`,
  "--t-header": `${DURATION.header}s`,
  "--t-react": `${DURATION.reaction}s`,
  "--e-pop": "cubic-bezier(0.34, 1.56, 0.64, 1)",
  "--e-settle": "cubic-bezier(0.22, 1, 0.36, 1)",
  "--e-float": "cubic-bezier(0.45, 0.05, 0.55, 0.95)",
  "--stagger-min": `${STAGGER.min}s`,
  "--parallax-sky": `${PARALLAX.sky}`,
  "--parallax-far": `${PARALLAX.far}`,
  "--parallax-mid": `${PARALLAX.mid}`,
  "--parallax-main": `${PARALLAX.main}`,
  "--parallax-fg": `${PARALLAX.fg}`,
  "--d-bob": `${DISTANCE.bob}px`,
  "--d-sway": `${DISTANCE.sway}px`,
  "--d-drift": `${DISTANCE.drift}px`,
  "--d-splash": `${DISTANCE.splash}px`,
} as const;
