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
    const priceScores = await p.evaluate(() => {
      const client = customers[0];
      return [17000, 19500, 22000, 23100, 24200, 24200.01].map(price => samsarPriceFit(client,price));
    });
    assert.deepEqual(priceScores,[10,9.75,9.5,5.25,1,0]);
    const next=()=>p.click("footer .primary-btn");
    await p.click("[data-show-select-game=cel-mai-bun-samsar]");
    await p.fill("[data-round-limit]","18");
    await p.click("[data-apply-round-plan]");
    await p.click(".ready .primary-btn");
    for(let i=0;i<18;i++) {
      if(i===4) await p.setViewportSize({width:390,height:844});
      const c=await p.evaluate(i=>customers[i],i);
      const cap=Math.min(c.budget[2],c.budget[1]*110/100);
      const sellA=c.budget[1]+(i===8?cap-c.budget[1]+1:0);
      const sellB=cap+([6,8].includes(i)?1:0);
      const prices={buyA:String(sellA-2000),sellA:String(sellA),buyB:String(Math.max(1,sellB+(i===2?1000:-5000))),sellB:String(sellB)};
      assert.equal(await p.locator(".car-list li").count(),6);
      assert.deepEqual(await p.locator(".car-profile-criteria h4").allTextContents(),["De verificat","Preferințele clientului"]);
      const brief=await p.innerText(".car-brief");
      assert(brief.includes(c.name) && c.extras.every(e=>!brief.includes(e)));
      assert.equal(await p.locator(".car-profile-heading h2").innerText(),c.name);
      assert.equal(await p.locator(".car-usage dd").innerText(),c.trip);
      assert.equal(await p.locator(".car-profile-clue").count(),1);
      assert.equal(await p.locator(".car-budget dd").innerText(),await p.evaluate(i=>carBudget(customers[i]),i));
      assert.doesNotMatch(brief,/plafon acceptat|maxim absolut/i);
      await next();
      if(i===0 || i===4) {
        const profile = p.locator(".car-profile-review");
        assert.equal(await profile.getAttribute("open"),null);
        await profile.locator("summary").first().click();
        assert.equal(await profile.locator("h2").innerText(),c.name);
        assert(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth));
        await profile.locator("summary").first().click();
      }
      for(const k of ["A","B"]){
        await p.selectOption("[data-show-samsar-player-team"+k.toLowerCase()+"]",{index:1});
        await p.fill("[data-listing="+k+"]","https://example.com/"+i+k);
      }
      if(i!==0) {
        for (const [field, value] of Object.entries(prices)) {
          await p.fill(`[data-samsar-price="${field}"]`, value);
        }
      }
      await next();
      await p.reload();
      if(i===0) {
        await p.click("[data-copy-case]");
        assert.match(await p.locator("[data-jury-feedback]").innerText(),/Completează/);
        for (const [field, value] of Object.entries(prices)) {
          await p.fill(`[data-samsar-price="${field}"]`, value);
        }
      }
      await p.click("[data-copy-case]");
      const text=await p.evaluate(()=>window.testCase);
      for(const key of [c.name,...c.criteria,...c.preferences,...c.extras,i+"A",i+"B","vanzare_eur",String(sellB),"nota_pret","verdict_pret","gameshow-samsar-v4","examinează fotografiile","specificațiile pentru versiunea","dovadă pentru vehiculul concret","[De verificat]","[Preferință]","[Surpriză]","comparatii"]) {
        assert(text.includes(key),key);
      }
      assert.doesNotMatch(text,/plafon efectiv|maxim absolut/i);
      assert(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth));
      const before = await p.evaluate(() => [state.teams.teamA.money, state.teams.teamB.money]);
      if(i===0 || i===4 || i===6) {
        const draft=p.locator("[data-jury-json]");
        const read=()=>p.click("[data-read-jury]");
        const sample=await p.evaluate(() => {
          const round=getOrCreateSamsarRoundState();
          const make = confirmed => Array.from({length:7}, (_, i) => ({
            nota: i < confirmed ? 1 : 0,
            motiv: "Datele din ofertă au fost analizate.",
          }));
          return {schema:SAMSAR_JURY_VERSION,caz:round.juryCaseId,status:"evaluat",A:make(2),B:make(7),rezumat:"Cerințele celor două oferte au fost verificate."};
        });
        if(i!==4) sample.comparatii=Array.from({length:7},(_,j)=>"Explicația comparativă pentru criteriul "+(j+1)+".");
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
          const invalidPoints={...sample,B:[{...sample.B[0],nota:2},...sample.B.slice(1)]};
          await draft.fill(JSON.stringify(invalidPoints));
          await read();
          assert.match(await p.locator("[data-jury-feedback]").innerText(),/șapte note de 0 sau 1/);
          assert.equal(await p.inputValue("[data-show-samsar-score-teama]"),"");
        }
        await draft.fill("```json\n"+JSON.stringify(sample)+"\n```");
        await p.reload();
        await read();
        await p.locator("[data-jury-preview]").waitFor();
        const breakdown=p.locator(".car-jury-breakdown");
        const recap=p.locator(".car-jury-recap");
        assert.equal(await recap.locator("p").isVisible(),false);

        const rows=breakdown.locator(".car-jury-criterion");
        assert.equal(await rows.count(),7);
        assert.match(await rows.first().locator("summary").innerText(),/Lupii · 1 punct/);
        assert.equal(await rows.first().locator(".car-jury-reasons").isVisible(),false);
        await rows.first().locator("summary").click();
        assert.match(await rows.first().locator(".car-jury-reasons").innerText(),i===4?/Datele din ofertă au fost analizate/:/Explicația comparativă pentru criteriul 1/);
        assert.equal(await rows.nth(1).locator(".car-jury-reasons").isVisible(),false);
        await rows.first().locator("summary").click();
        assert.equal(await rows.first().locator(".car-jury-reasons").isVisible(),false);

        if(i===6) {
          assert.match(await p.locator('[data-samsar-offer="B"]').innerText(),/Refuzat/);
          assert.match(await p.locator("[data-jury-preview]").innerText(),/Lupii \+\$2,000/);
        }
        assert.deepEqual(await p.evaluate(()=>[state.teams.teamA.money,state.teams.teamB.money]),before);
        if(i===0) {
          await p.reload();
          await p.locator("[data-jury-preview]").waitFor();
          assert.equal(await p.inputValue("[data-show-samsar-score-teamb]"),"7");

          await rows.first().locator("summary").click();
          assert.match(await rows.first().locator(".car-jury-reasons").innerText(),/Explicația comparativă pentru criteriul 1/);
          await p.fill("[data-samsar-price=sellB]",String(sellB+100));
          assert.equal(await p.locator("[data-jury-preview]").count(),0);
          assert.equal(await p.inputValue("[data-show-samsar-score-teamb]"),"");
          await read();
          assert.match(await p.locator("[data-jury-feedback]").innerText(),/nu corespunde/);
          assert.deepEqual(await p.evaluate(()=>[state.teams.teamA.money,state.teams.teamB.money]),before);
          await p.fill("[data-samsar-price=sellB]",String(sellB));
          await p.click("[data-copy-case]");
          sample.caz=await p.evaluate(()=>getOrCreateSamsarRoundState().juryCaseId);
          await draft.fill(JSON.stringify(sample));
          await read();
          await p.locator("[data-jury-preview]").waitFor();
        }
      } else {
        if(i===1) {
          await p.fill("[data-jury-json]","JSON incomplet");
          await p.click("[data-read-jury]");
          assert.match(await p.locator("[data-jury-feedback]").innerText(),/JSON valid/);
        }
        await p.fill("[data-show-samsar-score-teama]","2");
        await p.fill("[data-show-samsar-score-teamb]",i%2?"2":"3");
        if(i===1) {
          await p.reload();
          assert.equal(await p.inputValue("[data-show-samsar-score-teama]"),"2");
          assert.equal(await p.inputValue("[data-show-samsar-score-teamb]"),"2");
          assert.deepEqual(await p.evaluate(()=>[state.teams.teamA.money,state.teams.teamB.money]),before);
        }
      }
      await next();
      const expectedWinner=i===8?"Ambele oferte refuzate":i===6?"Lupii":i%2?"Egalitate":"Vulturii";
      assert.equal(await p.innerText(".car-judge .show-stage-result-headline"),expectedWinner);
      assert.equal(await p.locator(".car-judge .show-stage-score-input").count(),0);
      assert.match(await p.innerText('[data-samsar-offer="A"]'),i===8?/Refuzat/:/Interesat/);
      assert.match(await p.innerText('[data-samsar-offer="B"]'),[6,8].includes(i)?/Refuzat/:/Interesat/);
      if(i===6) {
        await p.reload();
        assert.match(await p.innerText('[data-samsar-offer="B"]'),/Refuzat/);
        assert.equal(await p.innerText(".car-judge .show-stage-result-headline"),"Lupii");
      }
      const result = await p.evaluate(() => ({
        round: getOrCreateSamsarRoundState(),
        balances: [state.teams.teamA.money, state.teams.teamB.money],
      }));
      const bonus = i%2 || i===2 || i===8 ? 0 : i===6 ? 2000 : Math.min(sellB-1,5000);
      assert.equal(result.round.profitBonus, bonus);
      assert.deepEqual(result.balances, [
        before[0] + (i===6 ? bonus : 0),
        before[1] + (i===6 ? 0 : bonus),
      ]);
      if(i===0) {
        p.once("dialog", dialog => dialog.accept());
        await p.getByRole("button",{name:"Corectează punctajul"}).click();
        assert.deepEqual(await p.evaluate(()=>[state.teams.teamA.money,state.teams.teamB.money]),before);
        await p.getByRole("button",{name:"Modifică manual"}).click();
        assert.equal(await p.evaluate(()=>document.activeElement.id),"showSamsarManualA");
        await p.fill("#showSamsarManualB","0");
        assert.equal(await p.locator("[data-jury-preview]").count(),0);
        await next();
        assert.equal(await p.innerText(".car-judge .show-stage-result-headline"),"Lupii");
        assert.deepEqual(await p.evaluate(()=>[state.teams.teamA.money,state.teams.teamB.money]),[before[0]+2000,before[1]]);
      }
      await next();
    }
    assert.deepEqual(errors,[]);
    console.log("OK 18 customer profiles, JSON copy and validation, reload, profit, loss and ties");
  } finally {await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
