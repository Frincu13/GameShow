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
    assert(await stale.getByRole("button", {name:"Reîncarcă partida"}).isVisible());
    assert.equal(await stale.locator("#showScreenContent").evaluate(stage => stage.inert), true);
    await stale.click("[data-reload-session]");
    await stale.waitForFunction(() => !document.querySelector("#showScreenContent").inert);
    assert.equal(await stale.evaluate(() => state.teams.teamA.money), 1234);

    // Recover a paid round that had been saved before the result screen opened.
    await page.evaluate(() => {
      state.showUi.liveRoundStep = "live-round";
      saveState();
    });
    await page.reload();
    assert.equal(await page.evaluate(() => getLiveRoundStep()), "result-screen");
    assert.equal(await page.locator("footer .primary-btn").getAttribute("data-show-action"), "next-round");
    const migrated = await page.evaluate(() => {
      const old = cloneDefaultState();
      delete old.economyScale;
      old.teams.teamA.money = 1250;
      old.teams.teamA.score = 3;
      old.pretul.rounds[getPretulRoundKey(1)] = { ...sanitizePretulRoundState(), betTeamA: 120, answerTeamA: 179.99 };
      old.samsarGame.rounds[getSamsarRoundKey(1)] = { ...sanitizeSamsarRoundState(), profitBonus: 500, buyA: "20000", sellA: "25000" };
      const first = sanitizeState(old);
      const reopened = sanitizeState(JSON.parse(JSON.stringify(first)));
      const price = reopened.pretul.rounds[getPretulRoundKey(1)];
      const car = reopened.samsarGame.rounds[getSamsarRoundKey(1)];
      return [reopened.teams.teamA.money, reopened.teams.teamA.score, price.betTeamA, price.answerTeamA, car.profitBonus, car.buyA, car.sellA];
    });
    assert.deepEqual(migrated, [12500, 3, 1200, 179.99, 5000, "20000", "25000"]);
    await page.evaluate(() => {
      state = cloneDefaultState();
      state.showUi.completedGameIds = GAME_ORDER.filter(id => id !== "curse-de-cai");
      renderAll();
      saveState();
    });
    const race = page.locator('[data-show-select-game="curse-de-cai"]');
    await race.click();
    const beforeSkip = await balances();
    await page.fill("[data-round-limit]", "5");
    await page.click(".ready .primary-btn");
    assert.equal(await page.evaluate(() => state.showUi.activeScreen), "game-intro");
    assert.match(await page.locator("[data-plan-status]").innerText(),/Modificare nesalvată/);
    assert.equal(await page.locator("[data-round-limit]").evaluate(el=>el===document.activeElement),true);
    await page.click("[data-apply-round-plan]");
    await page.click('[data-show-action="skip-races"]');
    assert.equal(await page.evaluate(() => state.showUi.activeScreen), "end-screen");
    assert.deepEqual(await balances(), beforeSkip);
    await page.reload();
    assert.equal(await page.evaluate(() => state.finishedRounds["curse-de-cai"]), 0);
    await page.evaluate(() => setShowScreen("game-select"));
    assert.match(await race.innerText(), /Omis/);
    await race.click();
    assert.equal(await page.inputValue("[data-round-limit]"), "5");
    await page.click(".ready .primary-btn");
    assert.equal(await page.evaluate(() => state.progress.currentRound), 1);
    assert.equal(await page.evaluate(() => state.showUi.completedGameIds.includes("curse-de-cai")), false);
    assert.deepEqual(errors, []);
    console.log("OK explicit verdict, reload, undo and replay, stale tab, paid round recovery");
  } finally {
    await browser.close();
  }
})().catch(error => {
  console.error(error);
  process.exitCode = 1;
});
