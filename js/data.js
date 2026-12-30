/* ===== Podaci i konfiguracija. Sav sadržaj koji se menja nalazi se ovde. ===== */

/* DEMO: forma ne šalje podatke, telefoni i e-mail se kopiraju umesto da pokreću poziv.
   Za produkciju: demo:false kada se poveže stvarni backend.
   motion: 'on' uvek pušta animacije; 'system' ih gasi kad to traži podešavanje uređaja. */
const CONFIG = { demo: true, motion: 'on', home: 'pocetna' };

/* Registar vizuala: naziv → dimenzije i opis. Zamena slike = zamena fajla istog naziva u img/. */
const ASSETS = {
  Novi_Sad_01:   { w: 980,  h: 546, alt: 'Arhitektonska vizualizacija stambenog objekta u Novom Sadu, detalj terase i krovnog venca' },
  Novi_Sad_02:   { w: 980,  h: 546, blur: 1, alt: 'Arhitektonska vizualizacija stambenog objekta u Novom Sadu, pogled na fasadu, garažu i ulaz' },
  Novi_Sad_03:   { w: 980,  h: 546, alt: 'Arhitektonska vizualizacija stambenog objekta u Novom Sadu, pogled iz dvorišta na terase i ulaz' },
  Novi_Sad_04:   { w: 980,  h: 546, alt: 'Arhitektonska vizualizacija stambenog objekta u Novom Sadu, ulaz ispod terase' },
  Fruska_Gora_01:{ w: 980,  h: 548, blur: 1, alt: 'Arhitektonska vizualizacija ulaza i ograde vikendice na Fruškoj gori, dnevni prikaz sa ulice' },
  Fruska_Gora_02:{ w: 980,  h: 548, alt: 'Arhitektonska vizualizacija osvetljene ograde i ulaza vikendice na Fruškoj gori, noćni prikaz' },
  Fruska_Gora_03:{ w: 980,  h: 548, alt: 'Arhitektonska vizualizacija vikendice na Fruškoj gori noću, pogled na ogradu, zelenilo i kuću u pozadini' },
  Fruska_Gora_04:{ w: 980,  h: 548, alt: 'Arhitektonska vizualizacija parcele vikendice na Fruškoj gori, širi dnevni prikaz ulaza' },
  Hotel_Vrdnik:  { w: 1108, h: 623, blur: 1, alt: 'Arhitektonska vizualizacija hotela u Vrdniku, terase sa staklenim ogradama i kamenom oblogom' },
  Portfolio_01:  { w: 1108, h: 623, blur: 1, alt: 'Arhitektonska vizualizacija kuće u uličnom nizu, sa potkrovljem i drvenom oblogom fasade' },
  Portfolio_02:  { w: 1108, h: 623, blur: 1, alt: 'Arhitektonska vizualizacija objekta sa natkrivenim parkingom, krovnim zelenilom i kamenom oblogom' },
  Portfolio_03:  { w: 1108, h: 623, blur: 1, alt: 'Arhitektonska vizualizacija kuće sa kamenom fasadom, stubovima na ulazu i metalnom ogradom' }
};

