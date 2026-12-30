// Original quiz clues. Reference links are shown only after the bonus reveal.
const CINEMA_ID = "film-joc-franciza-fun-fact";
const CINEMA_OPENING_CARD = "film-item-16";
const CINEMA_CORRECT_REWARD = 1000;
const CINEMA_BLIND_REWARD = 10000;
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
  ["3","Planul de rezervă","Un adolescent din East Gackle pregătește farse elaborate împreună cu prietenul său Danny.","Andy Larkin / Andy","Ce-i cu Andy? / What’s with Andy?","Echipa serialului folosea segmentele «Doodle Vision» în care Andy oprea acțiunea și comenta. Cum arătau vizual aceste segmente?","Erau desenate în alb și negru.","https://www.c21media.net/news/cinegroupe-shoots-whats-with-andy/"],
  ["1","Frații","Un inginer își tatuează pe corp planuri mascate în desene și se lasă închis ca să-și scoată fratele din penitenciar.","Michael Scofield","Prison Break","Cam cât dura să-i aplice lui Wentworth Miller tatuajul complet pentru o zi de filmare?","Aproximativ patru ore. Atât spune actorul că dura machiajul când era nevoie de tatuajul complet.","https://www.justjared.com/2014/07/18/prison-breaks-wentworth-miller-to-details-i-feel-more-fully-expressed-after-coming-out/"],
  ["0","Urme în nisip","Fiul unei familii nobile ajunge pe o planetă deșertică unde mai multe case se luptă pentru o resursă esențială. Căutăm filmul din 2021.","Paul Atreides","Dune (2021) / Dune: Part One","Pentru sunetul unui vierme care înghite un utilaj, ce a înregistrat designerul de sunet după ce a încercat și cu furtunul unui aspirator?","Propriul zgomot de aspirare, făcut cu gura. L-a înregistrat cu o lavalieră și l-a încetinit la un sfert din viteză.","https://blog.prosoundeffects.com/mark-mangini-on-his-new-book"],
  ["2","Calul din apus","Membrul unei bande de proscriși e prins între loialitatea față de Dutch și îndoielile despre viitor, într-un western al Rockstar.","Arthur Morgan","Red Dead Redemption 2 / RDR2","Rockstar a animat un detaliu la cai care se schimbă atunci când ajungi în zone cu ger. Ce li se micșorează de la frig?","Testiculele. Dan Houser a discutat despre detaliu într-un interviu cu Lex Fridman.","https://lexfridman.com/dan-houser-transcript"],
  ["1","Pălăria neagră","Un profesor de chimie din Albuquerque intră în lumea traficului de droguri alături de un fost elev și își construiește o identitate secretă.","Walter White","Breaking Bad","De câte duble a avut nevoie Bryan Cranston ca să arunce pizza și s-o facă să aterizeze pe acoperiș?","De una singură. Cranston spune că i-a ieșit din prima.","https://www.routemagazine.us/stories/a-conversation-with-bryan-cranston"],
  ["0","Pălăria de căpitan","Un pirat carismatic încearcă să-și recupereze corabia de la fostul său echipaj. Căutăm primul film al seriei.","Jack Sparrow","Pirații din Caraibe: Blestemul Perlei Negre / Pirates of the Caribbean: The Curse of the Black Pearl","Cărei vedete din România i-ar fi promis Johnny Depp că îi va fi naș de cununie?","Fulgy. El a spus că Johnny Depp i-ar fi promis că îi va fi naș de cununie.","https://spynews.ro/monden/showbiz-intern/margherita-de-la-clejani-imagine-de-colectie-alaturi-de-johnny-depp-celebrul-actor-este-apropiat-de-familia-vedetei-foto-309110.html"],
  ["2","Lovitura de pe copertă","Un atacant portughez de la Real Madrid apare pe coperta ediției EA Sports lansate în 2017. Căutăm numele jocului, nu anul lansării.","Cristiano Ronaldo","FIFA 18","În ce oraș a instalat EA un studio mobil ca să înregistreze mișcările lui Cristiano Ronaldo pentru joc?","Madrid. EA a captat inclusiv accelerația, ritmul de alergare și tehnica de șut.","https://news.ea.com/press-releases/press-releases-details/2017/Cristiano-Ronaldo-Named-Global-Cover-Star-for-EA-SPORTS-FIFA-18/default.aspx"],
  ["1","Privirea intensă","O deținută de la Litchfield, cunoscută pentru privirea intensă, îi spune lui Piper «Dandelion» și își dorește să se apropie de ea.","Suzanne Warren / Crazy Eyes","Orange Is the New Black","Uzo Aduba povestește că voia să renunțe la actorie în ziua când a aflat că a primit rolul. Cam cât a trecut de la decizia ei până la telefon?","Aproximativ 45 de minute. Întârziase la o audiție pentru alt serial și era convinsă că își ratase șansa.","https://www.wbur.org/npr/434969744/random-questions-with-uzo-aduba"],
  ["3","Partenerul galben","Un antrenor la început de drum pornește din Pallet Town și primește un partener electric care refuză adesea să intre în minge.","Ash Ketchum / Satoshi","Pokémon / Pokémon: Indigo League","Câți ani de aventuri în serial trecuseră, potrivit The Pokémon Company, când Ash a devenit campion mondial?","25 de ani.","https://press.pokemon.com/en/ASH-KETCHUM-BECOMES-WORLD-CHAMPION"],
  ["0","Alegerea","Ziua scrie cod. Noaptea caută răspunsuri ca hacker. Un străin îi oferă două pastile și șansa să afle natura realității.","Neo / Thomas Anderson","The Matrix / Matrix","Cam câte aparate foto a folosit echipa, la maximum, ca să obțină efectul bullet time?","Până la 120 de aparate foto, declanșate pe rând ca să simuleze mișcarea camerei în jurul actorilor.","https://theasc.com/article/the-end-of-the-century-as-we-knew-it-the-1990s/"],
  ["2","De pe praștie","Pasărea roșie cu sprâncene groase pornește la atac după ce porcii îi fură ouăle. În jocul original, o lansezi către construcțiile lor.","Red / Pasărea Roșie","Angry Birds","Ce epidemie apărută în știri în perioada dezvoltării i-a inspirat pe creatorii de la Rovio să aleagă porci drept adversari?","Gripa porcină. Creatorii au povestit că epidemia era în știri când lucrau la idee.","https://blogs.windows.com/devices/2011/10/27/happy-birds-hit-game-headed-to-millions-of-new-devices/"],
  ["1","Pantofi în Manhattan","O editorialistă din New York scrie despre relații și își povestește întâlnirile cu trei prietene apropiate.","Carrie Bradshaw","Sex and the City / Totul despre sex","Cât a costat tutu-ul din genericul serialului, potrivit creatoarei de costume?","5 dolari. Patricia Field l-a găsit într-un coș dintr-un showroom.","https://www.vogue.com/article/sex-in-the-city-costumes-patricia-field-book"],
  ["0","Audierea","Un fizician american conduce un proiect secret la Los Alamos, apoi este chemat la o audiere care îi poate distruge cariera.","J. Robert Oppenheimer","Oppenheimer (2023)","Ce fel de peliculă de 65 mm a trebuit să pregătească Kodak pentru secvențele IMAX care urmăresc perspectiva lui Lewis Strauss?","Peliculă alb-negru. A fost prima dată când s-au filmat secvențe IMAX pe peliculă alb-negru de 65 mm.","https://www.kodak.com/en/motion/blog-post/oppenheimer/"],
  ["0","Microfonul de pe stadion","Un solist cu mustață urcă pe scena Live Aid cu trupa sa. Căutăm filmul în care îl joacă Rami Malek.","Freddie Mercury","Bohemian Rhapsody (2018)","Cu ce piesă de recuzită spune Rami Malek că a început să se obișnuiască cu un an înainte de filmări?","Cu o proteză dentară care imita dinții proeminenți ai lui Freddie Mercury.","https://freshairarchive.org/segments/you-better-own-how-rami-malek-came-embody-freddie-mercury-1"],
  ["1","Apartamentul mov","O bucătăreasă competitivă locuiește într-un apartament cu pereți mov din New York. Îi place să organizeze totul și e sora lui Ross.","Monica Geller","Friends / Prietenii tăi","Ce rol i-au oferit inițial producătorii lui Courteney Cox, înainte ca ea să le spună că se vede în rolul Monicăi?","Rachel. Courteney Cox a preferat rolul Monicăi, iar Rachel a fost interpretată de Jennifer Aniston.","https://www.vanityfair.com/hollywood/2012/04/friends-oral-history-jennifer-aniston-rachel-green"],
  ["0","Instantaneul","Un adolescent fotograf din New York descoperă că poate urca pe pereți după o mușcătură. Căutăm filmul lui Sam Raimi din 2002.","Peter Parker / Spider-Man","Spider-Man (2002)","În scena când Peter prinde tava și mâncarea din cantină, ce truc a folosit echipa ca tava să rămână pe mâna lui Tobey Maguire?","Au fixat tava de mâna lui cu un adeziv. Maguire a prins efectiv mâncarea, după multe duble.","https://www.independent.co.uk/arts-entertainment/films/news/that-spiderman-tray-scene-wasn-t-cgi-took-tobey-maguire-156-takes-a7358816.html"],
  ["2","Două măști","Un tânăr erou din Brooklyn patrulează New Yorkul în pereche cu Peter, în jocul Insomniac pentru PS5 din 2023.","Miles Morales","Marvel’s Spider-Man 2 / Spider-Man 2","Pentru ca eroii să traverseze mai repede harta extinsă, ce a adăugat Insomniac pe lângă legănatul pe pânze?","Aripi de pânză pentru planare. Curenții de aer pot accelera zborul.","https://blog.playstation.com/2023/05/24/marvels-spider-man-2-gameplay-revealed/"],
  ["1","Lumini în perete","O fată cu puteri telekinetice evadează dintr-un laborator și se împrietenește cu niște copii din Hawkins.","Eleven / Unsprezece / Jane Hopper","Stranger Things","Eleven adoră vafele Eggo. Ce ținea Millie Bobby Brown lângă ea ca să nu fie nevoită să înghită vafele la fiecare dublă?","O găletușă în care putea să scuipe vafele între duble.","https://www.syfy.com/syfy-wire/millie-bobby-brown-doesnt-like-eggo-waffles"],
  ["3","Bizonul zburător","Un băiat cu o săgeată albastră pe cap poate învăța să stăpânească toate cele patru elemente. Căutăm serialul animat original.","Aang","Avatar: The Last Airbender / Avatar: Legenda lui Aang","Bizonul zburător Appa și lemurul Momo scot sunete foarte diferite. Câți actori au fost necesari pentru vocile lor?","Un singur actor. Dee Bradley Baker i-a interpretat pe amândoi și a dat voce și altor creaturi din serial.","https://www.youtube.com/watch?v=ZUQsh0P5LGk"],
  ["0","Singur de Crăciun","Un băiat rămâne singur acasă de Crăciun și își apără casa cu capcane improvizate. Căutăm primul film.","Kevin McCallister / Kevin","Home Alone / Singur acasă","Joe Pesci i-a lăsat lui Macaulay Culkin o cicatrice la o repetiție. Ce a făcut cu degetul lui Kevin când exersa scena în care îl amenință?","L-a mușcat. Culkin spune că mușcătura i-a lăsat o cicatrice.","https://www.afi.com/news/afi-movie-club-home-alone/"],
  ["2","Ultima mănușă","Pe NES, Little Mac întâlnește la final un campion real la categoria grea. Căutăm ediția jocului în care campionul apare și în titlu.","Mike Tyson","Mike Tyson’s Punch-Out!!","Într-un interviu de mai târziu, Mike Tyson spune că a regretat contractul cu Nintendo. Ce fel de plată nu primea pentru exemplarele vândute?","Redevențe, adică un procent din vânzările jocului.","https://www.youtube.com/watch?v=I5vXGNWyFcY"],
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
  const done=getFilmPlayedRoundCount();
  const min=result?0:1;
  const remaining=Math.max(min,limit-done);
  const uniqueLeft=Math.max(0,items.length-done);
  const a=escapeHtml(state.teams.teamA.name),b=escapeHtml(state.teams.teamB.name);
  const label=result||done?"Câte runde mai jucăm?":"Câte runde jucăm?";
  return `<form class="cinema-plan" data-cinema-plan>
    <label>${label}
      <input class="text-input" data-cinema-limit data-plan-saved="${remaining}" type="number" inputmode="numeric" min="${min}" step="1" value="${remaining}" required>
    </label>
    <button class="secondary-btn" type="submit" data-cinema-apply-plan>Aplică</button>
    <span>${done} jucate · ${remaining} programate
      <small>${uniqueLeft>0?uniqueLeft+" carduri încă nejucate":"Toate cardurile au fost jucate"} · ${remaining>uniqueLeft?"Cardurile se reiau după epuizare":"Urmează "+(done%2?b:a)}</small>
    </span>
    ${roundPlanFeedback(min)}
    ${result?"":'<button class="secondary-btn" type="button" data-cinema-editor>Personalizează cardurile</button>'}
  </form>`;
}
document.addEventListener("submit",event=>{
  if(!event.target.matches("[data-cinema-plan]"))return;
  event.preventDefault();
  if(state.progress.currentGame!==CINEMA_ID)return;
  const field=event.target.querySelector("[data-cinema-limit]");
  const remaining=field.valueAsNumber;
  const limit=getFilmPlayedRoundCount()+remaining;
  const min=Number(field.min);
  if(!Number.isSafeInteger(limit) || remaining<min)return studioNotice("Introdu un număr întreg de runde.");
  state.filmGame.limit=limit;
  saveState();
  renderShowUi();
  studioNotice("Plan de runde salvat.");
});

