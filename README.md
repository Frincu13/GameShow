# GameShow · Ediția 02

## Înainte de petrecere

1. Extrage arhiva într-un folder. Păstrează fișierele și folderul assets împreună.
2. Deschide index.html în Chrome sau Edge. Pe un televizor conectat la PC, mută fereastra pe televizor și apasă butonul pentru ecran complet.
3. Intră în Echipe, personalizează numele și jucătorii, apoi apasă „Salvează și continuă”. Fiecare echipă pornește cu 10.000 $ virtuali.
4. Alege un joc sau folosește „Joc aleatoriu”. Citește regulile, verifică selecția și pornește runda. Sunetul se activează din bara de sus.

## Câte runde jucăm?

Toate cele opt jocuri au un selector înainte de start. După o rundă, alege câte mai vrei sau „Încheiem aici”. La sticle, fă asta înainte să confirmi manșa. Dacă ai revenit la meniu, selectează din nou jocul pentru a continua cu rundele nefolosite. La Milionar alege și varianta de continuat.

[Fișa gazdei cu întrebările, sursele, produsele, scenariile și provocările de rezervă](rezerve.md)

## Vrei să fii milionar?

Fiecare echipă are trei ajutoare pe tablă. 50/50 elimină două variante greșite. Publicul este simulat și poate greși. Dacă votează după 50/50, procentele se împart între cele două opțiuni rămase. Dacă a votat înainte, se păstrează sondajul inițial. La apel, gazda pornește cele 30 de secunde când răspunde prietenul. Echipa poate confirma răspunsul și după expirarea timpului de apel.

Alege una dintre cele trei variante înainte de prima întrebare. Echipele aleg pe rând de pe aceeași tablă. În configurația inițială fiecare răspunde la 10 întrebări. După primele 20, fiecare variantă are încă 10 întrebări proprii. După încheiere poți reveni la joc pentru o altă variantă, cu bugetele păstrate. Testul pentru cele trei table se rulează cu node trivia-test.cjs.

## În timpul jocului

Gazda controlează partida pe un singur dispozitiv. La Ordinea corectă, Beer Pong și Shot Fake, gazda organizează proba în cameră și introduce rezultatul. Pregătește sticle în cinci culori, pahare opace, apă și mingi de ping-pong.

Selectează cel puțin un jucător activ pentru fiecare echipă. La Shot Fake, multiplicatorul depinde de participanții la proba de mimă din runda curentă. Completează pariurile suplimentare înainte de probă și alege cine le câștigă la rezultat. O miză de zero lasă echipa să joace fără pariu.

La cursele de cai poți continua după o reîncărcare de la ultima extragere salvată. Resetarea cursei șterge pariurile din acea cursă și redeschide ecranul de pariuri.

Înainte de prima cursă, poți alege numărul de curse sau poți apăsa „Sari peste curse”. Proba apare ca „Omis” în meniu și poți ajunge la premiile finale. Dacă vă răzgândiți, deschide din nou proba din meniu. După o cursă plătită, „Câte mai jucăm?” îți permite să închei proba sau să o prelungești.

La Ordinea corectă, arbitrul ascunde modelul cu cele cinci culori. Echipele schimbă pe rând două sticle și arbitrul introduce numărul de poziții corecte după fiecare schimb. Cu cinci culori distincte, patru potriviri implică automat cinci. O tură include o mutare pentru fiecare echipă. Dacă ambele obțin 5/5 în aceeași tură, primesc câte un punct și își păstrează mizele. Verifică rezultatul înainte să îl confirmi. Implicit sunt trei manșe.

Butonul „Jocuri” permite schimbarea probei. Revino la o probă începută pentru a o continua. Lasă o cursă pornită să se încheie înainte de a schimba jocul. După ultima rundă a unei probe, apasă „Încheie jocul” dacă apare. Premiile finale se deschid după toate cele opt probe.

