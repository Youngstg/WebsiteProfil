import type { Achievement, Profile, Project, Skill } from "@/data/schema";

export type SkillFish = {
  id: string;
  name: string;
  level: Skill["level"];
  note: string;
  groupId: string;
  groupTitle: string;
  zone: number;
  species: string;
  size: number;
  x: number;
  y: number;
  phase: number;
  direction: "left" | "right";
};

export const skillSpecies: Record<
  Skill["level"],
  { species: string; size: number; shape: "anchovy" | "puffer" | "snapper" | "tuna" | "whale" }
> = {
  Beginner: { species: "Anchovy", size: 20, shape: "anchovy" },
  Elementary: { species: "Puffer", size: 30, shape: "puffer" },
  Intermediate: { species: "Snapper", size: 42, shape: "snapper" },
  Advanced: { species: "Tuna", size: 56, shape: "tuna" },
  Expert: { species: "Small whale", size: 74, shape: "whale" },
};

const fishSlots = [
  { x: 16, y: 24 },
  { x: 46, y: 16 },
  { x: 73, y: 26 },
  { x: 28, y: 56 },
  { x: 58, y: 48 },
  { x: 80, y: 62 },
];

export function buildSkillFish(profile: Profile): SkillFish[] {
  return profile.skillGroups.flatMap((group, zone) =>
    group.skills.map((skill, index) => {
      const species = skillSpecies[skill.level];
      const slot = fishSlots[index % fishSlots.length];
      const row = Math.floor(index / fishSlots.length);
      return {
        id: `${group.id}-${index}`,
        name: skill.name,
        level: skill.level,
        note: skill.note ?? "",
        groupId: group.id,
        groupTitle: group.title,
        zone,
        species: species.species,
        size: species.size,
        x: Math.min(88, slot.x + row * 4),
        y: Math.min(78, slot.y + row * 16),
        phase: (zone * 0.7 + index * 1.13) % (Math.PI * 2),
        direction: (zone + index) % 2 === 0 ? "right" : "left",
      };
    }),
  );
}

export const skillZones = [
  {
    id: "frontend",
    title: "Frontend",
    scene: "Shallow reef",
    depth: "0–24 m",
    color: "#8FE0DE",
  },
  {
    id: "backend",
    title: "Backend & Data",
    scene: "Coral cave",
    depth: "24–48 m",
    color: "#5DC3C8",
  },
  {
    id: "mobile",
    title: "Mobile",
    scene: "Open water",
    depth: "48–72 m",
    color: "#3E9FB8",
  },
  {
    id: "ai",
    title: "AI & Vision",
    scene: "Deep dark",
    depth: "72–96 m",
    color: "#2E6F9E",
  },
  {
    id: "tools",
    title: "Tools & Accessibility",
    scene: "Sea floor",
    depth: "96–120 m",
    color: "#234968",
  },
] as const;

export type WorkStop = {
  id: string;
  at: number;
  period: string;
  label: string;
  short: string;
  post: "camp" | "tent" | "cabin" | "radio" | "hand" | "mast" | "summit";
  altitude: string;
  roles: Array<{
    id: string;
    role: string;
    org: string;
    period: string;
    summary: string;
    highlights: string[];
  }>;
  education?: {
    institution: string;
    degree: string;
    period: string;
    grade: string;
    honors: string;
  };
  note?: string;
};

export function buildWorkStops(profile: Profile): WorkStop[] {
  const find = (id: string) => profile.experience.find((item) => item.id === id);
  const role = (id: string) => {
    const item = find(id);
    if (!item) throw new Error(`Missing experience ${id}`);
    return {
      id: item.id,
      role: item.role,
      org: item.org,
      period: item.period,
      summary: item.summary,
      highlights: item.highlights,
    };
  };

  return [
    {
      id: "basecamp",
      at: 0.04,
      period: profile.education.period,
      label: "Base camp",
      short: "Camp",
      post: "camp",
      altitude: "120 m",
      roles: [],
      education: {
        institution: profile.education.institution,
        degree: profile.education.degree,
        period: profile.education.period,
        grade: profile.education.grade,
        honors: profile.education.honors,
      },
      note: "Everything above this camp was climbed while studying here.",
    },
    {
      id: "2023",
      at: 0.2,
      period: "Aug 2023 – Dec 2024",
      label: "First teaching posts",
      short: "Teaching",
      post: "tent",
      altitude: "360 m",
      roles: [role("pks-lab"), role("hmif")],
    },
    {
      id: "2024",
      at: 0.37,
      period: "Sep 2024 – Dec 2024",
      label: "Automata cabin",
      short: "Automata",
      post: "cabin",
      altitude: "720 m",
      roles: [role("tbfo")],
    },
    {
      id: "2025-km",
      at: 0.53,
      period: "Feb 2025 – Dec 2025",
      label: "Radio tower",
      short: "KM ITERA",
      post: "radio",
      altitude: "1,120 m",
      roles: [role("km-itera")],
    },
    {
      id: "2025-karla",
      at: 0.69,
      period: "Jun 2025 – Aug 2025",
      label: "Bionic hand post",
      short: "Karla",
      post: "hand",
      altitude: "1,520 m",
      roles: [role("karla-bionic")],
    },
    {
      id: "2025-network",
      at: 0.84,
      period: "Sep 2025 – Dec 2025",
      label: "Network mast",
      short: "Network",
      post: "mast",
      altitude: "1,940 m",
      roles: [role("network-lab")],
    },
    {
      id: "summit",
      at: 0.97,
      period: "2026",
      label: "Summit",
      short: "Summit",
      post: "summit",
      altitude: "2,400 m",
      roles: [],
      note: `Cum Laude, ${profile.education.grade}. The SIBI thesis reached 97.18% accuracy across ten sign-language classes.`,
    },
  ];
}

