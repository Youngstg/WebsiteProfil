/* eslint-disable @next/next/no-img-element */
"use client";

import { useMemo, useRef, useState, ViewTransition } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import type { CSSProperties } from "react";
import type { Profile, Project, Skill } from "@/data/schema";
import {
  buildHonorFigures,
  buildProjectFloors,
  buildSkillFish,
  buildWorkStops,
  skillSpecies,
  skillZones,
} from "@/lib/world";
import { chapters, type ChapterId } from "@/lib/levels";
import { useProximity } from "@/motion/useProximity";
import { CountUp } from "@/components/game/CountUp";
import { MailboxForm } from "@/components/game/MailboxForm";
import { HudIcon } from "@/components/game/InteractiveHUD";

export type ChapterContentProps = {
  profile: Profile;
  projects: Project[];
  activeIndex: number;
  bucket: number;
  onJumpChapter: (index: number) => void;
  onJumpStop: (index: number, local: number) => void;
  onSavePosition: () => void;
};

const levelOrder: ChapterId[] = ["hello", "skills", "work", "projects", "honors", "contact"];

function ChapterHead({
  index,
  eyebrow,
  title,
  copy,
  tone = "light",
}: {
  index: number;
  eyebrow: string;
  title: string;
  copy: string;
  tone?: "light" | "dark";
}) {
  return (
    <header className={`ij-head ij-head--${tone}`}>
      <p className="ij-eyebrow">
        <span>{String(index).padStart(2, "0")}</span>
        {eyebrow}
      </p>
      <h2>{title}</h2>
      <p className="ij-head__copy">{copy}</p>
    </header>
  );
}

function LevelButtons({
  activeIndex,
  onJump,
}: {
  activeIndex: number;
  onJump: (index: number) => void;
}) {
  return (
    <ol className="ij-level-list">
      {chapters.map((chapter, index) => (
        <li key={chapter.id}>
          <button
            type="button"
            aria-current={index === activeIndex ? "step" : undefined}
            onClick={() => onJump(index)}
          >
            <span>{String(index + 1).padStart(2, "0")}</span>
            <b>{chapter.title}</b>
            <em>{chapter.directionLabel}</em>
          </button>
        </li>
      ))}
    </ol>
  );
}

/* ---------------------------------- hello --------------------------------- */

function HelloChapter({
  profile,
  projects,
  activeIndex,
  onJump,
}: Pick<ChapterContentProps, "profile" | "projects" | "activeIndex" | "onJumpChapter"> & {
  onJump: ChapterContentProps["onJumpChapter"];
}) {
  return (
    <div className="ij-chapter ij-chapter--hello">
      <div className="ij-hello-board">
        <p className="ij-eyebrow">
          <span>01</span> Pagi di Bukittinggi
        </p>
        <h1 id="ij-hello-title">
          Lucky Immanuel
          <br />
          Sitanggang
        </h1>
        <p className="ij-hello-role">{profile.role}</p>
        <p className="ij-hello-copy">
          {profile.tagline} Saya membangun produk yang bisa dipakai oleh semua
          orang — dari aplikasi AAC hingga model bahasa isyarat.
        </p>

        <div className="ij-hello-stats" aria-label="Quick facts">
          {profile.quickStats.map((stat) => (
            <div key={stat.label}>
              <strong>{stat.value}</strong>
              <span>{stat.label}</span>
            </div>
          ))}
          <div>
            <strong>{projects.length}</strong>
            <span>Projects</span>
          </div>
        </div>

        <div className="ij-hello-actions">
          <button
            type="button"
            className="ij-button ij-button--ink"
            onClick={() => onJump(3)}
          >
            Lihat proyek
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d="M5 12h14m0 0-6-6m6 6-6 6" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </button>
          <a className="ij-button ij-button--paper" href={profile.resumeUrl} download>
            Unduh CV
          </a>
          <button
            type="button"
            className="ij-inline-link ij-inline-link--button"
            onClick={() => onJump(5)}
          >
            Mulai percakapan
          </button>
        </div>

        <p className="ij-location">
          <span aria-hidden="true">●</span>
          {profile.availability} · {profile.location}
        </p>
      </div>

      <aside className="ij-hello-guide">
        <p className="ij-mini-label">Cara menjelajah</p>
        <p>
          Gulir untuk berjalan. Kamera mengikuti jalur: menyelam, mendaki,
          naik lift, terbang, lalu turun dengan parasut.
        </p>
        <LevelButtons activeIndex={activeIndex} onJump={onJump} />
        <div className="ij-keyboard-hint">
          <span aria-hidden="true">↑</span>
          <span aria-hidden="true">↓</span>
          <p>Panah untuk pindah level. Tekan M untuk menu atas.</p>
        </div>
      </aside>
    </div>
  );
}

