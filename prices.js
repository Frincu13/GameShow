// The category chooser nominates one player to answer first.
// The other team can consult before giving its estimate.
const PRICE_GAME = "pretul-corect";

function priceSides(round) {
  const chooser = round.chooserTeamKey;
  const opponent = chooser === "teamA" ? "teamB" : "teamA";
  const solo = round.chooserGuessesSolo ? chooser : opponent;
  const group = round.chooserGuessesSolo ? opponent : chooser;
  const players = getActiveParticipantsForTeam(solo);
  const speaker = players.find(p => p.id === round.speakerId);
  const soloFirst = round.chooserGuessesSolo || round.soloGuessesFirst;
  const first = soloFirst ? solo : group;
  const second = soloFirst ? group : solo;
  return {group, solo, first, second, players, speaker};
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
        <p>Ați ales categoria. Desemnați cine dă prima estimare, fără ajutorul echipei.</p>
        <div class="price-names">${players.map(p=>`<button class="pill-btn ${p.id===round.speakerId?"is-active":""}" aria-pressed="${p.id===round.speakerId}" data-price-speaker="${escapeHtml(p.id)}">${escapeHtml(p.displayName)}</button>`).join("") || "Adaugă un jucător activ."}</div>
        ${stakes(solo)}
      </section>
      <section>
        <span>02 · Răspunde echipa</span>
        <h3>${escapeHtml(state.teams[group].name)}</h3>
        <p>Vă consultați și dați a doua estimare.</p>
        <div class="price-names">${getActiveParticipantsForTeam(group).map(p=>`<span>${escapeHtml(p.displayName)}</span>`).join("") || "Adaugă un jucător activ."}</div>
        ${stakes(group)}
      </section>
    </div>
  </div>`;
}

function priceGuess(round, item, isSecond) {
  const {group, solo, first, second, speaker} = priceSides(round);
  const person = escapeHtml(speaker?.displayName || round.speakerName || state.teams[solo].name);
  const teamName = escapeHtml(state.teams[group].name);
  const key = isSecond ? second : first;
  const groupTurn = key === group;
  const firstName = first === group ? teamName : person;
  const firstPrice = first==="teamA" ? round.answerTeamA : round.answerTeamB;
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
        <p class="kicker">${isSecond ? "02" : "01"} · ${groupTurn ? "Consultați-vă" : "Fără ajutor"}</p>
        <h3>${groupTurn ? teamName : person}</h3>
        ${isSecond ? `<p>Prima estimare · ${firstName} · ${productMoney(item, firstPrice)}</p>` : ""}
        ${groupTurn ? "" : `<p>Răspunzi pentru ${escapeHtml(state.teams[solo].name)}.</p>`}
      </div>
      <label>Estimare în ${priceUnit(item)}
        <input type="text" inputmode="decimal" autocomplete="off" class="text-input" data-price-entry
          placeholder="0,00" maxlength="24" aria-describedby="price-entry-error"
          value="${escapeHtml(round.estimateDraft ?? (current>0?current:""))}">
        <small id="price-entry-error" class="field-error" aria-live="polite"></small>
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
  round.estimateDraft=null;
  setLiveRoundStep("product-reveal");
}

function parsePriceEstimate(raw) {
  const text = raw.trim();
  const simple = /^\d{1,8}([,.]\d{1,2})?$/;
  const grouped = /^\d{1,3}(?:\.\d{3})+(?:,\d{1,2})?$/;
  const spaced = /^\d{1,3}(?:[ \u00a0\u202f]\d{3})+(?:[,.]\d{1,2})?$/;
  if (!simple.test(text) && !grouped.test(text) && !spaced.test(text)) return null;
  const normalized = grouped.test(text) ? text.replaceAll(".", "") : text.replace(/\s/g, "");
  const amount = Number(normalized.replace(",", "."));
  return amount > 0 && amount <= 99999999.99 ? amount : null;
}

function correctFirstPrice() {
  if (state.progress.currentGame !== PRICE_GAME || getLiveRoundStep() !== "answer-entry") return;
  const round = getOrCreatePretulRoundState();
  if (round.payoutApplied) return;
  const {first} = priceSides(round);
  round.estimateDraft = String(first==="teamA" ? round.answerTeamA : round.answerTeamB);
  round.firstLocked = false;
  setLiveRoundStep("product-reveal");
  document.querySelector("[data-price-entry]")?.select();
}

function submitPrice(isSecond) {
  const round=getOrCreatePretulRoundState();
  if (state.progress.currentGame!==PRICE_GAME || round.payoutApplied ||
      getLiveRoundStep()!==(isSecond?"answer-entry":"product-reveal") || isSecond!==round.firstLocked) return;
  const field=document.querySelector("[data-price-entry]");
  if (!field) return;
  const amount = parsePriceEstimate(field.value);
  if (amount === null) {
    field.setAttribute("aria-invalid", "true");
    field.parentElement.querySelector(".field-error").textContent = "Introdu o sumă mai mare decât zero, de exemplu 1.250,50.";
    field.focus();
    return;
  }
  const {first,second}=priceSides(round);
  if ((isSecond?second:first)==="teamA") round.answerTeamA=amount;
  else round.answerTeamB=amount;
  round.estimateDraft=null;
  if (!isSecond) {
    round.firstLocked=true;
    setLiveRoundStep("answer-entry");
    return;
  }
  if (applyPretulRoundResult(true)) {
    setOverlayAnswerLocked(false,{persist:false});
    setLiveRoundStep("auto-winner");
  }
}

document.addEventListener("input", (event) => {
  const field = event.target;
  if (!field.matches("[data-price-entry]") || state.progress.currentGame !== PRICE_GAME) return;
  if (field.hasAttribute("aria-invalid")) {
    field.removeAttribute("aria-invalid");
    field.parentElement.querySelector(".field-error").textContent = "";
  }
  getOrCreatePretulRoundState().estimateDraft = field.value.slice(0, 24);
  saveState("Estimare salvată.");
});

document.addEventListener("keydown", (event) => {
  if (event.key !== "Enter" || event.repeat || !event.target.matches("[data-price-entry]")) return;
  event.preventDefault();
  submitPrice(getLiveRoundStep() === "answer-entry");
});

function priceDistance(a,b) {
  return Math.abs(Math.round(a*100)-Math.round(b*100))/100;
}
