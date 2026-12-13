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
  const mode = await page.evaluate(() => document.documentElement.dataset.mode);
  check("reduced motion defaults to classic", mode === "classic", mode);
  await context.close();
}

// 3. Keyboard navigation inside the game.
{
  const context = await browser.newContext({
    viewport: { width: 1440, height: 900 },
  });
  const page = await context.newPage();
  await page.goto(`${baseUrl}/?mode=game`, { waitUntil: "networkidle" });
  await page.getByRole("button", { name: /enter the studio/i }).click();
  await page.waitForTimeout(1000);
  await page.keyboard.press("ArrowRight");
  await page.waitForTimeout(1700);
  const active =
    (await page
      .locator('.ij-rail__item[aria-current="step"] .ij-rail__label')
      .textContent()) ?? "";
  check("ArrowRight advances to Skills", /skills/i.test(active), active.trim());
  const pose = await page.locator(".ij-character").getAttribute("data-pose");
  check("Skills rests in the swim pose", pose === "swim", pose ?? "missing");
  await context.close();
}

// 4. Scrolling to the end reaches Contact and keeps at most two scenes mounted.
{
  const context = await browser.newContext({
    viewport: { width: 1440, height: 900 },
  });
  const page = await context.newPage();
  await page.goto(`${baseUrl}/?mode=game`, { waitUntil: "networkidle" });
  await page.getByRole("button", { name: /enter the studio/i }).click();
  await page.waitForTimeout(900);
  await page.evaluate(() =>
    window.scrollTo({
      top: document.documentElement.scrollHeight,
      behavior: "instant",
    }),
  );
  await page.waitForTimeout(1500);
  const chapter = await page.locator(".ij-root").getAttribute("data-chapter");
  check("scroll end lands on Contact", chapter === "contact", chapter ?? "missing");
  const scenes = await page.locator(".ij-scene").count();
  check("at most two scenes are mounted", scenes >= 1 && scenes <= 2, `${scenes} scenes`);
  const overflow = await page.evaluate(
    () => document.documentElement.scrollWidth <= window.innerWidth + 1,
  );
  check("interactive mode has no horizontal overflow", overflow);
  await context.close();
}

// 5. Project search and filters.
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

// 6. Offline projects show a badge and never create an iframe.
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

// 7. Project detail is cream, ordered, and offers the journey link.
{
  const context = await browser.newContext({
    viewport: { width: 1440, height: 900 },
  });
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
  const iframes = await page.locator("iframe").count();
  check(
    "project detail renders the ordered story",
    pageVisible && /banana/i.test(heading) && ordered,
    sections.join(" / "),
  );
  check(
    "offline project disables the demo with a badge",
    demoDisabled === 1 && /offline/i.test(badge ?? "") && iframes === 0,
    badge ?? "no badge",
  );
  check(
    "back link returns to the saved journey",
    backHref.includes("mode=game") && backHref.includes("return=1"),
    backHref,
  );
  await context.close();
}

// 8. Mobile keeps the compact menu and bottom bar, with no clipped width.
{
  const context = await browser.newContext({
    viewport: { width: 390, height: 844 },
  });
  const page = await context.newPage();
  await page.goto(`${baseUrl}/?mode=game`, { waitUntil: "networkidle" });
  await page.getByRole("button", { name: /enter the studio/i }).click();
  await page.waitForTimeout(1200);
  const headerVisible = await page.locator(".ij-header").isVisible();
  const railVisible = await page.locator(".ij-rail").isVisible();
  const barVisible = await page.locator(".ij-mobile-bar").isVisible();
  const items = await page.locator(".ij-mobile-bar__item").count();
  const overflow = await page.evaluate(
    () => document.documentElement.scrollWidth <= window.innerWidth + 1,
  );
  check(
    "mobile uses bottom bar and hides desktop HUD",
    !headerVisible && !railVisible && barVisible && items === 6,
    `${items} bar items`,
  );
  check("mobile interactive mode has no horizontal overflow", overflow);
  await page.locator('.ij-mobile-bar__item[data-ij-level="projects"]').click();
  await page.waitForTimeout(1500);
  const projectsFit = await page.evaluate(() => {
    const content = document.querySelector(".ij-content");
    return content ? content.scrollHeight <= content.clientHeight + 2 : false;
  });
  await page.locator('.ij-mobile-bar__item[data-ij-level="honors"]').click();
  await page.waitForTimeout(1500);
  const honorsFit = await page.evaluate(() => {
    const content = document.querySelector(".ij-content");
    return content ? content.scrollHeight <= content.clientHeight + 2 : false;
  });
  check(
    "mobile chapter panels fit without nested scrolling",
    projectsFit && honorsFit,
    `projects=${projectsFit} honors=${honorsFit}`,
  );
  await page.goto(`${baseUrl}/projects/karla-aac`, { waitUntil: "networkidle" });
  const detailFits = await page.evaluate(
    () => document.documentElement.scrollWidth <= window.innerWidth + 1,
  );
  const detailHero = await page.locator(".project-device__screen").isVisible();
  check(
    "mobile project detail fits the viewport",
    detailFits && detailHero,
    `overflow=${!detailFits} hero=${detailHero}`,
  );
  await context.close();
}

