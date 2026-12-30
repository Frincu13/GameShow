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
    const total=Math.round(sanitizeNumber(source.roundLimits?.[id],GAME_ROUND_LIMITS[id]));
    clean.roundLimits[id]=clampNumber(total,1,Number.MAX_SAFE_INTEGER);
    if(clean.showUi.completedGameIds.includes(id)){
      const done=Math.round(sanitizeNumber(source.finishedRounds?.[id],clean.roundLimits[id]));
      clean.finishedRounds[id]=clampNumber(done,id==="curse-de-cai"?0:1,Number.MAX_SAFE_INTEGER);
    }
  }
}

function roundPlan(id,result=false){
  const total=getGameRoundLimit(id);
  const done=state.progress.currentRound-(result?0:1);
  const min=result?0:1;
  const remaining=Math.max(min,total-done);
  const hasDeck=id!==BOTTLES && id!=="curse-de-cai";
  const reserves=Math.max(0,roundCapacity(id)-done);
  const replay=hasDeck && remaining>reserves ? " · Conținutul se reia după epuizare" : "";
  return `<form class="round-plan" data-round-plan="${id}">
    <label>${result||done?"Câte runde mai jucăm?":"Câte runde jucăm?"}
      <input class="text-input" data-round-limit="${id}" data-plan-saved="${remaining}" type="number" inputmode="numeric" min="${min}" step="1" value="${remaining}" required>
    </label>
    <button class="secondary-btn" data-apply-round-plan type="submit">Aplică</button>
    <small>${done} jucate · ${remaining} de jucat${replay}</small>
    ${roundPlanFeedback(min)}
  </form>`;
}

function roundPlanFeedback(min){
  return `<small class="round-plan-feedback" data-plan-status aria-live="polite">${min===0?"0 încheie proba.":""}</small>`;
}

function showRoundPlanStatus(field){
  const unsaved=field.value==="" || field.valueAsNumber!==Number(field.dataset.planSaved);
  const status=field.form.querySelector("[data-plan-status]");
  status.textContent=unsaved ? "Modificare nesalvată. Apasă Aplică." : field.min==="0" ? "0 încheie proba." : "";
  return unsaved;
}

document.addEventListener("input",event=>{
  if(event.target.matches("[data-plan-saved]")) showRoundPlanStatus(event.target);
});

document.addEventListener("submit",event=>{
  const id=event.target.dataset.roundPlan;
  if(!id || id!==state.progress.currentGame)return;
  event.preventDefault();
  const field=event.target.querySelector("[data-round-limit]");
  const min=Number(field.min);
  const remaining=field.valueAsNumber;
  const total=state.progress.currentRound-(min===0?0:1)+remaining;
  if(!Number.isSafeInteger(total) || remaining<min)return studioNotice("Introdu un număr întreg de runde.");
  state.roundLimits[id]=total;
  saveState();
  renderShowUi();
  studioNotice("Plan de runde salvat.");
});

function resumeRounds(id,done){
  const limit=Math.min(done+2,Number.MAX_SAFE_INTEGER);
  if(id===CINEMA_ID)state.filmGame.limit=limit;
  else state.roundLimits[id]=limit;
  if(id==="trivia")state.trivia.turnTeamKey=done%2?"teamB":"teamA";
  switchRoundContext(id,done+1);
}
