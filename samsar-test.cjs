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
      if(i!==0) {
        for (const [field, value] of Object.entries({buyA:"10 000",sellA:"12 000",buyB:"20000",sellB:i===2?"19000":"25000"})) {
          await p.fill(`[data-samsar-price="${field}"]`, value);
        }
      }
      await next();
      await p.reload();
      if(i===0) {
        await p.click("[data-copy-case]");
        assert.match(await p.locator("[data-jury-feedback]").innerText(),/Completează/);
        for (const [field, value] of Object.entries({buyA:"10.000",sellA:"12000",buyB:"20000",sellB:"25.000"})) {
          await p.fill(`[data-samsar-price="${field}"]`, value);
        }
      }
      await p.click("[data-copy-case]");
      const text=await p.evaluate(()=>window.testCase);
      for(const key of [c.name,...c.criteria,...c.extras,i+"A",i+"B","vanzare_eur","25000","gameshow-samsar-v1"]) {
        if(i!==2 || key!=="25000")assert(text.includes(key),key);
      }
      assert(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth));
      const before = await p.evaluate(() => [state.teams.teamA.money, state.teams.teamB.money]);
      if(i===0 || i===4) {
        const draft=p.locator("[data-jury-json]");
        const read=()=>p.click("[data-read-jury]");
        const sample=await p.evaluate(() => {
          const round=getOrCreateSamsarRoundState();
          const client=customers[getSamsarRoundNumber()-1];
          const make=(key,value)=>Array.from({length:9},(_,j)=>({
            nota:j===0?samsarPriceFit(client,samsarPrice(round["sell"+key])):value,
            motiv:"Datele din ofertă au fost analizate.",
          }));
          return {schema:SAMSAR_JURY_VERSION,caz:round.juryCaseId,status:"evaluat",A:make("A",5),B:make("B",9),rezumat:"Oferta B se potrivește mai bine."};
        });
        if(i===0) {
          await draft.fill("nu este json");
          await read();
          assert.match(await p.locator("[data-jury-feedback]").innerText(),/JSON valid/);
          const missing = ["A: "+ "Trimite detaliile ofertei A. ".repeat(35), "Trimite capturile ofertei B."];
          await draft.fill(JSON.stringify({...sample,status:"date_lipsa",lipsuri:missing}));
          await read();
          assert.equal(await p.locator("[data-jury-feedback] li").count(),2);
          assert.match(await p.locator("[data-jury-feedback]").innerText(),/capturile ofertei B/);
          await draft.fill(JSON.stringify({...sample,caz:"runda-veche"}));
          await read();
          assert.match(await p.locator("[data-jury-feedback]").innerText(),/nu corespunde/);
          const wrongPrice={...sample,B:[{...sample.B[0],nota:10},...sample.B.slice(1)]};
          await draft.fill(JSON.stringify(wrongPrice));
          await read();
          assert.match(await p.locator("[data-jury-feedback]").innerText(),/bugetul clientului/);
          assert.equal(await p.inputValue("[data-show-samsar-score-teama]"),"");
        }
        await draft.fill("```json\n"+JSON.stringify(sample)+"\n```");
        await p.reload();
        await read();
        await p.locator("[data-jury-preview]").waitFor();
        assert.deepEqual(await p.evaluate(()=>[state.teams.teamA.money,state.teams.teamB.money]),before);
        if(i===0) {
          await p.reload();
          await p.locator("[data-jury-preview]").waitFor();
          assert.equal(await p.inputValue("[data-show-samsar-score-teamb]"),"8");
          await p.fill("[data-samsar-price=sellB]","25.100");
          assert.equal(await p.locator("[data-jury-preview]").count(),0);
          assert.equal(await p.inputValue("[data-show-samsar-score-teamb]"),"");
          await read();
          assert.match(await p.locator("[data-jury-feedback]").innerText(),/nu corespunde/);
          assert.deepEqual(await p.evaluate(()=>[state.teams.teamA.money,state.teams.teamB.money]),before);
          await p.fill("[data-samsar-price=sellB]","25.000");
          await p.click("[data-copy-case]");
          sample.caz=await p.evaluate(()=>getOrCreateSamsarRoundState().juryCaseId);
          await draft.fill(JSON.stringify(sample));
          await read();
          await p.locator("[data-jury-preview]").waitFor();
        }
      } else {
        await p.fill("[data-show-samsar-score-teama]","8,15");
        await p.fill("[data-show-samsar-score-teamb]",i%2?"8.15":"8.16");
      }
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
    console.log("OK 18 customer profiles, JSON copy and validation, reload, profit, loss and ties");
  } finally {await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
