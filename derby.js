// Silks, coat, shadow, mane, highlights
const silks=[
  ["#37cfff","#50354a","#291c34","#181629","#936065"],
  ["#ff5868","#c44c27","#782932","#471c2a","#fc9651"],
  ["#bb93ff","#f4ede2","#a4a2bb","#5b5371","#fffdf7"],
  ["#ffcb36","#d58a45","#86412c","#36232a","#ffd483"]
];
const paddockStories=[
  "Tunetul tribunelor. Toată lumea așteaptă să vadă dacă își apără reputația.",
  "Roșu ca focul și favoritul galeriilor zgomotoase. Îl recunoști după coama arămie.",
  "Armăsarul alb cu jocheu în violet. La antrenamente îi place să alerge pe ceață.",
  "Poartă galben de la prima victorie. Jocheul lui bate de trei ori în șa înainte de start."
];
// Knee, fetlock and toe positions sampled through a stride, in side view.
const strides=[
  [[40,78,23,89,13,91],[45,82,30,94,23,94],[59,84,55,99,51,101],[71,79,80,97,87,99],[66,83,60,101,64,104],[50,84,37,96,39,100]],
  [[123,70,143,80,151,82],[118,80,130,97,135,100],[102,83,99,101,104,104],[86,80,76,96,80,99],[98,81,86,87,81,84],[119,75,105,87,99,85]]
];
function raceLeg(front,far,coat,shade,animate,i) {
  const x=front?103:55, y=front?56:55;
  const frames=strides[+front];
  const draw=([a,b,c,d,e,f])=>[
    `M${x-10} ${y} Q${x-11} ${y+12} ${a-4} ${b} L${c-2} ${d} L${e-2} ${f} L${e+3} ${f} L${c+3} ${d} L${a+4} ${b} Q${x+13} ${y+14} ${x+10} ${y}Z`,
    `M${e-4} ${f-2}l6 -1 4 5h-10Z`,
    `M${c} ${d} L${e} ${f}`
  ];
  const poses=Array.from({length:7},(_,i)=>draw(frames[(i+(far?2:0))%6]));
  return [far?shade:coat,"#201932","ivory"].map((fill,n)=>
    `<path d="${poses[0][n]}" fill="${fill}" ${n===2?'stroke="#fff4dd" stroke-width="4"':''}>
      ${animate?`<animate attributeName="d" dur=".54s" begin="-${i*.13}s" values="${poses.map(p=>p[n]).join(";")}" repeatCount="indefinite"/>`:""}
    </path>`).join("");
}
function racer(i,animate=false) {
  const [color,coat,shade,mane,light]=silks[i];
  const leg=(f,b)=>raceLeg(f,b,coat,shade,animate,i);
  return `<svg viewBox="0 0 170 112" class="pony" aria-hidden="true">
    <ellipse cx="85" cy="103" rx="66" ry="5" fill="#052026" opacity=".36"/>
    ${leg(false,true)}${leg(true,true)}
    <g class="race-body">
      <path d="M56 48C32 37 31 53 3 48Q9 55 18 55L2 60Q14 65 29 59L17 66Q32 69 50 55Z" fill="${mane}"/>
      <path d="M49 48Q33 41 22 51L7 48Q18 57 34 51Z" fill="${shade}"/>
      <path d="M93 49Q100 30 126 27L117 32L137 30L113 48Z" fill="${mane}"/>
      <path d="M42 54Q46 38 66 44Q91 52 106 40Q125 25 137 32L139 22L144 32L149 25L147 36L162 48Q165 56 156 57L136 48Q125 48 118 63Q108 78 90 72L59 69Q37 74 42 54Z" fill="${coat}" stroke="${shade}" stroke-width="1.5"/>
      <path d="M54 68Q78 64 101 66L122 45Q118 77 94 74Z" fill="${shade}"/>
      <path d="M46 54Q48 42 66 47Q55 47 46 54M107 43L131 33L117 43L102 57Z" fill="${light}"/>
      ${leg(false,false)}${leg(true,false)}
      <path d="M147 36L160 47L156 50Z" fill="#fff3df"/>
      <circle cx="142" cy="39" r="2" fill="#19132b"/><circle cx="160" cy="51" r="1.6"/>
      <path d="M139 32L134 49M156 44L151 54Q121 63 105 41" fill="none" stroke="#291630" stroke-width="2.4"/>
      <path d="M62 43L96 45L93 65L63 63Z" fill="${color}" stroke="#fff" stroke-width="2"/>
      <text x="74" y="60" font-family="Arial" font-weight="1000" font-size="17" text-anchor="middle" fill="#12152a">${i+1}</text>
      <g class="rider">
        <path d="M74 34L94 43L81 55" stroke="#20203a" stroke-width="10" stroke-linejoin="round" fill="none"/>
        <path d="M74 34L94 43" stroke="white" stroke-width="10" stroke-linecap="round"/>
        <path d="M67 32Q73 18 93 13L103 26L80 37Z" fill="${color}" stroke="#25213d" stroke-width="1.5"/>
        <path d="M75 23L84 34L89 31L81 19Z" fill="white"/>
        <path d="M95 21L94 34L111 40" stroke="${color}" stroke-width="7" stroke-linejoin="round" fill="none"/>
        <path d="M94 28L94 32" stroke="white" stroke-width="7"/>
        <circle cx="112" cy="40" r="3.5" fill="#22213d"/>
        <circle cx="104" cy="18" r="9" fill="#ffc297"/>
        <path d="M94 19Q92 2 106 5Q112 6 115 12L120 13Z" fill="${color}" stroke="#23243c" stroke-width="1.5"/>
        <path d="M103 18L114 15" stroke="#24233c" stroke-width="5"/>
      </g>
    </g>
  </svg>`;
}
function arenaSky(round) {
  const [a,b,m]=[["#664bb2","#ffa16b","#503f93"],["#186dbd","#91eef4","#38669e"],["#16144b","#9a57c4","#392763"]][(round-1)%3];
  const crowd=Array.from({length:58},(_,i)=>`<circle cx="${i*13%150}" cy="${(i*7)%29}" r="3.3" fill="${["#fff6bb","#fa728c","#5fa6e9","#dae7ff","#632f68"][i%5]}"/>`).join("");
  const towers=[22,326,870,1168].map(x=>`<g transform="translate(${x} 12)"><path d="M0 10V86" stroke="#2b254d" stroke-width="5"/><rect x="-20" width="40" height="15" rx="2" fill="#2b254d"/><path d="M-17 4H18M-17 10H18" stroke="#fffae5" stroke-width="4" stroke-dasharray="4 2"/></g>`).join("");
  return `<svg viewBox="0 0 1200 100" preserveAspectRatio="none" aria-hidden="true" class="arena-sky">
    <defs><linearGradient id="sky" x2="0" y2="1"><stop stop-color="${a}"/><stop offset="1" stop-color="${b}"/></linearGradient>
    <pattern id="seats" width="150" height="30" patternUnits="userSpaceOnUse">${crowd}</pattern>
    <pattern id="rail" width="42" height="16" patternUnits="userSpaceOnUse"><path d="M2 0V16" stroke="white" stroke-width="5"/></pattern></defs>
    <path d="M0 0H1200V100H0Z" fill="url(#sky)"/>
    <circle cx="716" cy="55" r="34" fill="#ffefc0"/>
    <path d="M340 63L454 21L503 47L582 15L642 46L685 36L728 60L816 23L893 52L956 38V100H340Z" fill="${m}"/>
    <path d="M0 84Q255 41 534 65T820 57T1200 71V100H0Z" fill="#243d55"/>
    ${towers}
    ${[0,1].map(i=>`<g transform="translate(${i*1200} 0) scale(${i?-1:1} 1)">
      <path d="M0 47L388 52L457 85H0Z" fill="#302842"/>
      <path d="M0 47L388 52L457 85H0Z" fill="url(#seats)"/>
      <path d="M0 31L373 39L399 47L0 43Z" fill="#161c38"/><path d="M0 31L373 39" stroke="#fddcbc" stroke-width="4"/>
      ${silks.map(([c],j)=>`<path d="M${72+j*65} 38v-26l22 6-22 6" fill="${c}" stroke="white"/>`).join("")}</g>`).join("")}
    <path d="M0 80H1200V100H0Z" fill="#193f3c"/><path d="M0 86H1200" stroke="white" stroke-width="5"/>
    <rect y="86" width="1200" height="14" fill="url(#rail)"/>
  </svg>`;
}