function cinemaOpeningCard(round){
  return state.progress.currentRound<=2 && !round.usedItemIds.includes(CINEMA_OPENING_CARD)
    ? state.filmGame.items.find(card=>card.id===CINEMA_OPENING_CARD)
    : null;
}

function cinemaTopics(round){
  const opening=cinemaOpeningCard(round);
  if(opening) return {tabs:"",available:[opening]};
  const groups=cinemaKinds.map(()=>[]);
  state.filmGame.items.forEach((card,i)=>{
    if(!round.usedItemIds.includes(card.id))groups[cinemaCategories[i]].push(card);
  });
  const selected=groups.findIndex(group=>group.some(card=>card.id===round.selectedItemId));
  const tabs=cinemaKinds.map((kind,i)=>`<button class="pill-btn" data-cinema-kind="${groups[i][0]?.id||""}"
    aria-pressed="${selected===i}" ${groups[i].length?"":"disabled"}>${kind} · ${groups[i].length}</button>`).join("");
  return {tabs:`<div class="cinema-tabs">${tabs}</div>`,available:groups[selected]||[]};
}

function cinemaBlindAvailable(team){
  return !Object.values(state.filmGame.rounds).some(round=>
    round.teamKey===team && round.blindAttemptUsed);
}

document.addEventListener("click",event=>{
  const bonus=event.target.closest("[data-cinema-bonus]");
  if(bonus && state.progress.currentGame===CINEMA_ID && getLiveRoundStep()==="card-reveal"){
    const round=getOrCreateFilmRoundState();
    const mode=bonus.dataset.cinemaBonus;
    if(round.payoutApplied || round.funFactMode || !["question","blind"].includes(mode))return;
    if(mode==="blind"){
      if(!cinemaBlindAvailable(round.teamKey))return;
      round.blindAttemptUsed=true;
    }
    round.funFactMode=mode;
    saveState("Modul pentru curiozitate a fost ales.");
    renderShowUi();
    document.querySelector('[data-show-film-reveal="funFact"]')?.focus();
    return;
  }
  const tab=event.target.closest("[data-cinema-kind]");
  if(!tab || tab.getAttribute("aria-pressed")==="true")return;
  setFilmSelectedItem(tab.dataset.cinemaKind);
});

