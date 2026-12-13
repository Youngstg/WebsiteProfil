/* eslint-disable @next/next/no-img-element */
import Link from "next/link";
import type { CSSProperties } from "react";
import type { Profile, Project, Skill } from "@/data/schema";
import { skillLevelValue } from "@/data/profile";
import type { QuestLevelId } from "@/lib/levels";
import { ContactForm } from "@/components/sections/ContactForm";
import { ProjectPreview } from "@/components/game/ProjectPreview";
import { PixelIcon } from "@/components/ui/PixelIcon";
import { ModeToggle } from "@/components/site/ModeToggle";

export type LevelProps = {
  profile: Profile;
  projects: Project[];
  seen: boolean;
  onJump: (id: QuestLevelId) => void;
};

function SkillMeter({ skill }: { skill: Skill }) {
  const value = skillLevelValue[skill.level];
  return (
    <div
      className="meter"
      role="img"
      aria-label={`${skill.name}: ${skill.level}, level ${value} of 5`}
    >
      {[1, 2, 3, 4, 5].map((step) => (
        <span
          key={step}
          className={`meter-seg ${step <= value ? "is-filled" : ""}`}
          style={{ "--delay": `${step * 70}ms` } as CSSProperties}
          aria-hidden="true"
        />
      ))}
    </div>
  );
}

function LevelPost({ index, label }: { index: string; label: string }) {
  return (
    <div className="level-post" aria-hidden="true">
      <span>{index}</span>
      {label}
    </div>
  );
}

function LevelScene({ id }: { id: string }) {
  return <div className={`level-scene level-scene--${id}`} aria-hidden="true" />;
}

function SceneLabel({ index, scene }: { index: string; scene: string }) {
  return (
    <p className="level-scene-label">
      Scene {index} <span aria-hidden="true">·</span> {scene}
    </p>
  );
}

function NextSign({
  label,
  hint,
  direction,
}: {
  label: string;
  hint: string;
  direction: "up" | "down" | "right";
}) {
  return (
    <div className={`level-next level-next--${direction}`} aria-hidden="true">
      <span className="level-next__kicker">Next</span>
      <strong>{label}</strong>
      <em>{hint}</em>
    </div>
  );
}

export function IntroLevel({ profile, projects, onJump }: LevelProps) {
  const featuredCount = projects.filter((project) => project.featured).length;

  return (
    <>
      <LevelScene id="intro" />
      <div className="level-content">
        <div className="intro-sign pixel-panel">
          <SceneLabel index="01" scene="The garden path" />
          <p className="pixel-kicker mt-2 flex items-center gap-2 text-ink/60">
            <span className="inline-block h-2 w-2 rounded-full bg-grass" aria-hidden="true" />
            Software engineer · Available now
          </p>
          <h1 className="intro-name mt-3" id="level-intro-title">
            Lucky <span>Immanuel</span>
            <br />
            Sitanggang
          </h1>
          <p className="intro-role">{profile.role}</p>
          <p className="intro-copy">{profile.tagline} {profile.summary}</p>

        <div className="intro-stats">
          {profile.quickStats.map((stat) => (
            <div className="intro-stat" key={stat.label}>
              <strong>{stat.value}</strong>
              <span>{stat.label}</span>
            </div>
          ))}
          <div className="intro-stat">
            <strong>{projects.length}</strong>
            <span>Projects</span>
          </div>
          <div className="intro-stat">
            <strong>{featuredCount}</strong>
            <span>Featured</span>
          </div>
        </div>

        <div className="intro-controls">
          <button
            type="button"
            className="pixel-btn"
            onClick={() => onJump("projects")}
          >
            <PixelIcon name="arrow-right" className="h-3.5 w-3.5" />
            Explore projects
          </button>
          <a
            className="pixel-link text-[11px] font-bold text-ink"
            href={profile.resumeUrl}
            download
          >
            <PixelIcon name="download" className="h-3.5 w-3.5" />
            Download CV
          </a>
          <button
            type="button"
            className="pixel-link text-[11px] font-bold text-ink"
            onClick={() => onJump("finish")}
          >
            <PixelIcon name="mail" className="h-3.5 w-3.5" />
            Get in touch
          </button>
        </div>
      </div>

      <aside className="intro-side level-board level-board--dark">
        <p className="pixel-kicker flex items-center gap-2 text-yellow">
          <PixelIcon name="map-pin" className="h-4 w-4" />
          How to explore
        </p>
        <div className="intro-hint intro-keyboard mt-3">
          <span className="font-pixel text-[12px]">←</span>
          <span className="font-pixel text-[12px]">→</span>
          or ↑ ↓ to move one chapter
        </div>
        <div className="intro-hint intro-swipe mt-3">
          <PixelIcon name="swipe" className="h-4 w-4" />
          Swipe or scroll to walk
        </div>
        <p className="mt-3">
          Click a chapter in the top bar to jump anywhere. Tab reaches every
          link; interactive previews only load after you press Play.
        </p>
        <ul className="intro-level-list">
          <li>
            <span>01</span> Skills — five areas, five levels
          </li>
          <li>
            <span>02</span> Experience — roles and education
          </li>
          <li>
            <span>03</span> Projects — six featured builds + archive
          </li>
          <li>
            <span>04</span> Achievements — certificates and awards
          </li>
          <li>
            <span>05</span> Contact — a note and social links
          </li>
        </ul>
        <div className="intro-side-foot">
          <p className="pixel-kicker text-cream/50">Current location</p>
          <p className="mt-1 text-[11px] font-bold">{profile.location}</p>
        </div>
      </aside>

      <LevelPost index="01" label="START" />
      <NextSign
        label="Skills"
        hint="Climb the treehouse"
        direction="up"
      />
    </div>
    </>
  );
}

