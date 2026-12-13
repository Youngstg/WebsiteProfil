/* eslint-disable @next/next/no-img-element */
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { projects, getProjectById } from "@/data/projects";
import { profile } from "@/data/profile";
import { absoluteUrl, siteConfig } from "@/lib/site";
import { SiteFooter, SiteHeader } from "@/components/site/SiteChrome";
import { PixelIcon } from "@/components/ui/PixelIcon";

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
          alt: `Screenshot of ${project.title}`,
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
  return "Source only";
}

export default async function ProjectPage({ params }: ProjectPageProps) {
  const { id } = await params;
  const project = getProjectById(id);
  if (!project) notFound();

  const index = projects.findIndex((entry) => entry.id === project.id);
  const previous = projects[(index - 1 + projects.length) % projects.length];
  const next = projects[(index + 1) % projects.length];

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
    <div className="classic-shell">
      <a href="#project-main" className="skip-link">
        Skip to the project details
      </a>
      <SiteHeader />

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify([jsonLd, breadcrumbLd]).replace(
            /</g,
            "\\u003c",
          ),
        }}
      />

      <main id="project-main" className="mx-auto max-w-6xl px-4 py-10 sm:px-6 lg:px-8 lg:py-14">
        <nav aria-label="Breadcrumb" className="text-[11px] text-cream/60">
          <ol className="flex flex-wrap items-center gap-2">
            <li>
              <Link
                href="/"
                className="underline underline-offset-4 hover:text-yellow"
              >
                Home
              </Link>
            </li>
            <li aria-hidden="true">/</li>
            <li>
              <Link
                href="/projects"
                className="underline underline-offset-4 hover:text-yellow"
              >
                All projects
              </Link>
            </li>
            <li aria-hidden="true">/</li>
            <li aria-current="page" className="text-cream">
              {project.title}
            </li>
          </ol>
        </nav>

        <header className="mt-6 grid gap-8 lg:grid-cols-[1.05fr_0.95fr] lg:items-start">
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <span className="classic-label">{project.category}</span>
              <span
                className={`inline-flex items-center gap-2 rounded-full border px-3 py-1 text-[10px] font-bold uppercase tracking-[0.08em] ${
                  project.status === "offline"
                    ? "border-magenta/50 bg-magenta/12 text-magenta"
                    : project.status === "online"
                      ? "border-grass/50 bg-grass/10 text-grass"
                      : "border-cream/30 text-cream/70"
                }`}
              >
                <span
                  className={`h-2 w-2 rounded-full ${
                    project.status === "offline"
                      ? "bg-magenta"
                      : project.status === "online"
                        ? "bg-grass"
                        : "bg-cream/40"
                  }`}
                  aria-hidden="true"
                />
                {statusLabel(project.status)}
              </span>
              {project.featured ? (
                <span className="inline-flex items-center gap-1 rounded-full border border-yellow/50 px-3 py-1 text-[10px] font-bold uppercase tracking-[0.08em] text-yellow">
                  <PixelIcon name="star" className="h-3 w-3" />
                  Featured
                </span>
              ) : null}
            </div>

            <h1 className="classic-title mt-5 text-cream">{project.title}</h1>
            <p className="mt-4 max-w-2xl text-base leading-8 text-cream/80">
              {project.tagline}
            </p>

            <div className="classic-copy mt-6 space-y-4">
              <p>{project.description}</p>
            </div>

            <dl className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-4">
              <div className="classic-stat">
                <dt className="text-[9px] font-bold uppercase tracking-[0.08em] text-cream/60">
                  Role
                </dt>
                <dd className="mt-1 text-xs font-bold leading-5 text-cream">
                  {project.role}
                </dd>
              </div>
              <div className="classic-stat">
                <dt className="text-[9px] font-bold uppercase tracking-[0.08em] text-cream/60">
                  Year
                </dt>
                <dd className="mt-1 text-sm font-semibold leading-5 text-yellow">
                  {project.year}
                </dd>
              </div>
              <div className="classic-stat">
                <dt className="text-[9px] font-bold uppercase tracking-[0.08em] text-cream/60">
                  Category
                </dt>
                <dd className="mt-1 text-xs font-bold leading-5 text-cream">
                  {project.category}
                </dd>
              </div>
              <div className="classic-stat">
                <dt className="text-[9px] font-bold uppercase tracking-[0.08em] text-cream/60">
                  Status
                </dt>
                <dd className="mt-1 text-xs font-bold leading-5 text-cream">
                  {statusLabel(project.status)}
                </dd>
              </div>
            </dl>
          </div>

          <aside className="classic-panel overflow-hidden">
            <div className="flex items-center justify-between border-b border-cream/15 bg-ink px-4 py-3">
              <span className="text-[10px] font-bold uppercase tracking-[0.16em] text-yellow">
                PROJECT PREVIEW
              </span>
              <span className="text-[9px] font-bold uppercase tracking-[0.1em] text-cream/60">
                {project.status === "offline"
                  ? "Screenshot only"
                  : project.embeddable
                    ? "Embeddable"
                    : "External demo"}
              </span>
            </div>
            <div className="relative aspect-[16/10] overflow-hidden border-b border-cream/15 bg-ink">
              <img
                src={project.thumbnail}
                alt={`Screenshot of ${project.title}`}
                width={960}
                height={600}
                className="h-full w-full object-cover"
                loading="eager"
                decoding="async"
              />
              {project.status === "offline" ? (
                <span className="status-badge status-badge--offline">
                  Offline
                </span>
              ) : null}
            </div>
            <div className="space-y-3 p-4">
              <div className="flex flex-wrap gap-2">
                {project.status === "online" && project.liveUrl ? (
                  <a
                    href={project.liveUrl}
                    className="pixel-btn pixel-btn--small"
                    target="_blank"
                    rel="noreferrer noopener"
                  >
                    <PixelIcon name="external" className="h-3 w-3" />
                    Open live app
                    <span className="sr-only">— opens in a new tab</span>
                  </a>
                ) : null}
                {project.repoUrl ? (
                  <a
                    href={project.repoUrl}
                    className="pixel-btn pixel-btn--ghost pixel-btn--small"
                    target="_blank"
                    rel="noreferrer noopener"
                  >
                    <PixelIcon name="github" className="h-3 w-3" />
                    Source code
                    <span className="sr-only">— opens in a new tab</span>
                  </a>
                ) : null}
                {project.thumbnail ? (
                  <a
                    href={project.thumbnail}
                    className="pixel-btn pixel-btn--ghost pixel-btn--small"
                    target="_blank"
                    rel="noreferrer noopener"
                  >
                    <PixelIcon name="monitor" className="h-3 w-3" />
                    Full screenshot
                    <span className="sr-only">— opens in a new tab</span>
                  </a>
                ) : null}
              </div>
              {project.status === "offline" ? (
                <p className="text-[11px] leading-5 text-cream/60">
                  The public deployment is offline, so this page shows the
                  preserved screenshot instead of an iframe.
                </p>
              ) : null}
            </div>
          </aside>
        </header>

        <div className="mt-12 grid gap-6 lg:grid-cols-2">
          {project.challenge ? (
            <section className="classic-panel p-5">
              <p className="classic-label">Challenge</p>
              <p className="mt-4 text-sm leading-7 text-cream/80">
                {project.challenge}
              </p>
            </section>
          ) : null}
          {project.impact ? (
            <section className="classic-panel classic-panel--yellow p-5">
              <p className="text-[10px] font-bold uppercase tracking-[0.16em] text-ink/70">
                Impact
              </p>
              <p className="mt-4 text-sm leading-7">{project.impact}</p>
            </section>
          ) : null}
        </div>

        <section className="mt-10" aria-labelledby="stack-title">
          <h2 id="stack-title" className="text-[10px] font-bold uppercase tracking-[0.16em] text-yellow">
            STACK
          </h2>
          <ul className="mt-4 flex flex-wrap gap-2">
            {project.stack.map((tech) => (
              <li
                key={tech}
                className="rounded-full border border-cream/20 bg-ink-2 px-3 py-1.5 text-xs font-semibold text-cream"
              >
                {tech}
              </li>
            ))}
          </ul>
        </section>

        {project.links.length > 0 ? (
          <section className="mt-10" aria-labelledby="links-title">
            <h2 id="links-title" className="text-[10px] font-bold uppercase tracking-[0.16em] text-yellow">
              MORE MATERIAL
            </h2>
            <ul className="mt-4 grid gap-2 sm:grid-cols-2">
              {project.links.map((link) => (
                <li key={`${link.label}-${link.url}`}>
                  <a
                    href={link.url}
                    className="flex min-h-11 items-center justify-between gap-3 rounded-xl border border-cream/18 bg-ink-2/60 px-3.5 py-2 text-xs font-semibold transition-colors hover:border-yellow/70 hover:text-yellow"
                    target={link.url.startsWith("http") ? "_blank" : undefined}
                    rel="noreferrer noopener"
                  >
                    {link.label}
                    <PixelIcon name="arrow-up-right" className="h-3.5 w-3.5" />
                    {link.url.startsWith("http") ? (
                      <span className="sr-only">— opens in a new tab</span>
                    ) : null}
                  </a>
                </li>
              ))}
            </ul>
          </section>
        ) : null}

        <nav
          aria-label="Project navigation"
          className="mt-12 grid gap-3 border-t border-cream/12 pt-6 sm:grid-cols-2"
        >
          <Link
            href={`/projects/${previous.id}`}
            className="group rounded-2xl border border-cream/18 p-4 transition-colors hover:border-yellow/70"
          >
            <span className="text-[9px] font-bold uppercase tracking-[0.1em] text-cream/50">
              ← Previous
            </span>
            <span className="mt-1 block text-sm font-black text-cream group-hover:text-yellow">
              {previous.title}
            </span>
          </Link>
          <Link
            href={`/projects/${next.id}`}
            className="group rounded-2xl border border-cream/18 p-4 text-right transition-colors hover:border-yellow/70"
          >
            <span className="text-[9px] font-bold uppercase tracking-[0.1em] text-cream/50">
              Next →
            </span>
            <span className="mt-1 block text-sm font-black text-cream group-hover:text-yellow">
              {next.title}
            </span>
          </Link>
        </nav>

        <div className="mt-8">
          <Link href="/projects" className="pixel-btn pixel-btn--small">
            <PixelIcon name="grid" className="h-3 w-3" />
            Back to full inventory
          </Link>
        </div>
      </main>

      <SiteFooter />
    </div>
  );
}
