const cinemaSources = [
  "https://www.youtube.com/watch?v=0wRhLaH6wkY",
  "https://www.digitalspy.com/tv/a802238/see-how-sherlock-would-have-looked-with-the-actors-who-were-nearly-cast/",
  "https://www.elle.com/culture/movies-tv/a14015639/sarah-kawahara-i-tonya-interview/",
  "https://www.latimes.com/archives/blogs/hero-complex-blog/story/2009-12-24/johnny-depp-explains-how-he-picked-his-poison-with-the-mad-hatter",
  "https://en.wikipedia.org/wiki/Oppenheimer_%28film%29",
  "https://www.thewrap.com/martin-scorsese-recalls-leonardo-dicaprio-nearly-oding-sushi-filming-wolf-wall-street-think-lost/",
  "https://www.digitalspy.com/tv/a29143823/the-crown-season-3-teaser-trailer-olivia-colman-claire-foy/",
  "https://www.northcountrypublicradio.org/news/npr/166065715/hathaway-jackman-no-complaints-from-these-miserables",
  "https://blog.playstation.com/archive/2017/06/05/fifa-18-fuelled-by-cristiano-ronaldo-hits-the-ps4-pitch-this-september",
  "https://www.capitalfm.com/news/tv-film/austin-butler-elvis-voice-variety-interview/",
  "https://cinephiliabeyond.org/dracula/",
  "https://en.wikipedia.org/wiki/Punch-Out%21%21_%281987_video_game%29"
];
const cinemaDeck = [
  ["Microfonul","Pe stadionul Wembley, la Live Aid, publicul îi răspunde cu „Ay-oh!”","Freddie Mercury","Bohemian Rhapsody","Ce accesoriu de pe platou a transformat actorul într-un suvenir de aur?","Dinții falși. Rami Malek a păstrat proteza și a făcut din ea un accesoriu de aur."],
  ["Chiriașul","Împarte un apartament pe Baker Street cu un medic militar. Căutăm serialul BBC plasat în prezent.","Sherlock Holmes","Sherlock","Câți alți actori au dat probe pentru rolul detectivului, în afară de Benedict Cumberbatch?","Niciunul. A fost singurul actor care a dat probe pentru rol."],
  ["Gheață subțire","Patinatoarea americană ajunge în mijlocul unui scandal înaintea Jocurilor Olimpice din 1994.","Tonya Harding","I, Tonya","Câte ore pe săptămână petrecea actrița pe gheață în primele cinci săptămâni de antrenament intensiv?","Șase ore. Margot Robbie făcea trei antrenamente de câte două ore."],
  ["Ceaiul de la șase","La masa lui nu se termină niciodată ora ceaiului. Căutăm adaptarea lui Tim Burton din 2010.","Pălărierul Nebun","Alice în Țara Minunilor / Alice in Wonderland","Ce metal toxic, folosit cândva la fabricarea pălăriilor, a inspirat aspectul personajului?","Mercurul. Johnny Depp s-a inspirat din intoxicațiile celor care lucrau cu pâslă."],
  ["Deșertul","În anii ’40, un fizician conduce un laborator secret la Los Alamos.","J. Robert Oppenheimer","Oppenheimer","A câta colaborare cu regizorul a fost primul rol principal al actorului într-un film de-al lui?","A șasea. Cillian Murphy mai lucrase cu Christopher Nolan la cinci filme."],
  ["Telefonul","Un broker din Long Island vinde acțiuni la telefon. La un seminar cere să i se vândă un pix.","Jordan Belfort","Lupul de pe Wall Street / The Wolf of Wall Street","Ce fel de mâncare a tot înghițit actorul la duble, până i s-a făcut rău?","Sushi. Martin Scorsese a povestit cum Leonardo DiCaprio a mâncat prea mult pește crud."],
  ["Protocol","Moartea tatălui ei o aduce pe tron la 25 de ani. Actrița din imagine joacă rolul în primele două sezoane.","Regina Elisabeta a II-a","The Crown","Ce detaliu al feței s-a schimbat vizibil în sezonul trei, fiindcă noua actriță nu putea purta lentile?","Culoarea ochilor. Claire Foy are ochi albaștri, Olivia Colman are ochi căprui."],
  ["Numărul 24601","După ce fură o pâine, devine ocnaș. Ani mai târziu, un inspector încă îl urmărește. Căutăm musicalul din 2012.","Jean Valjean","Mizerabilii / Les Misérables","Ce instrument auzeau actorii în cască în timp ce cântau live pe platou?","Pianul. Acompaniamentul urmărea interpretarea actorilor, inclusiv pe cea a lui Hugh Jackman."],
  ["Gazon","Sportivul din fotografie apare în tricoul lui Real Madrid pe coperta globală a jocului EA lansat în septembrie 2017.","Cristiano Ronaldo","FIFA 18","În ce oraș a înregistrat echipa jocului mișcările jucătorului pentru animații?","Madrid. Echipa a filmat acolo sesiunea de captură a mișcărilor."],
  ["Las Vegas","Colonelul Tom Parker povestește ascensiunea unui cântăreț din Tupelo. Căutăm filmul lui Baz Luhrmann.","Elvis Presley","Elvis","Câți ani spune actorul că a stat fără să-și vadă familia cât a lucrat la rol?","Trei ani, potrivit lui Austin Butler."],
  ["Scrisoarea","Un avocat englez ajunge în castelul unui conte din Transilvania. Căutăm filmul lui Coppola din 1992.","Contele Dracula","Dracula / Bram Stoker’s Dracula","Ce legătură de familie avea regizorul cu omul căruia i-a încredințat efectele vizuale?","Era fiul său, Roman Coppola, pasionat de trucuri de magie."],
  ["Ultima rundă","Pe consola NES, în 1987, sportivul din imagine te aștepta la capătul unei serii de meciuri de box.","Mike Tyson","Mike Tyson’s Punch-Out!! / Punch-Out!!","Ce s-a întâmplat cu adversarul final în reeditarea de după expirarea licenței?","Nintendo a înlocuit boxerul real cu un adversar fictiv."]
];
// Keep the original IDs stable for saved games and the host's local cards.
const CINEMA_ID = "film-joc-franciza-fun-fact";
const cinemaKinds = ["Filme","Seriale","Jocuri"];
const cinemaCategories = [0,1,0,0,0,0,1,0,2,0,0,2];
const cinemaExtras = [
  [0,"Ultima traversare","În filmul lui James Cameron din 1997, acest căpitan pleacă din Southampton cu un transatlantic considerat de nescufundat.","Edward John Smith / Căpitanul Smith","Titanic","În ce oraș trebuia să se termine călătoria inaugurală?","New York. Nava a plecat din Southampton pe 10 aprilie 1912.","https://www.titanicbelfast.com/history-of-titanic/titanic-stories/titanic-s-maiden-voyage-the-cherbourg-connection"],
  [1,"Mintea sclipitoare","Geoffrey Rush îl joacă la maturitate în primul sezon al antologiei National Geographic. În al doilea sezon îl cunoaștem pe Picasso.","Albert Einstein","Genius","Pentru care efect a primit Nobelul pentru Fizică — fotoelectric, Doppler sau de seră?","Efectul fotoelectric. Premiul din 1921 a menționat explicit legea acestui efect.","https://www.nobel.mpg.de/en/albert-einstein"],
  [2,"Pe malul Nilului","În al șaselea joc de strategie pe ture din seria lui Sid Meier, această regină conduce Egiptul. Ridici minuni și întemeiezi orașe.","Cleopatra a VII-a / Cleopatra","Sid Meier’s Civilization VI / Civilization 6","În jocul de bază, când un vecin trimite o rută comercială spre Egipt, el primește hrană. Ce primește Egiptul — aur, știință sau cultură?","Aur. Egiptul primește un bonus de 2 aur pe rută.","https://www.civilopedia.net/en-US/standard-rules/leaders/leader_cleopatra/"],
  [0,"Pălăria în două colțuri","Joaquin Phoenix joacă un împărat francez. Filmul din 2023 urmărește atât marile bătălii, cât și relația cu Joséphine.","Napoleon Bonaparte","Napoleon","Cine a regizat filmul și l-a distribuit pe același actor și în Gladiator?","Ridley Scott.","https://www.apple.com/tv-pr/originals/napoleon/"],
  [1,"La altar","Jonathan Rhys Meyers joacă un rege englez care vrea să se despartă de Caterina de Aragon. Serialul poartă numele dinastiei.","Henric al VIII-lea / Henry VIII","The Tudors / Dinastia Tudor","Câte dintre cele șase soții ale regelui au fost decapitate?","Două. Anne Boleyn și Catherine Howard.","https://www.hrp.org.uk/hampton-court-palace/history-and-stories/henry-viii-s-wives-six-queens-six-women/"],
  [2,"Aripi de lemn","În al doilea joc principal al seriei Ubisoft cu asasini, un artist florentin îi construiește lui Ezio o mașină de zburat pentru o misiune în Veneția.","Leonardo da Vinci","Assassin’s Creed II / Assassin’s Creed 2","Scria adesea de la dreapta la stânga, cu litere inversate. Ce obiect din baie te-ar ajuta să-i citești notițele?","O oglindă. Scrisul apare în sensul obișnuit în reflexie.","https://www.mos.org/leonardo/activities/mirror-writing.html"],
  [0,"Jobenul","Daniel Day-Lewis interpretează un președinte american în filmul lui Spielberg din 2012 despre votul pentru abolirea sclaviei.","Abraham Lincoln","Lincoln","În ce fel de clădire se afla președintele când a fost împușcat?","Într-un teatru. Urmărea piesa Our American Cousin la Teatrul Ford.","https://fords.org/wp-content/uploads/2026/04/2026-Lincoln-Assassination-Press-Release-Final.pdf#page=2"],
  [1,"Prohibiția","În serialul HBO despre imperiul lui Nucky Thompson din Atlantic City, Stephen Graham îl joacă pe gangsterul din Chicago supranumit Scarface.","Al Capone","Boardwalk Empire","Pentru ce a primit o sentință de 11 ani de închisoare — contrabandă cu alcool, evaziune fiscală sau jaf?","Evaziunea fiscală. A primit și o amendă de 50.000 de dolari.","https://vault.fbi.gov/Al%20Capone/Al%20Capone%20Part%2028/#page=62"],
  [2,"Stindardul","În campania franceză din al doilea joc al seriei de strategie de la Microsoft, o tânără conduce armata spre Orléans. Începi cu săteni și avansezi prin epoci.","Ioana d’Arc / Jeanne d’Arc / Joan of Arc","Age of Empires II / Age of Empires 2","Împotriva cărei armate lupți pentru eliberarea orașului Orléans?","Armata engleză.","https://www.ageofempires.com/news/join-us-this-weekend-for-the-age-ii-de-campaign-weekend/"],
  [0,"În laborator","Rosamund Pike joacă o cercetătoare care descoperă radiul alături de soțul ei, Pierre. Titlul filmului este un singur cuvânt în engleză.","Marie Curie / Maria Skłodowska-Curie","Radioactive","Ce țară a inspirat numele poloniului, celălalt element descoperit de cei doi?","Polonia, țara natală a cercetătoarei.","https://www.nps.gov/people/manhattan-project-pioneers-marie-curie.htm"],
  [1,"Palatul","În serialul ITV cu Jenna Coleman, o tânără de 18 ani urcă pe tronul britanic în 1837 și se îndrăgostește de prințul Albert.","Regina Victoria","Victoria","Câți copii au avut cei doi — 5, 7 sau 9?","Nouă. Au avut cinci fete și patru băieți.","https://www.english-heritage.org.uk/visit/places/osborne/things-to-do/queen-victorias-children/"],
  [2,"Scânteia","Într-o Londră alternativă, inventatorul îi echipează pe cavalerii Mesei Rotunde cu arme electrice. Jocul de PS4 are anul 1886 în titlu.","Nikola Tesla","The Order: 1886","În „războiul curenților”, Edison susținea curentul continuu. Ce tip de curent susținea rivalul său?","Curentul alternativ (AC).","https://www.energy.gov/articles/war-currents-ac-vs-dc-power"],
  [0,"Rivalul","În filmul lui Miloš Forman, Salieri ne povestește despre talentul unui tânăr compozitor cu un râs inconfundabil, la Viena.","Wolfgang Amadeus Mozart / Mozart","Amadeus","Filmul a primit 11 nominalizări la Oscar. Câte statuete a câștigat — 4, 6 sau 8?","Opt, inclusiv premiul pentru cel mai bun film.","https://www.oscars.org/da/oscars/ceremonies/1985/memorable-moments"],
  [1,"Lovitura de palat","În satira de pe Hulu, Elle Fanning ajunge la curtea Rusiei și încearcă să preia puterea de la soțul ei, Petru al III-lea.","Ecaterina cea Mare / Ecaterina a II-a","The Great","Cum o cheamă pe sora mai mare a actriței principale, și ea actriță?","Dakota Fanning.","https://goldenglobes.com/person/elle-fanning/"],
  [2,"Sub pavilion","În al patrulea joc principal al seriei cu asasini, Edward Kenway navighează în Caraibe alături de acest pirat cu o poreclă legată de înfățișarea lui.","Barbă Neagră / Blackbeard / Edward Teach","Assassin’s Creed IV: Black Flag / Black Flag","Legenda spune că își punea fitiluri aprinse sub pălărie înainte de luptă. Ce efect vizual urmărea?","Să-i iasă fum în jurul capului, ca să-și sperie adversarii.","https://museumofthecapefear.ncdcr.gov/history-go-pirates"],
  [0,"Ultima scrisoare","Un tânăr încearcă să livreze o scrisoare rămasă după moartea autorului tabloului Noapte înstelată. Animația din 2017 e pictată în ulei.","Vincent van Gogh","Loving Vincent","Cam câte cadre au pictat artiștii pentru film — 650, 6.500 sau 65.000?","Aproximativ 65.000. La ele au lucrat 125 de artiști.","https://lovingvincent.com/images/glowne/Loving%20Vincent%20%20Press%20Kit%20US.pdf#page=31"],
  [1,"Moneda de argint","Pe monedă este regele din Wessex care încearcă să unească Anglia. În serial îl are când aliat, când adversar pe Uhtred de Bebbanburg.","Alfred cel Mare / Regele Alfred","The Last Kingdom / Ultimul regat","În titlul englezesc al filmului care continuă serialul, câți regi trebuie să moară?","Șapte. Filmul se numește Seven Kings Must Die.","https://www.netflix.com/title/81460361"],
  [2,"Fără arme","În seria de strategie pe ture a lui Sid Meier, liderul Indiei poate ajunge să folosească arme nucleare. Aici cerem doar numele seriei.","Mahatma Gandhi / Mohandas Gandhi","Civilization / Sid Meier’s Civilization","În 1930, a mers până la mare în semn de protest față de taxa pe un ingredient de bucătărie. Care?","Sarea. Protestul este cunoscut drept Marșul Sării.","https://www.mkgandhi.org/ebks/Gandhi-poster-exhibition-NGM.pdf#page=30"],
  [0,"În familie","Robert Downey Jr. îl interpretează în filmul biografic din 1992 pe comediantul britanic celebru pentru baston, melon și mersul legănat.","Charlie Chaplin","Chaplin","Fiica lui, Geraldine, apare și ea în film. Pe cine joacă din propria familie?","Pe bunica ei, Hannah, mama comediantului.","https://www.theguardian.com/film/movie/93636/chaplin"],
  [1,"Dosar de Birmingham","În serialul BBC despre familia Shelby, acest politician britanic îl trimite pe inspectorul Campbell să recupereze armele furate.","Winston Churchill","Peaky Blinders","Câți actori au interpretat acest politician în cele șase sezoane ale serialului — doi, trei sau patru?","Trei. Andy Nyman, Richard McCabe și Neil Maskell.","https://www.tvmaze.com/characters/60714/peaky-blinders-winston-churchill"],
  [2,"Călăreții stepei","În al patrulea joc principal al seriei de strategie de la Microsoft, campania Imperiul Mongol urmărește cuceririle conducătorului care a unit triburile stepei.","Ginghis Han / Genghis Khan","Age of Empires IV / Age of Empires 4","Cum se numea înainte să primească titlul de mare han — Temüjin, Kublai sau Timur?","Temüjin. Se acceptă și Temujin.","https://www.metmuseum.org/zh/toah/ht/07/eac"],
  [0,"În direct","Colin Firth joacă un rege britanic care apelează la logopedul australian Lionel Logue înainte să vorbească la radio unei țări aflate în război.","George al VI-lea / George VI","Discursul regelui / The King’s Speech","La Oscarurile din 2011, filmul a câștigat tot atâtea statuete ca Inception. Câte — două, patru sau șase?","Patru. A câștigat pentru film, regie, actor principal și scenariu original.","https://www.oscars.org/oscars/ceremonies/2011/memorable-moments"],
  [1,"La curtea din Viena","În serialul Netflix cu Devrim Lingnau, o tânără din Bavaria îl cucerește pe Franz Joseph, deși familia îl pregătea pentru o întâlnire cu sora ei.","Elisabeta de Austria / Sisi / Sissi","Împărăteasa / The Empress / Die Kaiserin","Cât timp era coafată, împărăteasa lua lecții. În ce limbă conversa cu profesorul ei — greacă, japoneză sau suedeză?","Greacă. Folosea timpul lung petrecut la coafat ca să studieze limbi străine.","https://www.sisimuseum-hofburg.at/en/about-the-location/imperial-apartments/rooms/dressing-exercise-room"],
  [2,"Dincolo de Alpi","Într-un joc de strategie cu bătălii în timp real, acest general conduce legiunile romane în campania din Galia. Căutăm al doilea titlu al seriei dedicat Romei antice.","Iulius Cezar / Julius Caesar","Total War: Rome II / Rome II – Caesar in Gaul","Roma e una dintre taberele pe care le poți conduce în această campanie. Câte sunt în total — trei, patru sau șase?","Patru. Roma, arvernii, suebii și nervii.","https://store.steampowered.com/app/261050/Total_War_ROME_II__Caesar_in_Gaul_Campaign_Pack/"],
];
for(const [kind,title,clue,person,production,question,answer,source] of cinemaExtras){
  cinemaCategories.push(kind);
  cinemaDeck.push([title,clue,person,production,question,answer]);
  cinemaSources.push(source);
}
const DEFAULT_FILM_ITEMS = cinemaDeck.map(([title,imageAlt,characterPrompt,franchisePrompt,imageSearchHint,funFactPrompt],i)=>({
  id:"film-item-"+(i+1),title,imageAlt,characterPrompt,franchisePrompt,imageSearchHint,funFactPrompt,
  imageUrl:"assets/cast"+i+([17,28].includes(i)?".png":".jpg"),funFactSourcePageUrl:cinemaSources[i]
}));

