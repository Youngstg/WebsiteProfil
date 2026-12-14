import { chromium } from "playwright";

const baseUrl = process.env.PQ_BASE_URL ?? "http://localhost:3000";
const browser = await chromium.launch();
const results = [];

function check(name, ok, detail = "") {
  results.push({ name, ok, detail });
  console.log(`${ok ? "PASS" : "FAIL"}  ${name}${detail ? ` — ${detail}` : ""}`);
}

async function startJourney(page) {
  await page.goto(`${baseUrl}/?mode=game`, { waitUntil: "networkidle" });
  const boot = page.locator(".ij-boot");
  if (await boot.count()) {
    await page.getByRole("button", { name: /mulai berjalan/i }).click();
    await page.waitForSelector(".ij-boot", { state: "detached" });
  }
  await page.waitForTimeout(700);
}

function gameContext(width, height) {
  return browser.newContext({ viewport: { width, height } });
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
  const mode = await page.evaluate(() => document.documentElement.dataset.mode);
  check("reduced motion defaults to classic", mode === "classic", mode);
  await context.close();
}

// 3. The opening splash introduces Lucky Immanuel above the shared ground.
{
  const context = await gameContext(1440, 900);
  const page = await context.newPage();
  await page.goto(`${baseUrl}/?mode=game`, { waitUntil: "networkidle" });
  const intro = await page.evaluate(() => {
    const text = (selector) =>
      document.querySelector(selector)?.textContent?.replace(/\s+/g, " ").trim() ??
      "";
    const box = (selector) =>
      document.querySelector(selector)?.getBoundingClientRect() ?? null;
    const walker = box(".ij-intro__lucky");
    const ground = box(".ij-intro__ground");
    const prompt = box(".ij-intro__prompt");
    const title = box(".ij-intro__name");
    return {
      name: `${text(".ij-intro__line--lucky")} ${text(".ij-intro__line--immanuel")}`,
      ribbon: text(".ij-intro__ribbon span"),
      prompt: text(".ij-intro__prompt"),
      promptVisible: Boolean(prompt && prompt.width > 0 && prompt.height > 0),
      baseline:
        walker && ground ? Math.round(ground.top - walker.bottom) : null,
      clearance:
        walker && title ? Math.round(walker.top - title.bottom) : null,
      sky: getComputedStyle(document.querySelector(".ij-intro")).backgroundColor,
      overflow: document.documentElement.scrollWidth > window.innerWidth + 1,
    };
  });
  check(
    "the opening splash introduces Lucky Immanuel and invites the walk",
    /lucky immanuel/i.test(intro.name) &&
      /interactive resume/i.test(intro.ribbon) &&
      /scroll|tap/i.test(intro.prompt) &&
      intro.promptVisible &&
      intro.baseline !== null &&
      Math.abs(intro.baseline) <= 2 &&
      intro.clearance !== null &&
      intro.clearance >= -2 &&
      !intro.overflow,
    `${intro.name} · baseline ${intro.baseline}px · clearance ${intro.clearance}px · ${intro.sky}`,
  );
  await context.close();
}

// 4. Boot screen hands over to the world, and the keyboard walks right.
{
  const context = await gameContext(1440, 900);
  const page = await context.newPage();
  await startJourney(page);
  const bootGone = (await page.locator(".ij-boot").count()) === 0;
  await page.keyboard.press("ArrowRight");
  await page.waitForTimeout(2000);
  const state = await page.evaluate(() => ({
    chapter: document.querySelector(".ij-root")?.dataset.chapter,
    pose: document.querySelector(".ij-character")?.getAttribute("data-pose"),
    moving: document.querySelector(".ij-character")?.getAttribute("data-moving"),
    label: document.querySelector('.ij-rail__item[aria-current="step"] .ij-rail__label')
      ?.textContent,
  }));
  check(
    "boot screen hands over to the walk",
    bootGone && state.chapter === "skills" && /skills/i.test(state.label ?? ""),
    `${state.chapter} · ${state.label?.trim()}`,
  );
  check(
    "the character only walks or idles",
    state.pose === "idle" || state.pose === "walk",
    `pose=${state.pose} moving=${state.moving}`,
  );
  await context.close();
}

