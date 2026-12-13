import type { Metadata } from "next";
import Link from "next/link";
import { projects, projectCategories, allStacks } from "@/data/projects";
import { ProjectsExplorer } from "@/components/projects/ProjectsExplorer";
import { SiteFooter, SiteHeader } from "@/components/site/SiteChrome";
import { PixelIcon } from "@/components/ui/PixelIcon";

export const metadata: Metadata = {
  title: "All Projects",
  description:
    "The full project inventory: 28 builds across mobile, web, AI, computer vision, data science, games, tools, and coursework — filterable by category and technology.",
  alternates: { canonical: "/projects" },
  openGraph: {
    title: "All Projects — Lucky Immanuel Sitanggang",
    description:
      "Every project in the archive, with category and technology filters.",
    url: "/projects",
  },
};

export default function ProjectsPage() {
  const featured = projects.filter((project) => project.featured).length;
  const archived = projects.filter((project) => project.archive).length;

  return (
    <div className="classic-shell">
      <a href="#projects-main" className="skip-link">
        Skip to the project inventory
      </a>
      <SiteHeader />

      <main id="projects-main" className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
        <nav aria-label="Breadcrumb" className="text-[11px] text-cream/60">
          <ol className="flex items-center gap-2">
            <li>
              <Link
                href="/"
                className="underline underline-offset-4 hover:text-yellow"
              >
                Home
              </Link>
            </li>
            <li aria-hidden="true">/</li>
            <li aria-current="page" className="text-cream">
              All projects
            </li>
          </ol>
        </nav>

        <header className="mt-5 grid gap-8 lg:grid-cols-[1.25fr_0.75fr] lg:items-end">
          <div>
            <p className="classic-label">Project inventory</p>
            <h1 className="classic-title text-cream">
              Every project, in one archive.
            </h1>
            <p className="classic-copy mt-4 max-w-2xl">
              {projects.length} projects spanning mobile apps, full-stack web,
              machine learning, computer vision, data science, games, tooling,
              and coursework. Nothing is discarded; the featured six are simply
              the ones on the main walkthrough.
            </p>
          </div>

          <div className="grid grid-cols-3 gap-3">
            <div className="classic-stat">
              <strong>{projects.length}</strong>
              <span>Total</span>
            </div>
            <div className="classic-stat">
              <strong>{featured}</strong>
              <span>Featured</span>
            </div>
            <div className="classic-stat">
              <strong>{archived}</strong>
              <span>Archive</span>
            </div>
          </div>
        </header>

        <div className="mt-10">
          <ProjectsExplorer
            projects={projects}
            categories={projectCategories}
            stacks={allStacks}
          />
        </div>

        <div className="mt-12 flex flex-wrap items-center justify-between gap-4 border-t border-cream/12 pt-6">
          <p className="text-xs leading-6 text-cream/60">
            Prefer the illustrated walkthrough? The main page features six
            selected builds and links back to this same archive.
          </p>
          <Link href="/" className="pixel-btn pixel-btn--small">
            <PixelIcon name="arrow-left" className="h-3 w-3" />
            Back to portfolio
          </Link>
        </div>
      </main>

      <SiteFooter />
    </div>
  );
}
