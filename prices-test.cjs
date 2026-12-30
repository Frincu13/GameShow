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
      const opponent=i%2?"teamA":"teamB";
      const chooser=i%2?"teamB":"teamA";
      const chooserName=await p.evaluate(key=>state.teams[key].name,chooser);
      const opponentName=await p.evaluate(key=>state.teams[key].name,opponent);
      const chooserAnswer=chooser==="teamA"?"answerTeamA":"answerTeamB";
      const opponentAnswer=opponent==="teamA"?"answerTeamA":"answerTeamB";
      assert.equal((await round()).chooserTeamKey,chooser);
      assert.equal(await p.locator("[data-show-pretul-item]:enabled").count(),12-i%12);
      if(!i) await p.click('[data-show-pretul-item="7"]');
      await next();
      assert(await p.isDisabled("footer .primary-btn"));
      assert.equal(await p.locator(".shopping,.source").count(),0);
      assert.equal(await p.locator(".price-pair h3").first().innerText(),chooserName);
      assert.equal(await p.locator(".price-pair h3").last().innerText(),opponentName);
      const active=await p.evaluate(({chooser,opponent})=>({
        chooser:getActiveParticipantsForTeam(chooser).map(p=>p.id),
        opponent:getActiveParticipantsForTeam(opponent).map(p=>p.id),
      }),{chooser,opponent});
      assert.deepEqual(await p.locator("[data-price-speaker]").evaluateAll(nodes=>nodes.map(el=>el.dataset.priceSpeaker)),active.chooser);
      await p.locator("[data-price-speaker]").last().click();
      assert.equal(await p.locator('[data-price-speaker][aria-pressed=true]').count(),1);
      await next();
      assert.equal(await p.locator(".shopping a").count(),0);
      assert.equal(await p.locator(".price-entry h3").innerText(),(await round()).speakerName);
      assert.match(await p.locator(".price-entry .kicker").innerText(),/01 · Fără ajutor/);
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
        assert.equal(first.answerTeamA,1250.50);
        assert.equal(first.answerTeamB,0);
        await p.click('[data-show-action="pretul-fix-first"]');
        assert.equal((await round()).firstLocked,false);
        assert.equal(await p.inputValue("[data-price-entry]"),"1250.5");
      }
      await guess((actual-.01).toFixed(2).replace(".",","));
      if(i<2 || i===23 || i===24) await p.reload();
      const first=await round();
      assert(first.firstLocked);
      assert.equal(first[chooserAnswer],Number((actual-.01).toFixed(2)));
      assert.equal(first[opponentAnswer],0);
      assert.equal(await p.locator(".price-entry h3").innerText(),opponentName);
      assert.match(await p.locator(".price-entry .kicker").innerText(),/02 · Consultați-vă/);
      assert.match(await p.locator(".price-entry").innerText(),/Prima estimare/);
      assert.equal(await p.inputValue("[data-price-entry]"),"");
      const second=[.01,.02,0][i%3];
      await guess((actual+second).toFixed(2));
      const result=await round();
      assert(result.payoutApplied);
      assert.equal(result[opponentAnswer],Number((actual+second).toFixed(2)));
      assert.deepEqual(result[chooser==="teamA"?"participantsTeamA":"participantsTeamB"],[result.speakerId]);
      assert.deepEqual(result[opponent==="teamA"?"participantsTeamA":"participantsTeamB"],active.opponent);
      const winner=await p.innerText(".show-stage-result-headline");
      const expected=await p.evaluate(k=>k?state.teams[k].name:"Egalitate",second===.01?null:second===0?opponent:chooser);
      assert.equal(winner,expected);
      assert.equal(await p.locator(".price-scale-row").count(),3);
      const closest=p.locator(".price-scale-row.is-closest");
      assert.equal(await closest.count(),second===.01?0:1);
      if(second!==.01) assert.equal(await closest.locator(".price-reading span").textContent(),expected);
      const positions=await p.locator(".price-track").evaluateAll(tracks=>
        tracks.map(track=>parseFloat(track.style.getPropertyValue("--point")))
      );
      if(second===0) assert.equal(positions[i%2?1:2],positions[0]);
      assert.equal(await p.locator(".price-payout").getAttribute("open"),null);
      if(i===1) {
        await p.fill("[data-round-limit]","9");
        await next();
        assert.match(await p.locator("[data-plan-status]").innerText(),/Modificare nesalvată/);
        assert.equal(await p.evaluate(()=>getLiveRoundStep()),"auto-winner");
        await p.fill("[data-round-limit]","10");
        await p.press("[data-round-limit]","Enter");
        assert.equal(await p.evaluate(()=>getGameRoundLimit(PRICE_GAME)),12);
      }
      assert.equal(await p.getAttribute(".source","href"),item.productUrl);
      seen.add(item.productUrl);
      if(i===11){
        await p.fill("[data-round-limit]","24");
        await p.click("[data-apply-round-plan]");
        await p.reload();
        assert.equal(await p.inputValue("[data-round-limit]"),"24");
      }
      assert(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth));
      await next();
    }
    assert.equal(seen.size,36);
    await p.close();
    const saved=await browser.newPage();
    saved.on("pageerror",e=>errors.push(e.message));
    await saved.goto(pathToFileURL(__dirname+"/index.html").href);
    await saved.click('[data-show-select-game="pretul-corect"]');
    await saved.click(".ready .primary-btn");
    await saved.click("footer .primary-btn");
    await saved.locator("[data-price-speaker]").last().click();
    await saved.click("footer .primary-btn");
    await saved.fill("[data-price-entry]","130");
    await saved.click("footer .primary-btn");
    const legacySpeaker=await saved.evaluate(()=>{
      const round=getOrCreatePretulRoundState();
      const speaker=getActiveParticipantsForTeam("teamB").at(-1);
      delete round.chooserGuessesSolo;
      round.soloGuessesFirst=false;
      round.speakerId=speaker.id;
      round.speakerName=speaker.displayName;
      round.answerTeamA=130;
      saveState("Test rundă salvată înainte de actualizare.");
      return round.speakerName;
    });
    await saved.reload();
    assert.equal(await saved.locator(".price-entry h3").innerText(),legacySpeaker);
    await saved.click('[data-show-action="pretul-fix-first"]');
    assert.equal(await saved.locator(".price-entry h3").innerText(),"Lupii");
    assert.equal(await saved.inputValue("[data-price-entry]"),"130");
    await saved.click("[data-pause]");
    await saved.click('[data-show-screen-target="roster-management"]');
    const settledNotice = await saved.evaluate(()=>state.progress.lastResultSummary);
    const nameField=saved.locator('[data-show-team-name][data-team="teamA"]');
    await nameField.fill("Lupii de munte");
    await nameField.press("Enter");
    assert.equal(await saved.evaluate(()=>state.teams.teamA.name),"Lupii de munte");
    assert.equal(await saved.evaluate(()=>state.progress.lastResultSummary),settledNotice);
    await saved.reload();
    assert.equal(await nameField.inputValue(),"Lupii de munte");
    assert.deepEqual(errors,[]);
    console.log("OK 36 rounds, alternating teams, draws, reload, currencies, sources");
  } finally {await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
