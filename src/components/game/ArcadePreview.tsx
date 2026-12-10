/* eslint-disable @next/next/no-img-element */
"use client";

import { useState } from "react";
import Link from "next/link";
import type { Project } from "@/data/schema";
import { PixelIcon } from "@/components/ui/PixelIcon";

type ArcadePreviewProps = {
  project: Project;
  rank: number;
};

/**
 * Featured-project cabinet. Third-party previews are only created after the
 * visitor presses Play, so no iframe is loaded on initial page view.
 */
export function ArcadePreview({ project, rank }: ArcadePreviewProps) {
  const [playing, setPlaying] = useState(false);
  const canEmbed =
    project.embeddable && project.status === "online" && project.liveUrl.length > 0;
  const isOffline = project.status === "offline";

  return (
    <article
      className="arcade-cabinet"
      data-arcade-cabinet={project.id}
      aria-labelledby={`cabinet-title-${project.id}`}
    >
      <div className="arcade-shell">
        <div className="arcade-marquee">
          <h3 id={`cabinet-title-${project.id}`}>
            <Link href={`/projects/${project.id}`}>{project.title}</Link>
          </h3>
          <span aria-hidden="true">P{rank.toString().padStart(2, "0")}</span>
        </div>

        <div className="arcade-screen">
          {isOffline ? (
            <span className="arcade-badge">Offline</span>
          ) : canEmbed ? (
            <span className="arcade-badge">Playable</span>
          ) : (
            <span className="arcade-badge">Repo only</span>
          )}

          <Link
            href={`/projects/${project.id}`}
            className="arcade-screen__on"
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

        <div className="arcade-body">
          <p>{project.tagline}</p>
          <div className="arcade-actions">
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
              Details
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
            <p className="arcade-note">Preview opens on its own site.</p>
          ) : null}
          {isOffline ? (
            <p className="arcade-note">Demo retired · screenshot only.</p>
          ) : null}
        </div>
      </div>
      <div className="arcade-coin" aria-hidden="true" />
    </article>
  );
}
