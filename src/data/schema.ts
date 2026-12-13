import { z } from "zod";

export const PROJECT_CATEGORIES = [
  "Web App",
  "Mobile App",
  "AI & ML",
  "Computer Vision",
  "Data Science",
  "Game",
  "Tools",
  "Coursework",
] as const;

export const PROJECT_STATUSES = ["online", "offline", "no-demo"] as const;

export const SKILL_LEVELS = [
  "Beginner",
  "Elementary",
  "Intermediate",
  "Advanced",
  "Expert",
] as const;

export const LinkSchema = z.object({
  label: z.string().min(1),
  url: z.union([z.url(), z.string().regex(/^\//)]),
});

export const ProjectSchema = z.object({
  id: z
    .string()
    .min(2)
    .regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/, "Use a lowercase kebab-case id"),
  title: z.string().min(1),
  tagline: z.string().min(1),
  description: z.string().min(1),
  role: z.string().min(1),
  challenge: z.string().optional(),
  impact: z.string().optional(),
  problem: z.string().optional(),
  solution: z.string().optional(),
  results: z.string().optional(),
  gallery: z
    .array(z.string().regex(/^\/(?:thumbs|case-art)\/[a-z0-9-]+\.(?:webp|svg)$/))
    .max(4)
    .default([]),
  stack: z.array(z.string().min(1)).min(1),
  category: z.enum(PROJECT_CATEGORIES),
  year: z.number().int().min(2022).max(2035),
  liveUrl: z.union([z.url(), z.literal("")]),
  repoUrl: z.union([z.url(), z.literal("")]),
  thumbnail: z.string().regex(/^\/thumbs\/[a-z0-9-]+\.webp$/),
  featured: z.boolean(),
  status: z.enum(PROJECT_STATUSES),
  embeddable: z.boolean().default(false),
  archive: z.boolean().default(false),
  links: z.array(LinkSchema).default([]),
});

export const SkillSchema = z.object({
  name: z.string().min(1),
  level: z.enum(SKILL_LEVELS),
  note: z.string().optional(),
});

export const SkillGroupSchema = z.object({
  id: z.string().min(1),
  title: z.string().min(1),
  kicker: z.string().min(1),
  skills: z.array(SkillSchema).min(1),
});

export const ExperienceSchema = z.object({
  id: z.string().min(1),
  role: z.string().min(1),
  org: z.string().min(1),
  period: z.string().min(1),
  location: z.string().min(1),
  type: z.enum(["work", "organization"]),
  summary: z.string().min(1),
  highlights: z.array(z.string().min(1)).min(1),
});

export const EducationSchema = z.object({
  id: z.string().min(1),
  institution: z.string().min(1),
  degree: z.string().min(1),
  period: z.string().min(1),
  location: z.string().min(1),
  grade: z.string().min(1),
  honors: z.string().min(1),
  coursework: z.array(z.string().min(1)).min(1),
});

export const AchievementSchema = z.object({
  id: z.string().min(1),
  title: z.string().min(1),
  issuer: z.string().min(1),
  description: z.string().min(1),
  kind: z.enum(["award", "certificate", "milestone"]),
  url: z.union([z.url(), z.string().regex(/^\//), z.literal("")]).optional(),
  thumbnail: z.string().optional(),
});

export const SocialSchema = z.object({
  id: z.enum(["github", "linkedin", "email", "cv"]),
  label: z.string().min(1),
  handle: z.string().min(1),
  url: z.union([z.url(), z.string().regex(/^\//)]),
});

export const ProfileSchema = z.object({
  name: z.string().min(1),
  handle: z.string().min(1),
  role: z.string().min(1),
  tagline: z.string().min(1),
  summary: z.string().min(1),
  availability: z.string().min(1),
  location: z.string().min(1),
  email: z.email(),
  phone: z.string().optional(),
  resumeUrl: z.string().regex(/^\//),
  socials: z.array(SocialSchema).min(1),
  quickStats: z
    .array(
      z.object({
        label: z.string().min(1),
        value: z.string().min(1),
      }),
    )
    .min(1),
  about: z.object({
    paragraphs: z.array(z.string().min(1)).min(1),
    quote: z.string().min(1),
    cards: z.array(
      z.object({
        title: z.string().min(1),
        body: z.string().min(1),
      }),
    ),
  }),
  skillGroups: z.array(SkillGroupSchema).min(1),
  experience: z.array(ExperienceSchema).min(1),
  education: EducationSchema,
  achievements: z.array(AchievementSchema).min(1),
});

export type Project = z.infer<typeof ProjectSchema>;
export type ProjectInput = z.input<typeof ProjectSchema>;
export type Link = z.infer<typeof LinkSchema>;
export type Skill = z.infer<typeof SkillSchema>;
export type SkillGroup = z.infer<typeof SkillGroupSchema>;
export type Experience = z.infer<typeof ExperienceSchema>;
export type Education = z.infer<typeof EducationSchema>;
export type Achievement = z.infer<typeof AchievementSchema>;
export type Profile = z.infer<typeof ProfileSchema>;
