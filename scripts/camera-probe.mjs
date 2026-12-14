import { chromium } from "playwright";
import fs from "node:fs";

const base = process.env.PQ_BASE_URL ?? "http://localhost:3000";
const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });

await page.goto(`${base}/?mode=game`, { waitUntil: "networkidle" });
await page.getByRole("button", { name: /mulai berjalan/i }).click();
await page.waitForSelector(".ij-boot", { state: "detached" });
await page.waitForTimeout(700);

const levels = ["hello", "skills", "work", "projects", "honors", "contact"];
const rows = [];

async function sample(label) {
  return page.evaluate((label) => {
    const root = document.querySelector(".ij-root");
    const rect = (selector) => {
      const el = document.querySelector(selector);
      if (!el) return null;
      const r = el.getBoundingClientRect();
      return {
        left: Math.round(r.left),
        top: Math.round(r.top),
        right: Math.round(r.right),
        bottom: Math.round(r.bottom),
        width: Math.round(r.width),
        height: Math.round(r.height),
      };
    };
    const inView = (box) =>
      Boolean(box) && box.right > 0 && box.left < innerWidth && box.bottom > 0 && box.top < innerHeight;
    const sun = rect(".ij-sky__sun");
    const moon = rect(".ij-sky__moon");
    const character = rect(".ij-character");
    const landmark = rect('.ij-landmark[data-active="true"]');
    return {
      label,
      chapter: root?.dataset.chapter,
      theme: root?.dataset.theme,
      pose: root?.dataset.pose,
      scrollY: Math.round(window.scrollY),
      maxScroll: document.documentElement.scrollHeight - window.innerHeight,
      progress: Number(getComputedStyle(root).getPropertyValue("--journey")),
      worldXPercent: Number(
        getComputedStyle(root).getPropertyValue("--world-x").replace("%", ""),
      ),
      world: rect(".ij-world"),
      sun,
      moon,
      sunVisible: inView(sun),
      moonVisible: inView(moon),
      stars: rect(".ij-sky__stars"),
      character,
      landmark,
      baselineDelta:
        character && landmark ? Math.round(character.bottom - landmark.bottom) : null,
      viewport: { width: window.innerWidth, height: window.innerHeight },
      horizontalScroll: document.documentElement.scrollWidth,
    };
  }, label);
}

for (const level of levels) {
  await page.locator(`.ij-rail__item[data-ij-level="${level}"]`).click();
  await page.waitForTimeout(2800);
  rows.push(await sample(`${level}:start`));
  await page.mouse.move(720, 450);
  await page.mouse.wheel(0, 520);
  await page.waitForTimeout(1100);
  rows.push(await sample(`${level}:mid`));
}

await page.evaluate(() =>
  window.scrollTo({ top: document.documentElement.scrollHeight, behavior: "instant" }),
);
await page.waitForTimeout(1200);
rows.push(await sample("end"));

const withWorld = rows.filter((row) => row.world);
const leftGaps = withWorld.filter((row) => row.world.left > 0);
const rightGaps = withWorld.filter(
  (row) => row.world.right < row.viewport.width,
);
const verticalGaps = withWorld.filter(
  (row) =>
    row.world.top > 0 || row.world.bottom < row.viewport.height,
);
const worldTravel =
  Math.max(...rows.map((row) => row.worldXPercent)) -
  Math.min(...rows.map((row) => row.worldXPercent));
const walkerDrift =
  Math.max(...rows.map((row) => row.character?.left ?? 0)) -
  Math.min(...rows.map((row) => row.character?.left ?? 0));
const baselineDeltas = [
  ...new Set(rows.map((row) => row.baselineDelta).filter((value) => value !== null)),
];
const starts = rows.filter((row) => row.label.endsWith(":start"));
const early = starts.find((row) => row.chapter === "hello");
const late = rows[rows.length - 1];

const report = {
  rows,
  worldTravel: Number(worldTravel.toFixed(2)),
  walkerDrift: Number(walkerDrift.toFixed(2)),
  baselineDeltas,
  coverageGaps: [...leftGaps, ...rightGaps, ...verticalGaps].map((row) => row.label),
  horizontalOverflow: withWorld.filter(
    (row) => row.horizontalScroll > row.viewport.width + 1,
  ).length,
  sunVisibleAtHello: Boolean(early?.sunVisible),
  moonVisibleAtEnd: Boolean(late?.moonVisible),
  endChapter: late?.chapter,
};

fs.mkdirSync("docs/audit", { recursive: true });
fs.writeFileSync(
  "docs/audit/camera-probe.json",
  JSON.stringify(report, null, 2),
);
console.log(
  `camera: ${rows.length} samples · world travel ${report.worldTravel}% · walker drift ${report.walkerDrift}px · baseline ${baselineDeltas.join("/") || "n/a"}px`,
);
console.log(
  `coverage gaps: ${report.coverageGaps.length ? report.coverageGaps.join(", ") : "none"} · overflow: ${report.horizontalOverflow} · sun@hello ${report.sunVisibleAtHello} · moon@end ${report.moonVisibleAtEnd} · end chapter ${report.endChapter}`,
);
await browser.close();