export function SkillsLevel({ profile, seen }: LevelProps) {
  return (
    <>
      <LevelScene id="skills" />
      <div className="level-content">
        <header className="level-header">
          <span className="level-number" aria-hidden="true">
            02
          </span>
          <div>
            <SceneLabel index="02" scene="The treehouse" />
            <h2 className="level-title" id="level-skills-title">
              Skills
            </h2>
            <p className="level-sub">
              Five noticeboards hang in the canopy. Every row names a project
              where the skill was actually used.
            </p>
          </div>
        </header>

        <div className="skills-track">
          {profile.skillGroups.map((group) => (
            <article
              className={`skill-board level-board ${seen ? "is-active" : ""}`}
              key={group.id}
              aria-labelledby={`skill-group-${group.id}`}
            >
              <div className="level-board__head">
                <div>
                  <h3
                    id={`skill-group-${group.id}`}
                    className="pixel-kicker text-[8px]"
                  >
                    {group.title}
                  </h3>
                  <p className="mt-1 text-[9px] font-semibold opacity-70">
                    {group.kicker}
                  </p>
                </div>
                <span className="text-[11px] font-semibold text-ink/55">
                  {group.skills.length}
                </span>
              </div>
              <div className="skill-board__body">
                {group.skills.map((skill) => (
                  <div className="skill-row" key={skill.name}>
                    <span className="skill-name">{skill.name}</span>
                    <span className="skill-level-label">{skill.level}</span>
                    <SkillMeter skill={skill} />
                    {skill.note ? (
                      <span className="skill-note">{skill.note}</span>
                    ) : null}
                  </div>
                ))}
              </div>
            </article>
          ))}
        </div>

        <LevelPost index="02" label="SKILLS" />
        <NextSign
          label="Experience"
          hint="Climb down to the studio"
          direction="down"
        />
      </div>
    </>
  );
}

export function ExperienceLevel({ profile }: LevelProps) {
  return (
    <>
      <LevelScene id="experience" />
      <div className="level-content">
        <header className="level-header level-header--offset">
          <span className="level-number" aria-hidden="true">
            03
          </span>
          <div>
            <SceneLabel index="03" scene="The studio floors" />
            <h2 className="level-title" id="level-experience-title">
              Experience
            </h2>
            <p className="level-sub">
              Three studio floors, one ladder. Teaching labs, campus
              organisations, a startup internship, and the classroom.
            </p>
          </div>
        </header>

        <div className="experience-track">
          {profile.experience.map((item) => (
            <article
              className="exp-board level-board level-board--dark"
              key={item.id}
              aria-labelledby={`exp-${item.id}`}
            >
              <span className="exp-board__period">{item.period}</span>
              <h3 className="exp-board__role" id={`exp-${item.id}`}>
                {item.role}
              </h3>
              <p className="exp-board__org">
                {item.org} · {item.location}
              </p>
              <p className="exp-board__summary">{item.summary}</p>
              <ul>
                {item.highlights.map((highlight) => (
                  <li key={highlight}>{highlight}</li>
                ))}
              </ul>
            </article>
          ))}

          <article className="edu-board level-board" aria-labelledby="edu-title">
            <p className="pixel-kicker text-ink/60">Education</p>
            <h3 id="edu-title" className="mt-2 text-lg font-black leading-6">
              {profile.education.institution}
            </h3>
            <p className="mt-1 text-sm font-bold text-magenta">
              {profile.education.degree}
            </p>
            <p className="mt-1 text-[11px] font-semibold">
              {profile.education.period} · {profile.education.location}
            </p>
            <p className="mt-3 inline-block rounded-full border border-ink/15 bg-paper px-3 py-1 text-xs font-black">
              GPA {profile.education.grade} · {profile.education.honors}
            </p>
            <p className="mt-4 text-[10px] font-bold uppercase tracking-[0.08em]">
              Relevant coursework
            </p>
            <ul className="edu-coursework">
              {profile.education.coursework.map((course) => (
                <li key={course}>{course}</li>
              ))}
            </ul>
          </article>
        </div>

        <LevelPost index="03" label="WORK" />
        <NextSign
          label="Projects"
          hint="Cross the gallery alley"
          direction="right"
        />
      </div>
    </>
  );
}