/* ---------------------------------- skills -------------------------------- */

function FishArt({
  shape,
  color,
  accent,
  size,
}: {
  shape: "anchovy" | "puffer" | "snapper" | "tuna" | "whale";
  color: string;
  accent: string;
  size: number;
}) {
  return (
    <svg viewBox="-60 -50 130 100" width={size} height={size * 0.72} aria-hidden="true">
      {shape === "puffer" ? (
        <>
          <circle r="28" fill={color} />
          <circle r="28" fill="none" stroke={accent} strokeWidth="2.5" strokeDasharray="3 7" />
          <path d="M-26 0-45-14v28Z" fill={accent} />
          <circle cx="10" cy="-7" r="3" fill="#14122B" />
        </>
      ) : shape === "whale" ? (
        <>
          <path d="M-44 0c0-24 22-38 48-38 28 0 46 14 54 34 12-8 24-4 30 6-8 14-22 20-36 18-6 20-26 32-52 32-28 0-44-20-44-52Z" fill={color} />
          <path d="M-38 0c-14-10-28-10-38 4 14 10 28 10 38-4Z" fill={accent} />
          <circle cx="38" cy="-14" r="4" fill="#14122B" />
          <path d="M10 8c12 8 26 10 40 6" stroke={accent} strokeWidth="3" fill="none" strokeLinecap="round" />
        </>
      ) : shape === "tuna" ? (
        <>
          <path d="M-38 0c10-20 32-30 56-26 22 4 38 16 44 26-6 12-22 24-44 28-24 4-46-8-56-28Z" fill={color} />
          <path d="M-38 0c-14-10-26-14-38-8 10 12 22 16 38 8Z" fill={accent} />
          <path d="M2-26 10-40l10 14Z" fill={accent} />
          <circle cx="40" cy="-6" r="4" fill="#14122B" />
        </>
      ) : shape === "snapper" ? (
        <>
          <path d="M-30 0c4-18 22-30 44-28 22 2 36 12 42 24-4 14-20 24-42 26-22 2-40-8-44-22Z" fill={color} />
          <path d="M-30 0-52-14v28Z" fill={accent} />
          <path d="M-4-26 0-38l10 10Z" fill={accent} />
          <circle cx="36" cy="-6" r="3.5" fill="#14122B" />
        </>
      ) : (
        <>
          <path d="M-26 0c4-10 16-16 32-16 16 0 28 6 32 16-4 10-16 16-32 16-16 0-28-6-32-16Z" fill={color} />
          <path d="M-26 0-44-10v20Z" fill={accent} />
          <circle cx="24" cy="-4" r="3" fill="#14122B" />
        </>
      )}
    </svg>
  );
}

const fishColors: Record<Skill["level"], { color: string; accent: string }> = {
  Beginner: { color: "#BDE6F4", accent: "#7FC4E8" },
  Elementary: { color: "#8FE0DE", accent: "#2E9EA8" },
  Intermediate: { color: "#FFD23F", accent: "#E9836C" },
  Advanced: { color: "#E9836C", accent: "#9A6AA6" },
  Expert: { color: "#FFF9EE", accent: "#9A6AA6" },
};

