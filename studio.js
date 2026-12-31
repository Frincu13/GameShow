const covers = {
  "trivia": {
    "tile": 0,
    "title": "Vrei să fii milionar?",
    "color": "#6512be",
    "rules": "Alegeți pe rând câte o întrebare de pe tabla comună. După primele 20 se deschid rezervele. Stabiliți miza înainte de întrebare. Fiecare echipă are o dată 50/50, publicul simulat și un apel de 30 de secunde."
  },
  "guess-right-order": {
    "tile": 1,
    "title": "Ordinea corectă",
    "color": "#0646c6",
    "rules": "Așezați cinci sticle de culori diferite sus, în ordine aleatorie, și cinci jos. Ascundeți modelul de sus. Pe rând, echipele schimbă între ele două sticle de jos. Arbitrul anunță doar câte poziții coincid. La 5/5 primești un punct. Dacă ambele echipe reușesc în aceeași tură, primesc câte un punct."
  },
  "pretul-corect": {
    "tile": 2,
    "title": "Prețul corect",
    "color": "#008879",
    "rules": "Echipele aleg categoria pe rând. Înainte de dezvăluire, echipa care a ales desemnează un singur jucător. Acesta estimează primul, fără ajutor. Cealaltă echipă se consultă și estimează a doua. Câștigă estimarea cea mai apropiată. La egalitate, mizele se restituie."
  },
  "shot-fake": {
    "tile": 6,
    "title": "Shot Fake",
    "color": "#007147",
    "rules": "Gazda pregătește câte un pahar pentru fiecare jucător. Unul conține vodcă, restul apă. Cine are vodca încearcă să pară că are apă. Adversarii aleg o singură persoană, apoi gazda spune dacă au ghicit. Rolurile se inversează la fiecare rundă."
  },
  "curse-de-cai": {
    "tile": 7,
    "title": "Curse de cai",
    "color": "#1461bd",
    "rules": "Pariați pe unul sau mai mulți cai, apoi porniți cursa. Cărțile extrase decid avansul. Doar calul câștigător plătește de patru ori miza."
  },
  "cel-mai-bun-samsar": {
    "tile": 4,
    "title": "Cel mai bun samsar",
    "color": "#c25105",
    "rules": "Fiecare echipă caută o mașină reală și propune un preț de vânzare. Fiecare dintre cele șase cerințe aduce un punct. După ce introduceți ofertele, dezvăluiți surpriza pentru al șaptelea punct. Dintre ofertele acceptate de client câștigă cea cu mai multe puncte, iar echipa încasează profitul."
  },
  "film-joc-franciza-fun-fact": {
    "tile": 3,
    "title": "Film sau joc?",
    "color": "#ba075d",
    "rules": "Ghiciți personajul și titlul producției. Fiecare răspuns corect valorează 1.000 $. La curiozitate puteți vedea întrebarea pentru 1.000 $. Fiecare echipă are o singură încercare pe nevăzute pentru 10.000 $, în toată proba."
  },
  "beer-pong": {
    "tile": 5,
    "title": "Beer Pong",
    "color": "#bb1425",
    "rules": "Jucați la masă, apoi gazda înregistrează rezultatul. Echipa câștigătoare primește bonusul și câștigul din pariu."
  }
};
const icon = (name) =>
  `<i aria-hidden="true" style="--symbol:url(assets/${name}.svg)"></i>`;
function gameCover(id) {
  if (id === BOTTLES) return bottleArt();
  const {tile:index, color} = covers[id];
  return `<span class="art" style="--shade:${color};--x:${((index % 4) * 100) / 3}%;--y:${index < 4 ? 0 : 100}%"></span>`;
}
function gameStakeLabel(id) {
  const maxBet = getBetPercent(id);
  return maxBet ? `Miză maximă ${maxBet}%` : "Fără miză";
}