function fieldCards(){
  return `<section class="paddock">${state.curseRace.horses.map((h,i)=>`<article style="--silk:${silks[i][0]}">
    <strong>0${i+1}</strong>${racer(i)}<h2>${escapeHtml(h.name)}</h2><p>${paddockStories[i]}</p>
    </article>`).join("")}</section>
    <p class="track-tip">Toți caii au aceleași șanse. Cărțile îi mută cu 1–3 poziții. Dacă un cal ajunge pe o poziție ocupată, celălalt pierde un pas.</p>`;
}
function raceCaption(round,running) {
  const horses=state.curseRace.horses;
  const winner=horses.find(h=>h.id===round.winnerHorseId);
  const first=Math.max(...horses.map(h=>round.positions[h.id]||0));
  const top=horses.filter(h=>round.positions[h.id]===first);
  if(winner) return "Câștigă "+winner.name+"!";
  if(!first) return running?"Au plecat!":"La start";
  return top.map(h=>h.name).join(" și ")+" în frunte";
}
function raceScene(round,running){
  const reduced=matchMedia("(prefers-reduced-motion: reduce)").matches;
  const length=state.curseRace.trackLength;
  const n=state.progress.currentRound;
  return `<section class="derby ${running?"racing":""}">
    <div class="race-banner"><strong data-race-caption>${escapeHtml(raceCaption(round,running))}</strong>
      <span data-race-draw>${round.cardHistory.length?escapeHtml(round.cardHistory.at(-1)):"Primul la poziția "+length+" câștigă"}</span>
    </div>
    <div class="race-park">${arenaSky(n)}
      <div class="race-course" style="--distance:${length}">
      ${state.curseRace.horses.map((h,i)=>{
        const pos=Math.min(length,round.positions[h.id]||0);
        const bets=["teamA","teamB"].map(key=>round.bets[key]?.horseBets?.[h.id]||0);
        return `<div class="race-row ${round.winnerHorseId===h.id?"gold":""}" style="--silk:${silks[i][0]};--delay:-${i*.13}s" data-runner="${i}">
          <div class="race-id"><b>${i+1}</b><div>${escapeHtml(h.name)}<small><em>${formatMoney(bets[0])}</em> <em>${formatMoney(bets[1])}</em></small></div></div>
          <div class="turf"><div class="runway"><div class="gallop" style="left:${100*pos/length}%" data-place="${pos}">
          <i></i>${racer(i,running&&!reduced)}<b></b></div></div></div>
          <strong class="odometer">${pos}<small>/${length}</small></strong></div>`;
      }).join("")}</div></div>
    <details class="derby-log"><summary>Ultimele cărți extrase</summary><div data-race-log>${raceLog(round)}</div></details>
  </section>`;
}
function raceLog(round) {
  return round.cardHistory.slice().reverse().map(v=>`<p>${escapeHtml(v)}</p>`).join("")||"Extragerile apar după start.";
}
function refreshTrack(root,round,running){
  const derby=root.querySelector(".derby");
  if(!derby)return;
  if (!running && round.winnerHorseId && derby.classList.contains("racing")) {
    setTimeout(()=>derby.querySelectorAll(".pony").forEach(svg=>svg.pauseAnimations?.()),450);
  }
  derby.classList.toggle("racing",running);
  derby.querySelector("[data-race-caption]").textContent=raceCaption(round,running);
  derby.querySelector("[data-race-draw]").textContent=round.cardHistory.at(-1)||"Se pregătește prima carte…";
  derby.querySelector("[data-race-log]").innerHTML=raceLog(round);
  const length=state.curseRace.trackLength;
  state.curseRace.horses.forEach((h,i)=>{
    const lane=derby.querySelector('[data-runner="'+i+'"]');
    const pos=Math.min(length,round.positions[h.id]||0);
    const runner=lane.querySelector(".gallop");
    const delta=pos-Number(runner.dataset.place);
    if(delta){
      runner.dataset.place=pos;
      runner.style.left=100*pos/length+"%";
      const pop=runner.querySelector("b");
      pop.textContent=(delta>0?"+":"")+delta;
      pop.style.background=delta>0?silks[i][0]:"#ff8692";
      if(!matchMedia("(prefers-reduced-motion: reduce)").matches){
        pop.animate([{opacity:1,transform:"translateY(6px)"},{opacity:1,offset:.7},{opacity:0,transform:"translateY(-12px)"}],510);
      }
    }
    lane.classList.toggle("gold",round.winnerHorseId===h.id);
    lane.querySelector(".odometer").firstChild.nodeValue=pos;
  });
}
function photoFinish(h){
  const i=state.curseRace.horses.indexOf(h);
  if(i<0)return "Cursa nu s-a încheiat.";
  return `<section class="champion" style="--silk:${silks[i][0]}">${Array.from({length:48},(_,j)=>`<i style="left:${j*37%100}%;background:${silks[j%4][0]};animation-delay:-${j%19*.14}s"></i>`).join("")}<p>Locul 1 · Cursa ${state.progress.currentRound}</p>
  ${racer(i)}<h2>${escapeHtml(h.name)}</h2><strong>Pariurile câștigătoare plătesc ×${state.curseRace.payoutMultiplier}</strong></section>`;
}
