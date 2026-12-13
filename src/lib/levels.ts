export const CHAPTER_IDS = [
  "hello",
  "skills",
  "work",
  "projects",
  "honors",
  "contact",
] as const;

export type ChapterId = (typeof CHAPTER_IDS)[number];

export type Chapter = {
  id: ChapterId;
  index: number;
  title: string;
  eyebrow: string;
  blurb: string;
  sceneTitle: string;
  direction: "walk" | "dive" | "climb" | "rise" | "descend";
  directionLabel: string;
  accent: string;
  accentSoft: string;
  meter: {
    label: string;
    from: number;
    to: number;
    unit: string;
    decimals?: number;
  };
  dwells: number[];
};

export const chapters: Chapter[] = [
  {
    id: "hello",
    index: 1,
    title: "Hello",
    eyebrow: "Pagi di Jam Gadang",
    blurb:
      "Lucky builds accessible AI and full-stack products. Start in Bukittinggi, then follow the path down, up, and into the sky.",
    sceneTitle: "Alun-alun Jam Gadang",
    direction: "walk",
    directionLabel: "Berjalan",
    accent: "#7FC4E8",
    accentSoft: "#DDF1FA",
    meter: { label: "Ketinggian", from: 16, to: 18, unit: "m" },
    dwells: [0.35, 0.72],
  },
  {
    id: "skills",
    index: 2,
    title: "Skills",
    eyebrow: "Lima kedalaman",
    blurb:
      "Thirty skills, five zones. Fish size is the skill level: anchovy, puffer, snapper, tuna, then a small whale.",
    sceneTitle: "Terumbu hingga dasar laut",
    direction: "dive",
    directionLabel: "Menyelam",
    accent: "#2E9EA8",
    accentSoft: "#C9EEF0",
    meter: { label: "Kedalaman", from: 0, to: 120, unit: "m" },
    dwells: [0.15, 0.33, 0.51, 0.69, 0.87],
  },
  {
    id: "work",
    index: 3,
    title: "Work",
    eyebrow: "Ketinggian = kronologi",
    blurb:
      "Base camp is ITERA. Every post above it is a later chapter of the same climb, with the summit flag at Cum Laude 2026.",
    sceneTitle: "Gunung karier",
    direction: "climb",
    directionLabel: "Mendaki",
    accent: "#6E8C5A",
    accentSoft: "#E7EAD8",
    meter: { label: "Ketinggian", from: 0, to: 2400, unit: "m" },
    dwells: [0.12, 0.28, 0.44, 0.6, 0.76, 0.9],
  },
  {
    id: "projects",
    index: 4,
    title: "Projects",
    eyebrow: "Menara 28 ruangan",
    blurb:
      "Seven floors, one lift. The showcase sits on floor one, categories above it, and the coursework archive at the top.",
    sceneTitle: "Menara proyek",
    direction: "rise",
    directionLabel: "Naik",
    accent: "#9A6AA6",
    accentSoft: "#F2E3EF",
    meter: { label: "Lantai", from: 1, to: 7, unit: "" },
    dwells: [0.14, 0.28, 0.42, 0.56, 0.7, 0.84, 0.95],
  },
  {
    id: "honors",
    index: 5,
    title: "Honors",
    eyebrow: "Rasi malam",
    blurb:
      "Six achievements as constellations. Drift closer and the stars connect; the numbers count up from zero.",
    sceneTitle: "Langit berbintang",
    direction: "rise",
    directionLabel: "Naik",
    accent: "#314A86",
    accentSoft: "#DCE4F7",
    meter: { label: "Ketinggian", from: 3000, to: 12000, unit: "m" },
    dwells: [0.16, 0.32, 0.48, 0.64, 0.8, 0.93],
  },
  {
    id: "contact",
    index: 6,
    title: "Contact",
    eyebrow: "Turun ke alun-alun",
    blurb:
      "A parachute brings the journey back to Jam Gadang at night. The mailbox is open; the CV and social links are here too.",
    sceneTitle: "Jam Gadang malam",
    direction: "descend",
    directionLabel: "Turun",
    accent: "#B8863B",
    accentSoft: "#F7E7C6",
    meter: { label: "Ketinggian", from: 1400, to: 16, unit: "m" },
    dwells: [0.3, 0.62],
  },
];