function lobby() {
  const done = state.showUi.completedGameIds;
  return `<div class="lobby-head">
    <h1>Alege jocul<span>.</span> <small class="edition">Ediția 02</small></h1>
    <div class="progress-label">${icon("flag")} ${done.length} / ${GAME_CONFIG.length} încheiate</div>
    <button class="random" data-random>${icon("shuffle")} Joc aleatoriu</button>
    </div>
    <div class="games">${GAME_CONFIG.map(({ id }, index) => {
      const played = done.includes(id);
      const skipped = played && id==="curse-de-cai" && state.finishedRounds[id]===0;
      const paused =
        state.showUi.paused?.[id] ||
        (state.progress.currentGame === id &&
          state.showUi.gameNightStarted &&
          isGameLineupReady(id));
      return `<button class="cover" data-show-select-game="${id}" style="--delay:${index * 32}ms">
        ${gameCover(id)}
        <span class="number">${skipped ? "Omis" : played ? icon("check") + " Jucat" : paused ? "Continuă" : String(index + 1).padStart(2, "0")}</span>
        <span class="caption">${covers[id].title}<small>${gameStakeLabel(id)}</small></span>
        <span class="launch">${icon("play")}</span>
      </button>`;
    }).join("")}</div>
    ${isGameNightComplete() ? '<button class="primary-btn" data-show-action="go-end-screen">Vezi premiile finale</button>' : ""}`;
}
function gameBrief(id) {
  const {title, rules} = covers[id];
  const count = ["teamA", "teamB"].map((key) => countActiveWithJoker(key));
  const startLabel = state.showUi.lineupReadyByGame[id] ? "Continuă runda" : "Începe runda";
  return `<section class="brief">
    <div class="poster">${gameCover(id)}</div>
    <div><p class="kicker">${getGameRoundLimit(id)===1?"1 rundă":getGameRoundLimit(id)+" runde"} &nbsp; / &nbsp; ${gameStakeLabel(id)}</p>
    <h1>${title}</h1>
    <details class="brief-rules">
      <summary>Reguli</summary>
      <p>${rules}</p>
    </details></div>
    </section>
    ${id === "trivia" ? triviaSelector() : ""}
    ${id===CINEMA_ID?cinemaPlan(false):id==="trivia" && state.showUi.completedGameIds.includes(id)?"":roundPlan(id)}
    <div class="ready">
      <button class="secondary-btn" data-show-action="go-game-select">${icon("arrow-left")} Jocuri</button>
      <button class="secondary-btn" data-show-action="go-roster-management">${icon("users")} Editează echipele</button>
      ${id==="curse-de-cai" && canSkipRaces()?'<button class="secondary-btn" data-show-action="skip-races">Sari peste curse</button>':""}
      <button class="primary-btn" data-show-action="confirm-lineup-start" ${hasAnyCurrentGameLineupMembers() && !(id === "trivia" && state.showUi.completedGameIds.includes(id)) ? "" : "disabled"}>${icon("play")} ${startLabel} ${state.progress.currentRound}</button>
    </div>
    <details class="lineup" ${count.includes(0) || document.querySelector(".lineup[open]") ? "open" : ""}>
    <summary>${count.includes(0)?"Alege jucători pentru ambele echipe":"Jucători activi · "+count.join(" vs ")}</summary>
    ${renderShowPlayerAssignmentBoard()}</details>`;
}
let soundEnabled = false;
try {
  soundEnabled = localStorage.getItem("studio-sound") === "on";
} catch {}
let audioContext;
let playingTones = [];
let audioRequest = 0;
let lastResultSound = "";
let resultSoundUntil = 0;

function updateSound() {
  const button = document.querySelector("[data-sound]");
  button.innerHTML = icon(soundEnabled ? "volume-2" : "volume-x");
  button.setAttribute("aria-pressed", String(soundEnabled));
  button.title = soundEnabled ? "Oprește sunetul" : "Pornește sunetul";
  button.setAttribute("aria-label", button.title);
  if (!soundEnabled) stopChime();
}

function stopChime() {
  for (const tone of playingTones) tone.stop();
  playingTones = [];
  audioRequest++;
}

