// Host controls shared by the lobby and the settled round footer.
function roundCapacity(id){
  switch(id){
    case "trivia": return triviaBoards[0].length;
    case PRICE_GAME: return DEFAULT_PRETUL_ITEMS.length;
    case CINEMA_ID: return DEFAULT_FILM_ITEMS.length;
    case "cel-mai-bun-samsar": return customers.length;
    case "shot-fake": return bluffRounds.length;
    case "beer-pong": return cupRounds.length;
    case BOTTLES: return 120;
    case "curse-de-cai": return 100;
    default: return 1;
  }
}

function canSkipRaces(){
  return !isCurseRaceRunning() && !Object.values(state.curseRace.rounds).some(round => round.payoutApplied);
}

function readRoundPlans(clean,source){
  for(const id of GAME_ORDER){
    const max=roundCapacity(id);
    const total=Math.round(sanitizeNumber(source.roundLimits?.[id],GAME_ROUND_LIMITS[id]));
    clean.roundLimits[id]=clampNumber(total,1,max);
    if(clean.showUi.completedGameIds.includes(id)){
      const done=Math.round(sanitizeNumber(source.finishedRounds?.[id],clean.roundLimits[id]));
      clean.finishedRounds[id]=clampNumber(done,id==="curse-de-cai"?0:1,id===CINEMA_ID?Number.MAX_SAFE_INTEGER:max);
    }
  }
}

function roundPlan(id,result=false){
  const total=getGameRoundLimit(id);
  const max=roundCapacity(id);
  const done=state.progress.currentRound-(result?0:1);
  if(done>=max)return '<strong>Toate rundele au fost jucate</strong>';
  const options=[];
  for(let n=done+(result?0:1);n<=max;n++){
    const count=result?n-done:n;
    const label=count===0?"Încheiem aici":(result?"Încă ":"")+(count===1?"1 rundă":count+" runde");
    options.push(`<option value="${n}" ${n===total?"selected":""}>${label}</option>`);
  }
  const alternate=["trivia",PRICE_GAME,"shot-fake"].includes(id);
  const split=alternate ? `${Math.ceil(total/2)} / ${Math.floor(total/2)} pe echipe · `:"";
  return `<label class="round-plan">
    <span>${result?"Câte mai jucăm?":"Runde în total"}<small>${split}${max-total} în rezervă</small></span>
    <select class="text-input" data-round-limit="${id}">${options.join("")}</select>
  </label>`;
}

document.addEventListener("change",event=>{
  const id=event.target.dataset.roundLimit;
  if(!id || id!==state.progress.currentGame)return;
  const n=Number(event.target.value);
  if(!Number.isInteger(n)||n<state.progress.currentRound||n>roundCapacity(id))return;
  state.roundLimits[id]=n;
  saveState();
  renderShowUi();
});

function resumeRounds(id,done){
  const limit=Math.min(done+2,roundCapacity(id));
  if(id===CINEMA_ID)state.filmGame.limit=Math.min(done+2,Number.MAX_SAFE_INTEGER);
  else state.roundLimits[id]=limit;
  if(id==="trivia")state.trivia.turnTeamKey=done%2?"teamB":"teamA";
  switchRoundContext(id,done+1);
}