export function ProjectsLevel({ projects }: LevelProps) {
  const featured = projects.filter((project) => project.featured);

  return (
    <>
      <LevelScene id="projects" />
      <div className="level-content">
        <header className="level-header">
          <span className="level-number" aria-hidden="true">
            04
          </span>
          <div>
            <SceneLabel index="04" scene="The gallery alley" />
            <h2 className="level-title" id="level-projects-title">
              Projects
            </h2>
            <p className="level-sub">
              Six framed builds hang along the alley. The arch at the end opens
              the full archive of every project.
            </p>
          </div>
        </header>

        <div className="projects-track">
          <div className="projects-intro">
            <p className="level-board pixel-panel p-4">
              <span className="pixel-kicker text-magenta">Featured work</span>
              <span className="mt-2 block font-pixel text-[12px] leading-6">
                {featured.length} selected builds
              </span>
              <span className="mt-2 block text-[11px] leading-5 font-semibold">
                Press Play for an embeddable demo, or open a case study for the
                full story. Archived builds keep their screenshot and status
                badge.
              </span>
            </p>
          </div>

          <div className="preview-row">
            {featured.map((project, index) => (
              <ProjectPreview
                project={project}
                rank={index + 1}
                key={project.id}
              />
            ))}
          </div>

          <div className="projects-gate">
            <Link href="/projects" className="gate-arch">
              <span className="pixel-kicker text-yellow">All projects</span>
              <span className="gate-count">{projects.length}</span>
              <span className="gate-copy">
                Web, mobile, AI, vision, data, games, tools, coursework.
              </span>
              <span className="pixel-btn pixel-btn--small mt-3 w-full">
                Open archive
                <PixelIcon name="arrow-right" className="h-3 w-3" />
              </span>
            </Link>
          </div>
        </div>

        <LevelPost index="04" label="PROJECTS" />
        <NextSign
          label="Achievements"
          hint="Catch the night balloon"
          direction="up"
        />
      </div>
    </>
  );
}

const socialIcon = {
  github: "github",
  linkedin: "linkedin",
  email: "mail",
  cv: "download",
} as const;

