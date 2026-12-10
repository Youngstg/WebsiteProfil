/* eslint-disable @next/next/no-img-element */
import type { Project } from "@/data/schema";
import { PixelIcon } from "@/components/ui/PixelIcon";

export function ProjectCard({ project }: { project: Project }) {
  const statusLabel =
    project.status === "offline"
      ? "Offline"
      : project.status === "no-demo"
        ? "Repo only"
        : "Live";

  return (
    <article
      className="project-card"
      data-project-card={project.id}
      data-project-id={project.id}
      aria-labelledby={`project-title-${project.id}`}
    >
      <div className="project-card__thumb">
        <img
          src={project.thumbnail}
          alt={`Preview of ${project.title}`}
          width={960}
          height={600}
          loading="lazy"
          decoding="async"
        />
        {project.status === "offline" ? (
          <span className="status-badge status-badge--offline">Offline</span>
        ) : project.archive ? (
          <span className="status-badge status-badge--archive">Archive</span>
        ) : project.featured ? (
          <span className="status-badge">Featured</span>
        ) : null}
      </div>
      <div className="project-card__body">
        <div className="flex flex-wrap items-center gap-2 text-[9px] uppercase tracking-[0.12em] text-cream/60">
          <span>{project.category}</span>
          <span aria-hidden="true">/</span>
          <span>{project.year}</span>
          <span className="ml-auto inline-flex items-center gap-1 text-cream/80">
            <span
              className={`inline-block h-2 w-2 border ${
                project.status === "offline"
                  ? "border-cream/50 bg-magenta"
                  : project.status === "online"
                    ? "border-ink bg-grass"
                    : "border-cream/50 bg-cream/20"
              }`}
              aria-hidden="true"
            />
            {statusLabel}
          </span>
        </div>
        <h3
          id={`project-title-${project.id}`}
          className="project-card__title"
        >
          {project.title}
        </h3>
        <p className="project-card__tagline">{project.tagline}</p>
        <ul className="project-card__stack" aria-label="Tech stack">
          {project.stack.slice(0, 4).map((tech) => (
            <li key={tech}>{tech}</li>
          ))}
          {project.stack.length > 4 ? (
            <li>+{project.stack.length - 4}</li>
          ) : null}
        </ul>
        <div className="project-card__meta">
          <span className="inline-flex items-center gap-1 text-[9px] font-bold uppercase tracking-[0.08em] text-cream/60">
            <PixelIcon name="code" className="h-3 w-3" />
            {project.role}
          </span>
        </div>
        <div className="project-card__links">
          <a href={`/projects/${project.id}`} className="pixel-link">
            View details
            <PixelIcon name="chevron-right" className="h-3 w-3" />
          </a>
          <span className="flex items-center gap-3">
            {project.status === "online" && project.liveUrl ? (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noreferrer noopener"
                className="pixel-link"
              >
                Live
                <PixelIcon name="external" className="h-3 w-3" />
                <span className="sr-only">— opens in a new tab</span>
              </a>
            ) : null}
            {project.repoUrl ? (
              <a
                href={project.repoUrl}
                target="_blank"
                rel="noreferrer noopener"
                className="pixel-link"
              >
                Source
                <PixelIcon name="github" className="h-3 w-3" />
                <span className="sr-only">— opens in a new tab</span>
              </a>
            ) : null}
          </span>
        </div>
      </div>
    </article>
  );
}

export function ProjectGrid({ projects }: { projects: Project[] }) {
  return (
    <div className="project-grid" data-project-grid>
      {projects.map((project) => (
        <ProjectCard key={project.id} project={project} />
      ))}
    </div>
  );
}
