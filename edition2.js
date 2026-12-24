// Ediția 2. First choice is the key, shuffled when creating the session.
const questions = [
  [
    "Pont la bar",
    "Comanzi două sucuri la 12 lei și două ape la 8 lei. Lași 10% bacșiș. Cât plătești?",
    "44 lei",
    "42 lei",
    "48 lei",
    "46 lei",
  ],
  [
    "Ultimul sprint",
    "Pe ultima sută de metri îl depășești pe cel de pe locul doi. Pe ce loc ești acum?",
    "2",
    "1",
    "3",
    "Depinde de timp",
  ],
  [
    "Emoji în cuvinte",
    "Ce expresie românească se ascunde în «a transporta combustibil într-un loc în care crește din belșug»?",
    "A duce lemne în pădure",
    "A face din țânțar armăsar",
    "A muta munții din loc",
    "A bate apa în piuă",
  ],
  [
    "Pauză de cafea",
    "Cum se numește un espresso peste care torni apă fierbinte, fără lapte?",
    "Americano",
    "Macchiato",
    "Cortado",
    "Flat white",
  ],
  [
    "DJ de ocazie",
    "Câte secunde durează 16 bătăi la un tempo de 120 BPM?",
    "8",
    "16",
    "4",
    "12",
  ],
  [
    "Fotografie",
    "Ce obiectiv surprinde cel mai larg cadru de pe același aparat, din același punct?",
    "16 mm",
    "35 mm",
    "50 mm",
    "85 mm",
  ],
  [
    "Seară de poker",
    "În clasamentul standard de poker, ce mână bate o culoare, dar pierde în fața unui careu?",
    "Full house",
    "Chintă",
    "Trei de un fel",
    "Chintă de culoare",
  ],
  [
    "Autocorrect",
    "Care variantă e scrisă corect?",
    "Mi-ar plăcea să vii.",
    "Mi-ar place să vii.",
    "Miar plăcea să vi.",
    "Mi-ar plăcea să vi.",
  ],
  [
    "Italia la pachet",
    "Ce ingredient dă culoarea verde unui pesto genovez clasic?",
    "Busuioc",
    "Rucola",
    "Pătrunjel",
    "Spanac",
  ],
  [
    "Pământ și cer",
    "Ce fenomen vezi când Luna trece între Pământ și Soare și acoperă discul solar?",
    "Eclipsă de Soare",
    "Eclipsă de Lună",
    "Auroră polară",
    "Lună albastră",
  ],
  [
    "Inbox plin",
    "În ce câmp adaugi o adresă ca să nu fie văzută de ceilalți destinatari?",
    "BCC",
    "CC",
    "To",
    "Reply-To",
  ],
  [
    "La semafor",
    "La o viteză constantă de 72 km/h, câți metri parcurgi într-o secundă?",
    "20",
    "12",
    "24",
    "36",
  ],
  [
    "Dubla de tenis",
    "Într-un game obișnuit, după 40–40, câte puncte consecutive îți trebuie ca să câștigi imediat?",
    "2",
    "1",
    "3",
    "4",
  ],
  [
    "Scena crimei",
    "Care dintre cele patru obiecte lasă în mod normal o urmă de grafit pe hârtie?",
    "Creionul clasic",
    "Stiloul",
    "Pixul",
    "Markerul",
  ],
  [
    "Pixel perfect",
    "Ce raport de aspect are o imagine de 1920 × 1080 pixeli?",
    "16:9",
    "4:3",
    "3:2",
    "21:9",
  ],
  [
    "Doi pe canapea",
    "Într-un joc video, ce înseamnă de obicei «split screen»?",
    "Ecran împărțit între jucători",
    "Salvare automată",
    "Trecerea la nivelul următor",
    "Reluare cu încetinitorul",
  ],
  [
    "Rețete date peste cap",
    "Ce desert italian combină în mod clasic pișcoturi, mascarpone, cafea și cacao?",
    "Tiramisu",
    "Panna cotta",
    "Cannoli",
    "Gelato",
  ],
  [
    "Capcană la miezul nopții",
    "E miercuri la 23:45. Ce zi va fi peste 49 de ore?",
    "Sâmbătă",
    "Joi",
    "Vineri",
    "Duminică",
  ],

  [
    "Prima impresie",
    "Ce cuvânt este palindrom dacă ignori literele mari și mici?",
    "Cojoc",
    "Cămin",
    "Rotorul",
    "Copac",
  ],
  [
    "Aeroport",
    "Ce culoare are, de regulă, carcasa «cutiei negre» a unui avion de linie?",
    "Portocaliu intens",
    "Negru mat",
    "Alb",
    "Albastru",
  ],
  [
    "Fără semnal",
    "Care tehnologie îți permite să asculți muzică în căști wireless direct de pe telefon, fără internet?",
    "Bluetooth",
    "GPS",
    "NFC singur",
    "HDMI",
  ],
  [
    "Portofelul gol",
    "Un hanorac se scumpește cu 20%, apoi se ieftinește cu 20%. Cum e prețul final față de cel inițial?",
    "Cu 4% mai mic",
    "Identic",
    "Cu 4% mai mare",
    "Cu 10% mai mic",
  ],
  [
    "Plimbare pe apă",
    "În ce oraș ai traversa Canal Grande pe podul Rialto?",
    "Veneția",
    "Amsterdam",
    "Bruges",
    "Milano",
  ],
  [
    "Între blocuri",
    "Care obiect are exact șase fețe pătrate, toate egale?",
    "Cubul",
    "Tetraedrul",
    "Octaedrul",
    "Cilindrul",
  ],
  [
    "Sos picant",
    "Ce fruct este baza unui guacamole clasic?",
    "Avocado",
    "Mango",
    "Lămâie",
    "Ananas",
  ],
  [
    "Schimb de replici",
    "Ce înseamnă «a umbla cu cioara vopsită»?",
    "A încerca să păcălești",
    "A te grăbi",
    "A avea noroc",
    "A vorbi prea tare",
  ],
  [
    "Strada cu numere",
    "Câte case cu număr impar sunt de la 1 până la 99 inclusiv, dacă nu lipsește niciun număr?",
    "50",
    "49",
    "51",
    "48",
  ],
  [
    "Trupa din garaj",
    "Câte corzi are o chitară clasică standard?",
    "6",
    "4",
    "5",
    "8",
  ],
  [
    "Sub lupă",
    "Ce plantă produce boabele din care se prepară ciocolata?",
    "Arborele de cacao",
    "Arborele de cafea",
    "Vanilia",
    "Palmierul de cocos",
  ],
  [
    "Zoom pe hartă",
    "Ce mare se află între Italia și Croația?",
    "Adriatică",
    "Egee",
    "Baltică",
    "Roșie",
  ],
  [
    "Meniu secret",
    "Ce primești în mod normal dacă ceri un affogato clasic?",
    "Înghețată cu espresso",
    "Espresso cu unt",
    "Lapte cu scorțișoară",
    "Cafea cu lămâie",
  ],
  [
    "Joc de litere",
    "Care cuvânt se poate forma rearanjând toate literele din «CARTE»?",
    "CRETA",
    "CREST",
    "CERUT",
    "REȚEA",
  ],
  [
    "De la zero",
    "Ce număr urmează în șirul pătratelor perfecte 1, 4, 9, 16, 25?",
    "36",
    "30",
    "35",
    "49",
  ],
  [
    "Scurtmetraj",
    "Câte cadre conține un clip de 15 secunde filmat la 24 de cadre pe secundă?",
    "360",
    "240",
    "300",
    "480",
  ],
  [
    "Răsărit",
    "În ce direcție cardinală aproximativă răsare Soarele la echinocțiu, în România?",
    "Est",
    "Vest",
    "Nord",
    "Sud",
  ],
  [
    "Dezastru în bucătărie",
    "Ce ingredient face ca pâinea dospită tradițional să crească prin fermentație?",
    "Drojdia",
    "Sarea",
    "Uleiul",
    "Apa singură",
  ],

  [
    "Campionatul de darts",
    "Câte puncte valorează o singură săgeată în triplu 20?",
    "60",
    "20",
    "40",
    "50",
  ],
  [
    "Oglinda din lift",
    "Câte unghiuri drepte are un triunghi dreptunghic?",
    "Unul",
    "Două",
    "Trei",
    "Niciunul",
  ],
  [
    "Limbi străine",
    "Ce îți cere în spaniolă cineva care spune «La cuenta, por favor» la restaurant?",
    "Nota de plată",
    "Meniul",
    "O masă liberă",
    "O cafea",
  ],
  [
    "Garderobă",
    "Din lâna cărui animal se obține în mod tradițional cașmirul?",
    "Capră",
    "Oaie",
    "Iepure",
    "Alpaca",
  ],
  [
    "Ocolul lumii",
    "Ce ocean traversezi pe ruta directă dintre Lisabona și New York?",
    "Atlantic",
    "Pacific",
    "Indian",
    "Arctic",
  ],
  [
    "Cutia de viteze",
    "Ce indică litera R de pe selectorul unei mașini automate?",
    "Mers înapoi",
    "Mod sport",
    "Parcare",
    "Punct mort",
  ],
  [
    "La concert",
    "Care instrument dintr-o orchestră se cântă, în mod obișnuit, cu arcușul?",
    "Violoncel",
    "Oboi",
    "Trombon",
    "Clarinet",
  ],
  [
    "Culori pe ecran",
    "Ce obții când combini lumină roșie și verde la intensitate maximă pe un ecran RGB, fără albastru?",
    "Galben",
    "Mov",
    "Alb",
    "Portocaliu",
  ],
  [
    "Drumul spre casă",
    "Un taxi cere 5 lei la pornire și 3 lei pe kilometru. Câți kilometri ai parcurs dacă plătești 41 lei, fără alte taxe?",
    "12",
    "11",
    "13",
    "14",
  ],
  [
    "Etajul 13",
    "Un lift urcă de la etajul 2 la 8 în 18 secunde, uniform și fără opriri. Cât durează de la 2 la 5?",
    "9 secunde",
    "6 secunde",
    "12 secunde",
    "15 secunde",
  ],
  [
    "O seară la teatru",
    "Cum se numește discursul unui singur personaj care vorbește singur pe scenă?",
    "Monolog",
    "Dialog",
    "Epilog obligatoriu",
    "Didascalie",
  ],
  [
    "La supermarket",
    "Care pachet are cel mai mic preț pe litru?",
    "2 L la 13 lei",
    "1 L la 7 lei",
    "500 ml la 4 lei",
    "1,5 L la 10,50 lei",
  ],
  [
    "Sprint de weekend",
    "Câte minute sunt într-o zi de exact 24 de ore?",
    "1.440",
    "1.240",
    "1.600",
    "1.200",
  ],
  [
    "Peste fileu",
    "Câți jucători are pe teren o echipă de volei clasic în sală?",
    "6",
    "5",
    "7",
    "4",
  ],
  [
    "Muzică pe vinil",
    "Ce înseamnă prescurtarea RPM pe un pick-up?",
    "Rotații pe minut",
    "Ritmuri pe măsură",
    "Repetări pe melodie",
    "Rotații pe milisecundă",
  ],
  [
    "Fără filtru",
    "Care setare lasă să intre cea mai multă lumină prin obiectiv, toate celelalte condiții fiind egale?",
    "f/1.8",
    "f/4",
    "f/8",
    "f/16",
  ],
  [
    "Fuga de ploaie",
    "Ce instrument măsoară cantitatea de precipitații?",
    "Pluviometru",
    "Anemometru",
    "Barometru",
    "Altimetru",
  ],
  [
    "Bilete la film",
    "Sunteți 5 prieteni. Fiecare dă mâna cu fiecare o singură dată. Câte strângeri de mână sunt?",
    "10",
    "20",
    "15",
    "5",
  ],

  [
    "Birou cu vedere",
    "Ce combinație redeschide ultima filă închisă în Chrome pe Windows?",
    "Ctrl + Shift + T",
    "Ctrl + T",
    "Ctrl + W",
    "Alt + F4",
  ],
  [
    "Între două felii",
    "Ce brânză intră în mod tradițional într-o salată grecească?",
    "Feta",
    "Gouda",
    "Brie",
    "Cheddar",
  ],
  [
    "Weekend la munte",
    "Ce indică pe hartă o curbă de nivel?",
    "Puncte cu aceeași altitudine",
    "Limita unei țări",
    "Direcția vântului",
    "Un traseu obligatoriu",
  ],
  [
    "Noaptea în oraș",
    "Care planetă din Sistemul Solar este cunoscută drept Luceafărul de seară sau de dimineață?",
    "Venus",
    "Marte",
    "Jupiter",
    "Saturn",
  ],
  [
    "Cursa contra timp",
    "La ora 3 fix, care este unghiul mai mic dintre limbile ceasului?",
    "90°",
    "30°",
    "60°",
    "120°",
  ],
  [
    "Glume de familie",
    "Sora mamei tale are un fiu. Cine este el pentru tine?",
    "Văr primar",
    "Unchi",
    "Nepot",
    "Frate vitreg",
  ],
  [
    "Trei dorințe",
    "Arunci trei monede corecte, independent. Care e probabilitatea să pice toate cu aceeași față în sus?",
    "1 din 4",
    "1 din 8",
    "1 din 3",
    "1 din 2",
  ],
  [
    "Bani de vacanță",
    "Care dintre aceste țări folosește moneda numită zlot?",
    "Polonia",
    "Ungaria",
    "Cehia",
    "Serbia",
  ],
  [
    "În port",
    "Ce măsoară un nod în navigație?",
    "Viteza",
    "Adâncimea",
    "Lungimea navei",
    "Masa încărcăturii",
  ],
  [
    "Ceva dulce",
    "Din ce se face marțipanul clasic, în afară de zahăr?",
    "Migdale",
    "Nuci de cocos",
    "Alune de pădure",
    "Semințe de susan",
  ],
  [
    "Fereastra din tren",
    "Un tren de 100 m trece complet pe lângă un stâlp în 5 secunde. Ce viteză are?",
    "72 km/h",
    "50 km/h",
    "100 km/h",
    "36 km/h",
  ],
  [
    "Cuvinte cu subînțeles",
    "Care dintre cuvinte poate desemna atât un animal, cât și o piesă a ușii?",
    "Broască",
    "Arici",
    "Veveriță",
    "Barză",
  ],
  [
    "Cronica sportivă",
    "Care dintre aceste întreceri se desfășoară în ordinea înot, ciclism, alergare?",
    "Triatlon standard",
    "Pentatlon modern",
    "Decatlon",
    "Biatlon",
  ],
  [
    "Italia din farfurie",
    "Ce tip de paste are forma unor tuburi mari care se umplu și se coc la cuptor?",
    "Cannelloni",
    "Fusilli",
    "Farfalle",
    "Tagliatelle",
  ],
  [
    "Prieteni la masă",
    "Câte pizza trebuie comandate pentru 13 persoane care mănâncă exact 3 felii fiecare, dacă o pizza are 8 felii?",
    "5",
    "4",
    "6",
    "7",
  ],
  [
    "Semnal de alarmă",
    "Ce literă este reprezentată în codul Morse internațional prin trei puncte?",
    "S",
    "O",
    "A",
    "T",
  ],
  [
    "Oră de desen",
    "Un cub este vopsit pe exterior și tăiat în 27 de cubulețe egale. Câte nu au deloc vopsea?",
    "1",
    "6",
    "8",
    "9",
  ],
  [
    "Vacanță în doi",
    "Doi oameni merg unul spre celălalt, fiecare cu 5 km/h. Pornesc la 15 km distanță. Când se întâlnesc?",
    "După 90 min",
    "După 60 min",
    "După 120 min",
    "După 180 min",
  ],
];
// Variant 1 has one clue per subject. Subjects never replace the clues on the board.
const firstBoard = [
  ["Medicină", "Traseu roșu", "În ce cameră a inimii ajunge sângele oxigenat care vine prin venele pulmonare?", "Atriul stâng", "Atriul drept", "Ventriculul drept", "Ventriculul stâng"],
  ["Chimie", "Metal prețios", "Care dintre aceste simboluri chimice reprezintă argintul?", "Ag", "Au", "Ar", "Al"],
  ["IT", "Pagina dispărută", "Ce cod HTTP indică faptul că serverul nu a găsit resursa cerută?", "404", "403", "401", "500"],
  ["Șah", "Salt peste blocaj", "Ce piesă poate sări peste alte piese într-o mutare obișnuită, fără rocadă?", "Calul", "Nebunul", "Turnul", "Regina"],
  ["Formula 1", "Duminică perfectă", "Câte puncte primește câștigătorul unei curse principale de Formula 1 cu punctaj integral, fără alte bonusuri, în sezonul 2024?", "25", "26", "20", "18"],
  ["Cocktailuri", "Un strop în plus", "Un barman pune Campari și vermut roșu dulce peste gheață, apoi completează cu apă carbogazoasă. Ce cocktail a pregătit?", "Americano", "Negroni", "Boulevardier", "Aperol Spritz"],
  ["Muzică românească", "Pe repeat", "Cu cine cântă Delia pe piesa «Weekend», lansată în 2017?", "The Motans", "Carla’s Dreams", "Smiley", "Vunk"],
  ["Artă", "Timpul se topește", "Ce pictor a pus ceasuri moi, care par să se topească, în «Persistența memoriei»?", "Salvador Dalí", "René Magritte", "Pablo Picasso", "Claude Monet"],
  ["Istoria României", "Lume multă", "În ce oraș din Transilvania s-au strâns românii în mai 1848, pe locul cunoscut astăzi drept Câmpia Libertății?", "Blaj", "Alba Iulia", "Sibiu", "Cluj-Napoca"],
  ["Cinema", "Scaunul regizorului", "Cine a regizat lungmetrajele «Pulp Fiction» și «Django Unchained»?", "Quentin Tarantino", "Martin Scorsese", "Christopher Nolan", "David Fincher"],
  ["Geografia României", "Urme din trecut", "Care dintre aceste lacuri din România s-a format prin acțiunea ghețarilor?", "Bâlea", "Sfânta Ana", "Vidraru", "Lacul Roșu"],
  ["Design interior", "În doze mici", "În amenajarea unei camere, ce rol are culoarea care ocupă doar 10% din paleta 60–30–10?", "Accent de culoare", "Fundal dominant", "Ton secundar", "Bază neutră obligatorie"],
  ["Televiziune", "Ultima oprire", "În ce țară s-a încheiat «Drumul Împăraților», sezonul din 2021 al emisiunii Asia Express?", "Israel", "Turcia", "Georgia", "Iordania"],
  ["Matematică", "Pizza XXL", "Dublezi diametrul unei pizza rotunde. De câte ori crește suprafața ei?", "De 4 ori", "De 2 ori", "De 3 ori", "De 8 ori"],
  ["Dezvoltarea copilului", "Alo, mă auzi?", "Un copil duce o banană la ureche și se preface că vorbește la telefon. Cum se numește acest tip de joc, în care un obiect ține locul altuia?", "Joc simbolic", "Joc de construcție", "Joc cu reguli", "Joc senzorial"],
  ["Construcții", "Cine ține greul?", "Cum se numește elementul orizontal care susține zidăria de deasupra unei uși sau ferestre?", "Buiandrug", "Glaf", "Montant", "Soclu"],
  ["Fotbal", "La marginea careului", "Care este distanța regulamentară între punctul de penalty și linia porții, în fotbalul pe teren mare?", "11 metri", "9,15 metri", "12 metri", "16,5 metri"],
  ["Gastronomie", "Fără smântână", "Ce tip de carne de porc se folosește în rețeta romană clasică de paste carbonara?", "Guanciale", "Prosciutto cotto", "Mortadella", "Speck"],
  ["Automobile", "Sub capotă", "Ce componentă folosește energia gazelor de evacuare ca să comprime aerul admis în motor?", "Turbocompresorul", "Alternatorul", "Catalizatorul", "Intercoolerul"],
  ["Economie", "Coșul tot mai scump", "Cum se numește creșterea generalizată și persistentă a prețurilor într-o economie?", "Inflație", "Deflație", "Recesiune", "Amortizare"],
];