La „Prețul corect”, echipele aleg alternativ câte o categorie în cele 12 runde inițiale și în cele 24 de rezervă, împărțite pe încă două table. Echipa care a ales categoria își desemnează reprezentantul înainte să apară produsul. Acesta estimează primul, fără ajutor. Cealaltă echipă se consultă și estimează a doua. Câștigă estimarea cea mai apropiată, inclusiv peste preț. La distanțe egale se restituie mizele. Introdu sumele în lei sau, pentru mașină, în euro la prețul de listă.

Estimările acceptă formate precum 1250,50, 1.250,50 sau 1 250,50. Ce ai tastat rămâne disponibil dacă reîncarci pagina. Poți corecta prima estimare până la calcularea rezultatului.

Fotografiile Altex, Dedeman, IKEA și Dacia sunt disponibile offline. Linkurile din rezultat și din catalogul produse.html necesită internet. Catalogul conține răspunsurile. Prețurile sunt fixe în joc și se pot schimba în magazin.

## Film sau joc?

Alege între 1 și 36 de runde. Implicit sunt 12. Pentru un număr egal de tururi alege un total par. Jack Sparrow deschide proba. Din runda a doua, filele Filme, Seriale, Jocuri și Animație arată câte carduri mai sunt disponibile. Cardurile jucate dispar.

După fiecare rezultat, „Câte mai jucăm?” stabilește câte runde mai rămân de acum înainte. Poți alege „Încheiem aici” sau poți continua. Dacă ați închis deja jocul, selectează-l din nou în meniu cât timp mai sunt carduri. Vei vedea o propunere de două runde suplimentare, în limita cardurilor rămase. Încercarea pe nevăzute se poate folosi o singură dată de fiecare echipă în toată proba. Se consumă când o alegi, indiferent de rezultat, inclusiv dacă mai adaugi runde.

Rundele pornesc cu fotografia personajului și un indiciu scris. Gazda afișează pe rând răspunsurile și marchează rezultatul. Personajul și titlul aduc câte 1.000 $ virtuali dacă sunt ghicite. La curiozitate, echipa alege să vadă întrebarea pentru 1.000 $ sau să răspundă pe nevăzute pentru 10.000 $. În modul pe nevăzute, gazda dezvăluie întrebarea și răspunsul după ce echipa își spune varianta. Orice răspuns greșit valorează 0 $. În [fișa gazdei](intrebari-film.md) găsești numărul fiecărui card, indiciile și răspunsurile. Din ecranul de prezentare poți înlocui fotografiile. Personalizările rămân în browser, separat de exportul scorurilor. Vezi și [sursele fotografiilor](assets/personaje/surse.txt).

## Salvări

Datele rămân în browserul folosit. Înainte de a muta folderul, de a schimba dispozitivul sau de a reseta partida, deschide Panou gazdă din dreapta sus și apasă „Exportă partida”. Păstrează fișierul JSON. „Importă din fișier” înlocuiește partida curentă.

La deschiderea unei salvări din economia de 1.000 $, sumele virtuale se convertesc o singură dată la scara de 10.000 $. Scorurile, rundele și prețurile reale își păstrează valorile.

## Dacă apare o problemă în timpul jocului

| Situație | Ce faci |
|---|---|
| Ai confirmat rezultatul greșit | Din Panou gazdă, alege „Revino înainte de ultima plată”. Confirmă runda din mesaj și introdu rezultatul corect. Revenirea include bugetele, scorurile și modificările făcute după acea plată. Ultima plată rămâne disponibilă pentru anulare și după reîncărcare în același browser. |
| Trebuie corectat doar un buget | În Panou gazdă, introdu sumele finale pentru ambele echipe și aplică modificarea. Folosește sume întregi. Dacă o cursă are mize active peste bugetul propus, încheie cursa sau refă pariurile înainte de corecție. |
| Un jucător pleacă sau intră în echipă | Fă schimbarea între runde, din „Schimbă jucătorii” sau „Editează echipele”. Verifică să rămână cel puțin un jucător activ în fiecare echipă. |
| Ai reîncărcat pagina sau ai deschis jocul în două file | Continuă în aceeași filă. Dacă apare mesajul că partida s-a actualizat în altă filă, reîncarcă pagina înainte de orice altă acțiune. Folosește exportul JSON când schimbi browserul sau calculatorul. |
| Ai terminat o probă mai repede decât plănuiai | Alege „Câte mai jucăm?” la rezultat. Poți continua și din meniu dacă mai sunt runde disponibile. La Ordinea corectă, alege înainte de confirmarea manșei. |
| Ai notat greșit o mutare la sticle | Folosește „Anulează ultima mutare” înainte să confirmi manșa. Dacă ai confirmat deja, folosește anularea plății din panoul gazdei. |

