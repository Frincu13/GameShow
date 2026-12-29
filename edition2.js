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

// A second page opens after the original 5 × 4 board is exhausted.
const extraQuestions = [
  ["Ultimul pătrat","Un pion alb ajunge pe ultima linie. În care dintre aceste piese NU se poate transforma?","Rege","Turn","Cal","Nebun"],
  ["Sub oraș","În ce salină românească găsești lacul subteran din Mina Terezia?","Turda","Praid","Slănic Prahova","Târgu Ocna"],
  ["La mixer","Ce băutură cu ghimbir completează vodca și sucul de lime într-un Moscow Mule clasic?","Ginger beer","Apă tonică","Cola","Cidru"],
  ["Pe șantier","Pe un plan la scara 1 la 50, o cameră are 8 cm lungime. Cât măsoară în realitate?","4 m","40 m","1,6 m","6,25 m"],
  ["După degustare","Cine a dat verdictul la jocul de amuletă din episodul 2 al sezonului 12 din Chefi la cuțite?","Dani Oțil","Răzvan Simion","Florin Ristei","Liviu Vârciu"],
  ["Seară în oraș","Ce nuanță percepi de obicei ca fiind mai caldă la un bec alb?","2.700 K","4.000 K","5.000 K","6.500 K"],
  ["Până la fluier","Care e numărul maxim de jucători ai unei echipe pe teren în handbalul de sală, cu tot cu portar?","7","6","8","9"],
  ["Scaune muzicale","Se joacă 4 runde și după fiecare iese exact un copil. La final rămân 3. Câți copii au început jocul?","7","6","8","12"],
  ["Sala plină","În ce oraș se află Sala Unirii în care delegații au votat unirea Transilvaniei cu România în 1918?","Alba Iulia","Cluj-Napoca","Sibiu","Blaj"],
  ["La tastatură","Într-o foaie de calcul, ce celulă urmează imediat la dreapta lui Z7?","AA7","Z8","A8","AZ7"],
  ["Vara americană","Pe cine a eliminat naționala României cu 3–2 în optimile Mondialului de fotbal din 1994?","Argentina","Brazilia","Suedia","Columbia"],
  ["Din trei ingrediente","Ce cocktail clasic combini din rom alb, suc de lime și zahăr, fără mentă?","Daiquiri","Mojito","Margarita","Caipirinha"],
  ["Duminică la muzeu","În ce oraș din România se află Biserica Neagră, afectată de marele incendiu din 1689?","Brașov","Sibiu","Sighișoara","Bistrița"],
  ["Drum lung","Cât măsoară exact un maraton oficial?","42,195 km","42,095 km","42,500 km","41,195 km"],
  ["Becul potrivit","Ce unitate cauți pe cutia unui bec pentru a compara fluxul luminos?","Lumen","Kelvin","Watt","Volt"],
  ["Un singur drum","Într-un bloc cu parter și 8 etaje, fiecare nivel e la 3 m de următorul. Cât urcă liftul de la etajul 2 la 8?","18 m","21 m","24 m","15 m"],
  ["Ordine în meniu","Ce termen italian îți indică paste care opun încă puțină rezistență când le muști?","Al dente","Al forno","Al fresco","Al taglio"],
  ["Mesaj scurt","Într-o adresă de e-mail, ce semn separă numele căsuței de domeniu?","@","#","&","%"],
  ["Trei generații","Sora tatălui tău are o fiică. Ce îți este fiica ei?","Verișoară primară","Nepoată","Mătușă","Soră vitregă"],
  ["Pe graniță","Ce râu formează cea mai mare parte a frontierei dintre România și Republica Moldova?","Prut","Siret","Nistru","Olt"],
  ["Ritm de vacanță","Ce artistă din România cântă alături de R3HAB și Sash! în piesa Rock My Body?","INNA","Delia","Irina Rimes","Antonia"],
  ["Covor pe comandă","Un covor de 2 pe 3 metri lasă liberă ce parte dintr-o cameră de 3 pe 4 metri?","Jumătate","Un sfert","O treime","Două treimi"],
  ["Fără ecou","Cum se numește semnul care prelungește o notă cu jumătate din durata ei, când este scris imediat în dreapta ei?","Punct de prelungire","Diez","Bemol","Becar"],
  ["Cât încape?","Ce volum are un acvariu dreptunghiular de 60 × 30 × 40 cm la interior, umplut până la margine?","72 litri","7,2 litri","720 litri","36 litri"],
  ["Mâini ocupate","Un copil înșiră mărgele pe un șnur. Ce abilitate motorie exersează mai ales?","Motricitatea fină","Echilibrul pe un picior","Rezistența la efort","Viteza de alergare"],
  ["Cercul mic","Privești un ceas cu limbi la 3 și jumătate. Care e unghiul mai mic dintre cele două limbi?","75°","90°","60°","105°"],
  ["În oglindă","Ce literă mare de tipar are o axă verticală de simetrie într-un font geometric simplu?","A","F","R","L"],
  ["Ieșire la mare","În ce mare se varsă Dunărea după ce traversează delta?","Marea Neagră","Marea Adriatică","Marea Caspică","Marea Egee"],
  ["Cu două zerouri","Un produs costă 100 de lei. Cât plătești după două reduceri succesive de câte 10% aplicate prețului curent?","81 lei","80 lei","82 lei","90 lei"],
  ["Gheață spartă","Un cub mare de gheață e tăiat în 8 cuburi egale, cu latura la jumătate. Cum se schimbă suprafața totală expusă când le separi?","Se dublează","Rămâne la fel","Se înjumătățește","Crește de 8 ori"],
];
triviaBoards.forEach((board,i)=>board.push(...extraQuestions.slice(i*10,i*10+10)));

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

