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
    eyebrow: "Pagi di Bukittinggi",
    blurb:
      "Lucky builds accessible AI and full-stack products. Walk from a bright morning in Bukittinggi into the night.",
    direction: "walk",
    directionLabel: "Berjalan",
    accent: "#7FC4E8",
    accentSoft: "#DDF1FA",
    meter: { label: "Waktu", from: 7, to: 10, unit: ":00" },
    dwells: [0.35, 0.72],
  },
  {
    id: "skills",
    index: 2,
    title: "Skills",
    eyebrow: "Lima tingkat",
    blurb:
      "Thirty skills, five levels. Each level opens a shorter, plainer note about the work.",
    direction: "walk",
    directionLabel: "Berjalan",
    accent: "#2E9EA8",
    accentSoft: "#C9EEF0",
    meter: { label: "Waktu", from: 10, to: 13, unit: ":00" },
    dwells: [0.15, 0.33, 0.51, 0.69, 0.87],
  },
  {
    id: "work",
    index: 3,
    title: "Work",
    eyebrow: "Kronologi",
    blurb:
      "ITERA is the base. Each role beside the path is a later chapter, with Cum Laude 2026 as the last stop.",
    direction: "walk",
    directionLabel: "Berjalan",
    accent: "#6E8C5A",
    accentSoft: "#E7EAD8",
    meter: { label: "Waktu", from: 13, to: 16, unit: ":00" },
    dwells: [0.12, 0.28, 0.44, 0.6, 0.76, 0.9],
  },
  {
    id: "projects",
    index: 4,
    title: "Projects",
    eyebrow: "Karya pilihan",
    blurb:
      "Six featured builds, their categories, and the coursework archive. Plain summaries, no screenshots.",
    direction: "walk",
    directionLabel: "Berjalan",
    accent: "#9A6AA6",
    accentSoft: "#F2E3EF",
    meter: { label: "Waktu", from: 16, to: 18, unit: ":00" },
    dwells: [0.14, 0.28, 0.42, 0.56, 0.7, 0.84, 0.95],
  },
  {
    id: "honors",
    index: 5,
    title: "Honors",
    eyebrow: "Malam berbintang",
    blurb:
      "Six achievements, one at a time. Pick one to read the short note.",
    direction: "walk",
    directionLabel: "Berjalan",
    accent: "#314A86",
    accentSoft: "#DCE4F7",
    meter: { label: "Waktu", from: 18, to: 21, unit: ":00" },
    dwells: [0.16, 0.32, 0.48, 0.64, 0.8, 0.93],
  },
  {
    id: "contact",
    index: 6,
    title: "Contact",
    eyebrow: "Jam Gadang malam",
    blurb:
      "The walk ends at Jam Gadang at night. The mailbox is open; the CV and social links are here too.",
    direction: "walk",
    directionLabel: "Berjalan",
    accent: "#B8863B",
    accentSoft: "#F7E7C6",
    meter: { label: "Waktu", from: 21, to: 23, unit: ":00" },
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

export function chapterMeter(chapter: Chapter, local: number) {
  const value = chapter.meter.from + (chapter.meter.to - chapter.meter.from) * clamp(local);
  const rounded = chapter.meter.decimals
    ? value.toFixed(chapter.meter.decimals)
    : Math.round(value).toLocaleString("en-US");
  const unit = chapter.meter.unit
    ? chapter.meter.unit.startsWith(":")
      ? chapter.meter.unit
      : ` ${chapter.meter.unit}`
    : "";
  return `${rounded}${unit}`;
}