const triviaBoards = [
  firstBoard.map(([, ...row]) => row),
  [1,3,5,6,7,9,10,12,14,16,17,19,21,22,25,27,30,33,36,39].map(i=>questions[i]),
  [4,8,15,18,20,23,26,29,35,38,41,43,46,49,51,54,57,60,65,70].map(i=>questions[i]),
];

function makeTriviaBoard(variant) {
  return triviaBoards[variant-1].map(([title,question,answer,...wrong],index)=>{
    const options=[answer,...wrong];
    for(let n=options.length-1;n>0;n--){
      const j=Math.floor(Math.random()*(n+1));
      [options[j],options[n]]=[options[n],options[j]];
    }
    return {id:String(index),title,question,answer,options,correctAnswerIndex:options.indexOf(answer)};
  });
}
const DEFAULT_TRIVIA_CATEGORIES = makeTriviaBoard(1);


// Catalog snapshot. The reference price stays fixed throughout the game.
const DEFAULT_PRETUL_ITEMS = [
  {
    "id": "0",
    "category": "Telefoane",
    "productTitle": "Apple iPhone 16",
    "imageHint": "128 GB · 5G",
    "actualPriceLei": 4294.48,
    "quickSpecs": [
      "128 GB · 5G",
      "Negru"
    ],
    "productUrl": "https://altex.ro/telefon-apple-iphone-16-5g-128gb-black/cpd/SMTIP161BK/",
    "imageUrl": "assets/shop11.jpg"
  },
  {
    "id": "1",
    "category": "Grădină",
    "productTitle": "Grunman LM-PT 109",
    "imageHint": "Mașină electrică de tuns iarba",
    "actualPriceLei": 248.99,
    "quickSpecs": [
      "Mașină electrică de tuns iarba",
      "1.200 W"
    ],
    "productUrl": "https://www.dedeman.ro/ro/masina-de-tuns-iarba-electrica-grunman-lm-pt-109-1200-w/p/7067219",
    "imageUrl": "assets/shop4.jpg"
  },
  {
    "id": "2",
    "category": "Jucării",
    "productTitle": "IKEA SANDLÖPARE",
    "imageHint": "Girafă de pluș",
    "actualPriceLei": 99.9,
    "quickSpecs": [
      "Girafă de pluș",
      "70 cm"
    ],
    "productUrl": "https://www.ikea.com/ro/ro/p/sandloepare-jucarie-de-plus-girafa-maro-80603068/",
    "imageUrl": "assets/item2.jpg"
  },
  {
    "id": "3",
    "category": "Casă",
    "productTitle": "IKEA FORSÅ",
    "imageHint": "Veioză de birou",
    "actualPriceLei": 119.9,
    "quickSpecs": [
      "Veioză de birou",
      "Alb"
    ],
    "productUrl": "https://www.ikea.com/ro/ro/p/forsa-veioza-birou-alb-30439117/",
    "imageUrl": "assets/item3.jpg"
  },
  {
    "id": "4",
    "category": "Gaming",
    "productTitle": "HyperX Cloud III",
    "imageHint": "Căști cu fir · microfon",
    "actualPriceLei": 299.99,
    "quickSpecs": [
      "Căști cu fir · microfon",
      "USB și jack 3,5 mm · negru"
    ],
    "productUrl": "https://altex.ro/casti-gaming-hyperx-cloud-iii-dts-headphonex-spatial-audio-multiplatforma-3-5mm-usb-negru/cpd/CAS727A8AA/",
    "imageUrl": "assets/shop8.jpg"
  },
  {
    "id": "5",
    "category": "Electrocasnice mari",
    "productTitle": "Beko B3WFU48415MB2ES",
    "imageHint": "Mașină de spălat rufe · 8 kg",
    "actualPriceLei": 2125.33,
    "quickSpecs": [
      "Mașină de spălat rufe · 8 kg",
      "1.400 rpm · clasa A"
    ],
    "productUrl": "https://altex.ro/masina-de-spalat-rufe-frontala-beko-b3wfu48415mb2es-energyspin-steamcure-8-kg-1400rpm-clasa-a-gri-inchis/cpd/MSFB3WFU48415MB2ES/",
    "imageUrl": "assets/shop3.jpg"
  },
  {
    "id": "6",
    "category": "Muzică",
    "productTitle": "JBL Flip 7",
    "imageHint": "Boxă portabilă Bluetooth",
    "actualPriceLei": 579.99,
    "quickSpecs": [
      "Boxă portabilă Bluetooth",
      "IP68 · mov"
    ],
    "productUrl": "https://altex.ro/boxa-portabila-jbl-flip-7-bluetooth-ip68-mov/cpd/DOCFLIP7PP/",
    "imageUrl": "assets/shop9.jpg"
  },
  {
    "id": "7",
    "category": "Mașini",
    "productTitle": "Dacia Sandero Expression",
    "imageHint": "TCe 100 · mașină nouă",
    "actualPriceLei": 17100,
    "quickSpecs": [
      "TCe 100 · mașină nouă",
      "Preț de listă cu TVA, fără reducere"
    ],
    "productUrl": "https://vanzari.dacia.ro/autoturisme-sandero-expression-uu1djf00976962949.html",
    "imageUrl": "assets/shop7.jpg"
  },
  {
    "id": "8",
    "category": "Bucătărie",
    "productTitle": "Philips Airfryer Seria 3000",
    "imageHint": "NA322/00 · 4,2 litri",
    "actualPriceLei": 539.99,
    "quickSpecs": [
      "NA322/00 · 4,2 litri",
      "1.400 W · negru și auriu"
    ],
    "productUrl": "https://altex.ro/friteuza-cu-aer-cald-philips-airfryer-seria-3000-na322-00-4-2l-1400w-negru-auriu/cpd/FRTNA32200/",
    "imageUrl": "assets/shop2.jpg"
  },
  {
    "id": "9",
    "category": "Foto",
    "productTitle": "Fujifilm Instax Mini 12",
    "imageHint": "Aparat foto instant",
    "actualPriceLei": 389.9,
    "quickSpecs": [
      "Aparat foto instant",
      "Mint Green"
    ],
    "productUrl": "https://altex.ro/aparat-foto-instant-fujifilm-instax-mini-12-mint-green/cpd/CMFMINI12GR/",
    "imageUrl": "assets/shop10.jpg"
  },
  {
    "id": "10",
    "category": "Televizoare",
    "productTitle": "LG 55UA75003LA",
    "imageHint": "Smart TV LED · 139 cm",
    "actualPriceLei": 1444.15,
    "quickSpecs": [
      "Smart TV LED · 139 cm",
      "Ultra HD 4K · HDR"
    ],
    "productUrl": "https://altex.ro/televizor-led-smart-lg-55ua75003la-ultra-hd-4k-hdr-139cm/cpd/55UA75003LA/",
    "imageUrl": "assets/shop0.jpg"
  },
  {
    "id": "11",
    "category": "În aer liber",
    "productTitle": "Kondela Sindo",
    "imageHint": "Grătar portabil cu cărbuni",
    "actualPriceLei": 168,
    "quickSpecs": [
      "Grătar portabil cu cărbuni",
      "Oțel · 64 × 53 × 31,5 cm"
    ],
    "productUrl": "https://www.dedeman.ro/ro/gratar-gradina-cu-carbuni-portabil-din-otel-64-x-53-x-31-5-cm-kondela-sindo/p/7068392",
    "imageUrl": "assets/shop6.jpg"
  }
];