function cinemaRound(item,round,team){
  if (!item) return "";
  const canPlayBlind=cinemaBlindAvailable(team);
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
      const bonus=key==="funFact";
      if(bonus && !round.funFactMode) return `<article class="cinema-bonus-choice">
        <strong>Curiozitate</strong>
        <p>${canPlayBlind ? "O încercare pe nevăzute pentru fiecare echipă." : "Echipa a folosit deja încercarea pe nevăzute."}</p>
        <div>
          <button type="button" class="pill-btn" data-cinema-bonus="question">Vezi întrebarea · 1.000 $</button>
          <button type="button" class="pill-btn" data-cinema-bonus="blind" ${canPlayBlind?"":"disabled"}>Răspunde pe nevăzute · 10.000 $</button>
        </div>
      </article>`;
      const blind=bonus && round.funFactMode==="blind";
      const reward=blind?CINEMA_BLIND_REWARD:CINEMA_CORRECT_REWARD;
      const source=key==="funFact" && open && cinemaSources.includes(item.funFactSourcePageUrl);
      return `<article class="${open?"turned":""}">
        <button class="cinema-face" aria-expanded="${open}" data-show-film-reveal="${key}">
          <span>${title} · ${formatMoney(reward)} <small>${open?"Ascunde":blind?"Dezvăluie după răspuns":"Arată răspunsul"}</small></span>
          <strong>${escapeHtml(open?answer:blind?"Echipa își spune răspunsul acum.":question)}</strong>
        </button>
        ${open && blind?`<p class="cinema-revealed-question">${escapeHtml(question)}</p>`:""}
        ${open?`<div>${source?`<a href="${escapeHtml(item.funFactSourcePageUrl)}" rel="noopener noreferrer" target="_blank">Sursa ↗</a>`:""}
        ${["correct","wrong"].map(v=>`<button class="pill-btn" data-show-film-outcome="${key}:${v}" aria-pressed="${result===v}">${v==="correct"?"Corect":"Greșit"}</button>`).join("")}</div>` : result ? `<span class="cinema-mark">${result==="correct"?"✓ Corect":"✗ Greșit"}</span>` : ""}
      </article>`;
    }).join("")}</div>
  </section>`;
}
