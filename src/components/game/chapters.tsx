"use client";

import { useMemo } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import type { Profile, Project } from "@/data/schema";
import {
  buildHonorFigures,
  buildProjectFloors,
  buildWorkStops,
  skillZones,
} from "@/lib/world";
import { chapters } from "@/lib/levels";
import { MailboxForm } from "@/components/game/MailboxForm";

export type ChapterContentProps = {
  profile: Profile;
  projects: Project[];
  activeIndex: number;
  bucket: number;
  onJumpChapter: (index: number) => void;
  onJumpStop: (index: number, local: number) => void;
  onSavePosition: () => void;
};

const pad = (value: number) => String(value).padStart(2, "0");

function ChapterHead({
  index,
  eyebrow,
  title,
  copy,
}: {
  index: number;
  eyebrow: string;
  title: string;
  copy: string;
}) {
  return (
    <header className="ij-head">
      <p className="ij-eyebrow">
        <span>{pad(index)}</span>
        {eyebrow}
      </p>
      <h2>{title}</h2>
      <p className="ij-head__copy">{copy}</p>
    </header>
  );
}

function StatValue({
  value,
  decimals,
  prefix,
  suffix,
}: {
  value: number;
  decimals: number;
  prefix?: string;
  suffix?: string;
}) {
  return (
    <>
      {prefix ? <span className="ij-stat__affix">{prefix}</span> : null}
      {value.toFixed(decimals)}
      {suffix ? <span className="ij-stat__affix">{suffix}</span> : null}
    </>
  );
}

/* ---------------------------------- hello --------------------------------- */

function HelloChapter({
  profile,
  projects,
  onJump,
}: Pick<ChapterContentProps, "profile" | "projects" | "onJumpChapter"> & {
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
          orang, dari aplikasi AAC sampai model bahasa isyarat.
        </p>

        <p className="ij-hello-stats" aria-label="Quick facts">
          {profile.quickStats.map((stat) => (
            <span key={stat.label}>
              <strong>{stat.value}</strong>
              {stat.label}
            </span>
          ))}
          <span>
            <strong>{projects.length}</strong>
            Projects
          </span>
        </p>

        <div className="ij-hello-actions">
          <button
            type="button"
            className="ij-action"
            onClick={() => onJump(3)}
          >
            Lihat proyek
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d="M5 12h14m0 0-6-6m6 6-6 6" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </button>
          <a className="ij-action" href={profile.resumeUrl} download>
            Unduh CV
          </a>
          <button
            type="button"
            className="ij-action ij-action--quiet"
            onClick={() => onJump(5)}
          >
            Mulai percakapan
          </button>
        </div>

        <p className="ij-location">
          <span aria-hidden="true" />
          {profile.availability} · {profile.location}
        </p>

        <p className="ij-hello-guide">
          Gulir untuk berjalan. Latar bergerak dari pagi ke malam, tanpa
          pindah halaman.
        </p>
      </div>
    </div>
  );
}

/* ---------------------------------- skills -------------------------------- */

