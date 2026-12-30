const {chromium}=require("playwright");
const {pathToFileURL}=require("node:url");
const assert=require("node:assert/strict");
(async()=>{
  const browser=await chromium.launch();
  try{
    const page=await browser.newPage({viewport:{width:1280,height:720},reducedMotion:"reduce"});
    const errors=[];
    page.setDefaultTimeout(4000);
    page.on("pageerror",e=>errors.push(e.message));
    await page.goto(pathToFileURL(__dirname+"/index.html").href);
    const updatedSave = await page.evaluate(() => {
      const saved = structuredClone(state);
      saved.trivia.variant = 2;
      saved.trivia.categories = makeTriviaBoard(2);
      saved.trivia.categories[0].question = "Întrebare veche deja jucată";
      saved.trivia.categories[5].question = "Întrebare veche încă nejucată";
      saved.trivia.rounds = {
        [getTriviaRoundKey(1)]: {resultChecked:true, resultCategoryId:"0", usedCategoryIds:["0"]},
      };
      return sanitizeState(saved).trivia.categories;
    });
    assert.equal(updatedSave[0].question,"Întrebare veche deja jucată");
    assert.match(updatedSave[5].question,/față a Lunii/);
    const all=new Set();
    for(let id=1;id<=3;id++){
      await page.locator('[data-show-select-game=trivia]').click({timeout:2000});
      await page.locator('[data-trivia-variant="'+id+'"]').click({timeout:2000});
      await page.locator('.ready .primary-btn').click({timeout:2000});
      await page.reload();
      const result=await page.evaluate(id=>{
        const pick=s=>document.querySelector(s).click();
        const q="[data-show-trivia-topic]";
        const grid=Array.from(document.querySelectorAll(q),b=>b.getBoundingClientRect());
        const counts={teamA:0,teamB:0};
        const played=[];
        for(let i=0;i<20;i++){
          const tiles=document.querySelectorAll(q);
          const choices=document.querySelectorAll(q+":enabled");
          if(tiles.length!==20||choices.length!==20-i)throw Error(id+" "+i+" "+choices.length);
          counts[getCurrentTriviaTeam()]++;
          choices[(i*7+3)%choices.length].click();
          pick("footer .primary-btn");
          played.push(document.querySelector(".show-trivia-question").textContent);
          pick(".show-trivia-answer-btn");
          pick("footer .primary-btn");
          pick("footer .primary-btn");
        }
        return [state.trivia.variant,counts,played,new Set(grid.map(r=>r.x)).size,new Set(grid.map(r=>r.y)).size,Math.max(...grid.map(r=>r.bottom))<=innerHeight];
      },id);
      console.log(id,result[1],result.slice(3));
      assert.equal(result[0],id);
      assert.deepEqual(result[1],{teamA:10,teamB:10});
      assert.deepEqual(result.slice(3),[5,4,true]);
      result[2].forEach(q=>all.add(q));
    }
    assert.equal(all.size,60);
    for(let id=1;id<=3;id++){
      await page.reload();
      await page.click("[data-show-select-game=trivia]");
      await page.click('[data-trivia-variant="'+id+'"]');
      assert.equal(await page.inputValue("[data-round-limit]"),"2");
      await page.fill("[data-round-limit]","10");
      await page.click("[data-apply-round-plan]");
      await page.click(".ready .primary-btn");
      await page.reload();
      const extra=await page.evaluate(()=>{
        const played=[];
        const pick=s=>document.querySelector(s).click();
        for(let i=21;i<=30;i++){
          if(state.progress.currentRound!==i || getCurrentTriviaTeam()!==(i%2?"teamA":"teamB"))throw Error("turn "+i);
          const choices=document.querySelectorAll("[data-show-trivia-topic]:enabled");
          if(choices.length!==31-i)throw Error("reserve "+choices.length);
          choices[0].click();
          pick("footer .primary-btn");
          played.push(document.querySelector(".show-trivia-question").textContent);
          pick(".show-trivia-answer-btn");
          pick("footer .primary-btn");
          pick("footer .primary-btn");
        }
        return played;
      });
      extra.forEach(q=>all.add(q));
    }
    assert.equal(all.size,90);
    await page.reload();
    await page.click("[data-show-select-game=trivia]");
    await page.click('[data-trivia-variant="1"]');
    await page.click(".ready .primary-btn");
    assert.equal(await page.evaluate(()=>state.progress.currentRound),31);
    assert.equal(await page.locator("[data-show-trivia-topic]:enabled").count(),20);
    assert.deepEqual(errors,[]);
  }finally{await browser.close()}
})();
