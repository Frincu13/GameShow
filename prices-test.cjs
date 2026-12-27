const {chromium}=require("playwright");
const {pathToFileURL}=require("node:url");
const assert=require("node:assert/strict");
(async()=>{
  const browser=await chromium.launch();
  try {
    const p=await browser.newPage({viewport:{width:1366,height:768}});
    const errors=[];
    p.on("pageerror",e=>errors.push(e.message));
    p.setDefaultTimeout(3000);
    await p.route(/^https?:/,r=>r.abort());
    await p.goto(pathToFileURL(__dirname+"/index.html").href);
    const next=()=>p.click("footer .primary-btn");
    const round=()=>p.evaluate(()=>getOrCreatePretulRoundState());
    const guess=async v=>{await p.fill("[data-price-entry]",v);await next()};
    await p.click('[data-show-select-game="pretul-corect"]');
    await p.click(".ready .primary-btn");
    const seen=new Set();
    for(let i=0;i<36;i++){
      if(i===1) await p.setViewportSize({width:390,height:844});
      if(i===2) await p.setViewportSize({width:1280,height:720});
      const solo=i%2?"teamA":"teamB";
      assert.notEqual((await round()).chooserTeamKey,solo);
      assert.equal(await p.locator("[data-show-pretul-item]:enabled").count(),12-i%12);
      if(!i) await p.click('[data-show-pretul-item="7"]');
      await next();
      assert(await p.isDisabled("footer .primary-btn"));
      assert.equal(await p.locator(".shopping,.source").count(),0);
      await p.locator("[data-price-speaker]").last().click();
      assert.equal(await p.locator('[data-price-speaker][aria-pressed=true]').count(),1);
      await next();
      assert.equal(await p.locator(".shopping a").count(),0);
      const item=await p.evaluate(()=>state.pretul.items.find(x=>x.id===getOrCreatePretulRoundState().selectedItemId));
      assert((await p.innerText(".price-entry")).includes(i?"lei":"EUR"));
      const actual=item.actualPriceLei;
      if(!i){
        await guess("0");
        assert.equal((await round()).firstLocked,false);
        assert.match(await p.locator("#price-entry-error").innerText(),/mai mare decât zero/);
        await p.fill("[data-price-entry]","1.250,50");
        await p.reload();
        assert.equal(await p.inputValue("[data-price-entry]"),"1.250,50");
        await p.press("[data-price-entry]","Enter");
        const first = await round();
        assert.equal(first.answerTeamB,1250.50);
        await p.click('[data-show-action="pretul-fix-first"]');
        assert.equal((await round()).firstLocked,false);
        assert.equal(await p.inputValue("[data-price-entry]"),"1250.5");
      }
      await guess((actual-.01).toFixed(2).replace(".",","));
      if(i<2 || i===23 || i===24) await p.reload();
      assert((await round()).firstLocked);
      assert.equal(await p.inputValue("[data-price-entry]"),"");
      const second=[.01,.02,0][i%3];
      await guess((actual+second).toFixed(2));
      const result=await round();
      assert(result.payoutApplied);
      assert.deepEqual(result[solo==="teamA"?"participantsTeamA":"participantsTeamB"],[result.speakerId]);
      const winner=await p.innerText(".show-stage-result-headline");
      const expected=await p.evaluate(k=>k?state.teams[k].name:"Egalitate",second===.01?null:second===0?result.chooserTeamKey:solo);
      assert.equal(winner,expected);
      assert.equal(await p.getAttribute(".source","href"),item.productUrl);
      seen.add(item.productUrl);
      if(i===11){
        await p.selectOption("[data-round-limit]","36");
        await p.reload();
        assert.equal(await p.inputValue("[data-round-limit]"),"36");
      }
      assert(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth));
      await next();
    }
    assert.equal(seen.size,36);
    assert.deepEqual(errors,[]);
    console.log("OK 36 rounds, alternating teams, draws, reload, currencies, sources");
  } finally {await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
