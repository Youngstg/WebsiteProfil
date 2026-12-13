import { chromium } from "playwright";
import fs from "node:fs";
import path from "node:path";

const outDir = path.join("docs", "audit");
fs.mkdirSync(outDir, { recursive: true });

const base = process.env.AUDIT_URL ?? "http://localhost:3000";
const browser = await chromium.launch();

const levels = [
  "intro",
  "skills",
  "experience",
  "projects",
  "achievements",
  "finish",
];

async function run({ name, viewport, videoSize }) {
  const context = await browser.newContext({
    viewport,
    recordVideo: { dir: outDir, size: videoSize },
  });
  const page = await context.newPage();
  const errors = [];
  page.on("pageerror", (error) => errors.push(error.message));
  page.on("console", (message) => {
    if (message.type() === "error") errors.push(message.text());
  });

  await page.goto(`${base}/?mode=game`, { waitUntil: "networkidle" });
  await page.getByRole("button", { name: /enter the studio/i }).click();
  await page.waitForTimeout(700);

  const rows = [];
  for (const id of levels) {
    await page
      .locator(`.quest-hud-levels [data-level-id="${id}"]`)
      .click();
    await page.waitForTimeout(1100);
    const row = await page.evaluate(() => {
      const rect = (el) => {
        if (!el) return null;
        const r = el.getBoundingClientRect();
        return {
          l: Math.round(r.left),
          t: Math.round(r.top),
          r: Math.round(r.right),
          b: Math.round(r.bottom),
        };
      };
      const intersects = (a, b) =>
        !!a &&
        !!b &&
        a.l < b.r &&
        a.r > b.l &&
        a.t < b.b &&
        a.b > b.t;
      const character = document.querySelector(".quest-character");
      const header = document.querySelector(".quest-hud-bar");
      const rail = document.querySelector(".quest-altimeter");
      const boards = [
        ...document.querySelectorAll(
          ".level-board, .skill-board, .exp-board, .achievement-card, .project-card, .preview-row > *, .finish-track > *",
        ),
      ].slice(0, 24);
      const charRect = rect(character);
      return {
        level: document
          .querySelector(".quest-hud-levels button[aria-current='step']")
          ?.getAttribute("data-level-id"),
        scroll: Math.round(window.scrollY),
        char: charRect,
        header: rect(header),
        rail: rect(rail),
        boards: boards.length,
        charOverlapsBoards: boards
          .map((board) => rect(board))
          .filter((board) => intersects(charRect, board)).length,
        railOverlapsBoards: boards
          .map((board) => rect(board))
          .filter((board) => intersects(rect(rail), board)).length,
        headerOverlapsBoards: boards
          .map((board) => rect(board))
          .filter((board) => intersects(rect(header), board)).length,
        horizontalOverflow: Math.max(
          0,
          Math.round(document.documentElement.scrollWidth - innerWidth),
        ),
        cutOff: [...document.querySelectorAll(".level-board, .project-card")]
          .map((el) => rect(el))
          .filter((r) => r && (r.l < -2 || r.r > innerWidth + 2)).length,
        fonts: [...new Set(
          [...document.querySelectorAll("#game-root *")]
            .slice(0, 260)
            .map((el) => getComputedStyle(el).fontFamily.split(",")[0]),
        )].slice(0, 8),
      };
    });
    rows.push({ id, ...row });
    await page.screenshot({
      path: path.join(outDir, `${name}-${id}.png`),
    });
  }

  const maxScroll = await page.evaluate(
    () => document.documentElement.scrollHeight - window.innerHeight,
  );
  for (let i = 0; i <= 36; i += 1) {
    await page.evaluate(
      (top) => window.scrollTo({ top, behavior: "instant" }),
      Math.round((maxScroll * i) / 36),
    );
    await page.waitForTimeout(180);
  }
  await page.waitForTimeout(500);

  await context.close();
  const video = page.video();
  if (video) {
    await video.saveAs(path.join(outDir, `${name}-journey.webm`));
  }

  return {
    viewport: `${viewport.width}x${viewport.height}`,
    maxScroll,
    rows,
    errors,
  };
}

const report = {
  desktop: await run({
    name: "desktop",
    viewport: { width: 1440, height: 900 },
    videoSize: { width: 1440, height: 900 },
  }),
  mobile: await run({
    name: "mobile",
    viewport: { width: 390, height: 844 },
    videoSize: { width: 390, height: 844 },
  }),
};

fs.writeFileSync(
  path.join(outDir, "measurements.json"),
  JSON.stringify(report, null, 2),
);
console.log(JSON.stringify(report, null, 2));
await browser.close();