export type ProjectFloor = {
  id: string;
  title: string;
  tag: string;
  description: string;
  projects: Project[];
  kind: "showcase" | "category" | "archive";
};

const categoryGroups = [
  {
    id: "web",
    title: "Web",
    tag: "Web App",
    description: "Full-stack products and browser experiments.",
    categories: ["Web App"],
  },
  {
    id: "mobile",
    title: "Mobile",
    tag: "Mobile App",
    description: "React Native, Expo, Kotlin, and Flutter builds.",
    categories: ["Mobile App"],
  },
  {
    id: "ai",
    title: "AI & Vision",
    tag: "AI & Vision",
    description: "Models, video transformers, and camera-first interfaces.",
    categories: ["AI & ML", "Computer Vision"],
  },
  {
    id: "data",
    title: "Data Science",
    tag: "Data Science",
    description: "Notebooks that show the reasoning, not just a score.",
    categories: ["Data Science"],
  },
  {
    id: "tools",
    title: "Game & Tools",
    tag: "Game & Tools",
    description: "Playable experiments and production tooling.",
    categories: ["Game", "Tools"],
  },
] as const;

export function buildProjectFloors(projects: Project[]): ProjectFloor[] {
  const featured = projects.filter((project) => project.featured);
  const rest = projects.filter((project) => !project.featured);
  const floors: ProjectFloor[] = [
    {
      id: "showcase",
      title: "Showcase",
      tag: "Featured",
      description: "Six rooms with the builds that best explain the work.",
      projects: featured,
      kind: "showcase",
    },
  ];

  for (const group of categoryGroups) {
    floors.push({
      id: group.id,
      title: group.title,
      tag: group.tag,
      description: group.description,
      projects: rest.filter(
        (project) =>
          (group.categories as readonly string[]).includes(project.category) &&
          project.category !== "Coursework",
      ),
      kind: "category",
    });
  }

  floors.push({
    id: "archive",
    title: "Archive",
    tag: "Coursework",
    description: "Smaller builds and lab notebooks, kept on purpose.",
    projects: rest.filter((project) => project.category === "Coursework"),
    kind: "archive",
  });

  return floors;
}

export type HonorStar = { x: number; y: number };

export type HonorFigure = {
  achievement: Achievement;
  constellation: HonorStar[];
  label: string;
  stat: {
    value: number;
    decimals: number;
    prefix?: string;
    suffix?: string;
    label: string;
  };
};

export function buildHonorFigures(achievements: Achievement[]): HonorFigure[] {
  const patterns: HonorStar[][] = [
    [
      { x: 0, y: 28 },
      { x: 18, y: 10 },
      { x: 38, y: 18 },
      { x: 52, y: 0 },
    ],
    [
      { x: 0, y: 8 },
      { x: 24, y: 0 },
      { x: 34, y: 26 },
      { x: 60, y: 20 },
    ],
    [
      { x: 0, y: 20 },
      { x: 22, y: 32 },
      { x: 40, y: 12 },
      { x: 62, y: 24 },
    ],
    [
      { x: 0, y: 0 },
      { x: 16, y: 26 },
      { x: 42, y: 18 },
      { x: 56, y: 34 },
    ],
    [
      { x: 0, y: 24 },
      { x: 20, y: 6 },
      { x: 44, y: 14 },
      { x: 56, y: 0 },
    ],
    [
      { x: 0, y: 14 },
      { x: 24, y: 24 },
      { x: 42, y: 4 },
      { x: 64, y: 18 },
    ],
  ];
  const stats = [
    { value: 1, decimals: 0, suffix: "×", label: "AWS certification" },
    { value: 513, decimals: 0, label: "TOEFL ITP score" },
    { value: 3.77, decimals: 2, prefix: "GPA", label: "Cum Laude" },
    { value: 3, decimals: 0, suffix: "rd", label: "Prototype competition" },
    { value: 97.18, decimals: 2, suffix: "%", label: "SIBI accuracy" },
    { value: 100, decimals: 0, suffix: "+", label: "Thesis Expo attendees" },
  ];

  return achievements.map((achievement, index) => ({
    achievement,
    constellation: patterns[index % patterns.length],
    label:
      achievement.kind === "certificate"
        ? "Certificate"
        : achievement.kind === "award"
          ? "Award"
          : "Milestone",
    stat: stats[index % stats.length],
  }));
}

export const honorPositions = [
  { x: 12, y: 16 },
  { x: 56, y: 11 },
  { x: 32, y: 34 },
  { x: 68, y: 38 },
  { x: 16, y: 52 },
  { x: 58, y: 58 },
] as const;
