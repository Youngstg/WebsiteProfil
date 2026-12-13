import { chromium } from "playwright";

const baseUrl = process.env.PQ_BASE_URL ?? "http://localhost:3000";
const browser = await chromium.launch();
const results = [];

function check(name, ok, detail = "") {
  results.push({ name, ok, detail });
  console.log(`${ok ? "PASS" : "FAIL"}  ${name}${detail ? ` — ${detail}` : ""}`);
}

// 1. Classic content must exist without JavaScript.
{
  const context = await browser.newContext({
    javaScriptEnabled: false,
    viewport: { width: 1280, height: 800 },
  });
  const page = await context.newPage();
  await page.goto(baseUrl, { waitUntil: "domcontentloaded" });
  const heading = (await page.locator("h1").first().textContent()) ?? "";
  const classicVisible = await page.locator("#classic-main").isVisible();
  check(
    "no-JS visit renders Classic Mode",
    classicVisible && /lucky/i.test(heading),
    heading.replace(/\s+/g, " ").trim().slice(0, 60),
  );
  await context.close();
}

// 2. Reduced motion must default to Classic Mode.
{
  const context = await browser.newContext({ reducedMotion: "reduce" });
  const page = await context.newPage();
  await page.goto(baseUrl, { waitUntil: "networkidle" });
  const mode = await page.evaluate(
    () => document.documentElement.dataset.mode,
  );
  check("reduced motion defaults to classic", mode === "classic", mode);
  await context.close();
}

// 3. Arrow-key navigation inside the game.
{
  const context = await browser.newContext({
    viewport: { width: 1440, height: 900 },
  });
  const page = await context.newPage();
  await page.goto(`${baseUrl}/?mode=game`, { waitUntil: "networkidle" });
  await page.getByRole("button", { name: /enter the studio/i }).click();
  await page.waitForTimeout(900);
  await page.keyboard.press("ArrowRight");
  await page.waitForTimeout(1500);
  const active = (
    (await page
      .locator('.quest-level-tab[aria-current="step"]')
      .textContent()) ?? ""
  )
    .replace(/\s+/g, " ")
    .trim();
  check("ArrowRight advances to Skills", /SKILLS/i.test(active), active);
  const pose = await page
    .locator(".quest-character")
    .getAttribute("data-pose");
  check("Skills chapter starts with a climb", pose === "climb", pose ?? "missing");
  await context.close();
}

// 4. Project search and filters.
{
  const context = await browser.newContext({
    viewport: { width: 1280, height: 800 },
  });
  const page = await context.newPage();
  await page.goto(`${baseUrl}/projects`, { waitUntil: "networkidle" });
  await page.getByLabel("Search the inventory").fill("KosMatch");
  await page.waitForTimeout(300);
  const cards = await page.locator("[data-project-card]").count();
  const status = (
    (await page.getByRole("status").first().textContent()) ?? ""
  ).trim();
  check("search narrows the inventory", cards === 1, status);
  await context.close();
}

// 5. Offline projects show a badge and never create an iframe.
{
  const context = await browser.newContext({
    viewport: { width: 1280, height: 800 },
  });
  const page = await context.newPage();
  await page.goto(`${baseUrl}/projects`, { waitUntil: "networkidle" });
  const offlineBadges = await page.locator(".status-badge--offline").count();
  const iframes = await page.locator("iframe").count();
  check(
    "offline cards are badged, no iframe on load",
    offlineBadges > 0 && iframes === 0,
    `${offlineBadges} offline badges, ${iframes} iframes`,
  );
  await context.close();
}

await browser.close();

const failed = results.filter((result) => !result.ok);
console.log(`\n${results.length - failed.length}/${results.length} smoke checks passed.`);
if (failed.length > 0) process.exitCode = 1;
