// Original quiz clues. Reference links are shown only after the bonus reveal.
const CINEMA_ID = "film-joc-franciza-fun-fact";
const CINEMA_DECK_VERSION = "popular-v1";
const cinemaKinds = ["Filme", "Seriale", "Jocuri", "Animație"];
const cinemaDeck = [
  ["0","Armura","Un inventator miliardar își construiește o armură și, după ce lucrează singur, se alătură echipei care apără New Yorkul de o invazie.","Tony Stark / Iron Man","The Avengers / Răzbunătorii (2012)","Cum se numește cubul albastru pe care îl fură Loki?","Tesseractul.",""],
  ["1","Ziarul de scandal","Tânăra pe care societatea londoneză o subestimează publică pe ascuns un buletin de scandal, sub un pseudonim.","Penelope Featherington / Penelope Bridgerton","Bridgerton","Sub ce nume semnează articolele?","Lady Whistledown.","https://www.netflix.com/tudum/articles/bridgerton-season-3-ending"],
  ["2","Doi fugari","Protagonista apare în al doilea trailer al jocului Rockstar alături de Jason. Cei doi ajung prinși într-o conspirație în statul fictiv Leonida.","Lucia Caminos / Lucia","Grand Theft Auto VI / GTA 6","Cum se numește orașul inspirat de Miami care revine în joc?","Vice City.","https://www.rockstargames.com/newswire/article/3928aaa9471o3a/grand-theft-auto-vi-watch-trailer-2-now"],
  ["3","Bentița","Un băiat blond din Satul Ascuns în Frunze visează să conducă satul și poartă în el o vulpe cu nouă cozi.","Naruto Uzumaki / Naruto","Naruto / Naruto Shippuden","Cum se numește rangul de conducător la care aspiră?","Hokage.",""],
  ["0","Ultimul loc","Un pilot veteran se întoarce în Formula 1 și intră într-o echipă fictivă, unde face pereche cu debutantul Joshua Pearce.","Sonny Hayes","F1: The Movie / F1 / Formula 1","Cum se numește echipa fictivă pentru care pilotează cei doi?","APXGP.","https://tv.apple.com/us/movie/f1-the-movie/umc.cmc.3t6dvnnr87zwd4wmvpdx5came"],
  ["1","Telefonul roz","Un detectiv consultant locuiește cu un medic militar la 221B Baker Street. Adaptarea BBC mută acțiunea în Londra contemporană.","Sherlock Holmes","Sherlock (BBC)","În primul episod, ce meserie are criminalul care își transportă victimele prin oraș?","Șofer de taxi.",""],
  ["2","Fitil scurt","O trăgătoare cu codițe albastre din Zaun poate schimba între o mitralieră și un lansator de rachete. Căutăm jocul de echipă de pe PC.","Jinx","League of Legends / LoL","Cum se numește lansatorul de rachete?","Fishbones.","https://wiki.leagueoflegends.com/en-us/Jinx"],
  ["1","Diagnostic diferențial","Un medic genial, cu baston și replici acide, rezolvă cazuri pe care ceilalți doctori nu reușesc să le diagnosticheze.","Gregory House / Dr. House","House M.D. / Dr. House","Cum îl cheamă pe prietenul său oncolog?","James Wilson / Wilson.",""],
  ["0","Scrisoarea","Un băiat crescut de mătușă și unchi primește o scrisoare și află că are loc la o școală de magie. Căutăm primul film.","Harry Potter","Harry Potter și Piatra Filozofală / Harry Potter and the Philosopher’s Stone / Sorcerer’s Stone","Cum se numește banca vrăjitorilor pe care o vizitează cu Hagrid?","Gringotts.",""],
  ["2","Prima noapte","Cu tricou turcoaz și pantaloni albaștri, avatarul clasic adună lemn, face unelte și își construiește adăpost într-o lume din blocuri.","Steve","Minecraft","Cum se numește creatura verde care se apropie în tăcere și explodează?","Creeper.","https://www.minecraft.net/content/dam/minecraftnet/games/minecraft/software/Minecraft-Monstrous-Compendium-revised.pdf#page=4"],
  ["3","Planul de rezervă","Un adolescent din East Gackle pregătește farse elaborate împreună cu prietenul său Danny.","Andy Larkin / Andy","Ce-i cu Andy? / What’s with Andy?","Ce relație are Jen cu protagonistul?","Este sora lui.","https://www.animationexplorer.com/serie/10964/What"],
  ["1","Frații","Un inginer își tatuează pe corp planuri mascate în desene și se lasă închis ca să-și scoată fratele din penitenciar.","Michael Scofield","Prison Break","Cum se numește penitenciarul din primul sezon?","Fox River.","https://www.hulu.com/series/d1d023da-ebb7-474c-b858-c4890e2d5757"],
  ["0","Urme în nisip","Fiul unei familii nobile ajunge pe o planetă deșertică unde mai multe case se luptă pentru o resursă esențială. Căutăm filmul din 2021.","Paul Atreides","Dune (2021) / Dune: Part One","Cum se numește planeta deșertului?","Arrakis.",""],
  ["2","Calul din apus","Membrul unei bande de proscriși e prins între loialitatea față de Dutch și îndoielile despre viitor, într-un western al Rockstar.","Arthur Morgan","Red Dead Redemption 2 / RDR2","Cum se numește banda lui Dutch?","Banda Van der Linde.",""],
  ["1","Pălăria neagră","Un profesor de chimie din Albuquerque intră în lumea traficului de droguri alături de un fost elev și își construiește o identitate secretă.","Walter White","Breaking Bad","Ce pseudonim își alege profesorul?","Heisenberg.",""],
  ["0","Pălăria de căpitan","Un pirat carismatic încearcă să-și recupereze corabia de la fostul său echipaj. Căutăm primul film al seriei.","Jack Sparrow","Pirații din Caraibe: Blestemul Perlei Negre / Pirates of the Caribbean: The Curse of the Black Pearl","Cum se numește corabia pe care încearcă să o recupereze?","Perla Neagră / Black Pearl.",""],
  ["2","Ultima cursă","Un fost contrabandist primește sarcina de a escorta o adolescentă printr-o Americă devastată. Căutăm jocul de la Naughty Dog.","Joel Miller / Joel","The Last of Us / The Last of Us Part I","Cum o cheamă pe adolescenta pe care trebuie s-o escorteze?","Ellie.",""],
  ["1","Valiza","O femeie ajunge la închisoarea Litchfield din cauza unei infracțiuni comise cu ani în urmă. În penitenciar o reîntâlnește pe fosta iubită.","Piper Chapman","Orange Is the New Black","Cum o cheamă pe fosta iubită cu care se reîntâlnește?","Alex Vause / Alex.",""],
  ["3","Partenerul galben","Un antrenor la început de drum pornește din Pallet Town și primește un partener electric care refuză adesea să intre în minge.","Ash Ketchum / Satoshi","Pokémon / Pokémon: Indigo League","Ce Pokémon îi dă profesorul Oak la plecare?","Pikachu.","https://www.pokemon.com/uk/pokemon-news/watch-ash-and-pikachus-most-memorable-kanto-region-episodes-on-pokemon-tv"],
  ["0","Alegerea","Ziua scrie cod. Noaptea caută răspunsuri ca hacker. Un străin îi oferă două pastile și șansa să afle natura realității.","Neo / Thomas Anderson","The Matrix / Matrix","Ce culoare are pastila pe care o alege?","Roșie.",""],
  ["2","Testul imposibil","O participantă la experimente încearcă să evadeze dintr-un laborator cu un dispozitiv care deschide două porți legate. Apare un modul sferic foarte vorbăreț.","Chell","Portal 2","Cum se numește modulul sferic care vorbește cu ea?","Wheatley.",""],
  ["1","Pantofi în Manhattan","O editorialistă din New York scrie despre relații și își povestește întâlnirile cu trei prietene apropiate.","Carrie Bradshaw","Sex and the City / Totul despre sex","Ce poreclă îi dă bărbatului cu care are o relație intermitentă?","Mr. Big / Big.",""],
  ["0","În tabără","Un consultant dintr-un parc cu dinozauri antrenează un grup de velociraptori. Căutăm filmul din 2015.","Owen Grady","Jurassic World","Care este numele celui mai apropiat velociraptor al său?","Blue.",""],
  ["2","Pălăria roșie","Un instalator cu mustață călătorește prin regate cu o șapcă vie, într-un joc 3D de pe Nintendo Switch.","Mario","Super Mario Odyssey","Cum se numește șapca vie?","Cappy.",""],
  ["1","Cutia de carton","Un paleontolog se ceartă cu iubita lui despre sensul unei pauze în relație și își petrece serile într-o cafenea cu gașca.","Ross Geller","Friends / Prietenii tăi","Cum se numește cafeneaua în care se întâlnește gașca?","Central Perk.",""],
  ["0","Instantaneul","Un adolescent fotograf din New York descoperă că poate urca pe pereți după o mușcătură. Căutăm filmul lui Sam Raimi din 2002.","Peter Parker / Spider-Man","Spider-Man (2002)","Cine îl interpretează în film?","Tobey Maguire.",""],
  ["2","Două măști","Un tânăr erou din Brooklyn patrulează New Yorkul în pereche cu Peter, în jocul Insomniac pentru PS5 din 2023.","Miles Morales","Marvel’s Spider-Man 2 / Spider-Man 2","Ce putere îl ajută să dispară din câmpul vizual al inamicilor?","Camuflajul / invizibilitatea.","https://www.playstation.com/en-us/games/marvels-spider-man-2/?smcid=ma+"],
  ["1","Lumini în perete","O fată cu puteri telekinetice evadează dintr-un laborator și se împrietenește cu niște copii din Hawkins.","Eleven / Unsprezece / Jane Hopper","Stranger Things","Ce fel de vafe preferă?","Eggo.",""],
  ["3","Bizonul zburător","Un băiat cu o săgeată albastră pe cap poate învăța să stăpânească toate cele patru elemente. Căutăm serialul animat original.","Aang","Avatar: The Last Airbender / Avatar: Legenda lui Aang","Cum îl cheamă pe bizonul zburător al grupului?","Appa.",""],
  ["0","Singur de Crăciun","Un băiat rămâne singur acasă de Crăciun și își apără casa cu capcane improvizate. Căutăm primul film.","Kevin McCallister / Kevin","Home Alone / Singur acasă","Cum își spun cei doi hoți după ce lasă robinetele deschise în casele jefuite?","Wet Bandits / Bandiții Uzi.",""],
  ["2","Ieșirea de jos","Un prinț din lumea subpământeană încearcă din nou și din nou să iasă la suprafață. Căutăm primul joc Supergiant din serie.","Zagreus","Hades","Cine este tatăl pe care trebuie să-l înfrunte?","Hades.","https://www.supergiantgames.com/blog/hades-five-year-anniversary/"],
  ["1","Mâna dreaptă","Un tânăr cu memorie excepțională începe să lucreze cu Harvey Specter la o firmă de avocatură, deși îi lipsește o diplomă esențială.","Mike Ross","Suits / Costume","Ce facultate de drept pretinde firma că a absolvit?","Harvard.",""],
  ["0","Ultima petală","O tânără își ia locul tatălui într-un castel vrăjit. Căutăm lungmetrajul Disney cu Emma Watson.","Belle","Beauty and the Beast / Frumoasa și Bestia (2017)","În ce obiect de mobilier e transformat personajul Cogsworth?","Un ceas.",""],
  ["2","Garda de nord","Un fost zeu războinic pleacă prin ținuturile nordice cu fiul său, pentru a împrăștia cenușa soției. Căutăm jocul din 2018.","Kratos","God of War (2018)","Cum îl cheamă pe fiul lui?","Atreus.",""],
  ["1","Mâna de ajutor","O elevă cu umor macabru intră la Academia Nevermore și anchetează o serie de atacuri. Căutăm serialul cu Jenna Ortega.","Wednesday Addams","Wednesday","Cum se numește mâna vie care o ajută?","Thing / Mânuță.",""],
  ["0","Arena","Un general roman trădat ajunge sclav și luptă în arenă. Caută să-l confrunte pe împăratul Commodus în filmul din 2000.","Maximus Decimus Meridius / Maximus","Gladiator","Cum îl cheamă pe actorul care îl interpretează pe Maximus?","Russell Crowe.",""],
];
const cinemaCategories = cinemaDeck.map(([kind]) => kind);
const cinemaSources = cinemaDeck.map(row => row[7]).filter(Boolean);
const DEFAULT_FILM_ITEMS = cinemaDeck.map(([, title, imageAlt, characterPrompt, franchisePrompt, imageSearchHint, funFactPrompt, source], i) => ({
  id: "film-item-" + (i + 1),
  title, imageAlt, characterPrompt, franchisePrompt, imageSearchHint, funFactPrompt,
  imageUrl: "",
  funFactSourcePageUrl: source,
}));