Exportă o copie după ce pregătești echipele și încă una la pauză. Exportul păstrează partida din acel moment. Istoricul de anulare este local browserului.

Salvările ediției 2 se păstrează separat. Pentru o partidă mai veche folosește arhiva primei ediții.

## Verificare pentru dezvoltatori

Rulează și `node checks.cjs` pentru situații cu buget mic, rezerve, pariuri suplimentare, mize maxime și reluarea cursei.

Jocul rulează direct din HTML. Pentru testul separat, instalează Playwright 1.58.2 și Chromium, apoi rulează `node smoke.cjs`. Testul folosește un profil temporar, blochează resursele online și parcurge prima rundă a fiecărei probe. Pentru partida completă rulează `node night.cjs`.

Testul partidei complete folosește aceleași extrageri la fiecare rulare și verifică depășirea lățimii ecranului. Alege dimensiunea cu `GAMESHOW_VIEWPORT` (de exemplu `844x390` pentru telefon culcat) și motorul cu `GAMESHOW_BROWSER=webkit` dacă ai instalat WebKit.

Fontul Outfit și pictogramele Lucide au licențele în assets.

## Cel mai bun samsar

Aveți 18 clienți, dintre care 6 sunt incluși implicit. Fiecare reprezentant caută o mașină dintr-un anunț real. Cele două preferințe suplimentare se pot deduce din poveste. În timpul duelului, indiciile pentru ele pot fi afișate codificat.

1. Pentru fiecare ofertă, introduceți linkul, prețul de cumpărare și prețul de vânzare propus clientului, în euro.
2. Dezvăluiți preferințele și apăsați „Copiază cazul pentru ChatGPT”. Promptul include profilul complet al clientului, ambele oferte și formatul JSON. Arbitrul verifică pozele și documentația versiunii. Dotările opționale cer dovezi pentru mașina din ofertă. Dacă un anunț nu se deschide, adăugați în același chat capturi sau detaliile solicitate.
3. Lipiți răspunsul în joc și apăsați „Verifică JSON și preia notele”. Jocul validează răspunsul pentru oferta curentă și arată mediile și plata propusă. „Vezi notele pe criterii” afișează punctajele celor două echipe. Deschideți „Vezi motivul” la criteriul pe care vreți să îl discutați. Puteți introduce mediile și manual.
4. Verificați verdictul și confirmați plata. Dacă ați schimbat o ofertă după copiere, copiați cazul din nou și cereți o evaluare actualizată.

Fiecare ofertă primește nouă note cu ponderi egale. Clientul acceptă un preț de vânzare până la 10% peste limita superioară a bugetului țintă, fără a depăși maximul absolut al profilului. Nota de preț este 10 până la limita țintei, 7 până la plafon inclusiv și 0 peste. Jocul afișează „Interesat” la sau sub plafon și „Refuzat” peste plafon. Mediile se rotunjesc la două zecimale.

Câștigă oferta cu media mai mare dintre cele pentru care clientul a afișat „Interesat”. Echipa câștigătoare primește 1 $ virtual pentru fiecare 1 € de profit pozitiv, rotunjit la dolar. De exemplu, la 20.000 € cumpărare și 25.000 € vânzare, câștigul este de 5.000 $ virtuali. Egalitatea și refuzul ambelor oferte încheie runda fără plată.