/* Projekti */
const PROJECTS = [
  {
    route: 'projekat-novi-sad', slug: '/projekti/stambeni-objekat-novi-sad',
    id: 'ŽP-S 20/2019', name: 'Stambeni objekat – Novi Sad', short: 'Stambeni objekat', place: 'Novi Sad',
    group: 'stambeni', type: 'Stambeni objekat, nova gradnja', form: 'Stambeni objekat', date: 'avgust 2019.', year: '2019',
    cover: 'Novi_Sad_02', show: 'Novi_Sad_03', images: ['Novi_Sad_02', 'Novi_Sad_03', 'Novi_Sad_04', 'Novi_Sad_01'],
    net: '284,52', gross: '387,70',
    line: 'Tri nivoa, isturene terase i veliki otvori.',
    summary: 'Stambeni projekat u Novom Sadu sa tri nivoa, organizovan oko svakodnevnog porodičnog života. U prikazima se ističu isturene terase, kombinacija fasadnih obloga i veliki otvori.',
    inside: 'Raspored po etažama',
    levels: [['Sprat', 'Spavaće sobe sa kupatilima, garderoba i terasa prema ulici.'], ['Prizemlje', 'Garaža, dnevna zona sa trpezarijom i kuhinjom, spavaća soba i natkrivena terasa.'], ['Podrum', 'Pomoćne prostorije: kotlarnica i ostava.']],
    floors: [['Sprat', 99.04], ['Prizemlje', 158.19], ['Podrum', 27.29, 1]],
    title: 'Stambeni objekat u Novom Sadu | Žakula Projekt',
    desc: 'Projekat stambenog objekta u Novom Sadu: tri nivoa, neto 284,52 m² i bruto 387,70 m². Pogledajte vizualizacije i raspored po etažama.',
    service: 'Stambeni objekti'
  },
  {
    route: 'projekat-fruska-gora', slug: '/projekti/vikendica-fruska-gora',
    id: 'ŽP-S 11/2018', name: 'Vikendica – Fruška gora', short: 'Vikendica', place: 'Fruška gora',
    group: 'stambeni', type: 'Stambeni objekat, vikendica', form: 'Stambeni objekat', date: 'septembar 2018.', year: '2018',
    cover: 'Fruska_Gora_01', images: ['Fruska_Gora_01', 'Fruska_Gora_04', 'Fruska_Gora_02', 'Fruska_Gora_03'],
    net: '311,47', gross: '397,00',
    line: 'Uređenje ulaza i ograde, danju i noću.',
    summary: 'Projekat vikendice na Fruškoj gori. Dostupne vizualizacije predstavljaju uređenje ulaza i ograde u dnevnom i noćnom ambijentu, sa naglaskom na odnos objekta i zelenila.',
    inside: 'Šta prikazuju vizualizacije',
    levels: [['Ulaz i ograda', 'Kameni stubovi, horizontalna drvena ispuna i natkriven pešački ulaz.'], ['Dan i noć', 'Isti prostor u dnevnom svetlu i uz akcentovano osvetljenje stubova, staze i drveća.'], ['Zelenilo', 'Kuća je uvučena u parcelu, iza ograde i visokog drveća.']],
    floors: [['Potkrovlje', 97.88], ['Prizemlje', 142.00], ['Suteren', 71.59, 1]],
    floorsNote: 'Površine su navedene prema 3D katalogu biroa.',
    title: 'Projekat vikendice na Fruškoj gori | Žakula Projekt',
    desc: 'Projekat vikendice na Fruškoj gori: dnevne i noćne vizualizacije ulaza, ograde i zelenila, sa površinama po etažama iz kataloga biroa.',
    service: '3D vizualizacije'
  },
  {
    route: 'projekat-hotel-vrdnik', slug: '/projekti/hotel-vrdnik',
    id: 'ŽP-SP 01/2019', name: 'Hotel Aqui Vamos – Vrdnik', short: 'Hotel Aqui Vamos', place: 'Vrdnik',
    group: 'poslovni', type: 'Hotelski i poslovni objekat, nova gradnja', form: 'Stambeno-poslovni ili poslovni objekat', date: 'januar 2019.', year: '2019',
    cover: 'Hotel_Vrdnik', images: ['Hotel_Vrdnik'],
    net: '700,62', gross: '859,65',
    line: 'Poslovno prizemlje i smeštaj na tri sprata.',
    summary: 'Hotelski projekat u Vrdniku sa poslovnom namenom prizemlja i smeštajnim sadržajima na višim etažama. Vizual ističe kombinaciju staklenih površina i fasadnih obloga.',
    inside: 'Raspored po etažama',
    levels: [['Prvi, drugi i treći sprat', 'Smeštajne jedinice, povezane liftom i stepeništem.'], ['Prizemlje', 'Poslovni prostor i prateće prostorije za održavanje smeštaja.'], ['Fasada', 'Zastakljene površine, kamena obloga i fasadni paneli. Prizemlje je vizuelno odvojeno od smeštaja.']],
    floors: [['3. sprat', 184.56], ['2. sprat', 184.56], ['1. sprat', 175.11], ['Prizemlje', 156.39]],
    title: 'Hotel Vrdnik – arhitektonski projekat | Žakula Projekt',
    desc: 'Arhitektonski projekat hotela u Vrdniku: prizemlje i tri sprata, neto 700,62 m² i bruto 859,65 m². Pogledajte vizualizaciju i osnovne podatke.',
    service: 'Poslovni objekti'
  }
];