// The host's own cards live in this browser, separately from the night's score.
const customCinema=new Map();
const cinemaFields={title:"Titlu scurt pe tablă",imageAlt:"Indiciul rundei",characterPrompt:"Personaj",franchisePrompt:"Producție",imageSearchHint:"Întrebare bonus",funFactPrompt:"Răspuns la bonus"};
function cinemaItem(item) {
  return item ? customCinema.get(item.id) || item : null;
}
function setCinemaItem(id,data) {
  const prior=customCinema.get(id);
  if(prior?.imageUrl.startsWith("blob:"))URL.revokeObjectURL(prior.imageUrl);
  if(!data)return customCinema.delete(id);
  customCinema.set(id,{...data,id,imageUrl:URL.createObjectURL(data.file)});
}
const cinemaDb=new Promise(resolve=>{
  try{
    const req=indexedDB.open("gameshow-cinema-"+CINEMA_DECK_VERSION,1);
    req.onupgradeneeded=()=>req.result.createObjectStore("cards");
    req.onerror=()=>resolve(null);
    req.onsuccess=()=>{
      const db=req.result;
      const list=db.transaction("cards").objectStore("cards").getAll();
      list.onerror=()=>resolve(null);
      list.onsuccess=()=>{
        for(const row of list.result)setCinemaItem(row.id,row);
        resolve(db);
        if(list.result.length && state.progress.currentGame==="film-joc-franciza-fun-fact")renderShowUi();
      };
    };
  }catch{resolve(null)}
});
async function cinemaEditor(){
  const db=await cinemaDb;
  if(!db)return studioNotice("Browserul nu permite stocarea fotografiilor.");
  const dialog=document.createElement("dialog");
  dialog.className="cinema-editor";
  dialog.innerHTML=`<form><h2>Cardurile gazdei</h2>
  <p>Alege cardul numerotat și adaugă fotografia. Indiciul și răspunsurile sunt deja completate. Modificările rămân în acest browser.</p>
  <select name="slot" class="text-input" aria-label="Card">${DEFAULT_FILM_ITEMS.map((item,i)=>`<option value="${item.id}">${i+1} · ${item.title}</option>`).join("")}</select>
  <label>Imagine<input type="file" accept="image/jpeg,image/png,image/webp" name="picture"></label>
  ${Object.entries(cinemaFields).map(([field,label])=>`<label>${label}<input class="text-input" name="${field}" maxlength="240" required></label>`).join("")}
  <div><button class="primary-btn">Salvează</button> <button type="button" class="secondary-btn" data-original>Revino la original</button> <button type="button" class="secondary-btn" data-close>Închide</button></div><output></output></form>`;
  document.body.append(dialog);
  const form=dialog.querySelector("form"),fields=form.elements;
  function show(){
    const item=cinemaItem(DEFAULT_FILM_ITEMS.find(c=>c.id===fields.slot.value));
    fields.picture.value="";
    fields.picture.required=!item.file;
    for(const key in cinemaFields)fields[key].value=item[key];
    form.querySelector("[data-original]").disabled=!item.file;
  }
  async function commit(reset){
    const id=fields.slot.value;
    const file=fields.picture.files[0]||customCinema.get(id)?.file;
    const record=reset?null:{id,file,...Object.fromEntries(Object.keys(cinemaFields).map(k=>[k,fields[k].value.trim()]))};
    try {
      if(!reset){
        if(!file || !["image/jpeg","image/png","image/webp"].includes(file.type))throw Error();
        const img=await createImageBitmap(file);img.close();
      }
      const tx=db.transaction("cards","readwrite");
      const store=tx.objectStore("cards");
      if(reset)store.delete(id);else store.put(record,id);
      await new Promise((ok,fail)=>{tx.oncomplete=ok;tx.onabort=fail});
      setCinemaItem(id,record);
      show();
      form.querySelector("output").textContent=reset?"Card original restaurat.":"Card salvat.";
    }catch{form.querySelector("output").textContent="Nu am putut salva. Verifică imaginea și spațiul disponibil."}
  }
  fields.slot.onchange=()=>{show();form.querySelector("output").textContent=""};
  form.onsubmit=e=>{e.preventDefault();commit(false)};
  form.querySelector("[data-original]").onclick=()=>commit(true);
  form.querySelector("[data-close]").onclick=()=>dialog.close();
  dialog.onclose=()=>dialog.remove();
  show();dialog.showModal();
}
document.addEventListener("click",e=>{if(e.target.closest("[data-cinema-editor]"))cinemaEditor()});