export function AchievementsLevel({ profile, seen }: LevelProps) {
  return (
    <>
      <LevelScene id="achievements" />
      <div className="level-balloons" aria-hidden="true">
        <img
          src="/world/balloon.svg"
          alt=""
          className="level-balloon level-balloon--a"
          width={120}
          height={180}
          loading="lazy"
        />
        <img
          src="/world/balloon.svg"
          alt=""
          className="level-balloon level-balloon--b"
          width={120}
          height={180}
          loading="lazy"
        />
        <img
          src="/world/balloon.svg"
          alt=""
          className="level-balloon level-balloon--c"
          width={120}
          height={180}
          loading="lazy"
        />
      </div>
      <div className="level-content">
        <header className="level-header">
          <span className="level-number" aria-hidden="true">
            05
          </span>
          <div>
            <SceneLabel index="05" scene="The night hill" />
            <h2 className="level-title" id="level-achievements-title">
              Achievements
            </h2>
            <p className="level-sub">
              Certificates, awards, and milestones strung along the night
              flight. Open the proof where a document exists.
            </p>
          </div>
        </header>

        <div className="achievement-row">
          {profile.achievements.map((achievement) => (
            <article
              className={`achievement-card level-board ${seen ? "is-open" : ""}`}
              key={achievement.id}
              aria-labelledby={`achievement-${achievement.id}`}
            >
              <div className="achievement-card__icon" aria-hidden="true">
                <PixelIcon
                  name={
                    achievement.kind === "award"
                      ? "trophy"
                      : achievement.kind === "certificate"
                        ? "certificate"
                        : "spark"
                  }
                  className="h-5 w-5"
                />
              </div>
              <p className="pixel-kicker text-[7px] text-ink/50">
                {achievement.kind}
              </p>
              <h3 id={`achievement-${achievement.id}`}>{achievement.title}</h3>
              <p className="achievement-card__issuer">{achievement.issuer}</p>
              <p>{achievement.description}</p>
              {achievement.url ? (
                <a
                  className="pixel-link mt-3 text-[10px] text-ink"
                  href={achievement.url}
                  target={
                    achievement.url.startsWith("/") ? undefined : "_blank"
                  }
                  rel="noreferrer noopener"
                >
                  View proof
                  <PixelIcon name="external" className="h-3 w-3" />
                  {!achievement.url.startsWith("/") ? (
                    <span className="sr-only">— opens in a new tab</span>
                  ) : null}
                </a>
              ) : (
                <span className="mt-3 block text-[9px] font-bold uppercase tracking-[0.08em] text-ink/45">
                  Milestone · no document
                </span>
              )}
            </article>
          ))}
        </div>

        <LevelPost index="05" label="HONORS" />
        <NextSign
          label="Contact"
          hint="Drop by the lookout"
          direction="down"
        />
      </div>
    </>
  );
}

function CastleArt() {
  return (
    <svg
      viewBox="0 0 240 150"
      className="castle-art w-full"
      role="img"
      aria-label="Illustration of a small studio with a flag on a green hill"
    >
      <defs>
        <linearGradient id="finish-sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#FFE9C9" />
          <stop offset="1" stopColor="#FFF7EA" />
        </linearGradient>
        <linearGradient id="finish-wall" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#FFF7EA" />
          <stop offset="1" stopColor="#F0DCBE" />
        </linearGradient>
        <linearGradient id="finish-roof" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#D9825F" />
          <stop offset="1" stopColor="#C9586F" />
        </linearGradient>
        <linearGradient id="finish-hill" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#B9D2B8" />
          <stop offset="1" stopColor="#7BA889" />
        </linearGradient>
      </defs>

      <rect x="0" y="0" width="240" height="150" rx="18" fill="url(#finish-sky)" />
      <circle cx="192" cy="38" r="18" fill="#F2B544" opacity="0.9" />
      <circle cx="192" cy="38" r="27" fill="#F2B544" opacity="0.16" />

      <path
        d="M0 118 C34 96 62 104 92 114 C128 126 154 98 188 106 C210 111 226 106 240 100 L240 150 L0 150 Z"
        fill="url(#finish-hill)"
      />
      <path
        d="M0 132 C46 120 84 128 122 134 C166 141 202 128 240 122 L240 150 L0 150 Z"
        fill="#6D987B"
        opacity="0.65"
      />

      <rect x="86" y="64" width="70" height="58" rx="9" fill="url(#finish-wall)" stroke="#2C2440" strokeOpacity="0.14" />
      <path
        d="M76 68 L121 34 L166 68 Z"
        fill="url(#finish-roof)"
        stroke="#2C2440"
        strokeOpacity="0.12"
        strokeLinejoin="round"
      />
      <rect x="112" y="92" width="20" height="30" rx="8" fill="#2C2440" />
      <circle cx="127" cy="107" r="1.8" fill="#F2B544" />
      <rect x="94" y="80" width="14" height="14" rx="4" fill="#F2B544" stroke="#2C2440" strokeOpacity="0.12" />
      <rect x="136" y="80" width="14" height="14" rx="4" fill="#F2B544" stroke="#2C2440" strokeOpacity="0.12" />
      <path d="M94 87 H108 M101 80 V94 M136 87 H150 M143 80 V94" stroke="#2C2440" strokeOpacity="0.25" strokeWidth="1.4" />

      <path d="M121 34 V12" stroke="#2C2440" strokeWidth="2.4" strokeLinecap="round" />
      <path
        d="M122 14 C132 10 143 15 152 12 L152 25 C143 28 132 23 122 27 Z"
        fill="#C9586F"
      />

      <circle cx="66" cy="116" r="12" fill="#7BA889" />
      <circle cx="78" cy="120" r="8" fill="#8FB79A" />
      <circle cx="178" cy="112" r="11" fill="#7BA889" />
      <circle cx="168" cy="118" r="7" fill="#8FB79A" />
      <path d="M64 124 V132 M178 120 V132" stroke="#4F7C5D" strokeWidth="2.6" strokeLinecap="round" />
      <circle cx="58" cy="112" r="2.2" fill="#FFF7EA" opacity="0.8" />
      <circle cx="184" cy="108" r="2" fill="#FFF7EA" opacity="0.8" />
    </svg>
  );
}