/* Dodatni prikazi: identitet nije potvrđen, zato nemaju naziv projekta, lokaciju ni godinu. */
const EXTRAS = [
  { img: 'Portfolio_01', what: 'Kuća u uličnom nizu' },
  { img: 'Portfolio_02', what: 'Objekat sa natkrivenim parkingom' },
  { img: 'Portfolio_03', what: 'Kuća sa kamenom fasadom' }
];
const EXTRA_NOTE = 'Prikaz iz portfolija. Detalji projekta nisu dostupni u konceptu.';

const SERVICES = [
  { name: 'Stambeni objekti', img: 'Novi_Sad_03',
    text: 'Projekti porodičnih kuća i vikendica. Polazi se od toga kako želite da živite u prostoru: koliko soba vam treba, gde je dnevna zona, kako kuća stoji na parceli i šta se vidi sa terase.',
    prep: 'Broj članova domaćinstva, željene prostorije i okvirna površina, lokacija i podaci o parceli ako ih imate.',
    links: [['Stambeni objekat u Novom Sadu', '#projekat-novi-sad'], ['Vikendica na Fruškoj gori', '#projekat-fruska-gora']] },
  { name: 'Stambeno-poslovni i poslovni objekti', img: 'Hotel_Vrdnik',
    text: 'Objekti u kojima se pod istim krovom sreću poslovanje, smeštaj ili stanovanje. Projekat uređuje odnos namena, odvojene ulaze i kretanje, kao i izgled koji jasno govori čemu objekat služi.',
    prep: 'Planirane namene po etažama, okvirni kapacitet, lokacija i eventualni uslovi koje objekat mora da ispuni.',
    links: [['Hotel u Vrdniku', '#projekat-hotel-vrdnik']] },
  { name: 'Adaptacije i rekonstrukcije', art: 'a',
    text: 'Rad na objektu koji već postoji: promena rasporeda, nova namena prostora ili proširenje. Prvo se sagledava zatečeno stanje, a zatim šta je moguće promeniti i kako se novo povezuje sa starim.',
    prep: 'Opis postojećeg stanja, fotografije, stari projekat ili skicu ako postoje, i spisak promena koje želite.',
    links: [], alt: 'Shematski crtež osnove: postojeći zidovi, zidovi koji se uklanjaju isprekidanom linijom i novi zidovi u plavoj boji' },
  { name: '3D vizualizacije i prezentacije', img: 'Fruska_Gora_02',
    text: 'Prikaz budućeg objekta pre nego što postoji. Vizualizacija pomaže da procenite proporcije, materijale i osvetljenje, danju i noću, i da o rešenju razgovarate gledajući istu sliku.',
    prep: 'Crteže ili projekat koji već imate, primere materijala i boja koje želite, i uglove koji su vam važni.',
    links: [['Dnevni i noćni prikazi, Fruška gora', '#projekat-fruska-gora']] },
  { name: 'Industrijski i drugi objekti', art: 'i', wide: 1,
    text: 'Industrijski objekti i objekti posebne namene deo su kategorija u portfoliju biroa. Za ovakav projekat pošaljite upit o konkretnim potrebama, kako bi se dogovorilo šta je moguće i u kom obimu.',
    prep: 'Vrstu delatnosti, okvirne dimenzije, način korišćenja prostora i lokaciju.',
    links: [], alt: 'Shematski crtež fasade industrijske hale sa zupčastim krovom' }
];