function shopName(item) {
  if (!/^https:\/\/[^/]+\//.test(item?.productUrl)) return "Magazin";
  let host;
  try { host=new URL(item.productUrl).hostname; } catch { return "Magazin"; }
  return ({"altex.ro":"Altex","www.dedeman.ro":"Dedeman","www.ikea.com":"IKEA","vanzari.dacia.ro":"Dacia"})[host] || "Magazin";
}
function priceUnit(item) {
  return shopName(item)==="Dacia"?"EUR":"lei";
}
function productMoney(item,value) {
  return value.toLocaleString("ro-RO",{minimumFractionDigits:2,maximumFractionDigits:2})+" "+priceUnit(item);
}


const DEFAULT_SAMSAR_ROUNDS = customers.map((c,i)=>({
  id:"samsar-round-"+(i+1), personaTitle:c.name,
  personaRequirements:[c.bio,c.trip,c.story,c.clue,carBudget(c),...c.criteria].join(" · ")
}));

const cupRounds = [
  "Mâna cealaltă · Prima aruncare a fiecărui jucător se face cu mâna pe care o folosește mai rar.",
  "La comandă · Numește paharul înainte să arunci. Dacă mingea cade în altul, paharul rămâne pe masă.",
  "Finala în perechi · Alternați aruncătorul după fiecare încercare. Fiecare echipă poate rearanja o singură dată paharele.",
];
const bluffRounds = [
  "Degustare de lux · Descrie apa ca la un concurs culinar.",
  "Interviu în direct · Răspunde serios la o întrebare absurdă.",
  "Poker face · Privește un adversar cinci secunde fără să râzi.",
  "Reclamă TV · Convinge publicul că ai descoperit băutura anului.",
  "Film mut · Folosește doar expresia feței și gesturi.",
  "Conferință de presă · Adversarii pot pune două întrebări înainte de vot.",
];



function partyChallenge(gameId, round, roles) {
  const i = round - 1;
  const bluff = gameId === "shot-fake";
  const [title, description] = (bluff ? bluffRounds : cupRounds)[i].split(
    " · ",
  );
  return `<div class="challenge">
    <p class="kicker">${bluff ? "Shot Fake" : "Beer Pong"} · Runda ${round}</p>
    <h2>${title}</h2><p>${description}</p>
    <strong>${bluff ? escapeHtml(state.teams[roles.shooterTeamKey].name) + " mimează · " + escapeHtml(state.teams[roles.detectorTeamKey].name) + " ghicesc" : "Alternați aruncările până când o echipă elimină toate paharele adverse."}</strong>
 </div>`;
}
