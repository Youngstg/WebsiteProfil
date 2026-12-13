export const questLevels = [
  {
    id: "intro",
    index: 1,
    title: "Intro",
    short: "HELLO",
    scene: "The garden path",
    description: "Name, role, and the controls",
  },
  {
    id: "skills",
    index: 2,
    title: "Skills",
    short: "SKILLS",
    scene: "The treehouse",
    description: "Five groups, five levels each",
  },
  {
    id: "experience",
    index: 3,
    title: "Experience",
    short: "WORK",
    scene: "The studio floors",
    description: "Roles, milestones, and education",
  },
  {
    id: "projects",
    index: 4,
    title: "Projects",
    short: "PROJECTS",
    scene: "The gallery alley",
    description: "Six featured builds and the full archive",
  },
  {
    id: "achievements",
    index: 5,
    title: "Achievements",
    short: "HONORS",
    scene: "The night hill",
    description: "Certificates, awards, and milestones",
  },
  {
    id: "finish",
    index: 6,
    title: "Contact",
    short: "CONTACT",
    scene: "The lookout",
    description: "Say hello and start a conversation",
  },
] as const;

export type QuestLevel = (typeof questLevels)[number];
export type QuestLevelId = QuestLevel["id"];

export type JourneyPose =
  | "idle"
  | "walk"
  | "jump"
  | "fall"
  | "fly"
  | "climb";

export type JourneyKey = {
  at: number;
  /** Height in vh from the bottom of the stage. */
  y: number;
  /** Screen position in vw. */
  x: number;
  pose: JourneyPose;
};

export const levelJourneys: Record<QuestLevelId, JourneyKey[]> = {
  intro: [
    { at: 0, y: 16, x: 19, pose: "walk" },
    { at: 0.55, y: 16, x: 18, pose: "walk" },
    { at: 0.62, y: 23, x: 18, pose: "jump" },
    { at: 0.7, y: 16, x: 19, pose: "fall" },
    { at: 1, y: 16, x: 19, pose: "walk" },
  ],
  skills: [
    { at: 0, y: 16, x: 18, pose: "walk" },
    { at: 0.03, y: 16, x: 12, pose: "climb" },
    { at: 0.12, y: 32, x: 12, pose: "climb" },
    { at: 0.17, y: 32, x: 14, pose: "walk" },
    { at: 0.84, y: 32, x: 14, pose: "walk" },
    { at: 0.9, y: 24, x: 17, pose: "fall" },
    { at: 1, y: 16, x: 18, pose: "fall" },
  ],
  experience: [
    { at: 0, y: 16, x: 18, pose: "walk" },
    { at: 0.03, y: 16, x: 9, pose: "climb" },
    { at: 0.12, y: 32, x: 9, pose: "climb" },
    { at: 0.17, y: 32, x: 12, pose: "walk" },
    { at: 0.36, y: 32, x: 12, pose: "climb" },
    { at: 0.45, y: 48, x: 9, pose: "climb" },
    { at: 0.5, y: 48, x: 12, pose: "walk" },
    { at: 0.68, y: 48, x: 12, pose: "climb" },
    { at: 0.77, y: 60, x: 9, pose: "climb" },
    { at: 0.82, y: 60, x: 12, pose: "walk" },
    { at: 0.9, y: 60, x: 13, pose: "walk" },
    { at: 0.96, y: 30, x: 18, pose: "fall" },
    { at: 1, y: 16, x: 18, pose: "fall" },
  ],
  projects: [
    { at: 0, y: 16, x: 18, pose: "walk" },
    { at: 0.26, y: 16, x: 18, pose: "jump" },
    { at: 0.33, y: 24, x: 16, pose: "walk" },
    { at: 0.46, y: 24, x: 16, pose: "walk" },
    { at: 0.52, y: 16, x: 18, pose: "fall" },
    { at: 0.9, y: 16, x: 18, pose: "walk" },
    { at: 1, y: 16, x: 18, pose: "walk" },
  ],
  achievements: [
    { at: 0, y: 16, x: 18, pose: "walk" },
    { at: 0.08, y: 16, x: 17, pose: "jump" },
    { at: 0.17, y: 30, x: 15, pose: "walk" },
    { at: 0.3, y: 30, x: 15, pose: "walk" },
    { at: 0.36, y: 30, x: 15, pose: "jump" },
    { at: 0.46, y: 52, x: 14, pose: "fly" },
    { at: 0.84, y: 54, x: 14, pose: "fly" },
    { at: 0.92, y: 28, x: 17, pose: "fall" },
    { at: 1, y: 16, x: 18, pose: "fall" },
  ],
  finish: [
    { at: 0, y: 16, x: 18, pose: "walk" },
    { at: 0.08, y: 16, x: 16, pose: "walk" },
    { at: 0.7, y: 16, x: 16, pose: "walk" },
    { at: 0.95, y: 16, x: 4, pose: "walk" },
    { at: 1, y: 16, x: 2.5, pose: "idle" },
  ],
};

function lerp(from: number, to: number, amount: number) {
  return from + (to - from) * amount;
}

/** Sample the chapter path so the character walks, climbs, jumps, and flies. */
export function sampleJourney(keys: JourneyKey[], progress: number) {
  const t = Math.min(1, Math.max(0, progress));
  let index = 0;
  for (let i = 0; i < keys.length; i += 1) {
    if (keys[i].at <= t) index = i;
  }
  const current = keys[index];
  const next = keys[Math.min(index + 1, keys.length - 1)];
  const span = Math.max(0.0001, next.at - current.at);
  const local = Math.min(1, Math.max(0, (t - current.at) / span));
  return {
    y: lerp(current.y, next.y, local),
    x: lerp(current.x, next.x, local),
    pose: current.pose,
  };
}