async function chime(notes, result = false) {
  const Audio = window.AudioContext || window.webkitAudioContext;
  if (!soundEnabled || !Audio || document.hidden) return;
  if (!result && performance.now() < resultSoundUntil) return;
  stopChime();
  if (result) resultSoundUntil = performance.now() + 450;
  const request = audioRequest;
  try {
    audioContext ??= new Audio();
    if (audioContext.state !== "running") await audioContext.resume();
    if (request !== audioRequest || !soundEnabled || document.hidden) return;
    notes.forEach((hz, index) => {
      const tone = audioContext.createOscillator();
      const gain = audioContext.createGain();
      const start = audioContext.currentTime + index * 0.085;
      tone.frequency.value = hz;
      gain.gain.setValueAtTime(0.055, start);
      gain.gain.exponentialRampToValueAtTime(0.0001, start + 0.16);
      tone.connect(gain).connect(audioContext.destination);
      playingTones.push(tone);
      tone.onended = () => {
        playingTones = playingTones.filter(active => active !== tone);
        tone.disconnect();
        gain.disconnect();
      };
      tone.start(start);
      tone.stop(start + 0.17);
    });
  } catch {
    // Audio may be unavailable until the host interacts with the page.
  }
}

function playRoundFeedback(screen, step) {
  const game = state.progress.currentGame;
  const round = state.progress.currentRound;
  const key = screen === "end-screen" ? "final" : `${game}/${round}/${step}`;
  if (!audioContext || key === lastResultSound) return;
  if (screen === "end-screen") {
    lastResultSound = key;
    chime([523, 784, 1047], true);
  } else if (screen === "live-round" && game === "trivia" && step === "result-screen") {
    const result = getOrCreateTriviaRoundState(round);
    if (!result.resultChecked) return;
    lastResultSound = key;
    chime(result.isCorrect ? [659, 880] : [392, 262], true);
  }
}
function studioScreen(screen) {
  const shell = document.querySelector(".show-shell");
  const lobbyOpen = ["game-select", "show-home"].includes(screen);
  const step = screen === "live-round" ? getLiveRoundStep() : "";
  playRoundFeedback(screen, step);
  if (shell.dataset.screen !== screen || shell.dataset.step !== step)
    window.scrollTo(0, 0);
  shell.dataset.step = step;
  shell.dataset.screen = screen;
  shell.classList.toggle("lobby", lobbyOpen);
  document.querySelectorAll(".tabs button").forEach((button) => {
    button.setAttribute(
      "aria-current",
      String(
        button.dataset.showScreenTarget ===
          (lobbyOpen ? "game-select" : screen),
      ),
    );
  });
  document.querySelector("#showScreenTitle").textContent =
    {
      "roster-management": "Echipe și jucători",
      leaderboard: "Clasament",
      "reveal-result": "Rezultatul rundei",
      "end-of-game": "Final de joc",
      "end-screen": "Premiile serii",
    }[screen] || "";
}
function setupStudio() {
  updateSound();
  document.addEventListener("visibilitychange", () => {
    if (document.hidden) stopChime();
  });
  elements.showScreenContent.addEventListener("error", event => {
    const image = event.target;
    if (!image.matches(".cinema-round img, .shopping img")) return;
    const fallback = document.createElement("p");
    fallback.className = "game-media-fallback";
    fallback.textContent = image.closest(".cinema-round")
      ? "Imagine indisponibilă. Poți continua cu indiciul."
      : "Imagine indisponibilă. Poți continua cu denumirea și detaliile produsului.";
    image.replaceWith(fallback);
  }, true);
  document.addEventListener("click", (event) => {
    const button = event.target.closest("button");
    if (!button) return;
    if (button.matches("[data-reload-session]")) return window.location.reload();
    if (button.matches("[data-download]")) exportSaveData();
    if (button.matches("[data-upload]")) {
      elements.importSaveFileInput.value = "";
      elements.importSaveFileInput.click();
    }
    if (button.matches("[data-pause]")) {
      if (isCurseRaceRunning()) return studioNotice("Așteaptă finalul cursei.");
      setShowScreen("game-select");
    }
    if (button.matches("[data-full]")) toggleFullscreenMode();
    if (button.matches("[data-sound]")) {
      soundEnabled = !soundEnabled;
      try {
        localStorage.setItem("studio-sound", soundEnabled ? "on" : "off");
      } catch {}
      updateSound();
    }
    if (button.matches("[data-random]")) {
      const games = GAME_ORDER.filter(
        (id) => !state.showUi.completedGameIds.includes(id),
      );
      if(!games.length)return setShowScreen("end-screen");
      const pool = games;
      document
        .querySelector(
          `[data-show-select-game="${pool[Math.floor(Math.random() * pool.length)]}"]`,
        )
        .click();
      return;
    }
    chime(button.matches(".primary-btn,.cover") ? [659] : [440]);
  });
}

