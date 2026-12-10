import Link from "next/link";
import type { CSSProperties } from "react";
import type { Profile, Project, Skill } from "@/data/schema";
import { skillLevelValue } from "@/data/profile";
import type { QuestLevelId } from "@/lib/levels";
import { ContactForm } from "@/components/sections/ContactForm";
import { ArcadePreview } from "@/components/game/ArcadePreview";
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

export function IntroLevel({ profile, projects, onJump }: LevelProps) {
  const featuredCount = projects.filter((project) => project.featured).length;

  return (
    <div className="level-content">
      <div className="intro-sign pixel-panel">
        <p className="pixel-kicker flex items-center gap-2 text-ink/60">
          <span className="inline-block h-2 w-2 bg-grass" aria-hidden="true" />
          Player 1 · Ready · Save loaded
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
            <PixelIcon name="play" className="h-3.5 w-3.5" />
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
          <PixelIcon name="gamepad" className="h-4 w-4" />
          How to play
        </p>
        <div className="intro-hint intro-keyboard mt-3">
          <span className="font-pixel text-[8px]">←</span>
          <span className="font-pixel text-[8px]">→</span>
          or ↑ ↓ to move one level
        </div>
        <div className="intro-hint intro-swipe mt-3">
          <PixelIcon name="swipe" className="h-4 w-4" />
          Swipe or scroll to walk
        </div>
        <p className="mt-3">
          Click a checkpoint in the top bar to jump anywhere. Tab reaches every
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
            <span>03</span> Projects — six cabinets + archive
          </li>
          <li>
            <span>04</span> Achievements — certificates and loot
          </li>
          <li>
            <span>05</span> Finish — contact and socials
          </li>
        </ul>
        <div className="intro-side-foot">
          <p className="pixel-kicker text-cream/50">Current location</p>
          <p className="mt-1 text-[11px] font-bold">{profile.location}</p>
        </div>
      </aside>

      <LevelPost index="01" label="START" />
    </div>
  );
}

export function SkillsLevel({ profile, seen }: LevelProps) {
  return (
    <div className="level-content">
      <header className="level-header">
        <span className="level-number" aria-hidden="true">
          02
        </span>
        <div>
          <h2 className="level-title" id="level-skills-title">
            Skills
          </h2>
          <p className="level-sub">
            Five groups. Five levels each. Every row names a project where the
            skill was actually used.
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
              <span className="font-pixel text-[7px]">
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
    </div>
  );
}

export function ExperienceLevel({ profile }: LevelProps) {
  return (
    <div className="level-content">
      <header className="level-header">
        <span className="level-number" aria-hidden="true">
          03
        </span>
        <div>
          <h2 className="level-title" id="level-experience-title">
            Experience
          </h2>
          <p className="level-sub">
            Checkpoints from teaching labs, campus organisations, a startup
            internship, and the classroom.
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
          <p className="pixel-kicker text-ink/60">Education · checkpoint</p>
          <h3 id="edu-title" className="mt-2 text-lg font-black leading-6">
            {profile.education.institution}
          </h3>
          <p className="mt-1 text-sm font-bold text-magenta">
            {profile.education.degree}
          </p>
          <p className="mt-1 text-[11px] font-semibold">
            {profile.education.period} · {profile.education.location}
          </p>
          <p className="mt-3 inline-block border-2 border-ink px-2 py-1 text-xs font-black">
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
    </div>
  );
}