export const chapterById = Object.fromEntries(
  chapters.map((chapter) => [chapter.id, chapter]),
) as Record<ChapterId, Chapter>;

export type CharacterPose =
  | "idle"
  | "walk"
  | "wave"
  | "point"
  | "jump"
  | "fall"
  | "swim"
  | "climb"
  | "lift"
  | "balloon"
  | "parachute"
  | "celebrate";

export type CharacterKey = {
  at: number;
  /** Screen position in vw. */
  x: number;
  /** Screen position in vh, measured from the top. */
  y: number;
  pose: CharacterPose;
  facing?: "left" | "right";
};

export const characterPaths: Record<ChapterId, CharacterKey[]> = {
  hello: [
    { at: 0, x: 79, y: 42, pose: "walk", facing: "right" },
    { at: 0.34, x: 80, y: 41, pose: "walk", facing: "right" },
    { at: 0.48, x: 80, y: 40, pose: "wave", facing: "right" },
    { at: 0.6, x: 80, y: 42, pose: "walk", facing: "right" },
    { at: 0.84, x: 80, y: 33, pose: "jump", facing: "right" },
    { at: 0.93, x: 80, y: 42, pose: "fall", facing: "right" },
    { at: 1, x: 80, y: 42, pose: "idle", facing: "right" },
  ],
  skills: [
    { at: 0, x: 79, y: 34, pose: "jump", facing: "right" },
    { at: 0.07, x: 80, y: 36, pose: "swim", facing: "right" },
    { at: 0.28, x: 80, y: 40, pose: "swim", facing: "left" },
    { at: 0.5, x: 79, y: 44, pose: "swim", facing: "right" },
    { at: 0.72, x: 80, y: 48, pose: "swim", facing: "left" },
    { at: 0.9, x: 79, y: 50, pose: "swim", facing: "right" },
    { at: 1, x: 80, y: 50, pose: "swim", facing: "right" },
  ],
  work: [
    { at: 0, x: 80, y: 50, pose: "walk", facing: "right" },
    { at: 0.14, x: 81, y: 47, pose: "climb", facing: "right" },
    { at: 0.32, x: 80, y: 43, pose: "climb", facing: "right" },
    { at: 0.52, x: 81, y: 40, pose: "climb", facing: "right" },
    { at: 0.72, x: 80, y: 36, pose: "climb", facing: "right" },
    { at: 0.88, x: 81, y: 33, pose: "celebrate", facing: "right" },
    { at: 1, x: 80, y: 33, pose: "idle", facing: "right" },
  ],
  projects: [
    { at: 0, x: 82, y: 47, pose: "walk", facing: "right" },
    { at: 0.14, x: 82, y: 44, pose: "lift", facing: "right" },
    { at: 0.84, x: 81, y: 34, pose: "lift", facing: "right" },
    { at: 0.94, x: 80, y: 33, pose: "walk", facing: "left" },
    { at: 1, x: 80, y: 33, pose: "idle", facing: "left" },
  ],
  honors: [
    { at: 0, x: 81, y: 36, pose: "balloon", facing: "right" },
    { at: 0.5, x: 80, y: 33, pose: "balloon", facing: "right" },
    { at: 1, x: 81, y: 31, pose: "balloon", facing: "right" },
  ],
  contact: [
    { at: 0, x: 81, y: 31, pose: "parachute", facing: "right" },
    { at: 0.38, x: 80, y: 34, pose: "parachute", facing: "right" },
    { at: 0.64, x: 80, y: 38, pose: "parachute", facing: "right" },
    { at: 0.78, x: 80, y: 41, pose: "fall", facing: "right" },
    { at: 0.88, x: 80, y: 43, pose: "celebrate", facing: "right" },
    { at: 1, x: 80, y: 43, pose: "idle", facing: "right" },
  ],
};