let noticeTimeout;
function studioNotice(message) {
  const notice = document.querySelector(".notice");
  notice.textContent = message;
  notice.hidden = false;
  clearTimeout(noticeTimeout);
  noticeTimeout = setTimeout(() => (notice.hidden = true), 4200);
}

function showSaveConflict() {
  const banner = document.querySelector(".save-conflict");
  if (!banner || !banner.hidden) return;
  const stage = elements.showScreenContent;
  const focusWasInStage = stage.contains(document.activeElement);
  stage.inert = true;
  banner.hidden = false;
  if (focusWasInStage) banner.querySelector("button").focus();
}

// Preserve the step as well as the round number when switching games.
function selectStudioGame(id) {
  const current = state.progress.currentGame;
  if (current === id) return;
  const paused = (state.showUi.paused ??= {});
  if (
    state.showUi.gameNightStarted &&
    !state.showUi.completedGameIds.includes(current)
  ) {
    paused[current] = {
      round: state.progress.currentRound,
      step: getLiveRoundStep(current),
      locked: state.roundSelection.locked,
      answerLocked: state.showUi.answerLocked,
    };
  }
  const saved = paused[id];
  if (isManualMatchGame(id)) state.manualMatch.selectedGame = id;
  switchRoundContext(id, saved?.round || 1);
  if (saved) {
    state.showUi.liveRoundStep = saved.step;
    state.showUi.answerLocked = saved.answerLocked;
    state.roundSelection.locked = saved.locked;
    delete paused[id];
  }
  renderAll();
}

// A change event can fire between pointerdown and click. Keep the next
// control mounted while updating the text and amounts on the same form.
let changingField = false;
function updateStudioContent(root, html) {
  if (changingField) {
    const template = document.createElement("template");
    template.innerHTML = html;
    const before = root.querySelectorAll("*");
    const after = template.content.querySelectorAll("*");
    if (
      before.length === after.length &&
      [...before].every((el, i) => el.tagName === after[i].tagName)
    ) {
      before.forEach((el, i) => {
        const next = after[i];
        if (el.matches("input,select")) el.value = next.value;
        if (!el.childElementCount && el.textContent !== next.textContent)
          el.textContent = next.textContent;
        if (el.matches("button")) el.disabled = next.disabled;
      });
      return;
    }
  }
  // Buttons are rebuilt after each selection. Keep the keyboard in the current flow.
  const previous = root.contains(document.activeElement) ? document.activeElement : null;
  const identifiers = previous ? [...previous.attributes].filter(({name}) =>
    name.startsWith("data-") || ["id", "name", "href"].includes(name)) : [];
  root.innerHTML = html;
  if (
    root.querySelector(
      '[data-show-action="next-round"],[data-show-action="finish-game-return"]',
    )
  ) {
    root
      .querySelectorAll(".show-stage-result-card :is(input,select,button):not([data-cinema-limit],[data-cinema-apply-plan],[data-round-limit],[data-apply-round-plan])")
      .forEach((el) => (el.disabled = true));
  }
  root.querySelectorAll("input,select").forEach((field) => {
    if(field.matches("[data-cinema-limit],[data-round-limit]"))return;
    if (field.labels?.length || field.hasAttribute("aria-label")) return;
    const label =
      field.parentElement.querySelector("h3,.show-info-label")?.textContent ||
      field.placeholder;
    if (label) field.setAttribute("aria-label", label);
  });
  if (previous && !root.inert) {
    const match = identifiers.length && [...root.querySelectorAll(previous.tagName)].find(el =>
      !el.disabled && identifiers.every(({name, value}) => el.getAttribute(name) === value));
    const next = match || root.querySelector("footer .primary-btn:enabled, .ready .primary-btn:enabled");
    next?.focus({preventScroll:true});
  }
}