export function ProjectsLevel({ projects }: LevelProps) {
  const featured = projects.filter((project) => project.featured);

  return (
    <div className="level-content">
      <header className="level-header">
        <span className="level-number" aria-hidden="true">
          04
        </span>
        <div>
          <h2 className="level-title" id="level-projects-title">
            Projects
          </h2>
          <p className="level-sub">
            Six arcade cabinets for the flagship work. The gate at the end opens
            the full inventory of every project.
          </p>
        </div>
      </header>

      <div className="projects-track">
        <div className="projects-intro">
          <p className="level-board pixel-panel p-4">
            <span className="pixel-kicker text-magenta">Now showing</span>
            <span className="mt-2 block font-pixel text-[12px] leading-6">
              {featured.length} featured quests
            </span>
            <span className="mt-2 block text-[11px] leading-5 font-semibold">
              Press Play for an embeddable demo, or open a cabinet for the full
              story. Offline builds keep their screenshot and status badge.
            </span>
          </p>
        </div>

        <div className="cabinet-row">
          {featured.map((project, index) => (
            <ArcadePreview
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
    </div>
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
    <div className="level-content">
      <header className="level-header">
        <span className="level-number" aria-hidden="true">
          05
        </span>
        <div>
          <h2 className="level-title" id="level-achievements-title">
            Achievements
          </h2>
          <p className="level-sub">
            Certificates, competition loot, and milestones. Open a chest to view
            the proof where one exists.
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
            <div className="chest" aria-hidden="true">
              <span className="chest__lid" />
              <span className="chest__lock" />
              <span className="chest__base" />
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
                target={achievement.url.startsWith("/") ? undefined : "_blank"}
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

      <LevelPost index="05" label="TROPHIES" />
    </div>
  );
}

function CastleArt() {
  return (
    <svg
      viewBox="0 0 160 96"
      className="castle-art w-full"
      role="img"
      aria-label="Pixel-art castle with a flag"
      shapeRendering="crispEdges"
    >
      <rect x="0" y="80" width="160" height="16" fill="#2F6B36" />
      <rect x="0" y="76" width="160" height="4" fill="#4CAF50" />
      <rect x="18" y="44" width="28" height="36" fill="#14122B" />
      <rect x="22" y="48" width="20" height="32" fill="#FFF8E7" />
      <rect x="18" y="40" width="6" height="8" fill="#14122B" />
      <rect x="30" y="40" width="6" height="8" fill="#14122B" />
      <rect x="42" y="40" width="6" height="8" fill="#14122B" />
      <rect x="52" y="24" width="56" height="56" fill="#14122B" />
      <rect x="56" y="28" width="48" height="52" fill="#FFD23F" />
      <rect x="64" y="52" width="14" height="28" fill="#E83F6F" />
      <rect x="88" y="38" width="10" height="10" fill="#14122B" />
      <rect x="90" y="40" width="6" height="6" fill="#7EC8FF" />
      <rect x="56" y="28" width="48" height="6" fill="#D9A81E" />
      <rect x="114" y="44" width="28" height="36" fill="#14122B" />
      <rect x="118" y="48" width="20" height="32" fill="#FFF8E7" />
      <rect x="114" y="40" width="6" height="8" fill="#14122B" />
      <rect x="126" y="40" width="6" height="8" fill="#14122B" />
      <rect x="138" y="40" width="6" height="8" fill="#14122B" />
      <rect x="78" y="4" width="4" height="24" fill="#14122B" />
      <path d="M82 6h22v10H82z" fill="#E83F6F" />
      <rect x="86" y="9" width="6" height="4" fill="#FFD23F" />
      <rect x="4" y="66" width="10" height="16" fill="#14122B" />
      <rect x="7" y="69" width="4" height="10" fill="#4CAF50" />
      <rect x="146" y="66" width="10" height="16" fill="#14122B" />
      <rect x="149" y="69" width="4" height="10" fill="#4CAF50" />
    </svg>
  );
}

export function FinishLevel({ profile, onJump }: LevelProps) {
  return (
    <div className="level-content">
      <div className="finish-track">
        <div className="finish-castle level-board">
          <p className="pixel-kicker text-magenta">Final checkpoint</p>
          <h2
            className="mt-2 font-pixel text-[clamp(13px,1.7vw,22px)] leading-8"
            id="level-finish-title"
          >
            MISSION COMPLETE
          </h2>
          <p className="mt-3 text-sm leading-6 font-semibold">
            Thanks for playing through the resume. The next level is a team
            building something useful — maybe yours.
          </p>
          <CastleArt />
          <p className="mt-2 text-[10px] font-bold uppercase tracking-[0.08em] text-ink/55">
            {profile.availability} · {profile.location}
          </p>
        </div>

        <div className="finish-terminal level-board level-board--dark">
          <p className="pixel-kicker text-yellow">Send a message</p>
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
            <p className="pixel-kicker text-ink/60">Player links</p>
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
              ← → or ↑ ↓ to change level. Click any checkpoint above. Need a
              calmer page? Classic Mode has the same content, no animation.
            </p>
            <div className="mt-3">
              <ModeToggle target="classic" label="Classic Mode" />
            </div>
          </div>
        </div>

        <div className="finish-end level-board level-board--dark">
          <p className="pixel-kicker text-yellow">Thanks for playing</p>
          <p className="finish-end__title mt-3">THE END</p>
          <p className="mt-3 text-[11px] leading-5 opacity-75">
            Original pixel art, code, and writing. Built with Next.js, GSAP
            ScrollTrigger, Tailwind CSS, and hand-placed sprites.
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
              Full inventory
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
  );
}
