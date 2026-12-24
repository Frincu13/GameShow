const cinemaSources = [
  "https://www.youtube.com/watch?v=0wRhLaH6wkY",
  "https://www.beaconsociety.com/uploads/3/7/3/8/37380505/polasek_ashley_--_the_evolution_of_sherlock_holmes_--_adapting_character.pdf#page=275",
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
  ["Chiriașul","Împarte un apartament pe Baker Street cu un medic militar. Căutăm serialul BBC plasat în prezent.","Sherlock Holmes","Sherlock","Câți alți actori aveau în minte creatorii pentru acest rol după ce au scris scenariul?","Niciunul. Benedict Cumberbatch a fost singura lor opțiune."],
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
const DEFAULT_FILM_ITEMS = cinemaDeck.map(([title,imageAlt,characterPrompt,franchisePrompt,imageSearchHint,funFactPrompt],i)=>({
  id:"film-item-"+(i+1),title,imageAlt,characterPrompt,franchisePrompt,imageSearchHint,funFactPrompt,
  imageUrl:"assets/cast"+i+".jpg",funFactSourcePageUrl:cinemaSources[i]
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
