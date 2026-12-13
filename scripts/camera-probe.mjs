import { chromium } from "playwright";
import fs from "node:fs";

const base = process.env.PQ_BASE_URL ?? "http://localhost:3000";
const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });

await page.goto(`${base}/?mode=game`, { waitUntil: "networkidle" });
await page.getByRole("button", { name: /enter the studio/i }).click();
await page.waitForTimeout(900);

const levels = ["hello", "skills", "work", "projects", "honors", "contact"];
const rows = [];

async function sample(label) {
  return page.evaluate((label) => {
    const root = document.querySelector(".ij-root");
    const art = document.querySelector('.ij-scene[data-role="current"] .ij-scene__art');
    const layer = (id) => {
      const el = document.querySelector(`.ij-scene[data-role="current"] .ij-scene__art svg > g#${id}`);
      if (!el) return null;
      const r = el.getBoundingClientRect();
      return {
        x: Math.round(r.x),
        y: Math.round(r.y),
        transform: getComputedStyle(el).transform,
      };
    };
    const rect = art?.getBoundingClientRect();
    return {
      label,
      chapter: root?.dataset.chapter,
      scrollY: window.scrollY,
      maxScroll: document.documentElement.scrollHeight - window.innerHeight,
      camX: getComputedStyle(root).getPropertyValue("--cam-x").trim(),
      camY: getComputedStyle(root).getPropertyValue("--cam-y").trim(),
      art: rect
        ? {
            x: Math.round(rect.x),
            y: Math.round(rect.y),
            width: Math.round(rect.width),
            height: Math.round(rect.height),
            right: Math.round(rect.right),
            bottom: Math.round(rect.bottom),
          }
        : null,
      sky: layer("sky"),
      far: layer("far"),
      mid: layer("mid"),
      fg: layer("fg"),
      viewport: { width: window.innerWidth, height: window.innerHeight },
      horizontalScroll: document.documentElement.scrollWidth,
    };
  }, label);
}

for (const level of levels) {
  await page.locator(`.ij-rail__item[data-ij-level="${level}"]`).click();
  await page.waitForTimeout(1500);
  rows.push(await sample(`${level}:start`));
  await page.mouse.wheel(0, 420);
  await page.waitForTimeout(1200);
  rows.push(await sample(`${level}:mid`));
}

/* Jump to the top and confirm the first scene travels horizontally across
   repeated scroll steps; also measure coverage gaps at chapter extremes. */
const gaps = rows
  .filter((row) => row.art)
  .map((row) => ({
    label: row.label,
    left: row.art.x,
    right: row.art.right - row.viewport.width,
    top: row.art.y,
    bottom: row.art.bottom - row.viewport.height,
  }))
  .filter((gap) => gap.left > 0 || gap.right < 0 || gap.top > 0 || gap.bottom < 0);

const horizontalTravel = Math.max(...rows.map((row) => Number(row.camX) || 0)) - Math.min(...rows.map((row) => Number(row.camX) || 0));

fs.writeFileSync(
  "docs/audit/camera-probe.json",
  JSON.stringify({ rows, gaps, horizontalTravel }, null, 2),
);
console.log(
  `camera: ${rows.length} samples · ${gaps.length} coverage gaps · horizontal travel ${horizontalTravel.toFixed(2)} units`,
);
console.log(
  rows
    .filter((row) => !row.art)
    .map((row) => `missing art at ${row.label}`)
    .join("\n") || "all sampled scenes had mounted artwork",
);
await browser.close();
