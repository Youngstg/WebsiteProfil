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
  ink: "#14122B",
  ink2: "#211E46",
  yellow: "#FFD23F",
  grass: "#4CAF50",
  magenta: "#E83F6F",
  cream: "#FFF8E7",
  sky: "#7EC8FF",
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
    <rect width="1280" height="800" fill="${palette.ink}"/>
    <rect y="520" width="1280" height="280" fill="${palette.ink2}"/>
    <rect y="520" width="1280" height="10" fill="${palette.grass}"/>
    <rect x="64" y="64" width="1152" height="672" fill="none" stroke="${palette.cream}" stroke-opacity="0.16" stroke-width="3"/>
    <g opacity="0.5">
      <rect x="0" y="0" width="1280" height="16" fill="${palette.yellow}"/>
      <rect x="64" y="80" width="380" height="30" fill="${palette.magenta}"/>
      <rect x="64" y="124" width="260" height="12" fill="${palette.cream}" fill-opacity="0.5"/>
      <circle cx="1110" cy="170" r="66" fill="${palette.yellow}"/>
      <rect x="880" y="280" width="280" height="120" fill="${palette.sky}" fill-opacity="0.25"/>
      <rect x="940" y="330" width="160" height="12" fill="${palette.cream}" fill-opacity="0.5"/>
    </g>
    <text x="80" y="250" font-family="Courier New, monospace" font-size="26" font-weight="bold" fill="${palette.yellow}" letter-spacing="4">PIXEL QUEST · ${escapeXml(
      project.category.toUpperCase(),
    )}</text>
    <text x="80" y="320" font-family="Courier New, monospace" font-size="22" fill="${palette.cream}" fill-opacity="0.6">SCREENSHOT PLACEHOLDER · ${escapeXml(
      project.status === "offline" ? "DEMO OFFLINE" : "NO PUBLIC DEMO",
    )}</text>
    ${title}
    <text x="80" y="670" font-family="Courier New, monospace" font-size="24" fill="${palette.grass}">${escapeXml(
      project.stack.slice(0, 3).join(" / "),
    )}</text>
    <text x="80" y="704" font-family="Courier New, monospace" font-size="18" fill="${palette.cream}" fill-opacity="0.5">${escapeXml(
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
