const {chromium}=require("playwright");
const {pathToFileURL}=require("node:url");
const assert=require("node:assert/strict");
(async()=>{
  const browser=await chromium.launch();
  try {
    const p=await browser.newPage({viewport:{width:1366,height:768}});
    p.setDefaultTimeout(3000);
    const errors=[];
    p.on("pageerror",e=>errors.push(e.message));
    await p.addInitScript(()=>Object.defineProperty(navigator,"clipboard",{value:{writeText:async text=>window.testCase=text}}));
    await p.goto(pathToFileURL(__dirname+"/index.html").href);
    const next=()=>p.click("footer .primary-btn");
    await p.click("[data-show-select-game=cel-mai-bun-samsar]");
    await p.selectOption("[data-round-limit]","18");
    await p.click(".ready .primary-btn");
    for(let i=0;i<18;i++) {
      if(i===4) await p.setViewportSize({width:390,height:844});
      const c=await p.evaluate(i=>customers[i],i);
      assert.equal(await p.locator(".car-list li").count(),6);
      const brief=await p.innerText(".car-brief");
      assert(brief.includes(c.name) && c.extras.every(e=>!brief.includes(e)));
      await next();
      for(const k of ["A","B"]){
        await p.selectOption("[data-show-samsar-player-team"+k.toLowerCase()+"]",{index:1});
        await p.fill("[data-listing="+k+"]","https://example.com/"+i+k);
      }
      await next();
      await p.reload();
      await p.click("[data-copy-case]");
      const text=await p.evaluate(()=>window.testCase);
      for(const key of [c.name,...c.criteria,...c.extras,i+"A",i+"B","SUMA / NOTA"])assert(text.includes(key),key);
      assert(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth));
      await p.fill("[data-show-samsar-score-teama]","8,15");
      await p.fill("[data-show-samsar-score-teamb]",i%2?"8.15":"8.16");
      const before = await p.evaluate(() => [state.teams.teamA.money, state.teams.teamB.money]);
      if (i===0) {
        await next();
        assert.equal(await p.locator(".show-stage-result-headline").count(),0);
      }
      for (const [field, value] of Object.entries({buyA:"10 000",sellA:"12 000",buyB:"20000",sellB:i===2?"19000":"25000"})) {
        await p.fill(`[data-samsar-price="${field}"]`, value);
      }
      if (i===0) await p.reload();
      await next();
      assert.equal(await p.innerText(".car-judge .show-stage-result-headline"),i%2?"Egalitate":"Vulturii");
      const result = await p.evaluate(() => ({
        round: getOrCreateSamsarRoundState(),
        balances: [state.teams.teamA.money, state.teams.teamB.money],
      }));
      const bonus = i%2 || i===2 ? 0 : 5000;
      assert.equal(result.round.profitBonus, bonus);
      assert.deepEqual(result.balances, i%2 ? before : [
        before[0] - result.round.betTeamA,
        before[1] + bonus + result.round.betTeamB,
      ]);
      await next();
    }
    assert.deepEqual(errors,[]);
    console.log("OK 18 customer profiles, hidden extras, case copy, reload, decimals and ties");
  } finally {await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