function SkillsChapter({
  profile,
  bucket,
  onJumpStop,
  activeIndex,
}: Pick<ChapterContentProps, "profile" | "bucket" | "onJumpStop" | "activeIndex">) {
  const zone = Math.max(0, Math.min(skillZones.length - 1, bucket));
  const group = profile.skillGroups[zone];
  const activeMeta = skillZones[zone];

  return (
    <div className="ij-chapter ij-chapter--skills">
      <ChapterHead
        index={2}
        eyebrow="Lima tingkat"
        title="Skills"
        copy="Tiga puluh kemampuan, lima tingkat. Pilih satu tingkat untuk membaca catatan singkat."
      />

      <div className="ij-tabs" role="tablist" aria-label="Skill levels">
        {profile.skillGroups.map((item, index) => (
          <button
            key={item.id}
            type="button"
            role="tab"
            aria-selected={index === zone}
            aria-controls="ij-skill-zone-panel"
            onClick={() => onJumpStop(activeIndex, chapters[1].dwells[index])}
          >
            <span>{pad(index + 1)}</span>
            {item.title}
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
            <p className="ij-mini-label">
              {activeMeta.depth} · {activeMeta.scene}
            </p>
            <h3 id={`ij-zone-${group.id}`}>{group.title}</h3>
            <p>{group.kicker}</p>
          </div>
          <span className="ij-zone__count">{group.skills.length} skills</span>
        </div>

        <ul className="ij-skill-list">
          {group.skills.map((skill) => (
            <li key={skill.name}>
              <span className="ij-skill-name">{skill.name}</span>
              <span className="ij-skill-level">{skill.level}</span>
              <span className="ij-skill-note">{skill.note}</span>
            </li>
          ))}
        </ul>
      </article>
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
      <ChapterHead
        index={3}
        eyebrow="Kronologi"
        title="Work"
        copy="ITERA adalah titik awal. Setiap peran berikutnya berurutan sampai Cum Laude 2026."
      />

      <div className="ij-tabs ij-tabs--years" role="tablist" aria-label="Career stops">
        {stops.map((item, position) => (
          <button
            key={item.id}
            type="button"
            role="tab"
            aria-selected={position === index}
            aria-controls="ij-work-stop"
            onClick={() => onJumpStop(activeIndex, chapters[2].dwells[position])}
          >
            <span>{item.altitude}</span>
            {item.short}
          </button>
        ))}
      </div>

      <article className="ij-work-stop" id="ij-work-stop" role="tabpanel" key={stop.id}>
        <div className="ij-work-stop__top">
          <p className="ij-mini-label">
            {stop.label} · {stop.period}
          </p>
          <span>{stop.altitude}</span>
        </div>

        {stop.education ? (
          <div className="ij-education">
            <h3>{stop.education.institution}</h3>
            <p>{stop.education.degree}</p>
            <p className="ij-education__meta">
              {stop.education.period} · GPA {stop.education.grade} · {stop.education.honors}
            </p>
            <p className="ij-education__note">{stop.note}</p>
            <p className="ij-coursework">
              <span>Coursework</span>
              {profile.education.coursework.join(" · ")}
            </p>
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
            <p className="ij-mini-label">Akhir</p>
            <h3>Cum Laude, 2026</h3>
            <p>{stop.note}</p>
          </div>
        )}
      </article>
    </div>
  );
}

/* --------------------------------- projects ------------------------------- */

function ProjectRow({
  project,
  onSavePosition,
}: {
  project: Project;
  onSavePosition: () => void;
}) {
  const router = useRouter();
  const href = `/projects/${project.id}`;
  const offline = project.status === "offline";

  return (
    <Link
      href={href}
      prefetch={false}
      className="ij-project"
      data-ij-project={project.id}
      data-status={project.status}
      onMouseEnter={() => router.prefetch(href)}
      onFocus={() => router.prefetch(href)}
      onClick={onSavePosition}
      aria-label={`${project.title}. ${project.category}, ${project.year}. ${project.tagline}${offline ? " Offline." : ""}`}
    >
      <span className="ij-project__body">
        <strong>{project.title}</strong>
        <span className="ij-project__tagline">{project.tagline}</span>
        <em>
          {project.category} · {project.year}
          {offline ? " · Offline" : ""}
        </em>
      </span>
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path d="M5 12h14m0 0-6-6m6 6-6 6" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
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
      <ChapterHead
        index={4}
        eyebrow="Karya pilihan"
        title="Projects"
        copy="Enam karya unggulan, kategori, dan arsip coursework. Tanpa tangkapan layar, hanya ringkasan singkat."
      />

      <div className="ij-tabs ij-tabs--floors" role="tablist" aria-label="Project categories">
        {floors.map((item, position) => (
          <button
            key={item.id}
            type="button"
            role="tab"
            aria-selected={position === index}
            aria-controls="ij-floor-panel"
            onClick={() => onJumpStop(activeIndex, chapters[3].dwells[position])}
          >
            <span>{pad(position + 1)}</span>
            {item.title}
          </button>
        ))}
      </div>

      <section className="ij-floor" id="ij-floor-panel" role="tabpanel" key={floor.id}>
        <div className="ij-floor__head">
          <div>
            <p className="ij-mini-label">
              Kategori {pad(index + 1)} · {floor.tag}
            </p>
            <h3>{floor.title}</h3>
            <p>{floor.description}</p>
          </div>
          <span className="ij-count">{floor.projects.length} proyek</span>
        </div>

        <div className="ij-project-grid">
          {floor.projects.map((project) => (
            <ProjectRow
              key={project.id}
              project={project}
              onSavePosition={onSavePosition}
            />
          ))}
        </div>

        <div className="ij-floor__foot">
          <span>{totalRooms} proyek di arsip</span>
          <Link href="/projects" className="ij-inline-link" onClick={onSavePosition}>
            Buka arsip lengkap
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d="M5 12h14m0 0-6-6m6 6-6 6" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </Link>
        </div>
      </section>
    </div>
  );
}

/* ---------------------------------- honors -------------------------------- */

function HonorsChapter({
  profile,
  bucket,
  onJumpStop,
  activeIndex,
}: Pick<ChapterContentProps, "profile" | "bucket" | "onJumpStop" | "activeIndex">) {
  const figures = useMemo(() => buildHonorFigures(profile.achievements), [profile.achievements]);
  const index = Math.max(0, Math.min(figures.length - 1, bucket));
  const active = figures[index];

  return (
    <div className="ij-chapter ij-chapter--honors">
      <ChapterHead
        index={5}
        eyebrow="Malam berbintang"
        title="Honors"
        copy="Enam pencapaian, satu per satu. Pilih satu untuk membaca detailnya."
      />

      <div className="ij-honor-list" role="tablist" aria-label="Achievements">
        {figures.map((figure, position) => (
          <button
            key={figure.achievement.id}
            type="button"
            role="tab"
            aria-selected={position === index}
            aria-controls="ij-honor-panel"
            onClick={() => onJumpStop(activeIndex, chapters[4].dwells[position])}
          >
            <span>{pad(position + 1)}</span>
            <b>{figure.achievement.title}</b>
            <em>
              <StatValue {...figure.stat} />
            </em>
          </button>
        ))}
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
            <StatValue {...active.stat} />
          </strong>
          <span>{active.stat.label}</span>
          {active.achievement.url ? (
            <a
              className="ij-inline-link"
              href={active.achievement.url}
              target={active.achievement.url.startsWith("http") ? "_blank" : undefined}
              rel="noreferrer noopener"
            >
              Lihat bukti
            </a>
          ) : null}
        </div>
      </article>
    </div>
  );
}

/* ---------------------------------- contact -------------------------------- */

function ContactChapter({ profile }: Pick<ChapterContentProps, "profile">) {
  return (
    <div className="ij-chapter ij-chapter--contact">
      <ChapterHead
        index={6}
        eyebrow="Jam Gadang malam"
        title="Contact"
        copy="Perjalanan berakhir di Jam Gadang malam. Kotak suratnya terbuka."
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
            Classic Mode berisi isi yang sama tanpa animasi.
          </p>
        </aside>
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
