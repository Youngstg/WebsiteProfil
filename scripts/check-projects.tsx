import fs from "node:fs";
import path from "node:path";
import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { projects } from "../src/data/projects";
import { ProjectGrid } from "../src/components/projects/ProjectGrid";

const html = renderToStaticMarkup(
  createElement(ProjectGrid, { projects }),
);

const cards = html.match(/data-project-card="/g)?.length ?? 0;
const renderedIds = Array.from(
  html.matchAll(/data-project-card="([a-z0-9-]+)"/g),
  (match) => match[1],
);
const uniqueIds = new Set(renderedIds);
const dataIds = new Set(projects.map((project) => project.id));

const errors: string[] = [];

if (cards !== projects.length) {
  errors.push(
    `Rendered ${cards} project cards but projects.ts contains ${projects.length} projects.`,
  );
}

if (uniqueIds.size !== renderedIds.length) {
  const duplicates = renderedIds.filter(
    (id, index) => renderedIds.indexOf(id) !== index,
  );
  errors.push(`Duplicate rendered project ids: ${[...new Set(duplicates)].join(", ")}`);
}

for (const id of dataIds) {
  if (!uniqueIds.has(id)) errors.push(`Project "${id}" has no rendered card.`);
}

for (const id of uniqueIds) {
  if (!dataIds.has(id)) errors.push(`Rendered card "${id}" is not in projects.ts.`);
}

const featured = projects.filter((project) => project.featured);
if (featured.length < 5 || featured.length > 6) {
  errors.push(
    `Featured project count is ${featured.length}; expected 5–6 featured projects.`,
  );
}

const thumbsDir = path.join(process.cwd(), "public", "thumbs");
const missingThumbs = projects.filter(
  (project) => !fs.existsSync(path.join(thumbsDir, `${project.id}.webp`)),
);
if (missingThumbs.length > 0) {
  errors.push(
    `Missing thumbnails: ${missingThumbs.map((project) => project.id).join(", ")}. Run npm run thumbs.`,
  );
}

const offlineWithoutThumb = projects.filter(
  (project) => project.status === "offline" && !project.thumbnail,
);
if (offlineWithoutThumb.length > 0) {
  errors.push("Offline projects must keep a thumbnail and must not use an iframe.");
}

console.log(
  `check:projects → ${cards} rendered cards / ${projects.length} projects · ${featured.length} featured · ${uniqueIds.size} unique ids`,
);

if (errors.length > 0) {
  console.error("\nProject check failed:");
  for (const error of errors) console.error(` - ${error}`);
  process.exit(1);
}

console.log("check:projects → all data entries render a card; thumbnails present.");