const FAQ = [
  { home: 1, q: 'Kako da započnem saradnju na projektu?', a: 'Pošaljite upit sa kratkim opisom objekta koji planirate i lokacijom, ako je poznata. Navedite šta želite da postignete i koje informacije već imate. Na osnovu toga mogu da se dogovore obim projekta i ponuda.' },
  { home: 1, q: 'Koje vrste projekata mogu da pogledam u portfoliju?', a: 'Portfolio prikazuje stambene, stambeno-poslovne i druge tipove objekata, kao i 3D prezentacije. Na stranici <a href="#projekti">Projekti</a> dostupni su odabrani prikazi sa poznatim detaljima.' },
  { q: 'Šta treba da pripremim za prvi razgovor?', a: 'Korisno je da imate okvirnu namenu, podatke o lokaciji, želje za rasporedom i dostupnu dokumentaciju ili reference. Ako nešto od toga još nemate, slobodno naznačite šta je nepoznato.' },
  { home: 1, q: 'Kako da saznam cenu projektovanja?', a: 'Cena zavisi od vrste objekta, obima dokumentacije i konkretnih zahteva. Za aktuelnu ponudu potrebno je opisati projekat i dogovoriti obim posla.' },
  { q: 'Koliko vremena je potrebno za izradu projekta?', a: 'Vreme zavisi od složenosti projekta, dostupnih informacija i dogovorenog obima. Konkretan rok usaglašava se nakon razmatranja zahteva.' },
  { home: 1, q: 'Čemu služi 3D vizualizacija?', a: '3D prikaz omogućava da se bolje razumeju izgled, proporcije i odnos prostora pre realizacije. Može pomoći pri razmeni ideja i razmatranju arhitektonskog rešenja. Više na stranici <a href="#usluge">Usluge</a>.' },
  { q: 'Da li mogu da pošaljem upit za adaptaciju postojećeg objekta?', a: 'Da. U portfoliju biroa postoje radovi iz oblasti adaptacija i rekonstrukcija. Opišite postojeće stanje i planirane promene, kako bi se dogovorile mogućnosti i naredni koraci.' },
  { q: 'Gde se nalazi projektni biro?', a: 'Adresa biroa je Železnička 49 u Rumi. Pre dolaska se javite telefonom ili e-mailom, kako biste dogovorili termin.' }
];

/* Meta podaci po prikazu + planirani produkcijski URL */
const META = {
  pocetna: { url: '/', title: 'Žakula Projekt – projektni biro u Rumi', desc: 'Istražite arhitektonske projekte, stambene i poslovne objekte i 3D vizualizacije projektnog biroa Žakula Projekt iz Rume. Zatražite ponudu.' },
  projekti: { url: '/projekti', title: 'Projekti i arhitektonske vizualizacije | Žakula Projekt', desc: 'Pregledajte odabrane arhitektonske projekte: stambeni objekat u Novom Sadu, vikendica na Fruškoj gori i hotel u Vrdniku, sa vizualizacijama.' },
  usluge: { url: '/usluge', title: 'Usluge projektovanja | Žakula Projekt', desc: 'Projektovanje stambenih i poslovnih objekata, adaptacije, rekonstrukcije i 3D vizualizacije. Saznajte šta obuhvataju i šta da pripremite za upit.' },
  faq: { url: '/faq', title: 'Česta pitanja o projektovanju | Žakula Projekt', desc: 'Odgovori na pitanja pre početka projekta: kako poslati upit, šta pripremiti, od čega zavise cena i rok i čemu služi 3D vizualizacija.' },
  nema: { url: '/404', title: 'Stranica nije pronađena | Žakula Projekt', desc: 'Tražena stranica ne postoji.' }
};
