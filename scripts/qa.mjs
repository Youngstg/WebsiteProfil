import { chromium } from "playwright";
import path from "node:path";
import fs from "node:fs";
import os from "node:os";

const baseUrl = process.env.PQ_BASE_URL ?? "http://localhost:3000";
const out =
  process.env.PQ_QA_OUT ?? path.join(os.tmpdir(), "opencode", "pq-qa");
fs.mkdirSync(out, { recursive: true });

const browser = await chromium.launch();
const errors = [];

async function pageFor(viewport) {
  const context = await browser.newContext({ viewport, deviceScaleFactor: 1 });
  const page = await context.newPage();
  page.on("console", (message) => {
    if (message.type() === "error") errors.push(`[console] ${message.text()}`);
  });
  page.on("pageerror", (error) => errors.push(`[pageerror] ${error.message}`));
  return { context, page };
}

async function shot(page, name) {
  await page.waitForTimeout(700);
  await page.screenshot({
    path: path.join(out, `${name}.png`),
    fullPage: false,
  });
  console.log("saved", name);
}

async function game(page, name) {
  await page.goto(`${baseUrl}/?mode=game`, {
    waitUntil: "networkidle",
  });
  await page.waitForTimeout(1600);
  await shot(page, `${name}-boot`);
  const start = page.getByRole("button", { name: /mulai berjalan/i });
  if (await start.count()) {
    await start.click();
    await page.waitForSelector(".ij-boot", { state: "detached" });
    await page.waitForTimeout(900);
  }
  await shot(page, `${name}-intro`);
  for (const [levelId, slug] of [
    ["skills", "skills"],
    ["work", "work"],
    ["projects", "projects"],
    ["honors", "honors"],
    ["contact", "contact"],
  ]) {
    const tab = page
      .locator(
        `.ij-rail__item[data-ij-level="${levelId}"], .ij-mobile-bar__item[data-ij-level="${levelId}"]`,
      )
      .filter({ visible: true });
    if (await tab.count()) {
      await tab.first().click();
      await page.waitForTimeout(3000);
      await shot(page, `${name}-${slug}`);
    } else {
      errors.push(`missing HUD item ${levelId} at ${name}`);
    }
  }
  await page.evaluate(() =>
    window.scrollTo({ top: document.body.scrollHeight, behavior: "instant" }),
  );
  await shot(page, `${name}-end`);
}

{
  const { context, page } = await pageFor({ width: 1440, height: 900 });
  await page.goto(`${baseUrl}/?mode=classic`, {
    waitUntil: "networkidle",
  });
  await shot(page, "desktop-classic-top");
  await page.evaluate(() => window.scrollTo(0, 1400));
  await shot(page, "desktop-classic-mid");
  await page.goto(`${baseUrl}/projects`, {
    waitUntil: "networkidle",
  });
  await shot(page, "desktop-projects");
  await page.goto(`${baseUrl}/projects/karla-aac`, {
    waitUntil: "networkidle",
  });
  await shot(page, "desktop-project-detail");
  await context.close();
}

{
  const { context, page } = await pageFor({ width: 1440, height: 900 });
  await game(page, "desktop-game");
  await context.close();
}

{
  const { context, page } = await pageFor({ width: 390, height: 844 });
  await page.goto(`${baseUrl}/?mode=classic`, {
    waitUntil: "networkidle",
  });
  await shot(page, "mobile-classic-top");
  await page.goto(`${baseUrl}/projects`, {
    waitUntil: "networkidle",
  });
  await shot(page, "mobile-projects");
  await page.goto(`${baseUrl}/projects/sibi-recognition`, {
    waitUntil: "networkidle",
  });
  await shot(page, "mobile-project-detail");
  await context.close();
}

{
  const { context, page } = await pageFor({ width: 390, height: 844 });
  await game(page, "mobile-game");
  await context.close();
}

console.log(`\nScreenshots: ${out}`);
console.log("Errors:");
if (errors.length === 0) console.log("none");
else errors.forEach((error) => console.log(error));

await browser.close();
