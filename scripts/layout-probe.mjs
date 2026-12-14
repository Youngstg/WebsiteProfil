import { chromium } from "playwright";
import fs from "node:fs";

const base = process.env.PQ_BASE_URL ?? "http://localhost:3000";
const browser = await chromium.launch();
const out = [];
const levels = ["hello", "skills", "work", "projects", "honors", "contact"];

function overlapArea(a, b) {
  if (!a || !b) return 0;
  const x = Math.max(0, Math.min(a.right, b.right) - Math.max(a.left, b.left));
  const y = Math.max(0, Math.min(a.bottom, b.bottom) - Math.max(a.top, b.top));
  return Math.round(x * y);
}

async function probe(width, height) {
  const context = await browser.newContext({ viewport: { width, height } });
  const page = await context.newPage();
  const errors = [];
  page.on("pageerror", (error) => errors.push(error.message));
  page.on("console", (message) => {
    if (message.type() === "error") errors.push(message.text());
  });
  await page.goto(`${base}/?mode=game`, { waitUntil: "networkidle" });
  await page.getByRole("button", { name: /mulai berjalan/i }).click();
  await page.waitForSelector(".ij-boot", { state: "detached" });
  await page.waitForTimeout(700);
  const mobile = width <= 767;
  for (const level of levels) {
    const button = page
      .locator(
        mobile
          ? `.ij-mobile-bar__item[data-ij-level="${level}"]`
          : `.ij-rail__item[data-ij-level="${level}"]`,
      )
      .first();
    await button.click();
    await page.waitForTimeout(2800);
    const data = await page.evaluate(() => {
      const box = (selector) => {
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
      const visible = (selector) => {
        const el = document.querySelector(selector);
        if (!el) return false;
        const style = getComputedStyle(el);
        return style.display !== "none" && style.visibility !== "hidden";
      };
      const content = document.querySelector(".ij-content");
      const chapter = document.querySelector(".ij-chapter");
      const tabs = document.querySelector(".ij-tabs");
      const tabsBox = tabs?.getBoundingClientRect();
      const clippedTabs = tabs
        ? [...tabs.querySelectorAll("button")].filter((button) => {
            const r = button.getBoundingClientRect();
            return tabsBox
              ? r.right > tabsBox.right + 1 || r.left < tabsBox.left - 1
              : false;
          }).length
        : 0;
      return {
        chapter: document.querySelector(".ij-root")?.dataset.chapter,
        theme: document.querySelector(".ij-root")?.dataset.theme,
        progress: getComputedStyle(document.querySelector(".ij-root"))
          .getPropertyValue("--journey")
          .trim(),
        content: box(".ij-content"),
        chapterBox: box(".ij-chapter"),
        character: box(".ij-character"),
        landmark: box('.ij-landmark[data-active="true"]'),
        world: box(".ij-world"),
        rail: box(".ij-rail"),
        mobileBar: box(".ij-mobile-bar"),
        railVisible: visible(".ij-rail"),
        mobileBarVisible: visible(".ij-mobile-bar"),
        contentScroll: content
          ? {
              client: content.clientHeight,
              scroll: content.scrollHeight,
              top: content.scrollTop,
            }
          : null,
        chapterScroll: chapter
          ? { client: chapter.clientHeight, scroll: chapter.scrollHeight }
          : null,
        clippedTabs,
        viewport: { width: window.innerWidth, height: window.innerHeight },
        scrollWidth: document.documentElement.scrollWidth,
      };
    });
    const chapter = data.chapterBox;
    const char = data.character;
    const landmark = data.landmark;
    out.push({
      ...data,
      width,
      height,
      characterOverlap: overlapArea(chapter, char),
      landmarkOverlap: overlapArea(chapter, landmark),
      baselineDelta:
        char && landmark ? Math.round(char.bottom - landmark.bottom) : null,
      chapterFits:
        data.chapterScroll !== null
          ? data.chapterScroll.scroll <= data.chapterScroll.client + 2
          : true,
    });
    console.log(
      `${width}x${height} ${level}: chapter=${chapter?.width}x${chapter?.height} content=${data.contentScroll?.client}/${data.contentScroll?.scroll} charOverlap=${out.at(-1).characterOverlap} landmarkOverlap=${out.at(-1).landmarkOverlap} baseline=${out.at(-1).baselineDelta} tabs=${data.clippedTabs} scrollW=${data.scrollWidth}`,
    );
  }
  if (errors.length) console.log("ERRORS", errors);
  await context.close();
}

for (const [w, h] of [
  [1440, 900],
  [1280, 800],
  [1024, 768],
  [900, 700],
  [768, 1024],
  [390, 844],
  [360, 800],
]) {
  await probe(w, h);
}

fs.mkdirSync("docs/audit", { recursive: true });
fs.writeFileSync(
  "docs/audit/layout-probe.json",
  JSON.stringify(out, null, 2),
);
await browser.close();
console.log("saved docs/audit/layout-probe.json");
