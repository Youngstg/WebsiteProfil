import { chromium } from "playwright";
import fs from "node:fs";

const base = process.env.PQ_BASE_URL ?? "http://localhost:3000";
const browser = await chromium.launch();
const out = [];
const levels = ["hello", "skills", "work", "projects", "honors", "contact"];

function overlap(a, b) {
  if (!a || !b) return 0;
  const x = Math.max(0, Math.min(a.x + a.width, b.x + b.width) - Math.max(a.x, b.x));
  const y = Math.max(0, Math.min(a.y + a.height, b.y + b.height) - Math.max(a.y, b.y));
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
  await page.getByRole("button", { name: /enter the studio/i }).click();
  await page.waitForTimeout(900);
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
    await page.waitForTimeout(1300);
    const data = await page.evaluate((level) => {
      const rect = (selector) => {
        const el = document.querySelector(selector);
        if (!el) return null;
        const r = el.getBoundingClientRect();
        return {
          x: Math.round(r.x),
          y: Math.round(r.y),
          width: Math.round(r.width),
          height: Math.round(r.height),
          bottom: Math.round(r.bottom),
          right: Math.round(r.right),
        };
      };
      const vis = (selector) => {
        const el = document.querySelector(selector);
        if (!el) return null;
        return getComputedStyle(el).display !== "none" && getComputedStyle(el).visibility !== "hidden";
      };
      const content = document.querySelector(".ij-content");
      const chapter = document.querySelector(".ij-chapter");
      const texts = [...document.querySelectorAll(".ij-chapter h1, .ij-chapter h2, .ij-chapter h3, .ij-chapter p, .ij-chapter li")].map((el) => {
        const r = el.getBoundingClientRect();
        return { tag: el.tagName, text: (el.textContent ?? "").trim().slice(0, 40), x: r.x, y: r.y, width: r.width, height: r.height };
      }).filter((item) => item.width > 0 && item.height > 0);
      return {
        level,
        chapter: document.querySelector(".ij-root")?.dataset.chapter,
        content: rect(".ij-content"),
        chapterBox: rect(".ij-chapter"),
        character: rect(".ij-character"),
        bubble: rect(".ij-character__bubble"),
        rail: rect(".ij-rail"),
        mobileBar: rect(".ij-mobile-bar"),
        header: rect(".ij-header"),
        headerVisible: vis(".ij-header"),
        railVisible: vis(".ij-rail"),
        mobileBarVisible: vis(".ij-mobile-bar"),
        contentScroll: content ? { client: content.clientHeight, scroll: content.scrollHeight, top: content.scrollTop } : null,
        chapterScroll: chapter ? { client: chapter.clientHeight, scroll: chapter.scrollHeight } : null,
        panel: rect(".ij-skills-panel, .ij-work-panel, .ij-projects-panel, .ij-honors-panel, .ij-contact-panel, .ij-hello-board"),
        guide: rect(".ij-hello-guide"),
        fish: rect(".ij-fish-field"),
        texts,
        viewport: { width: window.innerWidth, height: window.innerHeight },
        scrollWidth: document.documentElement.scrollWidth,
        sceneCount: document.querySelectorAll(".ij-scene").length,
        stageTransition: getComputedStyle(document.querySelector(".ij-root")).getPropertyValue("--transition-mix"),
      };
    }, level);
    const char = data.character;
    const textOverlap = data.texts.filter((text) => {
      const box = { x: text.x, y: text.y, width: text.width, height: text.height };
      return overlap(char, box) > 120;
    });
    const panelOverlap = overlap(char, data.panel);
    out.push({
      width,
      height,
      ...data,
      textOverlap,
      panelOverlap,
      charRight: char ? char.x + char.width : null,
    });
    console.log(
      `${width}x${height} ${level}: panel=${data.panel?.width}x${data.panel?.height} char=(${char?.x},${char?.y}) overlap=${panelOverlap} textOverlaps=${textOverlap.length} content=${data.contentScroll?.client}/${data.contentScroll?.scroll} scrollW=${data.scrollWidth}`,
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

fs.writeFileSync(
  "docs/audit/layout-probe.json",
  JSON.stringify(out, null, 2),
);
await browser.close();
console.log("saved docs/audit/layout-probe.json");
