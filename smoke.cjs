const { chromium } = require("playwright");
const assert = require("node:assert/strict");
const { pathToFileURL } = require("node:url");
const path = require("node:path");

(async () => {
  const browser = await chromium.launch();
  try {
    const page = await browser.newPage({ reducedMotion: "reduce" });
    page.setDefaultTimeout(3000);
    const errors = [];
    page.on("pageerror", (error) => errors.push(error.message));
    await page.route(/^https?:/, (route) => route.abort());
    await page.goto(pathToFileURL(path.resolve(__dirname, "index.html")).href);
    const click = (selector) => page.locator(selector).first().click();
    const next = () => click("footer .primary-btn");
    const input = async (selector, value) => {
      const field = page.locator(selector).first();
      await field.fill(value);
      await field.press("Tab");
    };
    const fit = async (label) => {
      const overflow = await page.evaluate(
        () => document.documentElement.scrollWidth - innerWidth,
      );
      assert.ok(overflow <= 1, label + " overflow " + overflow);
    };
    for (const [width, height] of [
      [320, 680],
      [390, 844],
      [768, 1024],
      [1024, 768],
      [1366, 768],
      [1920, 1080],
    ]) {
      await page.setViewportSize({ width, height });
      await fit("menu " + width);
      assert.equal(await page.locator(".cover").count(), 8);
      if (width >= 1024)
        assert.ok(
          await page
            .locator(".cover")
            .last()
            .evaluate((el) => el.getBoundingClientRect().bottom <= innerHeight),
          "cards " + width,
        );
    }
    const enter = async (i) => {
      await page.locator(".cover").nth(i).click();
      await fit("intro " + i);
      await click(".ready .primary-btn");
      await fit("round " + i);
    };
    await click('.tabs [data-show-screen-target="roster-management"]');
    await page.locator("[data-show-team-name]").first().fill("Alb");
    await click("[data-show-action=save-roster]");
    await page.reload();
    assert.equal(
      await page.locator(".show-team-name").first().textContent(),
      "Alb",
    );
    await enter(0);
    assert.match(await page.locator(".show-control-subnote").innerText(),/Runda 1 din 20/i);
    assert.equal(await page.locator(".show-live-team-teamA.is-turn").count(),1);
    assert.equal(await page.locator("[data-show-trivia-topic]").count(), 20);
    await click(".show-trivia-topic-tile");
    await page.locator("[data-show-trivia-bet]").fill("40");
    await next();
    const question = await page.locator(".show-trivia-question").textContent();
    await click("[data-pause]");
    await enter(1);
    await page.reload();
    await click("[data-pause]");
    await enter(0);
    assert.equal(
      await page.locator(".show-trivia-question").textContent(),
      question,
    );
    await click(".show-trivia-answer-btn");
    await next();
    await page.waitForSelector(".show-trivia-verdict");
    await next();
    assert.equal(await page.evaluate(() => state.progress.currentRound), 2);
    await click("[data-pause]");
    await page.setViewportSize({ width: 375, height: 812 });
    for (let i = 1; i < 8; i++) {
      await enter(i);
      assert.equal(await page.evaluate(() => state.progress.currentRound), 1);
      for (let n = 0; n < 8; n++) {
        if (await page.locator(".bottle-pad").count()) {
          await click('[data-bottle="5"]');
          await click('[data-bottle="3"]');
        }
        if (await page.locator("[data-price-speaker]").count()) await page.locator("[data-price-speaker]").first().click();
        const action = await page
          .locator("footer .primary-btn")
          .first()
          .getAttribute("data-show-action");
        console.log(i, action);
        if (action==="pretul-first" || action==="pretul-evaluate") await input("[data-price-entry]",action==="pretul-first"?"100":"250");
        if (action === "film-apply") {
          await page.waitForSelector(".cinema-round");
          await click('[data-cinema-bonus="question"]');
          for (let k = 0; k < 3; k++) {
            await page.locator("[data-show-film-reveal]").nth(k).click();
            await page
              .locator('[data-show-film-outcome$="correct"]')
              .nth(k)
              .click();
          }
        }
        if (await page.locator("[data-show-samsar-player-teama]").count()) {
          for (const x of ["a", "b"])
            await page
              .locator("[data-show-samsar-player-team" + x + "]")
              .selectOption({ index: 1 });
        }
        if (action === "manual-apply" && i !== 1) await click("[data-show-manual-winner]");
        if (action === "samsar-apply") {
          await page.fill("[data-show-samsar-score-teama]", "3");
          await page.fill("[data-show-samsar-score-teamb]", "3");
          for (const team of ["A", "B"]) {
            await page.fill(`[data-samsar-price="buy${team}"]`, "8000");
            await page.fill(`[data-samsar-price="sell${team}"]`, "10000");
          }
        }
        if (await page.locator("[data-show-curse-bet]").count()) {
          for (const team of ["teamA", "teamB"])
            await input(
              '[data-show-curse-bet][data-team="' + team + '"]',
              "100",
            );
        }
        await next();
        if (await page.evaluate(() => isCurseRaceRunning()))
          await page.waitForFunction(() => !isCurseRaceRunning(), null, {
            timeout: 60000,
          });
        await fit("after " + action);
        if (await page.evaluate(() => state.progress.currentRound === 2)) break;
      }
      assert.equal(
        await page.evaluate(() => state.progress.currentRound),
        2,
        "failed game " + i,
      );
      await click("[data-pause]");
    }
    await click("#hostPanelToggleBtn");
    const downloaded = page.waitForEvent("download");
    await click("[data-download]");
    const file = await (await downloaded).path();
    const money = await page.evaluate(() => state.teams.teamA.money);
    page.once("dialog", (dialog) => dialog.accept());
    await click("#adminFullResetBtn");
    await click("#hostPanelToggleBtn");
    const picker = page.waitForEvent("filechooser");
    await click("[data-upload]");
    await (await picker).setFiles(file);
    await page.waitForFunction(() => state.teams.teamA.name === "Alb");
    assert.equal(await page.evaluate(() => state.teams.teamA.money), money);
    assert.deepEqual(errors, []);
    console.log("OK");
  } finally {
    await browser.close();
  }
})();
