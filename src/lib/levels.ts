export const questLevels = [
  {
    id: "intro",
    index: 1,
    title: "Intro",
    short: "START",
    description: "Name, role, and the controls",
  },
  {
    id: "skills",
    index: 2,
    title: "Skills",
    short: "SKILLS",
    description: "Five groups, five levels each",
  },
  {
    id: "experience",
    index: 3,
    title: "Experience",
    short: "WORK",
    description: "Checkpoints, roles, and education",
  },
  {
    id: "projects",
    index: 4,
    title: "Projects",
    short: "PROJECTS",
    description: "Six arcade cabinets and the full archive",
  },
  {
    id: "achievements",
    index: 5,
    title: "Achievements",
    short: "TROPHIES",
    description: "Certificates, awards, milestones",
  },
  {
    id: "finish",
    index: 6,
    title: "Finish",
    short: "CONTACT",
    description: "Mission complete — get in touch",
  },
] as const;

export type QuestLevel = (typeof questLevels)[number];
export type QuestLevelId = QuestLevel["id"];
