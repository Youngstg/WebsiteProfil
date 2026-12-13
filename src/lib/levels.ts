export const questLevels = [
  {
    id: "intro",
    index: 1,
    title: "Intro",
    short: "HELLO",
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
    description: "Roles, milestones, and education",
  },
  {
    id: "projects",
    index: 4,
    title: "Projects",
    short: "PROJECTS",
    description: "Six featured builds and the full archive",
  },
  {
    id: "achievements",
    index: 5,
    title: "Achievements",
    short: "HONORS",
    description: "Certificates, awards, and milestones",
  },
  {
    id: "finish",
    index: 6,
    title: "Contact",
    short: "CONTACT",
    description: "Say hello and start a conversation",
  },
] as const;

export type QuestLevel = (typeof questLevels)[number];
export type QuestLevelId = QuestLevel["id"];