function maskClue(text = "") {
  return text.replace(/\p{L}+/gu, (word) =>
    word.replace(/[aeiouăâî]/giu, (letter, index) => (index ? "•" : letter)),
  );
}

function triviaInProgress() {
  return !state.showUi.completedGameIds.includes("trivia") &&
    (getLiveRoundStep("trivia") !== "topic-select" ||
     Object.values(state.trivia.rounds).some(round => round.resultChecked));
}

function triviaSelector() {
  const locked = triviaInProgress();
  const finished = state.showUi.completedGameIds.includes("trivia");
  const hint = finished ? "Continuă o tablă sau alege alta. Bugetele se păstrează." :
    locked ? "Continuă tabla începută." : "Alege o tablă înainte de prima întrebare.";
  return `<section class="variants">
    <strong>${hint}</strong>
    <div>${triviaBoards.map((_,index)=>{
      const id=index+1;
      const done=archivedTriviaCount(id);
      return `<button class="secondary-btn" data-trivia-variant="${id}" aria-pressed="${id===state.trivia.variant && !finished}" ${locked?"disabled":""}>
        ${done?"Continuă · ":""}Varianta ${id}${done?" ("+done+" jucate)":""}</button>`;
    }).join("")}</div>
  </section>`;
}

function archivedTriviaCount(id){
  if(!state.trivia.completedVariants.includes(id))return 0;
  const archive=state.trivia.archives[id];
  if(!archive)return roundCapacity("trivia");
  return Object.values(archive).filter(r=>r?.resultChecked).length;
}

function selectTriviaVariant(id) {
  if (state.progress.currentGame !== "trivia" || ![1,2,3].includes(id) ||
      triviaInProgress()) return;
  const done=archivedTriviaCount(id);
  if(!done && state.showUi.completedGameIds.includes("trivia"))state.roundLimits.trivia=GAME_ROUND_LIMITS.trivia;
  state.trivia.variant=id;
  state.trivia.categories=makeTriviaBoard(id);
  state.trivia.rounds=Object.fromEntries(Object.entries(state.trivia.archives[id] || {})
    .map(([key,round])=>[key,sanitizeTriviaRoundState(round)]));
  state.trivia.completedVariants=state.trivia.completedVariants.filter(v=>v!==id);
  delete state.trivia.archives[id];
  state.trivia.turnTeamKey="teamA";
  state.showUi.completedGameIds=state.showUi.completedGameIds.filter(game=>game!=="trivia");
  state.showUi.triviaPage=0;
  state.roundSelection.locked=false;
  if(done)resumeRounds("trivia",done);
  else switchRoundContext("trivia",1);
  renderAll();
  saveState("Varianta "+id);
}

function triviaGrid(round) {
  const used=new Set(round.usedCategoryIds);
  const start=used.size>=TRIVIA_TOPICS_PER_PAGE?TRIVIA_TOPICS_PER_PAGE:0;
  return `<div class="show-trivia-topic-grid trivia-board">
    ${state.trivia.categories.slice(start,start+TRIVIA_TOPICS_PER_PAGE).map((card,index)=>{
      const played=used.has(card.id);
      const selected=!played && round.selectedCategoryId===card.id;
      return `<button type="button" class="show-trivia-topic-tile ${selected?"is-selected":""}" data-show-trivia-topic="${escapeHtml(card.id)}" ${played?"disabled":""}>
        <small>${played?"✓ Jucată":String(start+index+1).padStart(2,"0")}</small>
        <span class="show-trivia-topic-title">${escapeHtml(card.title)}</span>
      </button>`;
    }).join("")}
  </div>`;
}