// 4. Scrolling to the end reaches Contact inside one continuous world.
{
  const context = await gameContext(1440, 900);
  const page = await context.newPage();
  await startJourney(page);
  await page.evaluate(() =>
    window.scrollTo({
      top: document.documentElement.scrollHeight,
      behavior: "instant",
    }),
  );
  await page.waitForTimeout(1200);
  const state = await page.evaluate(() => {
    const root = document.querySelector(".ij-root");
    const world = document.querySelector(".ij-world")?.getBoundingClientRect();
    const moon = document.querySelector(".ij-sky__moon")?.getBoundingClientRect();
    return {
      chapter: root?.dataset.chapter,
      theme: root?.dataset.theme,
      scenes: document.querySelectorAll(".ij-scene").length,
      panels: document.querySelectorAll(".ij-panel").length,
      photos: document.querySelectorAll(".ij-stage img, .ij-content img").length,
      worldRatio: world ? world.width / window.innerWidth : 0,
      moonVisible: moon
        ? moon.right > 0 && moon.left < window.innerWidth && moon.bottom > 0
        : false,
      overflow: document.documentElement.scrollWidth > window.innerWidth + 1,
    };
  });
  check("scroll end lands on Contact", state.chapter === "contact", state.chapter ?? "missing");
  check(
    "the stage has no scene panels or portfolio photos",
    state.scenes === 0 && state.panels === 0 && state.photos === 0,
    `${state.scenes} scenes · ${state.panels} panels · ${state.photos} images`,
  );
  check(
    "one six-viewport sky ends under a moon with no horizontal overflow",
    Math.abs(state.worldRatio - 6) < 0.02 && state.moonVisible && !state.overflow,
    `world ${state.worldRatio.toFixed(2)}× · moon=${state.moonVisible} · overflow=${state.overflow}`,
  );
  await context.close();
}

