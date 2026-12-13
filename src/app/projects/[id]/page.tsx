/* eslint-disable @next/next/no-img-element */
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ViewTransition } from "react";
import { getProjectById, projects } from "@/data/projects";
import { profile } from "@/data/profile";
import { absoluteUrl, siteConfig } from "@/lib/site";

type ProjectPageProps = {
  params: Promise<{ id: string }>;
};

export const dynamicParams = false;

export function generateStaticParams() {
  return projects.map((project) => ({ id: project.id }));
}

export async function generateMetadata({
  params,
}: ProjectPageProps): Promise<Metadata> {
  const { id } = await params;
  const project = getProjectById(id);
  if (!project) return { title: "Project not found" };

  const title = `${project.title} — ${project.category}`;
  return {
    title,
    description: project.tagline,
    alternates: { canonical: `/projects/${project.id}` },
    openGraph: {
      type: "article",
      title,
      description: project.tagline,
      url: `/projects/${project.id}`,
      images: [
        {
          url: project.thumbnail,
          width: 960,
          height: 600,
          alt: `Preview of ${project.title}`,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description: project.tagline,
      images: [project.thumbnail],
    },
  };
}

function statusLabel(status: string) {
  if (status === "online") return "Live";
  if (status === "offline") return "Offline";
  return "Repo only";
}

function Arrow({ direction = "right" }: { direction?: "left" | "right" }) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path
        d={
          direction === "left"
            ? "M19 12H5m0 0 6-6m-6 6 6 6"
            : "M5 12h14m0 0-6-6m6 6-6 6"
        }
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function Section({
  index,
  title,
  children,
  tone,
}: {
  index: string;
  title: string;
  children: React.ReactNode;
  tone?: "result";
}) {
  return (
    <section
      className={`project-section${tone === "result" ? " project-section--result" : ""}`}
      aria-labelledby={`section-${title.toLowerCase()}`}
    >
      <div className="project-section__label">
        <span>{index}</span>
        <h2 id={`section-${title.toLowerCase()}`}>{title}</h2>
      </div>
      <div className="project-section__body">{children}</div>
    </section>
  );
}

export default async function ProjectPage({ params }: ProjectPageProps) {
  const { id } = await params;
  const project = getProjectById(id);
  if (!project) notFound();

  const index = projects.findIndex((entry) => entry.id === project.id);
  const previous = projects[(index - 1 + projects.length) % projects.length];
  const next = projects[(index + 1) % projects.length];

  const problem = project.problem ?? project.challenge;
  const solution = project.solution ?? project.description;
  const results = project.results ?? project.impact;
  const gallery = project.gallery.slice(0, 4);
  const offline = project.status === "offline";
  const hasLive = project.status === "online" && Boolean(project.liveUrl);
  const journeyHref = "/?mode=game&return=1";

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "CreativeWork",
    name: project.title,
    description: project.description,
    url: absoluteUrl(`/projects/${project.id}`),
    image: absoluteUrl(project.thumbnail),
    dateCreated: project.year.toString(),
    creator: {
      "@type": "Person",
      name: profile.name,
      url: siteConfig.url,
    },
    genre: project.category,
    keywords: project.stack.join(", "),
    isPartOf: {
      "@type": "CollectionPage",
      name: "Project inventory",
      url: absoluteUrl("/projects"),
    },
  };

  const breadcrumbLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: "Home",
        item: siteConfig.url,
      },
      {
        "@type": "ListItem",
        position: 2,
        name: "Projects",
        item: absoluteUrl("/projects"),
      },
      {
        "@type": "ListItem",
        position: 3,
        name: project.title,
        item: absoluteUrl(`/projects/${project.id}`),
      },
    ],
  };

  return (
    <div className="project-page">
      <a href="#project-main" className="skip-link">
        Skip to the project details
      </a>

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify([jsonLd, breadcrumbLd]).replace(
            /</g,
            "\\u003c",
          ),
        }}
      />

      <div className="project-shell">
        <header className="project-topbar">
          <Link href={journeyHref} className="project-logo" aria-label="Lucky — back to the journey">
            Lucky<span>.</span>
          </Link>
          <div className="project-topbar__links">
            <Link href={journeyHref} className="project-back" prefetch>
              <Arrow direction="left" />
              Kembali ke perjalanan
            </Link>
            <Link href="/projects" className="project-toplink" prefetch>
              Arsip lengkap
            </Link>
          </div>
        </header>

        <main id="project-main">
          <header className="project-hero">
            <div className="project-hero__copy">
              <p className="project-kicker">
                <span>{project.category}</span>
                {project.featured ? "Featured room" : "Project room"}
              </p>
              <h1>{project.title}</h1>
              <p className="project-tagline">{project.tagline}</p>

              <div className="project-meta" aria-label="Project facts">
                <span>{project.year}</span>
                <span>{project.role}</span>
                <span>{statusLabel(project.status)}</span>
                {offline ? <span className="is-offline">Offline</span> : null}
              </div>

              <div className="project-actions">
                {hasLive ? (
                  <a
                    className="project-button"
                    href={project.liveUrl}
                    target="_blank"
                    rel="noreferrer noopener"
                  >
                    Live Demo
                    <Arrow />
                  </a>
                ) : (
                  <span
                    className="project-button"
                    aria-disabled="true"
                    role="link"
                    tabIndex={-1}
                  >
                    Live Demo
                    {offline ? (
                      <span className="project-badge">Offline</span>
                    ) : null}
                  </span>
                )}

                {project.repoUrl ? (
                  <a
                    className="project-button project-button--ghost"
                    href={project.repoUrl}
                    target="_blank"
                    rel="noreferrer noopener"
                  >
                    Source
                    <svg viewBox="0 0 24 24" aria-hidden="true">
                      <path
                        d="M8 9H6a3 3 0 0 0 0 6h2m8-6h2a3 3 0 0 1 0 6h-2M9 12h6"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="1.8"
                        strokeLinecap="round"
                      />
                    </svg>
                  </a>
                ) : null}

                <Link href="/projects" className="project-inline-link" prefetch>
                  Lihat semua 28 proyek
                </Link>
              </div>
            </div>

            <figure className="project-device">
              <div className="project-device__chrome" aria-hidden="true">
                <span />
                <span />
                <span />
                <em>luckystg.vercel.app/projects/{project.id}</em>
              </div>
              <ViewTransition
                name={`project-${project.id}`}
                share="morph"
                default="none"
              >
                <div className="project-device__screen">
                  <img
                    src={project.thumbnail}
                    alt={`Screenshot of ${project.title}`}
                    width={960}
                    height={600}
                    loading="eager"
                    fetchPriority="high"
                    decoding="async"
                  />
                  {offline ? <span className="project-device__badge">Offline</span> : null}
                </div>
              </ViewTransition>
              <figcaption>
                <span>{project.category}</span>
                <span>{project.year}</span>
              </figcaption>
            </figure>
          </header>

          <div className="project-body">
            {problem ? (
              <Section index="01" title="Problem">
                <p>{problem}</p>
              </Section>
            ) : null}

            {solution ? (
              <Section index="02" title="Solution">
                <p>{solution}</p>
              </Section>
            ) : null}

            <Section index="03" title="Technology">
              <ul className="project-tech">
                {project.stack.map((tech) => (
                  <li key={tech}>{tech}</li>
                ))}
              </ul>
            </Section>

            {results ? (
              <Section index="04" title="Results" tone="result">
                <p>{results}</p>
              </Section>
            ) : null}

            {gallery.length > 0 ? (
              <Section index="05" title="Gallery">
                <div className="project-gallery">
                  {gallery.map((src, galleryIndex) => (
                    <img
                      key={src}
                      src={src}
                      alt={`${project.title} illustration ${galleryIndex + 1}`}
                      width={960}
                      height={600}
                      loading="lazy"
                      decoding="async"
                    />
                  ))}
                </div>
              </Section>
            ) : null}

            {project.links.length > 0 ? (
              <Section index={gallery.length > 0 ? "06" : "05"} title="More material">
                <ul className="project-links">
                  {project.links.map((link) => (
                    <li key={`${link.label}-${link.url}`}>
                      <a
                        href={link.url}
                        target={link.url.startsWith("http") ? "_blank" : undefined}
                        rel="noreferrer noopener"
                      >
                        {link.label}
                        <Arrow />
                      </a>
                    </li>
                  ))}
                </ul>
              </Section>
            ) : null}
          </div>

          <nav className="project-nav" aria-label="Project navigation">
            <Link href={`/projects/${previous.id}`} prefetch>
              <em>← Previous</em>
              <strong>{previous.title}</strong>
            </Link>
            <Link href={`/projects/${next.id}`} prefetch>
              <em>Next →</em>
              <strong>{next.title}</strong>
            </Link>
          </nav>

          <footer className="project-footer">
            <p>
              {project.category} · {project.year} · {profile.name}
            </p>
            <Link href={journeyHref}>Kembali ke perjalanan</Link>
          </footer>
        </main>
      </div>
    </div>
  );
}
