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
    const plan=async n=>{
      await limit.fill(String(n));
      await p.click("[data-cinema-apply-plan]");
    };
    const next=p.locator("footer .primary-btn");
    const budget=()=>p.evaluate(()=>[state.teams.teamA.money,state.teams.teamB.money]);
    const snap=async name=>{
      if(process.env.CINEMA_PREVIEW)await p.screenshot({path:"../cinema-"+name+".jpg"});
    };
    await p.click('[data-show-select-game="film-joc-franciza-fun-fact"]');
    assert.equal(await limit.inputValue(),"12");
    await plan(2);
    await snap("intro");
    await p.click(".ready .primary-btn");
    await snap("grid");
    const board = p.locator("[data-show-film-topic]");
    const ids = () => board.evaluateAll(cards => cards.map(card => card.dataset.showFilmTopic));
    assert.deepEqual(await ids(), ["film-item-16", "film-item-1"]);
    assert.equal(await p.locator("[data-cinema-kind]").count(), 0);
    await p.evaluate(()=>setFilmSelectedItem("film-item-36"));
    assert.equal(await p.locator('[data-show-film-topic][aria-pressed="true"]').getAttribute("data-show-film-topic"),"film-item-16");
    const seen=new Set();
    for(let i=1;i<=39;i++){
      if(i===37)seen.clear();
      if(i===2) {
        await p.setViewportSize({width:390,height:844});
        assert.deepEqual(await ids(), ["film-item-16", "film-item-1"]);
        assert(await board.first().isDisabled());
      }
      if(i===3) {
        const cards = await ids();
        assert.equal(cards.length,12);
        assert.equal(cards[2],"film-item-32");
        assert.equal(await p.locator("[data-show-film-topic]:enabled").count(),10);
        await p.reload();
        assert.deepEqual(await ids(),cards);
      }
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
        choose("[data-show-film-topic]:enabled");
        const round=getOrCreateFilmRoundState();
        if(round.teamKey!==(i%2?"teamA":"teamB"))throw Error("turn "+i);
        advance(); advance();
        const picture=q(".cinema-round img");
        const number=round.selectedItemId.replace("film-item-","").padStart(2,"0");
        if(["04","09","17","21","26"].includes(number)){
          if(picture || !q(".cinema-clue p:last-child")?.innerText)throw Error("Missing text clue for card "+number);
        }else{
          if(!picture?.getAttribute("src").endsWith("/"+number+".jpg"))throw Error("Wrong picture for card "+number);
          await picture.decode();
          if(!q(".cinema-round figcaption")?.innerText)throw Error("Missing clue "+number);
        }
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
        await limit.fill("3");
        await next.click();
        assert.equal(await p.evaluate(()=>getLiveRoundStep()),"breakdown-result");
        assert.match(await p.locator("[data-plan-status]").innerText(),/Modificare nesalvată/);
        await plan(3);
        await p.reload();
        assert.equal(await limit.inputValue(),"3");
        assert.deepEqual(await budget(),before);
        await plan(0);
        assert.equal(await next.getAttribute("data-show-action"),"finish-game-return");
        await next.click();
        await p.click('[data-show-select-game="film-joc-franciza-fun-fact"]');
        assert.equal(await limit.inputValue(),"2");
        assert.deepEqual(await budget(),before);
        await plan(10);
        await p.click(".ready .primary-btn");
        assert.equal(await p.evaluate(()=>state.progress.currentRound),3);
        continue;
      }
      if(i===15)await p.reload();
      if([12,14,36,38].includes(i)) {
        assert.equal(await next.getAttribute("data-show-action"),"finish-game-return");
        assert.equal(await limit.inputValue(),"0");
      }
      if(i===12) await plan(2);
      if(i===14) await plan(22);
      if(i===36) {
        assert.equal(seen.size,36);
        const before=await budget();
        await next.click();
        await p.reload();
        await p.click('[data-show-select-game="film-joc-franciza-fun-fact"]');
        assert.equal(await limit.inputValue(),"2");
        assert.match(await p.locator("[data-cinema-plan]").innerText(),/Cardurile se reiau/);
        await p.reload();
        assert.deepEqual(await budget(),before);
        await p.click(".ready .primary-btn");
        assert.equal(await p.evaluate(()=>state.progress.currentRound),37);
        continue;
      }
      if(i===38) await plan(1);
      await p.evaluate(()=>document.querySelector("footer .primary-btn").click());
    }
    assert(await p.evaluate(()=>state.showUi.completedGameIds.includes(CINEMA_ID)));
    assert.deepEqual(errors,[]);
    console.log("OK 39 rounds, repeated extensions, clean replay after 36, reload, scoring and finish");
  }finally{await browser.close()}
})();