// 5. Project search and filters.
{
  const context = await gameContext(1280, 800);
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

// 6. Offline projects show a badge and never create an iframe.
{
  const context = await gameContext(1280, 800);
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

// 7. Project detail is a single text column with the ordered story.
{
  const context = await gameContext(1440, 900);
  const page = await context.newPage();
  await page.goto(`${baseUrl}/projects/pcd-banana`, { waitUntil: "networkidle" });
  const pageVisible = await page.locator(".project-page").isVisible();
  const heading = (await page.locator(".project-hero h1").textContent()) ?? "";
  const sections = await page
    .locator(".project-section__label h2")
    .allTextContents();
  const ordered =
    sections.indexOf("Problem") === 0 &&
    sections.indexOf("Solution") === 1 &&
    sections.indexOf("Technology") === 2 &&
    sections.indexOf("Results") === 3;
  const backHref =
    (await page.locator(".project-back").getAttribute("href")) ?? "";
  const demoDisabled = await page
    .locator('.project-actions [aria-disabled="true"]')
    .count();
  const badge = await page.locator(".project-badge").textContent();
  const media = await page
    .locator(".project-device, .project-gallery, .project-page img")
    .count();
  const iframes = await page.locator("iframe").count();
  const metaOffline = await page.locator(".project-meta").textContent();
  check(
    "project detail renders the ordered story",
    pageVisible && /banana/i.test(heading) && ordered,
    sections.join(" / "),
  );
  check(
    "offline project disables the demo with one badge",
    demoDisabled === 1 &&
      /offline/i.test(badge ?? "") &&
      /offline/i.test(metaOffline ?? "") &&
      iframes === 0,
    badge ?? "no badge",
  );
  check(
    "project detail drops the photo gallery",
    media === 0,
    `${media} media blocks`,
  );
  check(
    "back link returns to the saved journey",
    backHref.includes("mode=game") && backHref.includes("return=1"),
    backHref,
  );
  await context.close();
}

// 8. Mobile keeps the compact menu and every chapter fits without clipping.
{
  const context = await gameContext(390, 844);
  const page = await context.newPage();
  await startJourney(page);
  const headerVisible = await page.locator(".ij-header").isVisible();
  const railVisible = await page.locator(".ij-rail").isVisible();
  const barVisible = await page.locator(".ij-mobile-bar").isVisible();
  const items = await page.locator(".ij-mobile-bar__item").count();
  check(
    "mobile uses bottom bar and hides desktop HUD",
    !headerVisible && !railVisible && barVisible && items === 6,
    `${items} bar items`,
  );

  const levels = ["hello", "skills", "work", "projects", "honors", "contact"];
  const problems = [];
  for (const level of levels) {
    await page.locator(`.ij-mobile-bar__item[data-ij-level="${level}"]`).click();
    await page.waitForTimeout(3000);
    const probe = await page.evaluate(() => {
      const content = document.querySelector(".ij-content");
      const tabs = document.querySelector(".ij-tabs");
      const tabButtons = [...document.querySelectorAll(".ij-tabs button")];
      const clippedTabs = tabs
        ? tabButtons
            .map((button) => button.getBoundingClientRect())
            .filter((rect) => rect.right > (tabs?.getBoundingClientRect().right ?? 0) + 1)
            .length
        : 0;
      return {
        chapter: document.querySelector(".ij-root")?.dataset.chapter,
        fit: content ? content.scrollHeight <= content.clientHeight + 2 : true,
        contentScroll: content?.scrollHeight,
        contentClient: content?.clientHeight,
        clippedTabs,
        overflow: document.documentElement.scrollWidth > window.innerWidth + 1,
      };
    });
    if (
      probe.chapter !== level ||
      !probe.fit ||
      probe.clippedTabs > 0 ||
      probe.overflow
    ) {
      problems.push({
        level,
        chapter: probe.chapter,
        fit: probe.fit,
        size: `${probe.contentClient}/${probe.contentScroll}`,
        clippedTabs: probe.clippedTabs,
        overflow: probe.overflow,
      });
    }
  }
  check(
    "every mobile chapter fits with wrapped tabs",
    problems.length === 0,
    problems.length ? JSON.stringify(problems) : "hello → contact clean",
  );

  await page.goto(`${baseUrl}/projects/karla-aac`, { waitUntil: "networkidle" });
  const detailFits = await page.evaluate(
    () => document.documentElement.scrollWidth <= window.innerWidth + 1,
  );
  const detailHero = await page.locator(".project-hero").isVisible();
  const detailMedia = await page
    .locator(".project-device, .project-gallery, .project-page img")
    .count();
  check(
    "mobile project detail fits without photos",
    detailFits && detailHero && detailMedia === 0,
    `overflow=${!detailFits} hero=${detailHero} media=${detailMedia}`,
  );
  await context.close();
}

// 9. Scroll scrubs one continuous sky while the walker holds their spot.
{
  const context = await gameContext(1440, 900);
  const page = await context.newPage();
  await startJourney(page);
  const read = () =>
    page.evaluate(() => {
      const root = document.querySelector(".ij-root");
      const world = document.querySelector(".ij-world")?.getBoundingClientRect();
      const character = document
        .querySelector(".ij-character")
        ?.getBoundingClientRect();
      const sun = document.querySelector(".ij-sky__sun")?.getBoundingClientRect();
      return {
        progress: Number(getComputedStyle(root).getPropertyValue("--journey")),
        worldX: Number(getComputedStyle(root).getPropertyValue("--world-x").replace("%", "")),
        worldLeft: world?.left ?? 0,
        characterLeft: character?.left ?? 0,
        sunLeft: sun?.left ?? 0,
        chapter: root?.dataset.chapter,
        scrollY: window.scrollY,
      };
    });
  const before = await read();
  await page.mouse.move(720, 450);
  await page.mouse.wheel(0, 900);
  await page.waitForTimeout(900);
  const after = await read();
  check(
    "scroll slides the world, not the walker",
    after.scrollY > before.scrollY &&
      after.progress > before.progress &&
      after.worldX < before.worldX &&
      after.worldLeft < before.worldLeft - 20 &&
      Math.abs(after.characterLeft - before.characterLeft) < 1.5,
    `world ${before.worldLeft.toFixed(0)} → ${after.worldLeft.toFixed(0)} · walker ${before.characterLeft.toFixed(0)} → ${after.characterLeft.toFixed(0)}`,
  );
  check(
    "the morning sun travels with the morning sky",
    before.sunLeft > 0 &&
      before.sunLeft < 1440 &&
      after.sunLeft < before.sunLeft - 20,
    `sun ${before.sunLeft.toFixed(0)} → ${after.sunLeft.toFixed(0)}`,
  );
  await context.close();
}

// 10. A project row opens the same project and restores the walk on return.
{
  const context = await gameContext(1440, 900);
  const page = await context.newPage();
  await startJourney(page);
  await page.locator('.ij-rail__item[data-ij-level="projects"]').click();
  await page.waitForTimeout(3000);
  const before = await page.evaluate(
    () => window.scrollY / Math.max(1, document.documentElement.scrollHeight - innerHeight),
  );
  const tile = page.locator(".ij-project").first();
  const title = (await tile.locator(".ij-project__body strong").textContent()) ?? "";
  await Promise.all([
    page.waitForURL(/\/projects\//),
    tile.click(),
  ]);
  await page.waitForTimeout(600);
  const detailTitle = (await page.locator(".project-hero h1").textContent()) ?? "";
  check(
    "world row opens the matching project page",
    page.url().includes("/projects/") && detailTitle.trim() === title.trim(),
    `${title.trim()} → ${page.url()}`,
  );
  await page.locator(".project-back").click();
  await page.waitForTimeout(1800);
  const restored = await page.evaluate(() => ({
    boot: Boolean(document.querySelector(".ij-boot")),
    chapter: document.querySelector(".ij-root")?.dataset.chapter,
    progress: window.scrollY / Math.max(1, document.documentElement.scrollHeight - innerHeight),
    saved: sessionStorage.getItem("ij-return-progress"),
    url: location.href,
  }));
  check(
    "return link restores the exact journey position",
    !restored.boot &&
      restored.chapter === "projects" &&
      Math.abs(restored.progress - before) < 0.005 &&
      restored.saved === null &&
      !restored.url.includes("return=1"),
    `progress ${before.toFixed(3)} → ${restored.progress.toFixed(3)}`,
  );
  await context.close();
}

// 11. Skills tabs swap the plain-language level panel.
{
  const context = await gameContext(1440, 900);
  const page = await context.newPage();
  await startJourney(page);
  await page.locator('.ij-rail__item[data-ij-level="skills"]').click();
  await page.waitForTimeout(3000);
  const tabs = await page.locator(".ij-tabs button").count();
  await page.locator(".ij-tabs button").nth(1).click();
  await page.waitForTimeout(3000);
  const state = await page.evaluate(() => ({
    selected: document
      .querySelector('.ij-tabs button[aria-selected="true"]')
      ?.textContent?.trim(),
    heading: document.querySelector(".ij-zone h3")?.textContent?.trim(),
    skills: document.querySelectorAll(".ij-skill-list li").length,
  }));
  check(
    "skills tabs open the five plain-language levels",
    tabs === 5 &&
      /backend/i.test(state.selected ?? "") &&
      /backend/i.test(state.heading ?? "") &&
      state.skills > 0,
    `${tabs} tabs · ${state.heading} · ${state.skills} skills`,
  );
  await context.close();
}

await browser.close();

const failed = results.filter((result) => !result.ok);
console.log(
  `\n${results.length - failed.length}/${results.length} smoke checks passed.`,
);
if (failed.length > 0) process.exitCode = 1;
