// The team that picks a category answers second. The other team nominates
// one active player before either side sees the product.
const PRICE_GAME = "pretul-corect";

function priceSides(round) {
  const group = round.chooserTeamKey;
  const solo = group === "teamA" ? "teamB" : "teamA";
  const players = getActiveParticipantsForTeam(solo);
  const speaker = players.find(p => p.id === round.speakerId);
  return {group, solo, players, speaker};
}

function priceSetup(round, category) {
  const {group, solo, players} = priceSides(round);
  const stakes = key => {
    const budget = getMaxBetAmount(state.teams[key].money, PRICE_GAME);
    return `<label class="price-stake">Miză · maxim ${formatMoney(budget)}
      <input class="text-input" type="number" step="${BET_ROUNDING_STEP}" min="0" max="${budget}"
        value="${key==="teamA"?round.betTeamA:round.betTeamB}" data-show-pretul-bet-${key.toLowerCase()}>
    </label>`;
  };
  return `<div class="price-setup">
    <p class="kicker">Înainte de dezvăluire</p>
    <h2>${escapeHtml(category)}</h2>
    <div class="price-pair">
      <section>
        <span>01 · Răspunde un singur jucător</span>
        <h3>${escapeHtml(state.teams[solo].name)}</h3>
        <p>Alegeți cine va estima fără ajutor.</p>
        <div class="price-names">${players.map(p=>`<button class="pill-btn ${p.id===round.speakerId?"is-active":""}" aria-pressed="${p.id===round.speakerId}" data-price-speaker="${escapeHtml(p.id)}">${escapeHtml(p.displayName)}</button>`).join("") || "Adaugă un jucător activ."}</div>
        ${stakes(solo)}
      </section>
      <section>
        <span>02 · Răspunde echipa</span>
        <h3>${escapeHtml(state.teams[group].name)}</h3>
        <p>Ați ales categoria. Vă puteți sfătui după ce auziți prima estimare.</p>
        <div class="price-names">${getActiveParticipantsForTeam(group).map(p=>`<span>${escapeHtml(p.displayName)}</span>`).join("") || "Adaugă un jucător activ."}</div>
        ${stakes(group)}
      </section>
    </div>
  </div>`;
}

function priceGuess(round, item, second) {
  const {group, solo, speaker} = priceSides(round);
  const person = escapeHtml(speaker?.displayName || round.speakerName || state.teams[solo].name);
  const key = second ? group : solo;
  const firstPrice = solo==="teamA" ? round.answerTeamA : round.answerTeamB;
  const current = key==="teamA" ? round.answerTeamA : round.answerTeamB;
  return `<section class="price-duel">
    <div class="shopping">
      <img src="${escapeHtml(item.imageUrl)}" alt="${escapeHtml(item.imageHint)}">
      <div>
        <p class="kicker">${shopName(item)} · ${escapeHtml(getPretulItemCategory(item))}</p>
        <h2>${escapeHtml(getPretulItemTitle(item))}</h2>
        <p>${item.quickSpecs.map(escapeHtml).join(" · ")}</p>
      </div>
    </div>
    <div class="price-entry">
      <div>
        <p class="kicker">${second?"02 · Consultați-vă":"01 · Fără ajutor"}</p>
        <h3>${second?escapeHtml(state.teams[group].name):person}</h3>
        <p>${second?person+" a spus "+productMoney(item, firstPrice):"Răspunzi pentru "+escapeHtml(state.teams[solo].name)+"."}</p>
      </div>
      <label>Estimare în ${priceUnit(item)}
        <input type="text" inputmode="decimal" autocomplete="off" class="text-input" data-price-entry
          placeholder="0,00" value="${current>0?current:""}">
      </label>
    </div>
  </section>`;
}

function selectPriceSpeaker(id) {
  if (state.progress.currentGame!==PRICE_GAME || getLiveRoundStep()!=="bet-screen") return;
  const round = getOrCreatePretulRoundState();
  if (!priceSides(round).players.some(p=>p.id===id)) return;
  round.speakerId=id;
  renderShowUi();
  saveState("Reprezentant ales.");
}

function revealPriceItem() {
  syncPretulOverlayIntoState();
  const round=getOrCreatePretulRoundState();
  const {speaker,group}=priceSides(round);
  if (!speaker || !getActiveParticipantsForTeam(group).length) {
    studioNotice("Alege un reprezentant și verifică jucătorii activi.");
    return;
  }
  round.speakerName=speaker.displayName;
  round.answerTeamA=0;
  round.answerTeamB=0;
  round.firstLocked=false;
  setLiveRoundStep("product-reveal");
}

function submitPrice(second) {
  const round=getOrCreatePretulRoundState();
  if (state.progress.currentGame!==PRICE_GAME || round.payoutApplied ||
      getLiveRoundStep()!==(second?"answer-entry":"product-reveal") || second!==round.firstLocked) return;
  const field=document.querySelector("[data-price-entry]");
  const text=field.value.trim().replace(",",".");
  if (!/^\d{1,8}(\.\d{1,2})?$/.test(text) || Number(text)<=0) {
    studioNotice("Introdu o sumă pozitivă fără separator de mii, cu cel mult două zecimale.");
    field.focus();
    return;
  }
  const {group,solo}=priceSides(round);
  if ((second?group:solo)==="teamA") round.answerTeamA=Number(text);
  else round.answerTeamB=Number(text);
  if (!second) {
    round.firstLocked=true;
    setLiveRoundStep("answer-entry");
    return;
  }
  if (applyPretulRoundResult(true)) {
    setOverlayAnswerLocked(false,{persist:false});
    setLiveRoundStep("auto-winner");
  }
}

function priceDistance(a,b) {
  return Math.abs(Math.round(a*100)-Math.round(b*100))/100;
}
