const {chromium}=require("playwright");
const {pathToFileURL}=require("node:url");
const assert=require("node:assert/strict");
(async()=>{
  const browser=await chromium.launch();
  const url=pathToFileURL(__dirname+"/index.html").href;
  const errors=[];
  try {
    async function check(id,test,prepare){
      const p=await browser.newPage({viewport:{width:1366,height:768}});
      p.setDefaultTimeout(3000);
      p.on("pageerror",e=>errors.push(e.message));
      await p.route(/^https?:/,route=>route.abort());
      await p.goto(url);
      const click=s=>p.locator(s).first().click();
      const next=()=>click("footer .primary-btn");
      const cash=()=>p.evaluate(()=>[state.teams.teamA.money,state.teams.teamB.money]);
      await click("[data-show-select-game="+id+"]");
      if(prepare)await prepare(p,click);
      await click(".ready .primary-btn");
      await test(p,click,next,cash);
      const before=await cash();
      await p.reload();
      assert.deepEqual(await cash(),before);
      assert.deepEqual(errors,[]);
      console.log(id,before);
      await p.close();
    }
    await check("trivia",async(p,click,next,cash)=>{
      await p.evaluate(()=>{state.teams.teamA.money=200;renderAll()});
      await click("[data-show-trivia-topic]");
      const bet=p.locator("[data-show-trivia-bet]");
      assert.equal(await bet.inputValue(),"");
      assert.equal(await bet.getAttribute("placeholder"),"Miză");
      await next();
      const key=await p.evaluate(()=>getTriviaCorrectOptionIndex(state.trivia.categories[0]));
      await click('[data-show-trivia-option="'+key+'"]');await next();
      assert.deepEqual(await cash(),[700,10000]);
    });
    await check("shot-fake",async(p,click,next,cash)=>{
      assert.equal(await p.locator('[data-show-participant-toggle][data-team="teamA"]').count(),4);
      await click('[data-show-participant-toggle][data-team="teamA"]');await p.reload();
      await click(".shot-extras summary");
      assert.equal(await p.inputValue("[data-show-shot-sidebet-amount]"),"");
      await p.fill("[data-show-shot-sidebet-amount]","300");
      await next();await next();
      await click("[data-show-manual-winner=teamB]");
      await p.selectOption("[data-show-shot-sidebet-winner]","teamA");await next();
      assert.deepEqual(await cash(),[10300,13700]);
      assert.equal(await p.locator("[data-shot-guess]").count(),0);
    },async(p,click)=>{
      await click(".lineup summary");
      await click('[data-player-id="teamA-p1"][data-target-lane="out"]');
    });
    await check("beer-pong",async(p,click,next,cash)=>{
      await p.fill("[data-show-manual-bet-teama]","2000");
      await next();await next();await click("[data-show-manual-winner=teamB]");await next();
      assert.deepEqual(await cash(),[8000,12000]);
      await p.reload();
      assert((await p.innerText(".show-stage-result-card")).includes("-$2,000"));
    });
    await check("film-joc-franciza-fun-fact",async(p,click,next,cash)=>{
      await click("[data-show-film-topic]");await next();
      assert.equal(await p.locator("#showFilmBetFlow").count(),0);
      await next();
      assert.equal(await p.locator("[data-show-film-outcome]").count(),0);
      assert(await p.isDisabled("footer .primary-btn"));
      for(const key of ["character","franchise","funFact"]){
        if(key==="funFact") {
          await click('[data-cinema-bonus="blind"]');
          await p.reload();
          assert.equal(await p.locator("[data-cinema-bonus]").count(),0);
        }
        const show='[data-show-film-reveal="'+key+'"]';
        const mark='[data-show-film-outcome="'+key+':wrong"]';
        assert.equal(await p.locator(mark).count(),0);
        await click(show);
        await click(mark);
        if(key==="character"){
          await click(show);
          assert.equal(await p.locator(mark).count(),0);
          await p.reload();
          await click(show);
          assert.equal(await p.getAttribute(mark,"aria-pressed"),"true");
          assert(await p.isDisabled("footer .primary-btn"));
        }
      }
      assert.deepEqual(await cash(),[10000,10000]);
      await next();await p.reload();
      assert.deepEqual(await cash(),[10000,10000]);
      assert.match(await p.innerText(".show-stage-result-card"),/Corecte · 0\/3/);
    });
    await check("curse-de-cai",async(p,click,next,cash)=>{
      await next();
      const bet=p.locator("[data-show-curse-bet]").first();
      assert.equal(await bet.inputValue(),"");
      assert.equal(await bet.getAttribute("placeholder"),"Miză");
      await bet.pressSequentially("1000");
      assert.equal(await bet.inputValue(),"1000");
      await bet.press("Tab");
      await p.reload();
      assert.equal(await bet.inputValue(),"1000");
      await bet.fill("");
      await bet.press("Tab");
      await p.reload();
      assert.equal(await bet.inputValue(),"");
      await bet.pressSequentially("1000");
      await next();await click("[data-show-action=curse-reset]");
      assert.equal(await bet.inputValue(),"");
      await bet.pressSequentially("1000");await next();
      await next();await p.waitForFunction(()=>getOrCreateCurseRoundState().cardHistory.length>0);
      await p.reload();
      assert(await p.evaluate(()=>getOrCreateCurseRoundState().cardHistory.length>0));
      await next();await p.waitForSelector(".champion",{timeout:65000});
      const won=await p.evaluate(()=>getOrCreateCurseRoundState().winnerHorseId===state.curseRace.horses[0].id);
      await next();await next();
      assert.deepEqual(await cash(),[won?13000:9000,10000]);
    });
  }finally{await browser.close()}
})().catch(err=>{console.error(err);process.exitCode=1});
