/* eslint-disable @next/next/no-img-element */
"use client";

import { useState } from "react";
import Link from "next/link";
import type { Project } from "@/data/schema";
import { PixelIcon } from "@/components/ui/PixelIcon";

type ProjectPreviewProps = {
  project: Project;
  rank: number;
};

/**
 * Featured-project preview card. Third-party previews are only created after
 * the visitor presses Play, so no iframe is loaded on initial page view.
 */
export function ProjectPreview({ project, rank }: ProjectPreviewProps) {
  const [playing, setPlaying] = useState(false);
  const canEmbed =
    project.embeddable && project.status === "online" && project.liveUrl.length > 0;
  const isOffline = project.status === "offline";
  const badge = isOffline
    ? "Archived demo"
    : canEmbed
      ? "Live preview"
      : "Case study";

  return (
    <article
      className="preview-card"
      data-featured-project={project.id}
      aria-labelledby={`featured-title-${project.id}`}
    >
      <div className="preview-card__media">
        <span className="preview-badge" data-status={project.status}>
          {badge}
        </span>

        <Link
          href={`/projects/${project.id}`}
          aria-label={`Open ${project.title} project details`}
        >
          <img
            src={project.thumbnail}
            alt={`Screenshot of ${project.title}`}
            width={960}
            height={600}
            loading="lazy"
            decoding="async"
          />
        </Link>

        {playing && canEmbed ? (
          <iframe
            src={project.liveUrl}
            title={`Live preview of ${project.title}`}
            loading="lazy"
            referrerPolicy="no-referrer"
            sandbox="allow-scripts allow-same-origin allow-forms allow-popups allow-downloads"
          />
        ) : null}
      </div>

      <div className="preview-card__body">
        <p className="preview-card__eyebrow">
          Featured · {rank.toString().padStart(2, "0")}
        </p>
        <h3
          id={`featured-title-${project.id}`}
          className="preview-card__title"
        >
          <Link href={`/projects/${project.id}`}>{project.title}</Link>
        </h3>
        <p className="preview-card__tagline">{project.tagline}</p>

        <div className="preview-actions">
          {canEmbed ? (
            <button
              type="button"
              className="pixel-btn"
              onClick={() => setPlaying((current) => !current)}
            >
              <PixelIcon
                name={playing ? "close" : "play"}
                className="h-3 w-3"
              />
              {playing ? "Stop" : "Play"}
            </button>
          ) : null}
          <Link href={`/projects/${project.id}`} className="pixel-btn">
            Case study
            <PixelIcon name="arrow-right" className="h-3 w-3" />
          </Link>
          {project.status === "online" && project.liveUrl ? (
            <a
              href={project.liveUrl}
              className="pixel-btn pixel-btn--ghost"
              target="_blank"
              rel="noreferrer noopener"
            >
              Live
              <PixelIcon name="external" className="h-3 w-3" />
              <span className="sr-only">— opens in a new tab</span>
            </a>
          ) : null}
        </div>

        {!isOffline && !project.embeddable ? (
          <p className="preview-note">Preview opens on its own site.</p>
        ) : null}
        {isOffline ? (
          <p className="preview-note">Demo retired · screenshot preserved.</p>
        ) : null}
      </div>
    </article>
  );
}
