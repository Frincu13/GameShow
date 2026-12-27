// Original quiz clues. Reference links are shown only after the bonus reveal.
const CINEMA_ID = "film-joc-franciza-fun-fact";
const CINEMA_DECK_VERSION = "popular-bts-v2";
const cinemaKinds = ["Filme", "Seriale", "Jocuri", "Animație"];
const cinemaDeck = [
  ["0","Armura","Un inventator miliardar își construiește o armură și, după ce lucrează singur, se alătură echipei care apără New Yorkul de o invazie.","Tony Stark / Iron Man","The Avengers / Răzbunătorii (2012)","Cu ani înainte să joace Tony Stark, Robert Downey Jr. discutase deja cu Marvel despre un alt rol. Ce antagonist era în discuție?","Doctor Doom. Jon Favreau a povestit că Marvel se întâlnise cu Downey Jr. pentru acel rol înainte de Iron Man.","https://www.gamesradar.com/robert-downey-jr-doctor-doom-marvel-kevin-feige/"],
  ["1","Ziarul de scandal","Tânăra pe care societatea londoneză o subestimează publică pe ascuns un buletin de scandal, sub un pseudonim.","Penelope Featherington / Penelope Bridgerton","Bridgerton","Nicola Coughlan și Luke Newton au rupt din greșeală o piesă de mobilier în timpul unei scene intime. Ce era?","Un șezlong de interior. Cei doi s-au și fotografiat lângă piesa ruptă.","https://www.digitalspy.com/tv/ustv/a61124473/bridgerton-nicola-coughlan-luke-newton-broken-furniture/"],
  ["2","Doi fugari","Protagonista apare în al doilea trailer al jocului Rockstar alături de Jason. Cei doi ajung prinși într-o conspirație în statul fictiv Leonida.","Lucia Caminos / Lucia","Grand Theft Auto VI / GTA 6","Primul trailer avea deja o oră oficială de lansare. Ce a făcut Rockstar să îl publice cu o seară mai devreme?","Trailerul a fost scurs pe internet. Rockstar a publicat versiunea oficială imediat după scurgere.","https://www.videogameschronicle.com/news/the-gta-6-trailer-has-allegedly-leaked-online/"],
  ["3","Bentița","Un băiat blond din Satul Ascuns în Frunze visează să conducă satul și poartă în el o vulpe cu nouă cozi.","Naruto Uzumaki / Naruto","Naruto / Naruto Shippuden","Când se apropia de finalul manga, Masashi Kishimoto spunea că e căsătorit de zece ani. În ce fel de vacanță încă nu apucase să plece?","În luna de miere. Kishimoto a spus că își dorea în sfârșit să meargă după ce încheia seria.","https://www.fanverse.org/threads/jump-festa-2014-kishimoto-interview.1011441/"],
  ["0","Ultimul loc","Un pilot veteran se întoarce în Formula 1 și intră într-o echipă fictivă, unde face pereche cu debutantul Joshua Pearce.","Sonny Hayes","F1: The Movie / F1 / Formula 1","Ca să obțină monoposturile din film, echipa a pornit de la șasiuri din ce categorie reală?","Formula 2. Au cumpărat șase șasiuri Dallara și le-au modificat cu ajutorul echipei Mercedes de Formula 1.","https://www.formula1.com/en/latest/article/f1-explains-how-f1-the-movie-was-made-with-director-joseph-kosinski.2uaPicSZRTDSK1GoLMLBQ7"],
  ["1","Telefonul roz","Un detectiv consultant locuiește cu un medic militar la 221B Baker Street. Adaptarea BBC mută acțiunea în Londra contemporană.","Sherlock Holmes","Sherlock (BBC)","Ce i s-a furat lui Martin Freeman chiar înainte de audiția pentru Watson, incident despre care spune că aproape l-a costat rolul?","Portofelul. A ajuns la audiție abătut și a avut impresia că n-a dat deloc bine.","https://www.nme.com/news/tv/martin-freeman-reveals-how-he-nearly-blew-sherlock-883716"],
  ["2","Fitil scurt","O trăgătoare cu codițe albastre din Zaun poate schimba între o mitralieră și un lansator de rachete. Căutăm jocul de echipă de pe PC.","Jinx","League of Legends / LoL","Ce fel de material a lansat Riot ca să prezinte personajul chiar înainte să intre în joc?","Printr-un videoclip muzical animat. Get Jinxed a fost publicat pe canalul oficial League of Legends.","https://www.youtube.com/watch?v=0nlJuwO0GDs"],
  ["1","Diagnostic diferențial","Un medic genial, cu baston și replici acide, rezolvă cazuri pe care ceilalți doctori nu reușesc să le diagnosticheze.","Gregory House / Dr. House","House M.D. / Dr. House","Aflat la filmări în Namibia, Hugh Laurie a înregistrat audiția pentru House într-un loc din hotel cu lumină mai bună. Unde?","În baia hotelului. Lumina a făcut din baie locul potrivit pentru autoaudiție.","https://www.everand.com/book/709049720/House-M-D-The-Official-Guide-to-the-Hit-Medical-Drama"],
  ["0","Scrisoarea","Un băiat crescut de mătușă și unchi primește o scrisoare și află că are loc la o școală de magie. Căutăm primul film.","Harry Potter","Harry Potter și Piatra Filozofală / Harry Potter and the Philosopher’s Stone / Sorcerer’s Stone","În ce fel de loc l-a întâlnit întâmplător producătorul David Heyman pe Daniel Radcliffe, înainte să îl convingă să dea probe pentru Harry?","La teatru. Radcliffe era în public, iar producătorul l-a recunoscut.","https://www.the-independent.com/arts-entertainment/films/features/harry-potter-oral-history-b1956082.html"],
  ["2","Prima noapte","Cu tricou turcoaz și pantaloni albaștri, avatarul clasic adună lemn, face unelte și își construiește adăpost într-o lume din blocuri.","Steve","Minecraft","Creeperul a apărut dintr-o greșeală de modelare. Ce animal încerca să facă Notch când a încurcat dimensiunile?","Un porc. Proporțiile greșite au dat forma creaturii, pe care a păstrat-o în joc.","https://www.minecraft.net/en-us/article/meet-creeper"],
  ["3","Planul de rezervă","Un adolescent din East Gackle pregătește farse elaborate împreună cu prietenul său Danny.","Andy Larkin / Andy","Ce-i cu Andy? / What’s with Andy?","Andy Griffiths spune că băiatul din cărțile care au inspirat serialul e bazat pe cineva real. Pe cine?","Pe el însuși când era copil. Personajul pune în practică inclusiv farse pe care autorul doar le imagina.","https://andygriffiths.com.au/just-books/"],
  ["1","Frații","Un inginer își tatuează pe corp planuri mascate în desene și se lasă închis ca să-și scoată fratele din penitenciar.","Michael Scofield","Prison Break","Cam cât dura să-i aplice lui Wentworth Miller tatuajul complet pentru o zi de filmare?","Aproximativ patru ore. Atât spune actorul că dura machiajul când era nevoie de tatuajul complet.","https://www.justjared.com/2014/07/18/prison-breaks-wentworth-miller-to-details-i-feel-more-fully-expressed-after-coming-out/"],
  ["0","Urme în nisip","Fiul unei familii nobile ajunge pe o planetă deșertică unde mai multe case se luptă pentru o resursă esențială. Căutăm filmul din 2021.","Paul Atreides","Dune (2021) / Dune: Part One","Pentru sunetul unui vierme care înghite un utilaj, ce a înregistrat designerul de sunet după ce a încercat și cu furtunul unui aspirator?","Propriul zgomot de aspirare, făcut cu gura. L-a înregistrat cu o lavalieră și l-a încetinit la un sfert din viteză.","https://blog.prosoundeffects.com/mark-mangini-on-his-new-book"],
  ["2","Calul din apus","Membrul unei bande de proscriși e prins între loialitatea față de Dutch și îndoielile despre viitor, într-un western al Rockstar.","Arthur Morgan","Red Dead Redemption 2 / RDR2","Rockstar a animat un detaliu la cai care se schimbă atunci când ajungi în zone cu ger. Ce li se micșorează de la frig?","Testiculele. Dan Houser a discutat despre detaliu într-un interviu cu Lex Fridman.","https://lexfridman.com/dan-houser-transcript"],
  ["1","Pălăria neagră","Un profesor de chimie din Albuquerque intră în lumea traficului de droguri alături de un fost elev și își construiește o identitate secretă.","Walter White","Breaking Bad","De câte duble a avut nevoie Bryan Cranston ca să arunce pizza și s-o facă să aterizeze pe acoperiș?","De una singură. Cranston spune că i-a ieșit din prima.","https://www.routemagazine.us/stories/a-conversation-with-bryan-cranston"],
  ["0","Pălăria de căpitan","Un pirat carismatic încearcă să-și recupereze corabia de la fostul său echipaj. Căutăm primul film al seriei.","Jack Sparrow","Pirații din Caraibe: Blestemul Perlei Negre / Pirates of the Caribbean: The Curse of the Black Pearl","Cărei vedete din România i-ar fi promis Johnny Depp că îi va fi naș de cununie?","Fulgy. El a spus că Johnny Depp i-ar fi promis că îi va fi naș de cununie.","https://spynews.ro/monden/showbiz-intern/margherita-de-la-clejani-imagine-de-colectie-alaturi-de-johnny-depp-celebrul-actor-este-apropiat-de-familia-vedetei-foto-309110.html"],
  ["2","Costumul în carouri","Un bărbat într-un costum în carouri îi întinde o ambuscadă unui curier în deșert. Urmele lui duc către cazinourile din Mojave.","Benny","Fallout: New Vegas","Matthew Perry, care îi dă voce lui Benny, a povestit la Ellen cât de mult juca Fallout 3. Ce daruri i-a adus prezentatoarei?","O consolă Xbox 360 și o copie a jocului Fallout 3. Unul dintre producători spune că apariția la emisiune i-a atras atenția asupra actorului.","https://www.engadget.com/2010-08-14-how-ellen-degeneres-got-matthew-perry-his-role-in-fallout-new-v.html"],
  ["1","Privirea intensă","O deținută de la Litchfield, cunoscută pentru privirea intensă, îi spune lui Piper «Dandelion» și își dorește să se apropie de ea.","Suzanne Warren / Crazy Eyes","Orange Is the New Black","Uzo Aduba povestește că voia să renunțe la actorie în ziua când a aflat că a primit rolul. Cam cât a trecut de la decizia ei până la telefon?","Aproximativ 45 de minute. Întârziase la o audiție pentru alt serial și era convinsă că își ratase șansa.","https://www.wbur.org/npr/434969744/random-questions-with-uzo-aduba"],
  ["3","Partenerul galben","Un antrenor la început de drum pornește din Pallet Town și primește un partener electric care refuză adesea să intre în minge.","Ash Ketchum / Satoshi","Pokémon / Pokémon: Indigo League","Ce a păstrat echipa de dublaj englezesc din înregistrările originale ale lui Pikachu?","S-au păstrat înregistrările japoneze ale actriței Ikue Ōtani.","https://www.howtodrawmanga.com/blogs/peek-at-chu/69336005-pika-chu-an-interview-with-ikue-otani-the-voice-of-pikachu"],
  ["0","Alegerea","Ziua scrie cod. Noaptea caută răspunsuri ca hacker. Un străin îi oferă două pastile și șansa să afle natura realității.","Neo / Thomas Anderson","The Matrix / Matrix","Cam câte aparate foto a folosit echipa, la maximum, ca să obțină efectul bullet time?","Până la 120 de aparate foto, declanșate pe rând ca să simuleze mișcarea camerei în jurul actorilor.","https://theasc.com/article/the-end-of-the-century-as-we-knew-it-the-1990s/"],
  ["2","De pe praștie","Pasărea roșie cu sprâncene groase pornește la atac după ce porcii îi fură ouăle. În jocul original, o lansezi către construcțiile lor.","Red / Pasărea Roșie","Angry Birds","Ce epidemie apărută în știri în perioada dezvoltării i-a inspirat pe creatorii de la Rovio să aleagă porci drept adversari?","Gripa porcină. Creatorii au povestit că epidemia era în știri când lucrau la idee.","https://blogs.windows.com/devices/2011/10/27/happy-birds-hit-game-headed-to-millions-of-new-devices/"],
  ["1","Pantofi în Manhattan","O editorialistă din New York scrie despre relații și își povestește întâlnirile cu trei prietene apropiate.","Carrie Bradshaw","Sex and the City / Totul despre sex","Cât a costat tutu-ul din genericul serialului, potrivit creatoarei de costume?","5 dolari. Patricia Field l-a găsit într-un coș dintr-un showroom.","https://www.vogue.com/article/sex-in-the-city-costumes-patricia-field-book"],
  ["0","În tabără","Un consultant dintr-un parc cu dinozauri antrenează un grup de velociraptori. Căutăm filmul din 2015.","Owen Grady","Jurassic World","Ca să stabilească mișcările celor patru velociraptori, echipa ILM a pus patru persoane să-i interpreteze. Din ce departament veneau?","Erau animatori de la Industrial Light & Magic. Și-au jucat propriile referințe pentru mișcările raptorilor.","https://www.fxguide.com/fxfeatured/a-whole-new-jurassic-world/"],
  ["2","O dispariție în cartier","O femeie cu rochie roșie, căsătorită cu Mortimer, devine subiectul unuia dintre cele mai cunoscute mistere dintr-o serie de simulatoare de viață.","Bella Goth","The Sims / The Sims 2","La primele probe pentru Simlish, actorul Stephen Kearin a încercat fără succes să combine limbi reale. Cum au ajuns actorii să creeze replicile?","Au improvizat sunete și cuvinte fără sens, ca într-un joc de improvizație. Din schimburile lor s-a născut Simlish.","https://www.vice.com/en/article/sims-game-an-oral-history/"],
  ["1","Apartamentul mov","O bucătăreasă competitivă locuiește într-un apartament cu pereți mov din New York. Îi place să organizeze totul și e sora lui Ross.","Monica Geller","Friends / Prietenii tăi","Ce rol i-au oferit inițial producătorii lui Courteney Cox, înainte ca ea să le spună că se vede în rolul Monicăi?","Rachel. Courteney Cox a preferat rolul Monicăi, iar Rachel a fost interpretată de Jennifer Aniston.","https://www.vanityfair.com/hollywood/2012/04/friends-oral-history-jennifer-aniston-rachel-green"],
  ["0","Instantaneul","Un adolescent fotograf din New York descoperă că poate urca pe pereți după o mușcătură. Căutăm filmul lui Sam Raimi din 2002.","Peter Parker / Spider-Man","Spider-Man (2002)","În scena când Peter prinde tava și mâncarea din cantină, ce truc a folosit echipa ca tava să rămână pe mâna lui Tobey Maguire?","Au fixat tava de mâna lui cu un adeziv. Maguire a prins efectiv mâncarea, după multe duble.","https://www.independent.co.uk/arts-entertainment/films/news/that-spiderman-tray-scene-wasn-t-cgi-took-tobey-maguire-156-takes-a7358816.html"],
  ["2","Două măști","Un tânăr erou din Brooklyn patrulează New Yorkul în pereche cu Peter, în jocul Insomniac pentru PS5 din 2023.","Miles Morales","Marvel’s Spider-Man 2 / Spider-Man 2","Pentru ca eroii să traverseze mai repede harta extinsă, ce a adăugat Insomniac pe lângă legănatul pe pânze?","Aripi de pânză pentru planare. Curenții de aer pot accelera zborul.","https://blog.playstation.com/2023/05/24/marvels-spider-man-2-gameplay-revealed/"],
  ["1","Lumini în perete","O fată cu puteri telekinetice evadează dintr-un laborator și se împrietenește cu niște copii din Hawkins.","Eleven / Unsprezece / Jane Hopper","Stranger Things","Eleven adoră vafele Eggo. Ce ținea Millie Bobby Brown lângă ea ca să nu fie nevoită să înghită vafele la fiecare dublă?","O găletușă în care putea să scuipe vafele între duble.","https://www.syfy.com/syfy-wire/millie-bobby-brown-doesnt-like-eggo-waffles"],
  ["3","Bizonul zburător","Un băiat cu o săgeată albastră pe cap poate învăța să stăpânească toate cele patru elemente. Căutăm serialul animat original.","Aang","Avatar: The Last Airbender / Avatar: Legenda lui Aang","Bizonul zburător Appa și lemurul Momo scot sunete foarte diferite. Câți actori au fost necesari pentru vocile lor?","Un singur actor. Dee Bradley Baker i-a interpretat pe amândoi și a dat voce și altor creaturi din serial.","https://www.youtube.com/watch?v=ZUQsh0P5LGk"],
  ["0","Singur de Crăciun","Un băiat rămâne singur acasă de Crăciun și își apără casa cu capcane improvizate. Căutăm primul film.","Kevin McCallister / Kevin","Home Alone / Singur acasă","Joe Pesci i-a lăsat lui Macaulay Culkin o cicatrice la o repetiție. Ce a făcut cu degetul lui Kevin când exersa scena în care îl amenință?","L-a mușcat. Culkin spune că mușcătura i-a lăsat o cicatrice.","https://www.afi.com/news/afi-movie-club-home-alone/"],
  ["2","Ieșirea de jos","Un prinț din lumea subpământeană încearcă din nou și din nou să iasă la suprafață. Căutăm primul joc Supergiant din serie.","Zagreus","Hades","Pentru aniversarea jocului, Supergiant a înregistrat o versiune orchestrală a piesei finale In the Blood. În ce studio londonez celebru a înregistrat orchestra?","Abbey Road, Studio 1.","https://www.supergiantgames.com/blog/hades-five-year-anniversary/"],
  ["1","Mâna dreaptă","Un tânăr cu memorie excepțională începe să lucreze cu Harvey Specter la o firmă de avocatură, deși îi lipsește o diplomă esențială.","Mike Ross","Suits / Costume","În prima variantă a scenariului, Mike și Harvey aveau o altă meserie. Ce erau înainte să fie rescriși ca avocați?","Bancheri de investiții. Creatorul Aaron Korsh lucrase chiar el în domeniu.","https://www.netflix.com/tudum/articles/suits-reunion-atx-tv-festival-recap"],
  ["0","Ultima petală","O tânără își ia locul tatălui într-un castel vrăjit. Căutăm lungmetrajul Disney cu Emma Watson.","Belle","Beauty and the Beast / Frumoasa și Bestia (2017)","Ce purta Dan Stevens la picioare când a filmat valsul cu Emma Watson, ca să aibă înălțimea Bestiei?","Picioroange. A dansat cu ele și cu un costum de captură a mișcării.","https://www.notquitesusie.com/2017/03/exclusive-interview-emma-watson-belle-dan-stevens-beast-beauty-beast.html"],
  ["2","Iarna lungă","Un fost zeu războinic încearcă să-și protejeze fiul, Atreus, în timp ce iarna dinaintea sfârșitului lumii apasă asupra celor nouă tărâmuri.","Kratos","God of War Ragnarök","Când a câștigat premiul pentru interpretarea lui Kratos, Christopher Judge a stabilit recordul pentru cel mai lung discurs de la The Game Awards. Cât a vorbit?","7 minute și 59 de secunde. Pentru joc, se acceptă și aproximativ 8 minute.","https://www.guinnessworldrecords.com/world-records/735017-longest-speech-at-the-game-awards"],
  ["1","Mâna de ajutor","O elevă cu umor macabru intră la Academia Nevermore și anchetează o serie de atacuri. Căutăm serialul cu Jenna Ortega.","Wednesday Addams","Wednesday","Ce meserie are Victor Dorobanțu, românul care joacă mâna vie din serial?","Este magician. Echipa a folosit jocul mâinii lui în scenele cu Thing.","https://www.netflix.com/tudum/articles/wednesday-season-2-character-cast-guide"],
  ["0","Coiful","Moștenitorul tronului Gondorului pornește cu Legolas și Gimli pe urmele a doi hobbiți răpiți. Căutăm al doilea film al trilogiei lui Peter Jackson.","Aragorn","Stăpânul Inelelor: Cele două turnuri / The Lord of the Rings: The Two Towers","Peter Jackson a crezut că țipătul lui Viggo Mortensen după ce lovește un coif era pur actoricesc. Ce i se întâmplase de fapt?","Își rupsese două degete de la picior. Dubla în care a țipat de durere a rămas în film.","https://secondtrack.org/commentary/the-lord-of-the-rings-the-two-towers-2002"],
];
const cinemaCategories = cinemaDeck.map(([kind]) => kind);
const cinemaSources = cinemaDeck.map(row => row[7]).filter(Boolean);
const DEFAULT_FILM_ITEMS = cinemaDeck.map(([, title, imageAlt, characterPrompt, franchisePrompt, imageSearchHint, funFactPrompt, source], i) => ({
  id: "film-item-" + (i + 1),
  title, imageAlt, characterPrompt, franchisePrompt, imageSearchHint, funFactPrompt,
  imageUrl: `assets/personaje/${String(i + 1).padStart(2, "0")}.jpg`,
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
