// Original quiz clues. Reference links are shown only after the bonus reveal.
const CINEMA_ID = "film-joc-franciza-fun-fact";
const CINEMA_DECK_VERSION = "popular-bts-v1";
const cinemaKinds = ["Filme", "Seriale", "Jocuri", "Animație"];
const cinemaDeck = [
  ["0","Armura","Un inventator miliardar își construiește o armură și, după ce lucrează singur, se alătură echipei care apără New Yorkul de o invazie.","Tony Stark / Iron Man","The Avengers / Răzbunătorii (2012)","Cu ani înainte să joace Tony Stark, Robert Downey Jr. discutase deja cu Marvel despre un alt rol. Ce antagonist era în discuție?","Doctor Doom. Jon Favreau a povestit că Marvel se întâlnise cu Downey Jr. pentru acel rol înainte de Iron Man.","https://www.gamesradar.com/robert-downey-jr-doctor-doom-marvel-kevin-feige/"],
  ["1","Ziarul de scandal","Tânăra pe care societatea londoneză o subestimează publică pe ascuns un buletin de scandal, sub un pseudonim.","Penelope Featherington / Penelope Bridgerton","Bridgerton","Nicola Coughlan și Luke Newton au rupt din greșeală o piesă de mobilier în timpul unei scene intime. Ce era?","Un șezlong de interior. Cei doi s-au și fotografiat lângă piesa ruptă.","https://www.digitalspy.com/tv/ustv/a61124473/bridgerton-nicola-coughlan-luke-newton-broken-furniture/"],
  ["2","Doi fugari","Protagonista apare în al doilea trailer al jocului Rockstar alături de Jason. Cei doi ajung prinși într-o conspirație în statul fictiv Leonida.","Lucia Caminos / Lucia","Grand Theft Auto VI / GTA 6","Pe ce consolă a capturat Rockstar imaginile din prezentarea extinsă a jocului — PlayStation 5, Xbox Series X sau Switch 2?","PlayStation 5. Rockstar spune că prezentarea a fost realizată integral din imagini capturate în joc.","https://www.rockstargames.com/VI/an-extended-look"],
  ["3","Bentița","Un băiat blond din Satul Ascuns în Frunze visează să conducă satul și poartă în el o vulpe cu nouă cozi.","Naruto Uzumaki / Naruto","Naruto / Naruto Shippuden","În povestea pilot din 1997, înainte ca seria să ia forma cunoscută, despre ce fel de spirite scria deja Masashi Kishimoto?","Spirite-vulpe. Versiunea pilot era o povestire de sine stătătoare, publicată cu doi ani înainte de serializarea manga.","https://www.viz.com/blog/posts/exclusive-masashi-kishimoto-spotlight-254"],
  ["0","Ultimul loc","Un pilot veteran se întoarce în Formula 1 și intră într-o echipă fictivă, unde face pereche cu debutantul Joshua Pearce.","Sonny Hayes","F1: The Movie / F1 / Formula 1","Ca să obțină monoposturile din film, echipa a pornit de la șasiuri din ce categorie reală?","Formula 2. Au cumpărat șase șasiuri Dallara și le-au modificat cu ajutorul echipei Mercedes de Formula 1.","https://www.formula1.com/en/latest/article/f1-explains-how-f1-the-movie-was-made-with-director-joseph-kosinski.2uaPicSZRTDSK1GoLMLBQ7"],
  ["1","Telefonul roz","Un detectiv consultant locuiește cu un medic militar la 221B Baker Street. Adaptarea BBC mută acțiunea în Londra contemporană.","Sherlock Holmes","Sherlock (BBC)","Ce i s-a furat lui Martin Freeman chiar înainte de audiția pentru Watson, incident despre care spune că aproape l-a costat rolul?","Portofelul. A ajuns la audiție abătut și a avut impresia că n-a dat deloc bine.","https://www.nme.com/news/tv/martin-freeman-reveals-how-he-nearly-blew-sherlock-883716"],
  ["2","Fitil scurt","O trăgătoare cu codițe albastre din Zaun poate schimba între o mitralieră și un lansator de rachete. Căutăm jocul de echipă de pe PC.","Jinx","League of Legends / LoL","Cum a prezentat Riot personajul chiar înainte de lansare — printr-un videoclip muzical animat, o reclamă cu actori sau o bandă desenată tipărită?","Printr-un videoclip muzical animat. Get Jinxed a fost publicat pe canalul oficial League of Legends.","https://www.youtube.com/watch?v=0nlJuwO0GDs"],
  ["1","Diagnostic diferențial","Un medic genial, cu baston și replici acide, rezolvă cazuri pe care ceilalți doctori nu reușesc să le diagnosticheze.","Gregory House / Dr. House","House M.D. / Dr. House","Aflat la filmări în Namibia, Hugh Laurie a înregistrat audiția pentru House într-un loc din hotel cu lumină mai bună. Unde?","În baia hotelului. Lumina a făcut din baie locul potrivit pentru autoaudiție.","https://www.everand.com/book/709049720/House-M-D-The-Official-Guide-to-the-Hit-Medical-Drama"],
  ["0","Scrisoarea","Un băiat crescut de mătușă și unchi primește o scrisoare și află că are loc la o școală de magie. Căutăm primul film.","Harry Potter","Harry Potter și Piatra Filozofală / Harry Potter and the Philosopher’s Stone / Sorcerer’s Stone","În ce fel de loc l-a întâlnit întâmplător producătorul David Heyman pe Daniel Radcliffe, înainte să îl convingă să dea probe pentru Harry?","La teatru. Radcliffe era în public, iar producătorul l-a recunoscut.","https://www.the-independent.com/arts-entertainment/films/features/harry-potter-oral-history-b1956082.html"],
  ["2","Prima noapte","Cu tricou turcoaz și pantaloni albaștri, avatarul clasic adună lemn, face unelte și își construiește adăpost într-o lume din blocuri.","Steve","Minecraft","Creeperul a apărut dintr-o greșeală de modelare. Ce animal încerca să facă Notch când a încurcat dimensiunile?","Un porc. Proporțiile greșite au dat forma creaturii, pe care a păstrat-o în joc.","https://www.minecraft.net/en-us/article/meet-creeper"],
  ["3","Planul de rezervă","Un adolescent din East Gackle pregătește farse elaborate împreună cu prietenul său Danny.","Andy Larkin / Andy","Ce-i cu Andy? / What’s with Andy?","Andy Griffiths spune că băiatul din cărțile care au inspirat serialul e bazat pe cineva real. Pe cine?","Pe el însuși când era copil. Personajul pune în practică inclusiv farse pe care autorul doar le imagina.","https://andygriffiths.com.au/just-books/"],
  ["1","Frații","Un inginer își tatuează pe corp planuri mascate în desene și se lasă închis ca să-și scoată fratele din penitenciar.","Michael Scofield","Prison Break","Cât dura să îi aplice lui Wentworth Miller tatuajul complet pentru filmări — 40 de minute, 2 ore sau 4 ore?","Aproximativ patru ore. Atât spune actorul că dura machiajul când era nevoie de tatuajul complet.","https://www.justjared.com/2014/07/18/prison-breaks-wentworth-miller-to-details-i-feel-more-fully-expressed-after-coming-out/"],
  ["0","Urme în nisip","Fiul unei familii nobile ajunge pe o planetă deșertică unde mai multe case se luptă pentru o resursă esențială. Căutăm filmul din 2021.","Paul Atreides","Dune (2021) / Dune: Part One","Pentru sunetul unui vierme care înghite un utilaj, ce a înregistrat designerul de sunet după ce a încercat și cu furtunul unui aspirator?","Propriul zgomot de aspirare, făcut cu gura. L-a înregistrat cu o lavalieră și l-a încetinit la un sfert din viteză.","https://blog.prosoundeffects.com/mark-mangini-on-his-new-book"],
  ["2","Calul din apus","Membrul unei bande de proscriși e prins între loialitatea față de Dutch și îndoielile despre viitor, într-un western al Rockstar.","Arthur Morgan","Red Dead Redemption 2 / RDR2","Scenariul poveștii principale a depășit ce prag — 200, 1.000 sau 2.000 de pagini?","Peste 2.000 de pagini. Misiunile secundare și replicile ambientale au mai adăugat alte mii.","https://www.gq-magazine.co.uk/article/red-dead-redemption-2-interview"],
  ["1","Pălăria neagră","Un profesor de chimie din Albuquerque intră în lumea traficului de droguri alături de un fost elev și își construiește o identitate secretă.","Walter White","Breaking Bad","De câte duble a avut nevoie Bryan Cranston ca să arunce pizza și s-o facă să aterizeze pe acoperiș?","De una singură. Cranston spune că i-a ieșit din prima.","https://www.routemagazine.us/stories/a-conversation-with-bryan-cranston"],
  ["0","Pălăria de căpitan","Un pirat carismatic încearcă să-și recupereze corabia de la fostul său echipaj. Căutăm primul film al seriei.","Jack Sparrow","Pirații din Caraibe: Blestemul Perlei Negre / Pirates of the Caribbean: The Curse of the Black Pearl","Ce chitarist celebru, care a ajuns să joace și în serie, i-a servit lui Johnny Depp drept inspirație pentru personaj?","Keith Richards, de la The Rolling Stones. Depp l-a menționat printre influențele lui Jack Sparrow.","https://www.festival-cannes.com/en/2011/johnny-depp-jack-sparrow-is-a-weird-combination-of-keith-richard-and-pepe-le-pew/"],
  ["2","Ultima cursă","Un fost contrabandist primește sarcina de a escorta o adolescentă printr-o Americă devastată. Căutăm jocul de la Naughty Dog.","Joel Miller / Joel","The Last of Us / The Last of Us Part I","Troy Baker l-a jucat pe Joel în joc. A apărut și în serialul HBO. A jucat acolo tot rolul lui Joel sau un alt personaj?","Un alt personaj, James, din grupul lui David. Joel este interpretat în serial de Pedro Pascal.","https://www.thewrap.com/last-of-us-episode-8-troy-baker-interview/"],
  ["1","Privirea intensă","O deținută de la Litchfield, cunoscută pentru privirea intensă, îi spune lui Piper «Dandelion» și își dorește să se apropie de ea.","Suzanne Warren / Crazy Eyes","Orange Is the New Black","Uzo Aduba alerga în liceu și în facultate. Pentru ce personaj a dat prima dată probe, înainte să fie distribuită ca Suzanne?","Janae Watson, atleta. Agentul ei credea că experiența la atletism o face potrivită pentru Janae.","https://www.bostonmagazine.com/arts-entertainment/2015/04/19/uzo-aduba-boston-marathon-oitnb-season-3/"],
  ["3","Partenerul galben","Un antrenor la început de drum pornește din Pallet Town și primește un partener electric care refuză adesea să intre în minge.","Ash Ketchum / Satoshi","Pokémon / Pokémon: Indigo League","În dublajul englezesc al anime-ului, vocea obișnuită a lui Pikachu a fost înregistrată din nou în engleză sau s-au păstrat înregistrările japoneze?","S-au păstrat înregistrările japoneze ale actriței Ikue Ōtani.","https://www.howtodrawmanga.com/blogs/peek-at-chu/69336005-pika-chu-an-interview-with-ikue-otani-the-voice-of-pikachu"],
  ["0","Alegerea","Ziua scrie cod. Noaptea caută răspunsuri ca hacker. Un străin îi oferă două pastile și șansa să afle natura realității.","Neo / Thomas Anderson","The Matrix / Matrix","Pentru efectul bullet time, echipa a înconjurat actorul cu mai multe aparate. Ce a folosit în principal pentru acea secvență — aparate foto, camere de supraveghere sau camere de filmat subacvatice?","Aparate foto declanșate pe rând. Echipa de efecte a folosit până la 120.","https://theasc.com/article/the-end-of-the-century-as-we-knew-it-the-1990s/"],
  ["2","Testul imposibil","O participantă la experimente încearcă să evadeze dintr-un laborator cu un dispozitiv care deschide două porți legate. Apare un modul sferic foarte vorbăreț.","Chell","Portal 2","Pe ce actor și cocreator al serialului britanic The Office l-a ales Valve pentru vocea lui Wheatley?","Stephen Merchant. A înregistrat vocea modulului sferic care o însoțește pe Chell.","https://www.youtube.com/watch?v=jt0dt3QGVcc"],
  ["1","Pantofi în Manhattan","O editorialistă din New York scrie despre relații și își povestește întâlnirile cu trei prietene apropiate.","Carrie Bradshaw","Sex and the City / Totul despre sex","Cât a costat tutu-ul din genericul serialului, potrivit creatoarei de costume — 5, 50 sau 500 de dolari?","5 dolari. Patricia Field l-a găsit într-un coș dintr-un showroom.","https://www.vogue.com/article/sex-in-the-city-costumes-patricia-field-book"],
  ["0","În tabără","Un consultant dintr-un parc cu dinozauri antrenează un grup de velociraptori. Căutăm filmul din 2015.","Owen Grady","Jurassic World","Ca să stabilească mișcările celor patru velociraptori, echipa ILM a pus patru persoane să-i interpreteze. Din ce departament veneau?","Erau animatori de la Industrial Light & Magic. Și-au jucat propriile referințe pentru mișcările raptorilor.","https://www.fxguide.com/fxfeatured/a-whole-new-jurassic-world/"],
  ["2","Pălăria roșie","Un instalator cu mustață călătorește prin regate cu o șapcă vie, într-un joc 3D de pe Nintendo Switch.","Mario","Super Mario Odyssey","Pentru noua mecanică, creatorii au vrut ca Mario să arunce ceva ce fanii recunosc imediat. Ce obiect au ales?","Șapca roșie. Regizorul Kenta Motokura a explicat că echipa voia să pornească de la un obiect deja familiar.","https://www.gq.com/story/super-mario-odyssey-director"],
  ["1","Apartamentul mov","O bucătăreasă competitivă locuiește într-un apartament cu pereți mov din New York. Îi place să organizeze totul și e sora lui Ross.","Monica Geller","Friends / Prietenii tăi","Ce rol i-au oferit inițial producătorii lui Courteney Cox, înainte ca ea să le spună că se vede în rolul Monicăi?","Rachel. Courteney Cox a preferat rolul Monicăi, iar Rachel a fost interpretată de Jennifer Aniston.","https://www.vanityfair.com/hollywood/2012/04/friends-oral-history-jennifer-aniston-rachel-green"],
  ["0","Instantaneul","Un adolescent fotograf din New York descoperă că poate urca pe pereți după o mușcătură. Căutăm filmul lui Sam Raimi din 2002.","Peter Parker / Spider-Man","Spider-Man (2002)","Cum a fost filmată prinderea tăvii și a mâncării în cantină — cu obiecte reale sau cu mâncarea adăugată digital?","Cu obiecte reale. Tobey Maguire chiar a prins tava și mâncarea. Echipa a folosit o substanță lipicioasă pe tavă și a repetat scena de multe ori.","https://www.the-independent.com/arts-entertainment/films/news/that-spiderman-tray-scene-wasn-t-cgi-took-tobey-maguire-156-takes-a7358816.html"],
  ["2","Două măști","Un tânăr erou din Brooklyn patrulează New Yorkul în pereche cu Peter, în jocul Insomniac pentru PS5 din 2023.","Miles Morales","Marvel’s Spider-Man 2 / Spider-Man 2","Pentru ca eroii să traverseze mai repede harta extinsă, ce a adăugat Insomniac pe lângă legănatul pe pânze?","Aripi de pânză pentru planare. Curenții de aer pot accelera zborul.","https://blog.playstation.com/2023/05/24/marvels-spider-man-2-gameplay-revealed/"],
  ["1","Lumini în perete","O fată cu puteri telekinetice evadează dintr-un laborator și se împrietenește cu niște copii din Hawkins.","Eleven / Unsprezece / Jane Hopper","Stranger Things","Pentru lookul din primul sezon, Millie Bobby Brown a purtat o perucă sau chiar și-a tuns părul?","Chiar și-a tuns părul. Pentru sezoane ulterioare, departamentul de coafură a recreat lookul cu perucă.","https://www.netflix.com/tudum/articles/everything-to-know-about-elevens-shaved-head-in-stranger-things"],
  ["3","Bizonul zburător","Un băiat cu o săgeată albastră pe cap poate învăța să stăpânească toate cele patru elemente. Căutăm serialul animat original.","Aang","Avatar: The Last Airbender / Avatar: Legenda lui Aang","Ca luptele din animație să pară credibile, echipa și-a construit mișcările pornind de la coregrafie de dans, lupte de wrestling sau arte marțiale chinezești?","Arte marțiale chinezești. Consultantul Sifu Kisu a lucrat cu echipa ca stilurile de luptă să se distingă.","https://www.youtube.com/watch?v=DJ86QWzI2Wo"],
  ["0","Singur de Crăciun","Un băiat rămâne singur acasă de Crăciun și își apără casa cu capcane improvizate. Căutăm primul film.","Kevin McCallister / Kevin","Home Alone / Singur acasă","În scena cu loțiunea după ras, ce a făcut Macaulay Culkin diferit față de indicația regizorului?","Și-a ținut palmele lipite de obraji în timp ce țipa. Indicația era să le îndepărteze imediat.","https://www.justjared.com/2024/12/27/home-alone-director-reveals-macaulay-culkin-partly-improvised-an-iconic-scene/"],
  ["2","Ieșirea de jos","Un prinț din lumea subpământeană încearcă din nou și din nou să iasă la suprafață. Căutăm primul joc Supergiant din serie.","Zagreus","Hades","Pentru aniversarea jocului, Supergiant a înregistrat o versiune orchestrală a piesei finale In the Blood. În ce studio londonez celebru a înregistrat orchestra?","Abbey Road, Studio 1.","https://www.supergiantgames.com/blog/hades-five-year-anniversary/"],
  ["1","Mâna dreaptă","Un tânăr cu memorie excepțională începe să lucreze cu Harvey Specter la o firmă de avocatură, deși îi lipsește o diplomă esențială.","Mike Ross","Suits / Costume","În prima variantă a scenariului, Mike și Harvey aveau o altă meserie. Ce erau înainte să fie rescriși ca avocați?","Bancheri de investiții. Creatorul Aaron Korsh lucrase chiar el în domeniu.","https://www.netflix.com/tudum/articles/suits-reunion-atx-tv-festival-recap"],
  ["0","Ultima petală","O tânără își ia locul tatălui într-un castel vrăjit. Căutăm lungmetrajul Disney cu Emma Watson.","Belle","Beauty and the Beast / Frumoasa și Bestia (2017)","Ce purta Dan Stevens la picioare când a filmat valsul cu Emma Watson, ca să aibă înălțimea Bestiei?","Picioroange. A dansat cu ele și cu un costum de captură a mișcării.","https://www.notquitesusie.com/2017/03/exclusive-interview-emma-watson-belle-dan-stevens-beast-beauty-beast.html"],
  ["2","Garda de nord","Un fost zeu războinic pleacă prin ținuturile nordice cu fiul său, pentru a împrăștia cenușa soției. Căutăm jocul din 2018.","Kratos","God of War (2018)","Ce regulă și-a impus echipa pentru cameră, de la începutul jocului până la final?","Un cadru continuu, fără tăieturi vizibile, inclusiv între scene și gameplay.","https://sms.playstation.com/stories/evolving-our-tech-building-powerful-and-unique-game-talented-creatives"],
  ["1","Mâna de ajutor","O elevă cu umor macabru intră la Academia Nevermore și anchetează o serie de atacuri. Căutăm serialul cu Jenna Ortega.","Wednesday Addams","Wednesday","Ce meserie are Victor Dorobanțu, românul care joacă mâna vie din serial?","Este magician. Echipa a folosit jocul mâinii lui în scenele cu Thing.","https://www.netflix.com/tudum/articles/wednesday-season-2-character-cast-guide"],
  ["0","Arena","Un general roman trădat ajunge sclav și luptă în arenă. Caută să-l confrunte pe împăratul Commodus în filmul din 2000.","Maximus Decimus Meridius / Maximus","Gladiator","După moartea lui Oliver Reed în timpul filmărilor, ce a refolosit echipa ca să-i poată încheia povestea lui Proximo?","Cadre cu Reed filmate anterior, integrate în scenele rescrise. Producătorul Doug Wick a povestit cum au reconstruit astfel dialogul cu Maximus.","https://comicbook.com/movies/news/gladiator-interview-doug-wick-20th-anniversary-blu-ray-russell-crowe/"],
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