const reserveProducts=[
  {"id":"12","category":"Cafea","productTitle":"De’Longhi Magnifica Evo","imageHint":"ECAM293.52.B","actualPriceLei":2099.9,"quickSpecs":["ECAM293.52.B","1,8 l · 15 bar"],"productUrl":"https://altex.ro/espressor-automat-delonghi-magnifica-evo-ecam-293-52-b-1-8l-1450w-15-bar-negru-argintiu/cpd/EXSECAM29352B/","imageUrl":"assets/reserve0.jpg"},
  {"id":"13","category":"Periferice","productTitle":"Logitech G502 HERO","imageHint":"Mouse cu fir","actualPriceLei":199.9,"quickSpecs":["Mouse cu fir","Negru · USB"],"productUrl":"https://altex.ro/mouse-gaming-logitech-g502-hero-high-performance-24-000-dpi-negru/cpd/MOU910005470/","imageUrl":"assets/reserve1.jpg"},
  {"id":"14","category":"Îngrijire","productTitle":"Philips Seria 3000","imageHint":"BHD321/00","actualPriceLei":139.9,"quickSpecs":["BHD321/00","1.600 W · 2 viteze"],"productUrl":"https://altex.ro/uscator-de-par-philips-seria-3000-bhd321-00-1600w-2-viteze-2-trepte-temperatura-portocaliu/cpd/USCBHD321/","imageUrl":"assets/reserve2.jpg"},
  {"id":"15","category":"Fitness","productTitle":"Techfit XB200","imageHint":"Bicicletă de fitness","actualPriceLei":599,"quickSpecs":["Bicicletă de fitness","8 trepte · volantă de 2,6 kg"],"productUrl":"https://altex.ro/bicicleta-fitness-techfit-xb200-8-trepte-volanta-2-6kg-greutate-suportata-120kg-negru/cpd/BICXB200/","imageUrl":"assets/reserve3.jpg"},
  {"id":"16","category":"Mobilier","productTitle":"TOBIAS","imageHint":"Scaun transparent","actualPriceLei":399,"quickSpecs":["Scaun transparent","Cadru cromat"],"productUrl":"https://www.ikea.com/ro/ro/p/tobias-scaun-trnsp-cromat-80349671/","imageUrl":"assets/item0.jpg"},
  {"id":"17","category":"Plante","productTitle":"OLIVBLAD","imageHint":"Suport de plante","actualPriceLei":79.9,"quickSpecs":["Suport de plante","Negru · 58 cm"],"productUrl":"https://www.ikea.com/ro/ro/p/olivblad-suport-plante-interior-exterior-negru-50486650/","imageUrl":"assets/item5.jpg"},
  {"id":"18","category":"Dressing","productTitle":"BRIMNES","imageHint":"Dulap alb cu două uși","actualPriceLei":499,"quickSpecs":["Dulap alb cu două uși","78 × 190 cm"],"productUrl":"https://www.ikea.com/ro/ro/p/brimnes-dulap-2-usi-alb-40400478/","imageUrl":"assets/item7.jpg"},
  {"id":"19","category":"Textile","productTitle":"STOENSE","imageHint":"Covor cu fir scurt","actualPriceLei":699,"quickSpecs":["Covor cu fir scurt","200 × 300 cm"],"productUrl":"https://www.ikea.com/ro/ro/p/stoense-covor-fir-scurt-alb-murdar-20426808/","imageUrl":"assets/item8.jpg"},
  {"id":"20","category":"Oglinzi","productTitle":"LINDBYN","imageHint":"Ramă neagră","actualPriceLei":299,"quickSpecs":["Ramă neagră","60 × 120 cm"],"productUrl":"https://www.ikea.com/ro/ro/p/lindbyn-oglinda-negru-30458610/","imageUrl":"assets/item9.jpg"},
  {"id":"21","category":"Vase de gătit","productTitle":"KLIPPFISK","imageHint":"Tigaie antiaderentă","actualPriceLei":149.9,"quickSpecs":["Tigaie antiaderentă","Diametru 28 cm"],"productUrl":"https://www.ikea.com/ro/ro/p/klippfisk-tigaie-strat-antiaderent-lemn-gri-inchis-albastru-80602511/","imageUrl":"assets/item11.jpg"},
  {"id":"22","category":"Console","productTitle":"Nintendo Switch OLED","imageHint":"Alb","actualPriceLei":1079.92,"quickSpecs":["Alb","Pachet cu Everybody 1-2-Switch!"],"productUrl":"https://altex.ro/consola-nintendo-switch-oled-white-everybody-1-2-switch/cpd/CNSNSWSET525EV/","imageUrl":"assets/reserve4.jpg"},
  {"id":"23","category":"Relaxare","productTitle":"Hamac 68491B-P GP","imageHint":"Bare din lemn și pernă","actualPriceLei":79.9,"quickSpecs":["Bare din lemn și pernă","Lungime 200 cm"],"productUrl":"https://www.dedeman.ro/ro/hamac-cu-bare-de-lemn-si-perna-68491b-p-gp-100/-80-x-200-cm/p/8053008","imageUrl":"assets/reserve5.jpg"},
  {"id":"24","category":"Ceasuri","productTitle":"Garmin Forerunner 55","imageHint":"GPS · 42 mm","actualPriceLei":849.99,"quickSpecs":["GPS · 42 mm","Curea albă din silicon"],"productUrl":"https://altex.ro/smartwatch-garmin-forerunner-55-42mm-gps-android-ios-silicon-white/cpd/SMW0100256211/","imageUrl":"assets/reserve6.jpg"},
  {"id":"25","category":"Curățenie","productTitle":"Roborock QR 798","imageHint":"Aspirator robot cu mop","actualPriceLei":1899.9,"quickSpecs":["Aspirator robot cu mop","QREVOQR798W · 0,33 l"],"productUrl":"https://altex.ro/aspirator-robot-roborock-qr-798-qrevoqr798w-0-33l-autonomie-max-60-min-functie-mop-alb/cpd/QREVOQR798W/","imageUrl":"assets/reserve7.jpg"},
  {"id":"26","category":"Drone","productTitle":"DJI Mini 5 Pro","imageHint":"Cameră 4K","actualPriceLei":3999.9,"quickSpecs":["Cameră 4K","Wi-Fi · gri"],"productUrl":"https://altex.ro/drona-dji-mini-5-pro-4k-wi-fi-gri/cpd/CPMA0000083801/","imageUrl":"assets/reserve8.jpg"},
  {"id":"27","category":"Camping","productTitle":"Bestway Pavillo Cool Dome 68084","imageHint":"Cort pentru 2 persoane","actualPriceLei":119,"quickSpecs":["Cort pentru 2 persoane","145 × 205 × 100 cm"],"productUrl":"https://www.dedeman.ro/ro/cort-camping-2-persoane-bestway-pavillo-cool-dome-68084-poliester-145-x-205-x-100-cm/p/7055981","imageUrl":"assets/reserve9.jpg"},
  {"id":"28","category":"Mobilitate","productTitle":"Xiaomi Electric Scooter 5","imageHint":"Roți de 10 inch","actualPriceLei":1699.99,"quickSpecs":["Roți de 10 inch","Pliabilă · 25 km/h"],"productUrl":"https://altex.ro/trotineta-electrica-xiaomi-scooter-5-10-inch-pliabila-gri-antracit/cpd/TROMI5/","imageUrl":"assets/reserve10.jpg"},
  {"id":"29","category":"Birou","productTitle":"Epson EcoTank M1120","imageHint":"Imprimantă monocromă A4","actualPriceLei":849.9,"quickSpecs":["Imprimantă monocromă A4","Inkjet · USB și Wi-Fi"],"productUrl":"https://altex.ro/imprimanta-inkjet-monocrom-epson-ecotank-m1120-a4-usb-wi-fi/cpd/IMPM1120/","imageUrl":"assets/reserve11.jpg"},
  {"id":"30","category":"Construcții LEGO","productTitle":"LEGO Technic BMW M4 GT3 EVO","imageHint":"Set 42226","actualPriceLei":269.99,"quickSpecs":["Set 42226","747 de piese"],"productUrl":"https://altex.ro/lego-technic-masina-de-curse-bmw-m4-gt3-evo-42226-11-ani-747-piese/cpd/42226/","imageUrl":"assets/reserve12.jpg"},
  {"id":"31","category":"Unelte","productTitle":"Panzer RFZ-100L-180PU","imageHint":"Roabă din tablă zincată","actualPriceLei":225,"quickSpecs":["Roabă din tablă zincată","Capacitate 100 l"],"productUrl":"https://www.dedeman.ro/ro/roaba-constructii/-gradinarit-panzer-rfz-100l-180pu-tabla-zincata-100-l/p/6064906","imageUrl":"assets/reserve13.jpg"},
  {"id":"32","category":"Monitoare","productTitle":"Samsung Odyssey G5","imageHint":"27 inch · QHD","actualPriceLei":849.99,"quickSpecs":["27 inch · QHD","IPS · 200 Hz · LS27FG530EUXEN"],"productUrl":"https://altex.ro/monitor-gaming-ips-samsung-odyssey-g5-ls27fg530euxen-27-qhd-200hz-amd-freesync-premium-hdr10-negru/cpd/LS27FG530EUXEN/","imageUrl":"assets/reserve14.jpg"},
  {"id":"33","category":"Parfumuri","productTitle":"Versace Dylan Blue pour Femme","imageHint":"Apă de parfum","actualPriceLei":156.45,"quickSpecs":["Apă de parfum","30 ml"],"productUrl":"https://altex.ro/apa-de-parfum-versace-dylan-blue-pour-femme-femei-30ml/cpd/PRF178834/","imageUrl":"assets/reserve15.jpg"},
  {"id":"34","category":"Accesorii auto","productTitle":"Ladă frigorifică Atlantic","imageHint":"Electrică · 12 V","actualPriceLei":250,"quickSpecs":["Electrică · 12 V","30 l · ofertă cu cadou"],"productUrl":"https://altex.ro/lada-frigorifica-auto-electrica-atlantic-12v-30l-cadou/cpd/686BE2998A225/","imageUrl":"assets/reserve16.jpg"},
  {"id":"35","category":"Coafură","productTitle":"Remington S3700","imageHint":"Placă de îndreptat părul","actualPriceLei":109.9,"quickSpecs":["Placă de îndreptat părul","Înveliș ceramic · 230 °C"],"productUrl":"https://altex.ro/placa-de-indreptat-parul-remington-s3700-230-grade-led-invelis-ceramic-titan-negru/cpd/NDLS3700/","imageUrl":"assets/reserve17.jpg"},
];
DEFAULT_PRETUL_ITEMS.push(...reserveProducts);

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
  "În perechi · Alternați aruncătorul după fiecare încercare. Fiecare echipă poate rearanja o singură dată paharele.",
  "O singură săritură · Mingea trebuie să atingă masa o dată înainte să intre în pahar.",
  "Linia întâi · Paharele se elimină începând cu rândul cel mai apropiat de aruncător. Celelalte rămân pe loc dacă sunt nimerite.",
  "A doua șansă · Fiecare echipă poate repeta o singură aruncare ratată, imediat după ratare.",
  "Pe diagonală · Marcați două poziții la capătul mesei. Prima aruncare se face din stânga, a doua din dreapta și tot așa.",
  "Căpitanul · Un coleg indică ținta înainte de fiecare aruncare. Dacă o nimerești, mai arunci o dată. Maximum o aruncare bonus pe tură.",
  "Ultimul bastion · Fiecare echipă alege un pahar pe care adversarii îl pot elimina doar la final.",
  "Triunghi nou · Când mai ai trei pahare pe masă, adversarii aleg cum să ți le așeze, lipite, în linie sau în triunghi.",
  "Fără panou · Se punctează numai aruncările directe. Dacă mingea atinge masa înainte să intre, paharul rămâne.",
  "Ștafeta · După ce nimerești un pahar, următoarea ta aruncare îi revine unui coechipier ales de adversari. Dacă joci singur, schimbi mâna.",
];
const bluffRounds = [
  "Degustare de lux · Descrie apa ca la un concurs culinar.",
  "Interviu în direct · Răspunde serios la o întrebare absurdă.",
  "Poker face · Privește un adversar cinci secunde fără să râzi.",
  "Reclamă TV · Convinge publicul că ai descoperit băutura anului.",
  "Film mut · Folosește doar expresia feței și gesturi.",
  "Conferință de presă · Adversarii pot pune două întrebări înainte de vot.",
  "Telejurnal · Anunță ce tocmai ai gustat ca pe o știre de ultimă oră. Ai zece secunde.",
  "Recenzie de o stea · Spune un singur motiv pentru care ai cere banii înapoi.",
  "În reluare · După ce toți au pus paharele jos, repetați reacția la jumătate de viteză.",
  "Metoda actorului · Adversarii aleg aceeași emoție pentru toți. Reacționați pe rând, fără cuvinte.",
  "Prognoza · Descrie senzația folosind doar cuvinte dintr-un buletin meteo.",
  "Un cuvânt · Spune un singur adjectiv. N-ai voie să repeți ce a spus altcineva.",
  "Traducere simultană · Mimează reacția unui coleg ales de adversari după ce toți au gustat.",
  "Juriul · Acordă o notă de la 1 la 10 și justific-o în exact trei cuvinte.",
  "Fără cuvinte · Arată printr-un singur gest cui i-ai recomanda băutura. Ceilalți nu comentează până la vot.",
  "Telefonul · Prefă-te că îi povestești unui prieten ce ai gustat. Nu poți folosi cuvintele apă, pahar sau gust.",
  "Replica la indigo · Spune «Exact ce îmi trebuia» cât mai convingător. Adversarii pot cere o singură reluare.",
  "Poveste în lanț · Primul începe o poveste despre băutură. Fiecare coleg adaugă câte o propoziție înainte de vot.",
];



function partyChallenge(gameId, round, roles) {
  const bluff = gameId === "shot-fake";
  const challenges = bluff ? bluffRounds : cupRounds;
  const [title, description] = challenges[(round - 1) % challenges.length].split(
    " · ",
  );
  return `<div class="challenge">
    <p class="kicker">${bluff ? "Shot Fake" : "Beer Pong"} · Runda ${round}</p>
    <h2>${title}</h2><p>${description}</p>
    <strong>${bluff ? escapeHtml(state.teams[roles.shooterTeamKey].name) + " mimează · " + escapeHtml(state.teams[roles.detectorTeamKey].name) + " ghicesc" : "Alternați aruncările până când o echipă elimină toate paharele adverse."}</strong>
 </div>`;
}