// 9. Scroll scrubs the camera and every layer at a different rate.
{
  const context = await browser.newContext({
    viewport: { width: 1440, height: 900 },
  });
  const page = await context.newPage();
  await page.goto(`${baseUrl}/?mode=game`, { waitUntil: "networkidle" });
  await page.getByRole("button", { name: /enter the studio/i }).click();
  await page.waitForTimeout(900);
  const readCamera = () =>
    page.evaluate(() => {
      const root = document.querySelector(".ij-root");
      const layer = (id) => {
        const el = document.querySelector(
          `.ij-scene[data-role="current"] .ij-scene__art svg > g#${id}`,
        );
        return el ? getComputedStyle(el).transform : "missing";
      };
      const art = document.querySelector(
        '.ij-scene[data-role="current"] .ij-scene__art',
      );
      return {
        camX: Number(getComputedStyle(root).getPropertyValue("--cam-x")),
        camY: Number(getComputedStyle(root).getPropertyValue("--cam-y")),
        art: art ? getComputedStyle(art).transform : "missing",
        sky: layer("sky"),
        far: layer("far"),
        fg: layer("fg"),
        scrollY: window.scrollY,
      };
    });
  const before = await readCamera();
  await page.mouse.move(720, 450);
  await page.mouse.wheel(0, 480);
  await page.waitForTimeout(900);
  const after = await readCamera();
  check(
    "scroll drives the camera keyframes",
    after.scrollY > before.scrollY &&
      Math.abs(after.camX - before.camX) > 2 &&
      after.art !== before.art,
    `camX ${before.camX} → ${after.camX}`,
  );
  check(
    "scene layers move at distinct parallax rates",
    before.sky !== after.sky &&
      before.far !== after.far &&
      before.fg !== after.fg &&
      new Set([after.sky, after.far, after.fg]).size === 3,
    `sky=${after.sky} far=${after.far} fg=${after.fg}`,
  );
  await context.close();
}

// 10. A world room opens its project page, morphs, and restores progress.
{
  const context = await browser.newContext({
    viewport: { width: 1440, height: 900 },
  });
  const page = await context.newPage();
  await page.addInitScript(() => {
    window.__vtCalls = 0;
    const proto = Document.prototype;
    const original = proto.startViewTransition;
    if (original) {
      proto.startViewTransition = function patched(...args) {
        window.__vtCalls += 1;
        return original.apply(this, args);
      };
    }
  });
  await page.goto(`${baseUrl}/?mode=game`, { waitUntil: "networkidle" });
  await page.getByRole("button", { name: /enter the studio/i }).click();
  await page.waitForTimeout(800);
  await page.locator('.ij-rail__item[data-ij-level="projects"]').click();
  await page.waitForTimeout(1700);
  const before = await page.evaluate(
    () => window.scrollY / Math.max(1, document.documentElement.scrollHeight - innerHeight),
  );
  const beforeScroll = await page.evaluate(() => window.scrollY);
  const tile = page.locator(".ij-project:not(.is-compact)").first();
  const title = (await tile.locator(".ij-project__body strong").textContent()) ?? "";
  await tile.click();
  await page.waitForTimeout(1400);
  const detailTitle = (await page.locator(".project-hero h1").textContent()) ?? "";
  const vtCalls = await page.evaluate(() => window.__vtCalls);
  check(
    "world room opens the matching project page",
    page.url().includes("/projects/") && detailTitle.trim() === title.trim(),
    `${title.trim()} → ${page.url()}`,
  );
  check(
    "project navigation starts a view transition",
    vtCalls >= 1,
    `${vtCalls} startViewTransition call(s)`,
  );
  await page.locator(".project-back").click();
  await page.waitForTimeout(1700);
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
  await tile.click();
  await page.waitForTimeout(1100);
  await page.goBack();
  await page.waitForTimeout(1500);
  const browserBack = await page.evaluate(() => ({
    boot: Boolean(document.querySelector(".ij-boot")),
    chapter: document.querySelector(".ij-root")?.dataset.chapter,
    scrollY: window.scrollY,
    saved: sessionStorage.getItem("ij-return-progress"),
  }));
  check(
    "browser Back restores the journey position",
    !browserBack.boot &&
      browserBack.chapter === "projects" &&
      Math.abs(browserBack.scrollY - beforeScroll) < 40,
    `scroll ${beforeScroll} → ${browserBack.scrollY}`,
  );
  await context.close();
}

// 11. Skills keeps the five-size legend and the fish react.
{
  const context = await browser.newContext({
    viewport: { width: 1440, height: 900 },
  });
  const page = await context.newPage();
  await page.goto(`${baseUrl}/?mode=game`, { waitUntil: "networkidle" });
  await page.getByRole("button", { name: /enter the studio/i }).click();
  await page.waitForTimeout(800);
  await page.locator('.ij-rail__item[data-ij-level="skills"]').click();
  await page.waitForTimeout(1600);
  const legend = await page.locator(".ij-legend > span").count();
  const fish = await page.locator(".ij-fish").count();
  await page.locator(".ij-fish").first().hover({ force: true, timeout: 5000 });
  await page.waitForTimeout(350);
  const noteVisible = await page.locator(".ij-fish-note").isVisible();
  check(
    "Skills keeps the five-size fish legend and reactions",
    legend === 5 && fish > 0 && noteVisible,
    `${legend} legend entries, ${fish} fish`,
  );
  await context.close();
}

await browser.close();

const failed = results.filter((result) => !result.ok);
console.log(
  `\n${results.length - failed.length}/${results.length} smoke checks passed.`,
);
if (failed.length > 0) process.exitCode = 1;
