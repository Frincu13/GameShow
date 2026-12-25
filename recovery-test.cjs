const { chromium } = require("playwright");
const { pathToFileURL } = require("node:url");
const assert = require("node:assert/strict");

(async () => {
  const browser = await chromium.launch();
  try {
    const context = await browser.newContext();
    const url = pathToFileURL(__dirname + "/index.html").href;
    const page = await context.newPage();
    const errors = [];
    page.on("pageerror", error => errors.push(error.message));
    page.on("dialog", dialog => dialog.accept());
    await page.goto(url);
    const balances = () => page.evaluate(() => [state.teams.teamA.money, state.teams.teamB.money]);
    const next = () => page.click("footer .primary-btn");
    await page.click('[data-show-select-game="beer-pong"]');
    await page.click(".ready .primary-btn");
    await next();
    await next();
    assert(await page.isDisabled("footer .primary-btn"));
    await page.click('[data-show-manual-winner="teamA"]');
    await page.reload();
    const before = await balances();
    await next();
    const paid = await balances();
    assert.notDeepEqual(paid, before);
    await page.reload();
    assert.deepEqual(await balances(), paid);
    await page.click("#hostPanelToggleBtn");
    await page.click("#adminUndoBtn");
    assert.deepEqual(await balances(), before);
    await page.reload();
    await page.click('[data-show-manual-winner="teamB"]');
    await next();
    assert.deepEqual(await balances(), paid.slice().reverse());

    // Both tabs can open a save, but an older tab must not overwrite progress.
    const stale = await context.newPage();
    await stale.goto(url);
    await page.evaluate(() => {
      state.teams.teamA.money = 1234;
      saveState();
    });
    const storedBalance = await stale.evaluate(() => {
      state.teams.teamA.money = 1;
      saveState();
      return JSON.parse(localStorage.getItem(STORAGE_KEY)).teams.teamA.money;
    });
    assert.equal(storedBalance, 1234);

    // Recover a paid round that had been saved before the result screen opened.
    await page.evaluate(() => {
      state.showUi.liveRoundStep = "live-round";
      saveState();
    });
    await page.reload();
    assert.equal(await page.evaluate(() => getLiveRoundStep()), "result-screen");
    assert.equal(await page.locator("footer .primary-btn").getAttribute("data-show-action"), "next-round");
    assert.deepEqual(errors, []);
    console.log("OK explicit verdict, reload, undo and replay, stale tab, paid round recovery");
  } finally {
    await browser.close();
  }
})().catch(error => {
  console.error(error);
  process.exitCode = 1;
});