function cinemaPlan(result){
  const {limit,items}=state.filmGame;
  const done=getFilmUsedItemIdSet().size;
  const min=result?done:Math.max(state.progress.currentRound,done+1);
  if(min>items.length || done===items.length) return '<p>Toate cardurile au fost jucate.</p>';
  const options=[];
  for(let n=min;n<=items.length;n++){
    const remaining=n-done;
    const label=result?(remaining===0?"Încheiem aici":remaining===1?"Încă o rundă":"Încă "+remaining+" runde"):n===1?"1 rundă":n+" runde";
    options.push(`<option value="${n}" ${limit===n?"selected":""}>${label}</option>`);
  }
  const a=escapeHtml(state.teams.teamA.name),b=escapeHtml(state.teams.teamB.name);
  return `<div class="cinema-plan">
    <label>${result?"Câte mai jucăm?":done?"Total cu cele "+done+" jucate":"Runde în total"}
      <select class="text-input" data-cinema-limit>${options.join("")}</select>
    </label>
    <span>${a} · ${Math.ceil(limit/2)} &nbsp; / &nbsp; ${b} · ${Math.floor(limit/2)}
      <small>${items.length-limit} în rezervă · ${result?(limit>done?"Urmează "+(done%2?b:a):"Poți prelungi acum"):"Poți ajusta după fiecare rundă"}</small>
    </span>
    ${result?"":'<button class="secondary-btn" data-cinema-editor>Personalizează cardurile</button>'}
  </div>`;
}
document.addEventListener("change",event=>{
  if(!event.target.matches("[data-cinema-limit]"))return;
  const n=Number(event.target.value);
  if(!Number.isInteger(n) || n<Math.max(state.progress.currentRound,getFilmUsedItemIdSet().size) || n>state.filmGame.items.length)return;
  state.filmGame.limit=n;
  saveState();
  renderShowUi();
});