// The host's own cards live in this browser, separately from the night's score.
const customCinema=new Map();
const cinemaFields={title:"Titlu scurt pe tablă",imageAlt:"Indiciu sub fotografie",characterPrompt:"Personaj",franchisePrompt:"Film, serial sau joc",imageSearchHint:"Întrebare despre curiozitate",funFactPrompt:"Răspuns la curiozitate"};
function cinemaItem(item) {
  return customCinema.get(item.id)||item;
}
function setCinemaItem(id,data) {
  const prior=customCinema.get(id);
  if(prior?.imageUrl.startsWith("blob:"))URL.revokeObjectURL(prior.imageUrl);
  if(!data)return customCinema.delete(id);
  customCinema.set(id,{...data,id,imageUrl:URL.createObjectURL(data.file)});
}
const cinemaDb=new Promise(resolve=>{
  try{
    const req=indexedDB.open("gameshow-cinema",1);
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
  <p>Înlocuiește un card cu propria fotografie și cele trei răspunsuri. Modificările rămân în acest browser.</p>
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
  const cards=[
    ["character","Personaj","Cum se numește personajul sau sportivul?",item.characterPrompt],
    ["franchise","Franciză","Din ce film, serial sau joc?",item.franchisePrompt],
    ["funFact","Curiozitate",item.imageSearchHint,item.funFactPrompt]
  ];
  return `<section class="cinema-round">
    <figure><img src="${escapeHtml(item.imageUrl)}" alt="Portretul rundei"><figcaption>${escapeHtml(item.imageAlt)}</figcaption></figure>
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