function SkillsChapter({
  profile,
  bucket,
  onJumpStop,
  activeIndex,
}: Pick<ChapterContentProps, "profile" | "bucket" | "onJumpStop" | "activeIndex">) {
  const fish = useMemo(() => buildSkillFish(profile), [profile]);
  const zone = Math.max(0, Math.min(skillZones.length - 1, bucket));
  const group = profile.skillGroups[zone];
  const zoneFish = fish.filter((item) => item.zone === zone);
  const [selected, setSelected] = useState<string | null>(null);
  const fieldRef = useRef<HTMLDivElement | null>(null);
  const { near } = useProximity(fieldRef, 220);
  const selectedFish = fish.find((item) => item.id === selected) ?? null;
  const activeMeta = skillZones[zone];

  return (
    <div className="ij-chapter ij-chapter--skills">
      <div className="ij-skills-panel">
        <ChapterHead
          index={2}
          eyebrow="Lima kedalaman"
          title="Skills"
          copy="Ukuran ikan adalah level: teri, buntal, kakap, tuna, lalu paus kecil. Menyelam lebih dalam untuk tools dan accessibility."
        />

        <div className="ij-zone-tabs" role="tablist" aria-label="Skill depth zones">
          {profile.skillGroups.map((item, index) => (
            <button
              key={item.id}
              type="button"
              role="tab"
              aria-selected={index === zone}
              aria-controls="ij-skill-zone-panel"
              onClick={() => onJumpStop(activeIndex, chapters[1].dwells[index])}
            >
              <span>{skillZones[index].depth}</span>
              <b>{item.title}</b>
            </button>
          ))}
        </div>

        <article
          className="ij-zone"
          id="ij-skill-zone-panel"
          role="tabpanel"
          aria-labelledby={`ij-zone-${group.id}`}
          key={group.id}
        >
          <div className="ij-zone__head">
            <div>
              <p className="ij-mini-label">{activeMeta.scene}</p>
              <h3 id={`ij-zone-${group.id}`}>{group.title}</h3>
              <p>{group.kicker}</p>
            </div>
            <span className="ij-depth-badge">{activeMeta.depth}</span>
          </div>

          <ul className="ij-skill-list">
            {group.skills.map((skill) => {
              const meta = fishColors[skill.level];
              const species = skillSpecies[skill.level];
              return (
                <li key={skill.name}>
                  <button
                    type="button"
                    aria-pressed={selected === `${group.id}-${group.skills.indexOf(skill)}`}
                    onMouseEnter={() =>
                      setSelected(`${group.id}-${group.skills.indexOf(skill)}`)
                    }
                    onFocus={() =>
                      setSelected(`${group.id}-${group.skills.indexOf(skill)}`)
                    }
                    onClick={() =>
                      setSelected(`${group.id}-${group.skills.indexOf(skill)}`)
                    }
                  >
                    <span className="ij-skill-fish" aria-hidden="true">
                      <FishArt shape={species.shape} color={meta.color} accent={meta.accent} size={28} />
                    </span>
                    <span className="ij-skill-name">{skill.name}</span>
                    <span className="ij-skill-level">{skill.level}</span>
                    <span className="ij-skill-note">{skill.note}</span>
                  </button>
                </li>
              );
            })}
          </ul>
        </article>

        <div className="ij-legend" aria-label="Fish size legend">
          {(["Beginner", "Elementary", "Intermediate", "Advanced", "Expert"] as const).map(
            (level) => {
              const species = skillSpecies[level];
              const meta = fishColors[level];
              return (
                <span key={level}>
                  <FishArt shape={species.shape} color={meta.color} accent={meta.accent} size={12 + species.size * 0.22} />
                  <em>{level}</em>
                </span>
              );
            },
          )}
        </div>
      </div>

      <div
        className="ij-fish-field"
        ref={fieldRef}
        data-near={near ? "true" : "false"}
        aria-hidden="true"
      >
        {zoneFish.map((item) => {
          const meta = fishColors[item.level];
          const species = skillSpecies[item.level];
          return (
            <button
              key={item.id}
              type="button"
              tabIndex={-1}
              className="ij-fish"
              style={
                {
                  "--x": `${item.x}%`,
                  "--y": `${item.y}%`,
                  "--phase": item.phase,
                  "--dir": item.direction === "left" ? -1 : 1,
                } as CSSProperties
              }
              aria-label={`${item.name}, ${item.level}. ${item.note}`}
              onMouseEnter={() => setSelected(item.id)}
              onFocus={() => setSelected(item.id)}
              onClick={() => setSelected(item.id)}
            >
              <FishArt shape={species.shape} color={meta.color} accent={meta.accent} size={species.size} />
            </button>
          );
        })}
        {selectedFish ? (
          <div className="ij-fish-note" aria-live="polite">
            <strong>{selectedFish.name}</strong>
            <span>
              {selectedFish.level} · {selectedFish.species}
            </span>
            <p>{selectedFish.note}</p>
          </div>
        ) : (
          <p className="ij-fish-hint">Dekati ikan atau sentuh untuk membaca catatan.</p>
        )}
      </div>
    </div>
  );
}

/* ----------------------------------- work --------------------------------- */

