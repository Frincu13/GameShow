// Simulated votes in the original answer order, before makeTriviaBoard shuffles it.
// Each row holds the key and the three distractors, in percentages.
const audienceProfiles = [
  [
    [38,22,9,31],[51,26,10,13],[60,13,16,11],[62,11,9,18],[49,23,17,11],
    [31,43,9,17],[54,33,9,4],[68,11,18,3],[38,40,12,10],[79,10,8,3],
    [69,12,7,12],[80,4,8,8],[34,29,14,23],[55,38,5,2],[62,13,9,16],
    [46,28,18,8],[68,12,13,7],[53,23,6,18],[62,6,11,21],[46,38,11,5]
  ],[
    [62,22,12,4],[82,9,5,4],[36,19,17,28],[58,21,5,16],[65,22,2,11],
    [57,28,9,6],[46,28,15,11],[76,15,6,3],[78,12,4,6],[53,15,21,11],
    [52,9,29,10],[62,29,5,4],[41,47,8,4],[91,5,2,2],[89,4,3,4],
    [74,12,11,3],[63,10,18,9],[72,8,14,6],[85,3,9,3],[31,39,6,24]
  ],[
    [44,36,13,7],[80,11,6,3],[87,4,6,3],[73,6,18,3],[95,1,3,1],
    [93,3,2,2],[64,23,10,3],[72,19,5,4],[92,3,2,3],[83,10,5,2],
    [97,1,1,1],[38,12,19,31],[90,6,1,3],[56,21,17,6],[34,14,13,39],
    [53,31,12,4],[69,18,9,4],[32,41,9,18],[94,2,1,3],[48,25,18,9]
  ]
];

audienceProfiles[0].push([76,8,7,9],[62,20,7,11],[59,29,4,8],[73,14,9,4],[33,29,22,16],[57,19,6,18],[77,15,4,4],[92,5,2,1],[88,6,4,2],[63,15,9,13]);
audienceProfiles[1].push([66,8,15,11],[43,32,14,11],[93,3,3,1],[65,18,11,6],[54,8,36,2],[68,21,6,5],[92,4,2,2],[97,1,1,1],[88,7,3,2],[85,6,7,2]);
audienceProfiles[2].push([61,12,8,19],[69,10,14,7],[47,20,19,14],[56,20,18,6],[96,2,1,1],[42,40,9,9],[85,4,7,4],[97,1,1,1],[53,39,4,4],[40,32,10,18]);

function audienceVotes(category, removed) {
  const board = triviaBoards[state.trivia.variant - 1];
  const index = board.findIndex(row => row[1] === category.question);
  const original = board[index]?.slice(2);
  const weights = audienceProfiles[state.trivia.variant - 1][index];
  const options = getTriviaCategoryOptions(category);
  const votes = options.map((answer,i) =>
    weights?.[original?.indexOf(answer)] ?? (i === getTriviaCorrectOptionIndex(category) ? 46 : 18));
  if (!removed.length) return votes;
  const [a,b] = options.map((_,i)=>i).filter(i=>!removed.includes(i));
  const first = Math.round(100 * votes[a] / (votes[a] + votes[b]));
  return options.map((_,i)=>i===a ? first : i===b ? 100-first : 0);
}

const helpLabels = {half:"50/50", poll:"Întreabă publicul", call:"Sună un prieten"};
function usedHelp(team,key) {
  return Object.values(state.trivia.rounds).some(r=>r.teamKey===team && r.help?.[key]);
}
function readHelp(raw) {
  const help = {};
  if (!raw) return help;
  if (Array.isArray(raw.half) && raw.half.length===2 && new Set(raw.half).size===2 &&
      raw.half.every(i=>Number.isInteger(i) && i>=0 && i<4)) help.half=raw.half;
  if (Array.isArray(raw.poll) && raw.poll.length===4 && raw.poll.every(n=>Number.isInteger(n) && n>=0) &&
      raw.poll.reduce((a,b)=>a+b,0)===100) help.poll=raw.poll;
  if (raw.call) help.call={until:Number(raw.call.until)||0};
  return help;
}

function takeHelp(key) {
  if (state.progress.currentGame!=="trivia" || getLiveRoundStep()!=="question-screen") return;
  const round=getOrCreateTriviaRoundState();
  const category=state.trivia.categories.find(c=>c.id===round.selectedCategoryId);
  if (!category || round.resultChecked) return;
  const help=round.help;
  if (key==="start") {
    if (!help.call || help.call.until) return;
    help.call.until=Date.now()+30000;
  } else {
    if (!Object.hasOwn(helpLabels,key) || usedHelp(round.teamKey,key)) return;
    if (key==="half") {
      const wrong=[0,1,2,3].filter(i=>i!==getTriviaCorrectOptionIndex(category));
      wrong.splice(Math.floor(Math.random()*3),1);
      help.half=wrong;
      if (wrong.includes(round.selectedOptionIndex)) round.selectedOptionIndex=-1;
    }
    if (key==="poll") help.poll=audienceVotes(category,help.half || []);
    if (key==="call") help.call={until:0};
  }
  renderShowUi();
  saveState("Ajutor folosit.");
  if (matchMedia("(max-width:760px)").matches) {
    document.querySelector(".quiz-help")?.scrollIntoView({block:"center"});
  }
}

function callTime(until) {
  const seconds=Math.ceil((until-Date.now())/1000);
  return seconds>0 ? seconds+" s" : "Timpul a expirat";
}
let phoneTick;
function tickPhone() {
  clearTimeout(phoneTick);
  const clock=document.querySelector("[data-phone-until]");
  if (!clock) return;
  const until=Number(clock.dataset.phoneUntil);
  clock.textContent=callTime(until);
  if (!document.hidden && until>Date.now()) phoneTick=setTimeout(tickPhone,250);
}
document.addEventListener("visibilitychange", tickPhone);

function showHelp(round) {
  const {poll,call}=round.help;
  if (call?.until) requestAnimationFrame(tickPhone);
  return `<div class="quiz-help">
    <div class="help-tools" role="group" aria-label="Ajutoarele echipei">
      ${Object.entries(helpLabels).map(([key,label])=>{
        const used=usedHelp(round.teamKey,key);
        return `<button data-quiz-help="${key}" ${used?'disabled aria-label="'+label+' folosit"':''}>${used?'✓ ':''}${label}</button>`;
      }).join("")}
    </div>
    ${poll?`<div class="help-votes" role="status"><strong>Public simulat</strong>
      ${poll.map((n,i)=>`<div style="--vote:${n}%">${"ABCD"[i]} · ${n}%</div>`).join("")}</div>`:""}
    ${call?`<div class="help-call">${call.until?
        `<b>Sună un prieten</b><strong data-phone-until="${call.until}">${callTime(call.until)}</strong>`:
        'Când răspunde prietenul, pornește cronometrul. <button data-quiz-help="start">Pornește 30 s</button>'}</div>`:""}
  </div>`;
}
