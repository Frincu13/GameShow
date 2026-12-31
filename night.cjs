const { chromium, webkit } = require("playwright");
const { pathToFileURL } = require("node:url");
const assert = require("node:assert/strict");
(async () => {
  const engine = process.env.GAMESHOW_BROWSER === "webkit" ? webkit : chromium;
  const [width, height] = (process.env.GAMESHOW_VIEWPORT || "1366x768").split("x").map(Number);
  const browser = await engine.launch();
  try {
    const page = await browser.newPage({
      viewport: { width, height },
      reducedMotion: "reduce",
    });
    await page.addInitScript(() => {
      let seed = 20261227;
      Math.random = () => {
        seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0;
        return seed / 4294967296;
      };
    });
    const errors = [];
    page.on("pageerror", (e) => errors.push(e.message));
    await page.route(/^https?:/, (route) => route.abort());
    await page.goto(pathToFileURL(__dirname + "/index.html").href);
    assert.deepEqual(await page.locator(".cover").evaluateAll(nodes=>nodes.map(el=>el.dataset.showSelectGame)), ["trivia","guess-right-order","pretul-corect","shot-fake","curse-de-cai","cel-mai-bun-samsar","film-joc-franciza-fun-fact","beer-pong"]);
    const extended=Boolean(process.env.EXTENDED);
    const results = await page.evaluate(async extended => {
      const q = (selector) => document.querySelector(selector);
      const choose = (selector) => {
        const el = q(selector);
        if (!el) throw Error(selector + " " + getLiveRoundStep());
        el.click();
      };
      const set = (el, v) => {
        el.value = v;
        const form=el.closest("[data-cinema-plan],[data-round-plan]");
        if(form)form.requestSubmit();
        else el.dispatchEvent(new Event("change", { bubbles: true }));
      };
      const count = [];
      for (const game of GAME_ORDER) {
        choose('[data-show-select-game="' + game + '"]');
        const target=extended?({"guess-right-order":5,"curse-de-cai":4,"shot-fake":20}[game]||roundCapacity(game)+2):getGameRoundLimit(game);
        const selector=game===CINEMA_ID?"[data-cinema-limit]":"[data-round-limit]";
        if(extended)set(q(selector),1);
        choose(".ready .primary-btn");
        const seen = new Set(),
          sources = new Set();
        for (
          let n = 0;
          n < 300 && state.showUi.activeScreen === "live-round";
          n++
        ) {
          seen.add(state.progress.currentRound);
          if (document.documentElement.scrollWidth > innerWidth) {
            throw Error(game + " overflows at " + getLiveRoundStep() + " on " + innerWidth + "px");
          }
          const step = getLiveRoundStep();
          if (game === "trivia" && step === "topic-select") {
            if (!q("[data-show-trivia-topic]:enabled"))
              choose('[data-show-trivia-page="next"]');
            choose("[data-show-trivia-topic]:enabled");
            continue;
          }
          if (
            game === "film-joc-franciza-fun-fact" &&
            step === "topic-select"
          ) {
            choose("[data-show-film-topic]:enabled");
            if (step !== getLiveRoundStep()) continue;
          }
          if (q(".show-trivia-answer-btn")) choose(".show-trivia-answer-btn");
          if (q("[data-price-speaker]")) choose("[data-price-speaker]");
          if (q("[data-price-entry]")) {
            if (q(".shopping a")) throw Error("price spoiler");
            if (step === "product-reveal") await q(".shopping img").decode();
            set(q("[data-price-entry]"), step==="product-reveal"?125:225);
          }
          if (q(".price-result")) {
            const link = q(".price-result .source").href;
            if (!DEFAULT_PRETUL_ITEMS.some(item=>item.productUrl===link))
              throw Error(link);
            sources.add(link);
          }
          if (q(".cinema-round")) {
            for (const k of ["character", "franchise", "funFact"]) {
              if(k==="funFact" && q('[data-cinema-bonus="question"]')) choose('[data-cinema-bonus="question"]');
              choose('[data-show-film-reveal="' + k + '"]');
              choose('[data-show-film-outcome="' + k + ':correct"]');
            }
          }
          for (const suffix of ["a", "b"]) {
            const el = q("[data-show-samsar-player-team" + suffix + "]");
            if (el) set(el, el.options[1].value);
          }
          for (const field of document.querySelectorAll("[data-samsar-price]")) {
            field.value = field.dataset.samsarPrice.startsWith("buy") ? "8000" : "10000";
            field.dispatchEvent(new Event("input", { bubbles: true }));
          }
          if (q(".bottle-pad")) {
            choose('[data-bottle="5"]');
            choose('[data-bottle="5"]');
          }
          if (q('[data-show-manual-winner="draw"]'))
            choose('[data-show-manual-winner="draw"]');
          if (game === "shot-fake" && step === "live-round") {
            const roles = getShotFakeRoundRoles();
            const round = getOrCreateManualMatchRoundState(game, state.progress.currentRound);
            const expected = getShotFakeOpponentCount(round, roles.shooterTeamKey) - 1;
            if (!q(".challenge h2").textContent.includes(`1 cu vodcă · ${expected} cu apă`)) throw Error("Shot Fake pahare");
          }
          if (q("[data-shot-guess]")) {
            const roles = getShotFakeRoundRoles();
            const correct = state.progress.currentRound % 4 < 2;
            choose(`[data-shot-guess="${correct ? "correct" : "missed"}"]`);
            const round = getOrCreateManualMatchRoundState(game, state.progress.currentRound);
            if (round.winner !== (correct ? roles.detectorTeamKey : roles.shooterTeamKey)) throw Error("Shot Fake verdict");
          }
          for (const suffix of ["a", "b"]) {
            const score = q("[data-show-samsar-score-team" + suffix + "]:enabled");
            if (score) set(score, "3");
          }
          if (q("[data-show-curse-bet]")) {
            for (const key of ["teamA", "teamB"])
              set(q('[data-show-curse-bet][data-team="' + key + '"]'), 100);
          }
          if (!q("footer .primary-btn"))
            throw Error(
              game + " " + step + " " + state.progress.lastResultSummary,
            );
          if(extended && q(selector) && state.progress.currentRound===1){
            const before=JSON.stringify(state.teams);
            if(q(selector).disabled)throw Error(game+" disabled");
            set(q(selector),target-2);
            if(getGameRoundLimit(game)!==target-1 || before!==JSON.stringify(state.teams))throw Error(game+" extension");
            if(sanitizeState(JSON.parse(JSON.stringify(state))).roundLimits[game]!==target-1 && game!==CINEMA_ID)throw Error(game+" lost limit");
            if(!["trivia",CINEMA_ID,"beer-pong"].includes(game)){
              set(q(selector),0);
              choose("footer .primary-btn");
              const balance=[state.teams.teamA.money,state.teams.teamB.money].join();
              choose('[data-show-select-game="'+game+'"]');
              if(state.progress.currentRound!==2)throw Error("resume "+game);
              set(q(selector),target-2);
              choose(".ready .primary-btn");
              if(balance!==[state.teams.teamA.money,state.teams.teamB.money].join())throw Error("payout "+game);
              continue;
            }
          }
          if(extended && q(selector) && state.progress.currentRound===target-1){
            const before=JSON.stringify(state.teams);
            set(q(selector),1);
            if(getGameRoundLimit(game)!==target || before!==JSON.stringify(state.teams))throw Error(game+" second extension");
          }
          choose("footer .primary-btn");
          while (isCurseRaceRunning())
            await new Promise((r) => setTimeout(r, 200));
        }
        count.push([game, seen.size, sources.size]);
        if(seen.size!==target)throw Error(game+" "+seen.size+"/"+target+" "+getLiveRoundStep());
        if (!state.showUi.completedGameIds.includes(game))
          throw Error(
            JSON.stringify(count) +
              " " +
              state.showUi.activeScreen +
              " " +
              getLiveRoundStep() +
              " " +
              state.progress.lastResultSummary,
          );
      }
      return [count, state.showUi.activeScreen];
    },extended);
    console.log(results, errors);
    assert.deepEqual(errors, []);
    assert.equal(results[1], "end-screen");
    assert.equal(results[0][2][2], extended?36:12);
    assert.deepEqual(
      results[0].map((a) => a[1]),
      extended?[32,5,38,20,4,20,38,14]:[20, 3, 12, 6, 3, 6, 12, 3],
    );
  } finally {
    await browser.close();
  }
})();
