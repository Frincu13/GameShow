const {chromium}=require("playwright");
const {pathToFileURL}=require("node:url");
const assert=require("node:assert/strict");
(async()=>{
  const browser=await chromium.launch();
  try{
    const p=await browser.newPage({viewport:{width:1366,height:768},deviceScaleFactor:0.6});
    const errors=[];
    p.on("pageerror",e=>errors.push(e.message));
    p.setDefaultTimeout(4000);
    await p.goto(pathToFileURL(__dirname+"/index.html").href);
    const limit=p.locator("[data-cinema-limit]");
    const next=p.locator("footer .primary-btn");
    const budget=()=>p.evaluate(()=>[state.teams.teamA.money,state.teams.teamB.money]);
    const snap=async name=>{
      if(process.env.CINEMA_PREVIEW)await p.screenshot({path:"../cinema-"+name+".jpg"});
    };
    await p.click('[data-show-select-game="film-joc-franciza-fun-fact"]');
    assert.equal(await limit.inputValue(),"12");
    await limit.selectOption("2");
    await snap("intro");
    await p.click(".ready .primary-btn");
    await snap("grid");
    const seen=new Set();
    for(let i=1;i<=36;i++){
      if(i===2) await p.setViewportSize({width:390,height:844});
      if(i===4) await p.setViewportSize({width:1366,height:768});
      const card=await p.evaluate(async i=>{
        const q=s=>document.querySelector(s);
        const choose=s=>{
          const button=q(s);
          if(!button||button.disabled)throw Error(i+" "+s+" "+getLiveRoundStep());
          button.click();
        };
        const advance=()=>choose("footer .primary-btn");
        if(i===1 && q("[data-show-film-topic]:enabled")?.dataset.showFilmTopic!=="film-item-16")throw Error("Jack Sparrow must open");
        if(i===2)choose('.cinema-tabs button:nth-child(2)');
        choose("[data-show-film-topic]:enabled");
        const round=getOrCreateFilmRoundState();
        if(round.teamKey!==(i%2?"teamA":"teamB"))throw Error("turn "+i);
        advance(); advance();
        const picture=q(".cinema-round img");
        const number=round.selectedItemId.replace("film-item-","").padStart(2,"0");
        if(!picture?.getAttribute("src").endsWith("/"+number+".jpg"))throw Error("Wrong picture for card "+number);
        await picture.decode();
        if(!q(".cinema-round figcaption")?.innerText)throw Error("Missing clue "+number);
        for(const key of FILM_COMPONENT_KEYS){
          if(key==="funFact"){
            if(document.documentElement.scrollWidth>innerWidth)throw Error("Bonus choices overflow "+i);
            const question=cinemaItem(state.filmGame.items.find(item=>item.id===round.selectedItemId)).imageSearchHint;
            if(q(".cinema-answers").innerText.includes(question))throw Error("Question visible before choice");
            const blind=q('[data-cinema-bonus="blind"]');
            if(blind.disabled!==(i>2))throw Error("Blind bonus availability "+i);
            if(i===3) {
              blind.disabled=false; // A stale control still cannot claim another attempt.
              blind.click();
              if(getOrCreateFilmRoundState().funFactMode)throw Error("Second blind attempt accepted");
            }
            choose('[data-cinema-bonus="'+(i<=2?"blind":"question")+'"]');
            if(q(".cinema-answers").innerText.includes(question)!==(i>2))throw Error("Question visibility after choice "+i);
          }
          const reveal='[data-show-film-reveal="'+key+'"]';
          q(reveal).focus();
          choose(reveal);
          if(!document.activeElement.matches(reveal))throw Error("Lost keyboard focus "+key);
          choose('[data-show-film-outcome="'+key+':'+(i===1&&key==="funFact"?"wrong":"correct")+'"]');
        }
        if(!q(".cinema-round a")?.href.startsWith("https://"))throw Error("Missing bonus source "+i);
        advance();
        return round.selectedItemId;
      },i);
      assert(!seen.has(card),card);
      seen.add(card);
      if(i===1) assert.deepEqual(await budget(),[12000,10000]);
      if(i===2) assert.deepEqual(await budget(),[12000,22000]);
      if(i===3) assert.deepEqual(await budget(),[15000,22000]);
      if(i===4) assert.deepEqual(await budget(),[15000,25000]);
      if(i===2){
        assert.equal(await next.getAttribute("data-show-action"),"finish-game-return");
        await snap("end");
        const before=await budget();
        await limit.selectOption("5");
        await p.reload();
        assert.equal(await limit.inputValue(),"5");
        assert.deepEqual(await budget(),before);
        await limit.selectOption("2");
        assert.equal(await next.getAttribute("data-show-action"),"finish-game-return");
        await next.click();
        await p.click('[data-show-select-game="film-joc-franciza-fun-fact"]');
        assert.equal(await limit.inputValue(),"4");
        assert.deepEqual(await budget(),before);
        await limit.selectOption("36");
        await p.click(".ready .primary-btn");
        assert.equal(await p.evaluate(()=>state.progress.currentRound),3);
        continue;
      }
      if(i===15)await p.reload();
      if(i===36)assert.equal(await limit.count(),0);
      await p.evaluate(()=>document.querySelector("footer .primary-btn").click());
    }
    assert(await p.evaluate(()=>state.showUi.completedGameIds.includes(CINEMA_ID)));
    assert.deepEqual(errors,[]);
    console.log("OK",seen.size,"distinct rounds, extension, reload, scoring and finish");
  }finally{await browser.close()}
})();
