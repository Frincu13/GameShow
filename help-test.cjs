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
    await p.goto(pathToFileURL(__dirname+"/index.html").href);
    const wrong=await p.evaluate(()=>triviaBoards.map((board,b)=>{
      state.trivia.variant=b+1;
      let missed=0;
      for(const c of makeTriviaBoard(b+1)){
        const v=audienceVotes(c,[]);
        if(v.reduce((a,b)=>a+b,0)!==100 || v[c.correctAnswerIndex]!==audienceProfiles[b][+c.id][0]) throw Error(c.title);
        if(Math.max(...v)>v[c.correctAnswerIndex])missed++;
      }
      state.trivia.variant=1;
      return missed;
    }));
    assert.deepEqual(wrong,[2,2,2]);
    const pick=s=>p.locator(s).first().click();
    const next=()=>pick('footer .primary-btn');
    const help=k=>pick('[data-quiz-help="'+k+'"]');
    const info=()=>p.evaluate(()=>getOrCreateTriviaRoundState().help);
    await pick('[data-show-select-game=trivia]');
    await pick('.ready .primary-btn');
    for(let i=0;i<3;i++){
      await pick('[data-show-trivia-topic]:enabled');
      await next();
      assert.equal(await p.locator('.help-tools button:enabled').count(),i===2?0:3);
      if(i===2)break;
      if(!i)await help('poll');
      await help('half');
      if(i)await help('poll');
      await help('call');
      await help('start');
      const saved=await info();
      assert.equal(saved.poll.filter(Boolean).length,i?2:4);
      assert.equal(saved.poll.reduce((a,b)=>a+b,0),100);
      assert(saved.call.until>Date.now());
      await p.reload();
      assert.deepEqual(await info(),saved);
      assert.equal(await p.locator('.show-trivia-answer-btn').count(),2);
      const key=await p.evaluate(()=>getTriviaCorrectOptionIndex(state.trivia.categories.find(c=>c.id===getOrCreateTriviaRoundState().selectedCategoryId)));
      await pick('[data-show-trivia-option="'+key+'"]');
      await next();
      assert(await p.evaluate(()=>getOrCreateTriviaRoundState().isCorrect));
      await next();
    }
    assert.deepEqual(errors,[]);
    console.log("OK lifelines, per-team usage, reload, 60 polls",wrong);
  } finally {await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
