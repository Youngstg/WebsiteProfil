import fs from "node:fs";
import path from "node:path";
import { chromium } from "playwright";
import sharp from "sharp";
import { projects } from "../src/data/projects";
import type { Project } from "../src/data/schema";

const root = process.cwd();
const thumbsDir = path.join(root, "public", "thumbs");
fs.mkdirSync(thumbsDir, { recursive: true });

const args = new Set(process.argv.slice(2));
const placeholdersOnly = args.has("--placeholders-only");
const force = args.has("--force");
const onlyIndex = process.argv.findIndex((arg) => arg === "--only");
const only =
  onlyIndex >= 0 ? process.argv[onlyIndex + 1]?.split(",").filter(Boolean) : null;

const palette = {
  ink: "#2C2440",
  ink2: "#463A63",
  yellow: "#F2B544",
  grass: "#7BA889",
  magenta: "#C9586F",
  cream: "#FFF7EA",
  sky: "#CDE6EF",
};

function escapeXml(value: string) {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function wrapTitle(title: string, max = 30) {
  const words = title.split(" ");
  const lines: string[] = [];
  let line = "";
  for (const word of words) {
    const candidate = line ? `${line} ${word}` : word;
    if (candidate.length > max && line) {
      lines.push(line);
      line = word;
    } else {
      line = candidate;
    }
  }
  if (line) lines.push(line);
  return lines.slice(0, 3);
}

function placeholderSvg(project: Project) {
  const titleLines = wrapTitle(project.title);
  const title = titleLines
    .map(
      (line, index) =>
        `<text x="80" y="${420 + index * 72}" font-family="Verdana, Geneva, sans-serif" font-size="58" font-weight="bold" fill="${palette.cream}">${escapeXml(
          line,
        )}</text>`,
    )
    .join("");

  return `<svg width="1280" height="800" viewBox="0 0 1280 800" xmlns="http://www.w3.org/2000/svg">
    <defs>
      <linearGradient id="bg" x1="0" y1="0" x2="0.4" y2="1">
        <stop offset="0" stop-color="#FFF7EA"/>
        <stop offset="1" stop-color="#F0DFC4"/>
      </linearGradient>
      <linearGradient id="hill" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stop-color="${palette.sky}"/>
        <stop offset="1" stop-color="${palette.grass}"/>
      </linearGradient>
    </defs>
    <rect width="1280" height="800" fill="url(#bg)"/>
    <circle cx="1104" cy="150" r="62" fill="${palette.yellow}"/>
    <circle cx="1104" cy="150" r="96" fill="${palette.yellow}" opacity="0.16"/>
    <path d="M0 620 Q160 544 320 586 Q480 628 640 584 Q800 540 960 584 Q1120 628 1280 574 L1280 800 L0 800Z" fill="url(#hill)" opacity="0.55"/>
    <rect x="64" y="64" width="1152" height="672" rx="34" fill="none" stroke="${palette.ink}" stroke-opacity="0.14" stroke-width="2"/>
    <g opacity="0.65">
      <rect x="64" y="80" width="300" height="8" rx="4" fill="${palette.magenta}"/>
      <rect x="64" y="106" width="190" height="6" rx="3" fill="${palette.ink}" fill-opacity="0.28"/>
      <rect x="880" y="272" width="280" height="120" rx="18" fill="${palette.sky}" fill-opacity="0.35"/>
      <rect x="940" y="322" width="160" height="10" rx="5" fill="${palette.cream}" fill-opacity="0.7"/>
    </g>
    <text x="80" y="240" font-family="Helvetica, Arial, sans-serif" font-size="24" font-weight="bold" fill="${palette.magenta}" letter-spacing="4">LUCKY · ${escapeXml(
      project.category.toUpperCase(),
    )}</text>
    <text x="80" y="300" font-family="Helvetica, Arial, sans-serif" font-size="20" fill="${palette.ink}" fill-opacity="0.55">SCREENSHOT PLACEHOLDER · ${escapeXml(
      project.status === "offline" ? "DEMO OFFLINE" : "NO PUBLIC DEMO",
    )}</text>
    ${title}
    <text x="80" y="670" font-family="Helvetica, Arial, sans-serif" font-size="24" font-weight="600" fill="${palette.grass}">${escapeXml(
      project.stack.slice(0, 3).join(" / "),
    )}</text>
    <text x="80" y="704" font-family="Helvetica, Arial, sans-serif" font-size="18" fill="${palette.ink}" fill-opacity="0.5">${escapeXml(
      String(project.year),
    )} · LUCKY IMMANUEL SITANGGANG</text>
  </svg>`;
}

async function writePlaceholder(project: Project) {
  const file = path.join(thumbsDir, `${project.id}.webp`);
  await sharp(Buffer.from(placeholderSvg(project)))
    .resize(1200, 750)
    .webp({ quality: 82 })
    .toFile(file);
  return file;
}

async function captureLive(project: Project, browser: Awaited<ReturnType<typeof chromium.launch>>) {
  const context = await browser.newContext({
    viewport: { width: 1280, height: 800 },
    deviceScaleFactor: 1,
    userAgent:
      "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/126.0 Safari/537.36",
  });
  const page = await context.newPage();
  try {
    await page.goto(project.liveUrl, {
      waitUntil: "domcontentloaded",
      timeout: 30_000,
    });
    await page.waitForTimeout(2_500);
    const buffer = await page.screenshot({ type: "png", fullPage: false });
    const file = path.join(thumbsDir, `${project.id}.webp`);
    await sharp(buffer)
      .resize(1200, 750, { fit: "cover", position: "top" })
      .webp({ quality: 82 })
      .toFile(file);
    return file;
  } finally {
    await context.close();
  }
}

const selected = projects.filter((project) => !only || only.includes(project.id));
const results: { id: string; mode: string }[] = [];

if (!placeholdersOnly) {
  const browser = await chromium.launch();
  try {
    for (const project of selected) {
      const file = path.join(thumbsDir, `${project.id}.webp`);
      const canCapture =
        project.status === "online" && project.liveUrl.length > 0;
      const exists = fs.existsSync(file);

      if (canCapture && (force || !exists)) {
        try {
          await captureLive(project, browser);
          results.push({ id: project.id, mode: "live screenshot" });
          console.log(`LIVE   ${project.id}`);
          continue;
        } catch (error) {
          console.warn(
            `WARN   ${project.id}: screenshot failed (${error instanceof Error ? error.message.split("\n")[0] : "unknown"})`,
          );
        }
      }

      if (!exists || force) {
        await writePlaceholder(project);
        results.push({ id: project.id, mode: "placeholder" });
        console.log(`PLACE  ${project.id}`);
      } else {
        results.push({ id: project.id, mode: "kept existing" });
        console.log(`KEEP   ${project.id}`);
      }
    }
  } finally {
    await browser.close();
  }
} else {
  for (const project of selected) {
    const file = path.join(thumbsDir, `${project.id}.webp`);
    if (!fs.existsSync(file) || force) {
      await writePlaceholder(project);
      results.push({ id: project.id, mode: "placeholder" });
      console.log(`PLACE  ${project.id}`);
    } else {
      results.push({ id: project.id, mode: "kept existing" });
      console.log(`KEEP   ${project.id}`);
    }
  }
}

const missing = projects.filter(
  (project) => !fs.existsSync(path.join(thumbsDir, `${project.id}.webp`)),
);
console.log(
  `\n${results.length} processed; ${projects.length - missing.length}/${projects.length} thumbnails present.`,
);
if (missing.length > 0) {
  console.error(`Missing: ${missing.map((project) => project.id).join(", ")}`);
  process.exitCode = 1;
}