/** Camera keyframes in vw / vh. The camera moves down, then up, then down. */
export const cameraPaths: Record<ChapterId, CharacterKey[]> = {
  hello: [
    { at: 0, x: 0, y: 0, pose: "idle" },
    { at: 1, x: 36, y: 2, pose: "idle" },
  ],
  skills: [
    { at: 0, x: 36, y: 2, pose: "idle" },
    { at: 1, x: 40, y: 96, pose: "idle" },
  ],
  work: [
    { at: 0, x: 40, y: 96, pose: "idle" },
    { at: 1, x: 46, y: -8, pose: "idle" },
  ],
  projects: [
    { at: 0, x: 46, y: -8, pose: "idle" },
    { at: 1, x: 54, y: -112, pose: "idle" },
  ],
  honors: [
    { at: 0, x: 54, y: -112, pose: "idle" },
    { at: 1, x: 58, y: -216, pose: "idle" },
  ],
  contact: [
    { at: 0, x: 58, y: -216, pose: "idle" },
    { at: 1, x: 58, y: -112, pose: "idle" },
  ],
};

export const chapterWeights: Record<ChapterId, number> = {
  hello: 0.9,
  skills: 1.55,
  work: 1.35,
  projects: 1.85,
  honors: 1.1,
  contact: 1,
};

export const TRANSITION_WEIGHT = 0.26;

export const totalJourneyWeight =
  chapters.reduce((sum, chapter) => sum + chapterWeights[chapter.id], 0) +
  TRANSITION_WEIGHT * (chapters.length - 1);

export type JourneyLocation = {
  index: number;
  chapter: Chapter;
  /** Chapter-local progress after the dwell curve. */
  local: number;
  /** Raw chapter-local progress. */
  rawLocal: number;
  /** Transition progress when between chapters, otherwise null. */
  transition: number | null;
  next?: Chapter;
};

function clamp(value: number, min = 0, max = 1) {
  return Math.min(max, Math.max(min, value));
}

/** Slow the camera to roughly 35% near each content stop. */
export function applyDwell(local: number, stops: number[]) {
  let value = local;
  const width = 0.045;
  for (const stop of stops) {
    if (Math.abs(value - stop) < width) {
      value = stop + (value - stop) * 0.35;
    }
  }
  return clamp(value);
}

export function chapterStart(index: number) {
  let cursor = 0;
  for (let i = 0; i < index; i += 1) {
    cursor += chapterWeights[chapters[i].id] + TRANSITION_WEIGHT;
  }
  return cursor / totalJourneyWeight;
}

export function locateJourney(progress: number): JourneyLocation {
  const scaled = clamp(progress) * totalJourneyWeight;
  let cursor = 0;

  for (let index = 0; index < chapters.length; index += 1) {
    const chapter = chapters[index];
    const weight = chapterWeights[chapter.id];
    if (scaled < cursor + weight || index === chapters.length - 1) {
      const rawLocal = clamp((scaled - cursor) / weight);
      return {
        index,
        chapter,
        local: applyDwell(rawLocal, chapter.dwells),
        rawLocal,
        transition: null,
      };
    }
    cursor += weight;
    if (scaled < cursor + TRANSITION_WEIGHT && index < chapters.length - 1) {
      return {
        index,
        chapter,
        local: 1,
        rawLocal: 1,
        transition: (scaled - cursor) / TRANSITION_WEIGHT,
        next: chapters[index + 1],
      };
    }
    cursor += TRANSITION_WEIGHT;
  }

  const last = chapters.length - 1;
  return {
    index: last,
    chapter: chapters[last],
    local: 1,
    rawLocal: 1,
    transition: null,
  };
}

export function samplePath(keys: CharacterKey[], progress: number) {
  const t = clamp(progress);
  let index = 0;
  for (let i = 0; i < keys.length; i += 1) {
    if (keys[i].at <= t) index = i;
  }
  const current = keys[index];
  const next = keys[Math.min(index + 1, keys.length - 1)];
  const span = Math.max(0.0001, next.at - current.at);
  const local = clamp((t - current.at) / span);
  return {
    x: current.x + (next.x - current.x) * local,
    y: current.y + (next.y - current.y) * local,
    pose: current.pose,
    facing:
      current.facing ??
      (next.x < current.x ? ("left" as const) : ("right" as const)),
  };
}

export function chapterMeter(chapter: Chapter, local: number) {
  const value = chapter.meter.from + (chapter.meter.to - chapter.meter.from) * clamp(local);
  const rounded = chapter.meter.decimals
    ? value.toFixed(chapter.meter.decimals)
    : Math.round(value).toLocaleString("en-US");
  return `${rounded}${chapter.meter.unit ? ` ${chapter.meter.unit}` : ""}`;
}