export function FinishLevel({ profile, onJump }: LevelProps) {
  return (
    <>
      <LevelScene id="finish" />
      <div className="level-content">
        <div className="finish-track">
          <div className="finish-castle level-board">
            <SceneLabel index="06" scene="The lookout" />
            <h2
              className="mt-2 font-pixel text-[clamp(20px,2.2vw,30px)] leading-tight"
              id="level-finish-title"
            >
              A good next chapter starts with hello.
            </h2>
            <p className="mt-3 text-sm leading-6 font-semibold">
              Thanks for walking through the work. If you are building something
              useful for people, I would love to hear about it.
            </p>
            <CastleArt />
            <p className="mt-2 text-[10px] font-bold uppercase tracking-[0.08em] text-ink/55">
              {profile.availability} · {profile.location}
            </p>
          </div>

        <div className="finish-terminal level-board level-board--dark">
          <p className="pixel-kicker text-yellow">Send a note</p>
          <h2 className="mt-2 text-lg font-black leading-6">
            Let&apos;s build the next one.
          </h2>
          <p className="mt-1 text-[11px] leading-5 opacity-70">
            This goes through a server route with Resend or Formspree. Prefer
            email? Write to {profile.email}.
          </p>
          <div className="mt-3">
            <ContactForm idPrefix="game-contact" />
          </div>
        </div>

        <div className="finish-side">
          <div className="level-board p-4">
            <p className="pixel-kicker text-ink/60">Find me online</p>
            <div className="mt-3 flex flex-col gap-2">
              {profile.socials.map((social) => (
                <a
                  key={social.id}
                  href={social.url}
                  className="pixel-link text-[11px] text-ink"
                  target={social.url.startsWith("http") ? "_blank" : undefined}
                  rel="noreferrer noopener"
                  download={social.id === "cv" ? true : undefined}
                >
                  <PixelIcon
                    name={socialIcon[social.id]}
                    className="h-3.5 w-3.5"
                  />
                  {social.label}
                  <span className="sr-only">
                    {social.url.startsWith("http")
                      ? " — opens in a new tab"
                      : ""}
                  </span>
                </a>
              ))}
            </div>
          </div>

          <div className="level-board level-board--dark p-4">
            <p className="pixel-kicker text-yellow">Controls</p>
            <p className="mt-2 text-[11px] leading-5">
              ← → or ↑ ↓ to change chapter. Click any chapter in the top bar.
              Need a calmer page? Classic Mode has the same content, no
              animation.
            </p>
            <div className="mt-3">
              <ModeToggle target="classic" label="Classic Mode" />
            </div>
          </div>
        </div>

        <div className="finish-end level-board level-board--dark">
          <p className="pixel-kicker text-yellow">Thanks for reading</p>
          <p className="finish-end__title mt-3">SAY HELLO</p>
          <p className="mt-3 text-[11px] leading-5 opacity-75">
            Original illustration, code, and writing. Built with Next.js, GSAP
            ScrollTrigger, Tailwind CSS, and hand-drawn SVG artwork.
          </p>
          <div className="mt-4 flex flex-col gap-2">
            <button
              type="button"
              className="pixel-btn pixel-btn--small"
              onClick={() => onJump("intro")}
            >
              <PixelIcon name="arrow-up" className="h-3 w-3" />
              Back to start
            </button>
            <Link
              href="/projects"
              className="pixel-btn pixel-btn--ghost pixel-btn--small"
            >
              <PixelIcon name="grid" className="h-3 w-3" />
              All projects
            </Link>
            <a
              className="pixel-btn pixel-btn--ghost pixel-btn--small"
              href={profile.resumeUrl}
              download
            >
              <PixelIcon name="download" className="h-3 w-3" />
              Download CV
            </a>
          </div>
        </div>
      </div>

        <LevelPost index="06" label="CONTACT" />
      </div>
    </>
  );
}
