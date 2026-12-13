"use client";

import { useMemo, useState } from "react";
import type { Project } from "@/data/schema";
import { ProjectGrid } from "./ProjectGrid";
import { PixelIcon } from "@/components/ui/PixelIcon";

type ProjectsExplorerProps = {
  projects: Project[];
  categories: string[];
  stacks: string[];
};

export function ProjectsExplorer({
  projects,
  categories,
  stacks,
}: ProjectsExplorerProps) {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("All");
  const [tech, setTech] = useState("All");

  const filtered = useMemo(() => {
    const normalizedQuery = query.trim().toLowerCase();
    return projects.filter((project) => {
      const matchesCategory =
        category === "All" || project.category === category;
      const matchesTech = tech === "All" || project.stack.includes(tech);
      const haystack = [
        project.title,
        project.tagline,
        project.description,
        project.role,
        project.category,
        project.year.toString(),
        ...project.stack,
      ]
        .join(" ")
        .toLowerCase();
      const matchesQuery =
        normalizedQuery.length === 0 || haystack.includes(normalizedQuery);
      return matchesCategory && matchesTech && matchesQuery;
    });
  }, [category, projects, query, tech]);

  const activeFilters =
    query.trim().length > 0 || category !== "All" || tech !== "All";

  function clearFilters() {
    setQuery("");
    setCategory("All");
    setTech("All");
  }

  return (
    <div>
      <div className="border-y border-cream/12 py-6">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
          <div className="w-full max-w-xl">
            <label
              htmlFor="project-search"
              className="pixel-kicker mb-2 block text-cream"
            >
              Search the inventory
            </label>
            <div className="relative">
              <PixelIcon
                name="search"
                className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-cream/60"
              />
              <input
                id="project-search"
                type="search"
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                placeholder="Search projects, stacks, roles…"
                className="search-input pl-10"
                autoComplete="off"
              />
            </div>
          </div>
          <div className="flex flex-wrap items-end gap-3">
            <div>
              <label
                htmlFor="tech-filter"
                className="pixel-kicker mb-2 block text-cream"
              >
                Tech filter
              </label>
              <select
                id="tech-filter"
                value={tech}
                onChange={(event) => setTech(event.target.value)}
                className="min-h-11 rounded-full border border-cream/20 bg-ink-2 px-3.5 py-2 text-xs font-semibold text-cream"
              >
                <option value="All">All technologies</option>
                {stacks.map((name) => (
                  <option key={name} value={name}>
                    {name}
                  </option>
                ))}
              </select>
            </div>
            <button
              type="button"
              onClick={clearFilters}
              disabled={!activeFilters}
              className="pixel-btn pixel-btn--ghost pixel-btn--small disabled:opacity-40"
            >
              <PixelIcon name="close" className="h-3 w-3" />
              Clear
            </button>
          </div>
        </div>

        <div className="mt-5 flex flex-wrap items-center gap-2">
          <span className="pixel-kicker mr-1 inline-flex items-center gap-2 text-cream/70">
            <PixelIcon name="filter" className="h-3.5 w-3.5" />
            Category
          </span>
          <button
            type="button"
            className="filter-btn"
            aria-pressed={category === "All"}
            onClick={() => setCategory("All")}
          >
            All
          </button>
          {categories.map((name) => (
            <button
              key={name}
              type="button"
              className="filter-btn"
              aria-pressed={category === name}
              onClick={() => setCategory(name)}
            >
              {name}
            </button>
          ))}
        </div>
      </div>

      <h2 className="sr-only">Project results</h2>
      <div className="flex flex-wrap items-baseline justify-between gap-3 py-6">
        <p className="pixel-kicker text-cream/80" role="status" aria-live="polite">
          {filtered.length} / {projects.length} projects shown
        </p>
        <p className="text-xs text-cream/60">
          Every project in <code>projects.ts</code> has a card here.
        </p>
      </div>

      {filtered.length > 0 ? (
        <ProjectGrid projects={filtered} />
      ) : (
        <div className="rounded-2xl border border-dashed border-cream/25 p-10 text-center">
          <p className="font-pixel text-[22px] leading-7 text-yellow">
            No projects found
          </p>
          <p className="mt-3 text-sm text-cream/70">
            Try a different search, category, or technology.
          </p>
          <button
            type="button"
            className="pixel-btn mt-5"
            onClick={clearFilters}
          >
            Reset filters
          </button>
        </div>
      )}
    </div>
  );
}
