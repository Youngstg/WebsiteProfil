/* eslint-disable @next/next/no-img-element */
import type { CSSProperties } from "react";
import Link from "next/link";
import { profile, skillLevelValue } from "@/data/profile";
import { projects } from "@/data/projects";
import type { Skill } from "@/data/schema";
import { ContactForm } from "@/components/sections/ContactForm";
import { ProjectGrid } from "@/components/projects/ProjectGrid";
import { ModeToggle } from "@/components/site/ModeToggle";
import { PixelIcon } from "@/components/ui/PixelIcon";

function SkillMeter({ skill }: { skill: Skill }) {
  const value = skillLevelValue[skill.level];
  return (
    <div
      className="classic-skill-meter"
      role="img"
      aria-label={`${skill.name}: ${skill.level}, level ${value} of 5`}
    >
      {[1, 2, 3, 4, 5].map((step) => (
        <span
          key={step}
          className={`meter-seg ${step <= value ? "is-filled" : ""}`}
          aria-hidden="true"
        />
      ))}
    </div>
  );
}

const socialIcon = {
  github: "github",
  linkedin: "linkedin",
  email: "mail",
  cv: "download",
} as const;

export function ClassicMode() {
  const currentYear = new Date().getFullYear();
  const featuredCount = projects.filter((project) => project.featured).length;

  return (
    <div id="classic-root" className="classic-shell">
      <header className="classic-header">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center gap-x-4 gap-y-2 px-4 py-3 sm:px-6 lg:px-8">
          <a
            href="#classic-main"
            className="font-pixel text-[11px] leading-6 text-yellow"
          >
            LUCKY<span className="text-magenta">.EXE</span>
          </a>
          <nav
            aria-label="Portfolio sections"
            className="no-scrollbar order-3 flex w-full gap-3 overflow-x-auto sm:order-none sm:ml-4 sm:w-auto"
          >
            <a href="#about" className="classic-nav-link">
              About
            </a>
            <a href="#skills" className="classic-nav-link">
              Skills
            </a>
            <a href="#experience" className="classic-nav-link">
              Experience
            </a>
            <a href="#projects" className="classic-nav-link">
              Projects
            </a>
            <a href="#contact" className="classic-nav-link">
              Contact
            </a>
            <Link href="/projects" className="classic-nav-link">
              Inventory
            </Link>
          </nav>
          <div className="ml-auto flex items-center gap-2">
            <a
              href={profile.resumeUrl}
              className="pixel-btn pixel-btn--ghost pixel-btn--small hidden sm:inline-flex"
              download
            >
              <PixelIcon name="download" className="h-3 w-3" />
              CV
            </a>
            <ModeToggle target="game" label="Interactive Mode" />
          </div>
        </div>
      </header>

      <main id="classic-main">
        <section className="relative overflow-hidden border-b border-cream/10">
          <div
            className="pointer-events-none absolute inset-0 opacity-30"
            aria-hidden="true"
            style={{
              backgroundImage:
                "linear-gradient(180deg, transparent 0 72%, rgba(76,175,80,0.28) 72% 74%, transparent 74%), radial-gradient(circle at 80% 20%, rgba(255,210,63,0.15), transparent 30%)",
            }}
          />
          <div className="relative mx-auto grid max-w-6xl gap-10 px-4 py-16 sm:px-6 lg:grid-cols-[1.15fr_0.85fr] lg:items-center lg:px-8 lg:py-24">
            <div>
              <p className="classic-label">
                <span>SYSTEM READY</span>
                <span aria-hidden="true">·</span>
                <span>Classic Mode</span>
              </p>
              <h1 className="classic-hero-name mt-6">
                Lucky
                <br />
                Immanuel
                <br />
                <span>Sitanggang</span>
              </h1>
              <p className="mt-5 font-pixel text-[10px] leading-7 text-grass sm:text-xs">
                {profile.role}
              </p>
              <p className="classic-copy mt-5 max-w-2xl">{profile.summary}</p>
              <div className="mt-6 flex flex-wrap gap-3">
                <a href="#projects" className="pixel-btn">
                  <PixelIcon name="gamepad" className="h-4 w-4" />
                  View projects
                </a>
                <a
                  href={profile.resumeUrl}
                  className="pixel-btn pixel-btn--ghost"
                  download
                >
                  <PixelIcon name="download" className="h-4 w-4" />
                  Download CV
                </a>
                <a
                  href="#contact"
                  className="pixel-btn pixel-btn--magenta"
                >
                  <PixelIcon name="mail" className="h-4 w-4" />
                  Contact me
                </a>
              </div>
              <div className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-4">
                <div className="classic-stat">
                  <strong>3.77</strong>
                  <span>GPA / 4.00</span>
                </div>
                <div className="classic-stat">
                  <strong>{projects.length}</strong>
                  <span>Projects mapped</span>
                </div>
                <div className="classic-stat">
                  <strong>{featuredCount}</strong>
                  <span>Featured quests</span>
                </div>
                <div className="classic-stat">
                  <strong>97.2%</strong>
                  <span>SIBI accuracy</span>
                </div>
              </div>
            </div>

            <div className="classic-panel overflow-hidden">
              <div className="flex items-center justify-between border-b-2 border-cream/30 bg-ink px-4 py-3">
                <span className="font-pixel text-[8px] text-yellow">
                  PLAYER 1 · LUCKY
                </span>
                <span className="flex gap-1" aria-hidden="true">
                  <span className="h-2 w-2 bg-grass" />
                  <span className="h-2 w-2 bg-yellow" />
                  <span className="h-2 w-2 bg-magenta" />
                </span>
              </div>
              <div className="grid grid-cols-[1fr_auto] items-end gap-4 p-5">
                <div className="font-mono text-[11px] leading-6 text-cream/80">
                  <p>
                    <span className="text-grass">$</span> whoami
                  </p>
                  <p className="text-cream">software_engineer</p>
                  <p>
                    <span className="text-grass">$</span> cat mission.txt
                  </p>
                  <p className="text-cream/80">
                    Build accessible tools.
                    <br />
                    Ship them with care.
                    <br />
                    Keep learning in public.
                  </p>
                  <p className="mt-3 inline-flex items-center gap-2 border-2 border-cream/40 px-2 py-1 text-[9px] uppercase tracking-[0.1em]">
                    <span className="h-2 w-2 bg-grass" aria-hidden="true" />
                    {profile.availability}
                  </p>
                </div>
                <div
                  className="quest-character__window"
                  style={{ "--char-size": "150px" } as CSSProperties}
                >
                  <img
                    src="/sprites/hero-idle.svg"
                    alt="Pixel-art developer holding a laptop"
                    className="quest-character__img"
                    width={256}
                    height={64}
                  />
                </div>
              </div>
              <div className="border-t-2 border-cream/20 bg-ink/60 px-4 py-3">
                <p className="font-mono text-[10px] leading-5 text-cream/60">
                  <span className="text-yellow">LOCATION</span> {profile.location}
                </p>
                <p className="font-mono text-[10px] leading-5 text-cream/60">
                  <span className="text-yellow">STATUS</span> Open to SWE &amp; AI
                  Engineer roles
                </p>
              </div>
            </div>
          </div>
        </section>

        <section id="about" className="classic-section">
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <p className="classic-label">Level 01 · About</p>
            <div className="mt-6 grid gap-10 lg:grid-cols-[1.4fr_0.6fr]">
              <div>
                <h2 className="classic-title text-cream">
                  Technology should close capability gaps, not widen them.
                </h2>
                <div className="classic-copy mt-6 space-y-4">
                  {profile.about.paragraphs.map((paragraph) => (
                    <p key={paragraph}>{paragraph}</p>
                  ))}
                </div>
                <div className="mt-8 grid gap-4 sm:grid-cols-2">
                  {profile.about.cards.map((card) => (
                    <div
                      key={card.title}
                      className="classic-panel p-5"
                    >
                      <h3 className="font-pixel text-[9px] leading-6 text-yellow">
                        {card.title}
                      </h3>
                      <p className="mt-3 text-sm leading-7 text-cream/80">
                        {card.body}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
              <aside className="classic-panel classic-panel--yellow self-start p-5">
                <p className="font-pixel text-[9px] leading-6">
                  QUICK SAVE
                </p>
                <dl className="mt-4 space-y-3 text-sm">
                  <div className="border-b-2 border-ink/20 pb-2">
                    <dt className="text-[10px] font-bold uppercase tracking-[0.1em]">
                      Education
                    </dt>
                    <dd className="mt-1 font-bold">
                      {profile.education.degree}
                    </dd>
                    <dd className="text-xs">{profile.education.institution}</dd>
                  </div>
                  <div className="border-b-2 border-ink/20 pb-2">
                    <dt className="text-[10px] font-bold uppercase tracking-[0.1em]">
                      GPA
                    </dt>
                    <dd className="mt-1 font-bold">
                      {profile.education.grade} · {profile.education.honors}
                    </dd>
                  </div>
                  <div className="border-b-2 border-ink/20 pb-2">
                    <dt className="text-[10px] font-bold uppercase tracking-[0.1em]">
                      Location
                    </dt>
                    <dd className="mt-1 font-bold">{profile.location}</dd>
                  </div>
                  <div>
                    <dt className="text-[10px] font-bold uppercase tracking-[0.1em]">
                      Contact
                    </dt>
                    <dd className="mt-1">
                      <a
                        className="font-bold underline underline-offset-4"
                        href={`mailto:${profile.email}`}
                      >
                        {profile.email}
                      </a>
                    </dd>
                  </div>
                </dl>
              </aside>
            </div>
          </div>
        </section>

        <section id="skills" className="classic-section">
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <p className="classic-label">Level 02 · Skills</p>
            <h2 className="classic-title text-cream">
              Five areas. Five levels each.
            </h2>
            <p className="classic-copy mt-4 max-w-3xl">
              Skills are grouped by the work they support. The five-block meter
              runs from Beginner to Expert, and each row names a project where
              the skill was actually used.
            </p>
            <div className="mt-8 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
              {profile.skillGroups.map((group) => (
                <div key={group.id} className="classic-panel p-5">
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <h3 className="font-pixel text-[10px] leading-7 text-yellow">
                        {group.title}
                      </h3>
                      <p className="mt-1 text-xs text-cream/60">{group.kicker}</p>
                    </div>
                    <span className="border-2 border-cream/30 px-2 py-1 text-[9px] font-bold uppercase tracking-[0.1em]">
                      {group.skills.length}
                    </span>
                  </div>
                  <ul className="mt-4 space-y-4">
                    {group.skills.map((skill) => (
                      <li key={skill.name}>
                        <div className="flex items-baseline justify-between gap-3">
                          <span className="text-sm font-bold">{skill.name}</span>
                          <span className="text-[9px] uppercase tracking-[0.1em] text-cream/60">
                            {skill.level}
                          </span>
                        </div>
                        <div className="mt-1.5">
                          <SkillMeter skill={skill} />
                        </div>
                        {skill.note ? (
                          <p className="mt-1 text-[10px] text-cream/50">
                            {skill.note}
                          </p>
                        ) : null}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section id="experience" className="classic-section">
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <p className="classic-label">Level 03 · Experience</p>
            <h2 className="classic-title text-cream">
              Checkpoints, roles, and lessons.
            </h2>
            <div className="mt-10 grid gap-10 lg:grid-cols-[1.2fr_0.8fr]">
              <div className="classic-timeline space-y-8">
                {profile.experience.map((item) => (
                  <article
                    key={item.id}
                    className="classic-timeline-item"
                  >
                    <p className="font-pixel text-[8px] leading-5 text-grass">
                      {item.period}
                    </p>
                    <h3 className="mt-2 text-lg font-black text-cream">
                      {item.role}
                    </h3>
                    <p className="text-sm font-bold text-magenta">
                      {item.org} · {item.location}
                    </p>
                    <p className="mt-2 text-sm leading-7 text-cream/80">
                      {item.summary}
                    </p>
                    <ul className="mt-3 list-disc space-y-1.5 pl-5 text-xs leading-6 text-cream/65">
                      {item.highlights.map((highlight) => (
                        <li key={highlight}>{highlight}</li>
                      ))}
                    </ul>
                  </article>
                ))}
              </div>
              <aside className="classic-panel classic-panel--yellow self-start p-5">
                <p className="font-pixel text-[9px] leading-6">EDUCATION</p>
                <h3 className="mt-3 text-xl font-black">
                  {profile.education.institution}
                </h3>
                <p className="mt-1 text-sm font-bold">
                  {profile.education.degree}
                </p>
                <p className="mt-1 text-xs">
                  {profile.education.period} · {profile.education.location}
                </p>
                <p className="mt-3 inline-block border-2 border-ink px-2 py-1 text-xs font-black">
                  GPA {profile.education.grade} · {profile.education.honors}
                </p>
                <p className="mt-4 text-[10px] font-bold uppercase tracking-[0.1em]">
                  Relevant coursework
                </p>
                <ul className="mt-2 flex flex-wrap gap-1.5">
                  {profile.education.coursework.map((course) => (
                    <li
                      key={course}
                      className="border border-ink/40 px-2 py-1 text-[10px] font-semibold"
                    >
                      {course}
                    </li>
                  ))}
                </ul>
              </aside>
            </div>
          </div>
        </section>

        <section id="projects" className="classic-section">
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <div className="flex flex-wrap items-end justify-between gap-5">
              <div>
                <p className="classic-label">Level 04 · Projects</p>
                <h2 className="classic-title text-cream">
                  Every project, on one screen.
                </h2>
                <p className="classic-copy mt-4 max-w-3xl">
                  The full inventory: {projects.length} builds across mobile,
                  web, AI, computer vision, data science, games, tools, and
                  coursework. Six are featured in the interactive arcade level.
                </p>
              </div>
              <Link href="/projects" className="pixel-btn">
                <PixelIcon name="grid" className="hidden h-4 w-4" />
                Open filterable inventory
                <PixelIcon name="arrow-right" className="h-4 w-4" />
              </Link>
            </div>
            <div className="mt-8">
              <ProjectGrid projects={projects} />
            </div>
          </div>
        </section>

        <section id="achievements" className="classic-section">
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <p className="classic-label">Level 05 · Achievements</p>
            <h2 className="classic-title text-cream">
              Loot from the journey.
            </h2>
            <div className="mt-8 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
              {profile.achievements.map((achievement) => (
                <article
                  key={achievement.id}
                  className="classic-panel flex flex-col p-5"
                >
                  <div className="flex items-center gap-3">
                    <span className="grid h-10 w-10 place-items-center border-2 border-yellow bg-yellow text-ink">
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
                    </span>
                    <span className="text-[9px] font-bold uppercase tracking-[0.12em] text-cream/50">
                      {achievement.kind}
                    </span>
                  </div>
                  <h3 className="mt-4 text-base font-black leading-6 text-cream">
                    {achievement.title}
                  </h3>
                  <p className="text-xs font-bold text-grass">
                    {achievement.issuer}
                  </p>
                  <p className="mt-2 flex-1 text-xs leading-6 text-cream/65">
                    {achievement.description}
                  </p>
                  {achievement.url ? (
                    <a
                      href={achievement.url}
                      target={
                        achievement.url.startsWith("/") ? undefined : "_blank"
                      }
                      rel="noreferrer noopener"
                      className="pixel-link mt-4 text-[10px]"
                    >
                      View proof
                      <PixelIcon name="external" className="h-3 w-3" />
                    </a>
                  ) : null}
                </article>
              ))}
            </div>
          </div>
        </section>

        <section id="contact" className="classic-section">
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <p className="classic-label">Level 06 · Finish</p>
            <div className="mt-6 grid gap-8 lg:grid-cols-[1fr_0.9fr]">
              <div>
                <h2 className="classic-title text-cream">
                  Mission complete. Let&apos;s build the next one.
                </h2>
                <p className="classic-copy mt-4">
                  Open to Software Engineer and AI Engineer roles,
                  collaborations, and projects that make technology more
                  inclusive. I usually reply within 1–2 business days.
                </p>
                <div className="mt-6 flex flex-wrap gap-3">
                  {profile.socials.map((social) => (
                    <a
                      key={social.id}
                      href={social.url}
                      className="pixel-btn pixel-btn--ghost pixel-btn--small"
                      target={social.url.startsWith("http") ? "_blank" : undefined}
                      rel="noreferrer noopener"
                      download={social.id === "cv" ? true : undefined}
                    >
                      <PixelIcon
                        name={socialIcon[social.id]}
                        className="h-3.5 w-3.5"
                      />
                      {social.label}
                    </a>
                  ))}
                </div>
                <div className="mt-8 border-l-4 border-grass pl-4">
                  <p className="font-pixel text-[9px] leading-6 text-yellow">
                    AVAILABLE IMMEDIATELY
                  </p>
                  <p className="mt-2 text-sm text-cream/70">
                    Based in {profile.location}. Comfortable with remote,
                    hybrid, and on-site teams.
                  </p>
                </div>
              </div>
              <div className="classic-panel p-5 sm:p-6">
                <h3 className="font-pixel text-[10px] leading-7 text-yellow">
                  SEND A MESSAGE
                </h3>
                <p className="mt-2 text-xs leading-6 text-cream/60">
                  This form sends through a server route and supports Resend or
                  Formspree. Prefer email? Use the direct link.
                </p>
                <div className="mt-4">
                  <ContactForm />
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t-2 border-cream/15 bg-ink-2/60">
        <div className="mx-auto flex max-w-6xl flex-col gap-3 px-4 py-8 text-xs text-cream/55 sm:flex-row sm:items-center sm:justify-between sm:px-6 lg:px-8">
          <p>
            © {currentYear} {profile.name}. Built as an original pixel-art
            interactive resume.
          </p>
          <div className="flex flex-wrap gap-4">
            <a
              href={profile.socials.find((social) => social.id === "github")?.url}
              className="underline underline-offset-4 hover:text-yellow"
              target="_blank"
              rel="noreferrer noopener"
            >
              GitHub
            </a>
            <a
              href={profile.socials.find((social) => social.id === "linkedin")?.url}
              className="underline underline-offset-4 hover:text-yellow"
              target="_blank"
              rel="noreferrer noopener"
            >
              LinkedIn
            </a>
            <Link href="/projects" className="underline underline-offset-4 hover:text-yellow">
              All projects
            </Link>
            <a href="#classic-main" className="underline underline-offset-4 hover:text-yellow">
              Back to top
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}