function cinemaTopics(round){
  const groups=cinemaKinds.map(()=>[]);
  state.filmGame.items.forEach((card,i)=>{
    if(!round.usedItemIds.includes(card.id))groups[cinemaCategories[i]].push(card);
  });
  const selected=groups.findIndex(group=>group.some(card=>card.id===round.selectedItemId));
  const tabs=cinemaKinds.map((kind,i)=>`<button class="pill-btn" data-cinema-kind="${groups[i][0]?.id||""}"
    aria-pressed="${selected===i}" ${groups[i].length?"":"disabled"}>${kind} · ${groups[i].length}</button>`).join("");
  return {tabs:`<div class="cinema-tabs">${tabs}</div>`,available:groups[selected]||[]};
}
document.addEventListener("click",event=>{
  const tab=event.target.closest("[data-cinema-kind]");
  if(!tab || tab.getAttribute("aria-pressed")==="true")return;
  setFilmSelectedItem(tab.dataset.cinemaKind);
});

function cinemaRound(item,round,team){
  if (!item) return "";
  const picture = item.imageUrl && !isPlaceholderImageUrl(item.imageUrl);
  const cards=[
    ["character","Personaj","Cum se numește personajul?",item.characterPrompt],
    ["franchise","Titlu","Din ce film, serial, joc sau animație?",item.franchisePrompt],
    ["funFact","Curiozitate",item.imageSearchHint,item.funFactPrompt]
  ];
  return `<section class="cinema-round">
    ${picture ? `<figure><img src="${escapeHtml(item.imageUrl)}" alt="Imaginea rundei"><figcaption>${escapeHtml(item.imageAlt)}</figcaption></figure>` :
      `<article class="cinema-clue"><p class="kicker">Indiciu</p><p>${escapeHtml(item.imageAlt)}</p></article>`}
    <div class="cinema-answers">${cards.map(([key,title,question,answer])=>{
      const open=round.revealed[key],result=round.outcomesByTeam[team][key];
      const source=key==="funFact" && open && cinemaSources.includes(item.funFactSourcePageUrl);
      return `<article class="${open?"turned":""}">
        <button class="cinema-face" aria-expanded="${open}" data-show-film-reveal="${key}">
          <span>${title} · ×${FILM_COMPONENT_WEIGHTS[key]} <small>${open?"Ascunde":"Arată răspunsul"}</small></span>
          <strong>${escapeHtml(open?answer:question)}</strong>
        </button>
        ${open?`<div>${source?`<a href="${escapeHtml(item.funFactSourcePageUrl)}" rel="noopener noreferrer" target="_blank">Sursa ↗</a>`:""}
        ${["correct","wrong"].map(v=>`<button class="pill-btn" data-show-film-outcome="${key}:${v}" aria-pressed="${result===v}">${v==="correct"?"Corect":"Greșit"}</button>`).join("")}</div>` : result ? `<span class="cinema-mark">${result==="correct"?"✓ Corect":"✗ Greșit"}</span>` : ""}
      </article>`;
    }).join("")}</div>
  </section>`;
}