function WorkChapter({
  profile,
  bucket,
  onJumpStop,
  activeIndex,
}: Pick<ChapterContentProps, "profile" | "bucket" | "onJumpStop" | "activeIndex">) {
  const stops = useMemo(() => buildWorkStops(profile), [profile]);
  const index = Math.max(0, Math.min(stops.length - 1, bucket));
  const stop = stops[index];

  return (
    <div className="ij-chapter ij-chapter--work">
      <div className="ij-work-panel">
        <ChapterHead
          index={3}
          eyebrow="Ketinggian = kronologi"
          title="Work"
          copy="Base camp adalah ITERA. Setiap pos di atasnya adalah babak berikutnya, dengan bendera Cum Laude 2026 di puncak."
        />

        <div className="ij-work-timeline" role="tablist" aria-label="Career stops">
          {stops.map((item, position) => (
            <button
              key={item.id}
              type="button"
              role="tab"
              aria-selected={position === index}
              aria-controls="ij-work-stop"
              onClick={() => onJumpStop(activeIndex, chapters[2].dwells[position])}
            >
              <span className="ij-work-timeline__dot" aria-hidden="true" />
              <em>{item.altitude}</em>
              <b>{item.short}</b>
            </button>
          ))}
        </div>

        <article className="ij-work-stop" id="ij-work-stop" role="tabpanel" key={stop.id}>
          <div className="ij-work-stop__top">
            <p className="ij-mini-label">
              {stop.label} · {stop.altitude}
            </p>
            <span>{stop.period}</span>
          </div>

          {stop.education ? (
            <div className="ij-education">
              <h3>{stop.education.institution}</h3>
              <p>{stop.education.degree}</p>
              <p className="ij-education__meta">
                {stop.education.period} · GPA {stop.education.grade} · {stop.education.honors}
              </p>
              <p className="ij-education__note">{stop.note}</p>
              <p className="ij-mini-label">Coursework</p>
              <ul className="ij-chip-row">
                {profile.education.coursework.map((course) => (
                  <li key={course}>{course}</li>
                ))}
              </ul>
            </div>
          ) : stop.roles.length > 0 ? (
            <div className="ij-roles">
              {stop.roles.map((role) => (
                <div key={role.id} className="ij-role">
                  <h3>{role.role}</h3>
                  <p className="ij-role__org">
                    {role.org} · {role.period}
                  </p>
                  <p>{role.summary}</p>
                  <ul>
                    {role.highlights.map((highlight) => (
                      <li key={highlight}>{highlight}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          ) : (
            <div className="ij-summit">
              <p className="ij-mini-label">The summit</p>
              <h3>Cum Laude, 2026</h3>
              <p>{stop.note}</p>
            </div>
          )}
        </article>
      </div>

      <div className="ij-work-markers" aria-hidden="true">
        {stops.map((item, position) => (
          <button
            key={item.id}
            type="button"
            tabIndex={-1}
            onClick={() => onJumpStop(activeIndex, chapters[2].dwells[position])}
            style={{ "--y": `${84 - position * 11}%` } as CSSProperties}
            aria-label={`Jump to ${item.label}`}
          >
            <span>{item.altitude}</span>
            <i />
          </button>
        ))}
      </div>
    </div>
  );
}

/* --------------------------------- projects ------------------------------- */

const floorNames = ["Showcase", "Web", "Mobile", "AI & Vision", "Data Science", "Game & Tools", "Archive"];

function ProjectTile({
  project,
  onSavePosition,
  compact = false,
}: {
  project: Project;
  onSavePosition: () => void;
  compact?: boolean;
}) {
  const router = useRouter();
  const href = `/projects/${project.id}`;
  const offline = project.status === "offline";

  return (
    <Link
      href={href}
      prefetch={false}
      className={`ij-project ${compact ? "is-compact" : "is-room"} ${offline ? "is-offline" : ""}`}
      data-ij-project={project.id}
      data-status={project.status}
      onMouseEnter={() => router.prefetch(href)}
      onFocus={() => router.prefetch(href)}
      onClick={onSavePosition}
      aria-label={`${project.title}. ${project.category}, ${project.year}.${offline ? " Offline." : ""}`}
    >
      <ViewTransition name={`project-${project.id}`} share="morph" default="none">
        <span className="ij-project__art">
          <img
            src={project.thumbnail}
            alt=""
            width={960}
            height={600}
            loading="lazy"
            decoding="async"
          />
          {offline ? <em className="ij-project__offline">Offline</em> : null}
        </span>
      </ViewTransition>
      <span className="ij-project__body">
        <strong>{project.title}</strong>
        <em>
          {project.category} · {project.year}
        </em>
      </span>
      <span className="ij-project__tagline" aria-hidden="true">
        {project.tagline}
      </span>
    </Link>
  );
}

function ProjectsChapter({
  projects,
  bucket,
  onJumpStop,
  activeIndex,
  onSavePosition,
}: Pick<ChapterContentProps, "projects" | "bucket" | "onJumpStop" | "activeIndex" | "onSavePosition">) {
  const floors = useMemo(() => buildProjectFloors(projects), [projects]);
  const index = Math.max(0, Math.min(floors.length - 1, bucket));
  const floor = floors[index];
  const totalRooms = floors.reduce((sum, item) => sum + item.projects.length, 0);

  return (
    <div className="ij-chapter ij-chapter--projects">
      <div className="ij-projects-panel">
        <ChapterHead
          index={4}
          eyebrow="Menara 28 ruangan"
          title="Projects"
          copy="Tujuh lantai, satu lift. Showcase di lantai satu, kategori di atasnya, arsip coursework di atap."
        />

        <div className="ij-floor-tabs" role="tablist" aria-label="Tower floors">
          {floors.map((item, position) => (
            <button
              key={item.id}
              type="button"
              role="tab"
              aria-selected={position === index}
              aria-controls="ij-floor-panel"
              onClick={() => onJumpStop(activeIndex, chapters[3].dwells[position])}
            >
              <span>{position + 1}</span>
              <b>{floorNames[position]}</b>
            </button>
          ))}
        </div>

        <section className="ij-floor" id="ij-floor-panel" role="tabpanel" key={floor.id}>
          <div className="ij-floor__head">
            <div>
              <p className="ij-mini-label">
                Lantai {index + 1} · {floor.tag}
              </p>
              <h3>{floor.title}</h3>
              <p>{floor.description}</p>
            </div>
            <span className="ij-count">{floor.projects.length} rooms</span>
          </div>

          <div className={`ij-project-grid ${floor.kind === "showcase" ? "is-showcase" : ""}`}>
            {floor.projects.map((project) => (
              <ProjectTile
                key={project.id}
                project={project}
                onSavePosition={onSavePosition}
                compact={floor.kind !== "showcase"}
              />
            ))}
          </div>

          <div className="ij-floor__foot">
            <span>{totalRooms} rooms in the tower</span>
            <Link href="/projects" className="ij-inline-link" onClick={onSavePosition}>
              Buka arsip lengkap
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d="M5 12h14m0 0-6-6m6 6-6 6" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </Link>
          </div>
        </section>
      </div>

      <div className="ij-tower-legend" aria-hidden="true">
        <span className="ij-tower-legend__cable" />
        {floors.map((item, position) => (
          <button
            key={item.id}
            type="button"
            tabIndex={-1}
            className={position === index ? "is-active" : ""}
            style={{ "--y": `${87 - position * 12}%` } as CSSProperties}
            onClick={() => onJumpStop(activeIndex, chapters[3].dwells[position])}
            aria-label={`Jump to floor ${position + 1}, ${item.title}`}
          >
            <span>{position + 1}</span>
          </button>
        ))}
      </div>
    </div>
  );
}

/* ---------------------------------- honors -------------------------------- */

function Constellation({ stars, active }: { stars: { x: number; y: number }[]; active: boolean }) {
  return (
    <svg viewBox="-6 -8 78 52" className="ij-constellation" aria-hidden="true" data-active={active}>
      {stars.slice(0, -1).map((star, index) => (
        <line
          key={`line-${index}`}
          x1={star.x}
          y1={star.y}
          x2={stars[index + 1].x}
          y2={stars[index + 1].y}
          pathLength="1"
        />
      ))}
      {stars.map((star, index) => (
        <circle key={`star-${index}`} cx={star.x} cy={star.y} r={index === 0 ? 2.8 : 2} />
      ))}
    </svg>
  );
}

function HonorsChapter({
  profile,
  bucket,
  onJumpStop,
  activeIndex,
}: Pick<ChapterContentProps, "profile" | "bucket" | "onJumpStop" | "activeIndex">) {
  const figures = useMemo(() => buildHonorFigures(profile.achievements), [profile.achievements]);
  const index = Math.max(0, Math.min(figures.length - 1, bucket));
  const active = figures[index];
  const visited = Math.max(index, 0);

  return (
    <div className="ij-chapter ij-chapter--honors">
      <div className="ij-honors-panel">
        <ChapterHead
          index={5}
          eyebrow="Rasi malam"
          title="Honors"
          copy="Enam pencapaian sebagai rasi bintang. Dekati satu bintang dan garisnya tersambung; angkanya naik dari nol."
          tone="dark"
        />

        <div className="ij-honor-grid" role="tablist" aria-label="Achievements">
          {figures.map((figure, position) => {
            const isActive = position === index;
            return (
              <button
                key={figure.achievement.id}
                type="button"
                role="tab"
                aria-selected={position === index}
                aria-controls="ij-honor-panel"
                className={position === index ? "is-active" : ""}
                data-visited={position <= visited}
                onClick={() => onJumpStop(activeIndex, chapters[4].dwells[position])}
              >
                <Constellation stars={figure.constellation} active={isActive} />
                <span>{figure.label}</span>
                <b>{figure.achievement.title}</b>
                <em>
                  <CountUp
                    value={figure.stat.value}
                    decimals={figure.stat.decimals}
                    prefix={figure.stat.prefix}
                    suffix={figure.stat.suffix}
                  />
                </em>
              </button>
            );
          })}
        </div>

        <article className="ij-honor-detail" id="ij-honor-panel" role="tabpanel" key={active.achievement.id}>
          <div>
            <p className="ij-mini-label">{active.label}</p>
            <h3>{active.achievement.title}</h3>
            <p className="ij-honor-detail__issuer">{active.achievement.issuer}</p>
            <p>{active.achievement.description}</p>
          </div>
          <div className="ij-honor-stat">
            <strong>
              <CountUp
                key={active.achievement.id}
                value={active.stat.value}
                decimals={active.stat.decimals}
                prefix={active.stat.prefix}
                suffix={active.stat.suffix}
              />
            </strong>
            <span>{active.stat.label}</span>
            {active.achievement.url ? (
              <a className="ij-inline-link" href={active.achievement.url} target={active.achievement.url.startsWith("http") ? "_blank" : undefined} rel="noreferrer noopener">
                Lihat bukti
              </a>
            ) : null}
          </div>
        </article>
      </div>
    </div>
  );
}

/* ---------------------------------- contact -------------------------------- */

function ContactChapter({ profile }: Pick<ChapterContentProps, "profile">) {
  return (
    <div className="ij-chapter ij-chapter--contact">
      <div className="ij-contact-panel">
        <ChapterHead
          index={6}
          eyebrow="Turun ke alun-alun"
          title="Contact"
          copy="Parasut membawa perjalanan kembali ke Jam Gadang malam. Kotak suratnya terbuka."
          tone="dark"
        />
        <div className="ij-contact-body">
          <div className="ij-contact-form-wrap">
            <MailboxForm email={profile.email} />
          </div>
          <aside className="ij-contact-side">
            <p className="ij-mini-label">Langsung</p>
            <a className="ij-contact-email" href={`mailto:${profile.email}`}>
              {profile.email}
            </a>
            <p>{profile.availability} · {profile.location}</p>
            <div className="ij-contact-links">
              {profile.socials.map((social) => (
                <a
                  key={social.id}
                  href={social.url}
                  target={social.url.startsWith("http") ? "_blank" : undefined}
                  rel="noreferrer noopener"
                  download={social.id === "cv" ? true : undefined}
                >
                  <span>{social.label}</span>
                  <em>{social.handle}</em>
                </a>
              ))}
            </div>
            <p className="ij-contact-note">
              Suka halaman ini? Semua ilustrasi, kode, dan tulisan dibuat
              sendiri. Classic Mode berisi isi yang sama tanpa animasi.
            </p>
          </aside>
        </div>
      </div>
    </div>
  );
}

/* --------------------------------- dispatch -------------------------------- */

export function ChapterContent(props: ChapterContentProps) {
  const { activeIndex } = props;
  switch (activeIndex) {
    case 1:
      return <SkillsChapter {...props} />;
    case 2:
      return <WorkChapter {...props} />;
    case 3:
      return <ProjectsChapter {...props} />;
    case 4:
      return <HonorsChapter {...props} />;
    case 5:
      return <ContactChapter {...props} />;
    default:
      return <HelloChapter {...props} onJump={props.onJumpChapter} />;
  }
}

export { levelOrder, HudIcon };
