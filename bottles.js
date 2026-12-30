// The referee enters counts only. No bottle positions are stored or revealed.
const BOTTLES = "guess-right-order";
const bottleCounts = [0, 1, 2, 3, 5];

function bottleTurn(round) {
  const moves = round.bottleMoves;
  const first = round.bottleFirst;
  const second = first === "teamA" ? "teamB" : "teamA";
  const even = moves.length % 2 === 0;
  const last = moves.at(-1);
  const previous = moves.at(-2);
  const finished = even && (last === 5 || previous === 5);
  return {
    active: even ? first : second,
    number: Math.floor(moves.length / 2) + (finished ? 0 : 1),
    equalizer: !even && last === 5,
    winner: !finished ? null : previous === last ? "draw" : previous === 5 ? first : second,
    [first]: even ? previous : last,
    [second]: even ? last : previous
  };
}

function bottleScore(key) {
  return Object.entries(state.manualMatch.rounds).filter(([id, round]) =>
    id.startsWith("manual::" + BOTTLES + "::") && round.payoutApplied &&
    round.bottleMoves?.length && (round.winner === key || round.winner === "draw")
  ).length;
}

function bottleEntry(value) {
  if (state.progress.currentGame !== BOTTLES || state.showUi.activeScreen !== "live-round") return;
  const round = getOrCreateManualMatchRoundState();
  if (round.payoutApplied) return;
  const turn = bottleTurn(round);
  if (value === "undo" && round.bottleMoves.length) {
    round.bottleMoves.pop();
  } else if (value === "first" && !round.bottleMoves.length) {
    round.bottleFirst = round.bottleFirst === "teamA" ? "teamB" : "teamA";
  } else if (!turn.winner && bottleCounts.includes(Number(value))) {
    round.bottleMoves.push(Number(value));
  } else {
    return;
  }
  const winner = bottleTurn(round).winner;
  round.winner = winner || "draw";
  setLiveRoundStep(winner ? "result-screen" : "live-round");
}

function bottlePanel(round) {
  const turn = bottleTurn(round);
  const name = key => escapeHtml(state.teams[key].name);
  const done = Boolean(turn.winner);
  const tied = turn.winner === "draw";
  const title = done
    ? tied ? "Ambele echipe au reușit!" : name(turn.winner) + " câștigă!"
    : turn.equalizer ? name(turn.active) + " poate egala" : "La rând · " + name(turn.active);
  const cards = ["teamA","teamB"].map(key => {
    const score = turn[key];
    const point = tied || turn.winner === key;
    const active = !done && turn.active === key;
    const history = round.bottleMoves.filter((_,i) => (i%2 === 0) === (round.bottleFirst === key));
    return `<article class="bottle-team ${key} ${active?"current":""}">
      <header><strong>${name(key)}</strong><span>${bottleScore(key)} pct.</span></header>
      <div class="bottle-meter" aria-hidden="true">${Array.from({length:5},(_,i)=>
        `<span class="${i<score?"lit":""}"></span>`).join("")}</div>
      <div class="bottle-count">${score ?? "–"}<small> / 5</small></div>
      <div class="bottle-history">${done ? point ? "+1 punct" : "0 puncte" : history.length ? "Ultimele mutări · " + history.slice(-5).join(" → ") : "Nicio mutare"}</div>
    </article>`;
  }).join("");
  const input = done
    ? `<p class="bottle-verdict">${tied ? "Câte un punct pentru fiecare echipă. Mizele se restituie." : "Un punct pentru " + name(turn.winner) + ". Se aplică pariurile și bonusul."}</p>`
    : `<p id="countLabel">${turn.equalizer ? "Ultima șansă la egalitate. " : ""}După schimb, câte sticle sunt pe poziția corectă?</p>
      <div class="bottle-pad" role="group" aria-labelledby="countLabel">${bottleCounts.map(n=>
        `<button type="button" data-bottle="${n}" aria-label="${n} din 5">${n}</button>`).join("")}</div>`;
  return `<section class="bottles">
    <div aria-live="polite"><div class="kicker">Manșa ${state.progress.currentRound} din ${getGameRoundLimit(BOTTLES)} · Tura ${turn.number}</div>
    <h2>${title}</h2></div>
    <div class="bottle-pair">${cards}</div>
    ${input}
  </section>`;
}

function bottleFooter(round) {
  const finished = Boolean(bottleTurn(round).winner);
  const undo = round.bottleMoves.length > 0;
  return { plan: finished ? roundPlan(BOTTLES,true) : "", controls: `<div class="show-action-footer">
    <button class="secondary-btn" data-bottle="${undo?"undo":"first"}">${undo?"Anulează ultima mutare":"Schimbă echipa de start"}</button>
    ${finished?`<button class="primary-btn" data-show-action="manual-apply">${isGameFlowComplete(BOTTLES)?"Confirmă și încheie jocul":"Confirmă și continuă"}</button>`:""}
  </div>` };
}

function bottleArt() {
  return `<span aria-hidden="true" class="art bottle-art">${["#fa4056","#ffb91e","#67ec58","#2abaff","#e46bff"].map((tone,i)=>
    `<span style="--glass:${tone};--lean:${(i-2)*9}deg"></span>`).join("")}</span>`;
}
