// Wiki-gradiva – vse v eni funkciji, da se ne tepe s staro datoteko sole.js
(() => {
// Podatki za filtriranje gradiv: Šola → Smer → Predmet → Letnik
// Seznam srednjih šol: portal Moja izbira (mojaizbira.si/sole), stanje december 2026.

const SOLE = [
  // B
  "Biotehniška šola Maribor",
  "Biotehniška šola Rakičan",
  "Biotehniški center Naklo - Srednja šola",
  "Biotehniški izobraževalni center Ljubljana, Gimnazija in veterinarska šola",
  "Biotehniški izobraževalni center Ljubljana, Živilska in naravovarstvena šola",
  // C, D
  "Center za izobraževanje, rehabilitacijo in usposabljanje Kamnik, Srednja šola",
  "Dvojezična srednja šola Lendava",
  // E
  "Ekonomska gimnazija in srednja šola Radovljica",
  "Ekonomska šola Celje, Gimnazija in srednja šola",
  "Ekonomska šola Ljubljana",
  "Ekonomska šola Murska Sobota, Srednja šola in gimnazija",
  "Ekonomska šola Novo mesto, Srednja šola in gimnazija",
  "Elektrotehniško-računalniška strokovna šola in gimnazija Ljubljana",
  "ERUDIO zasebna gimnazija",
  // G
  "Gimnazija Antonio Sema Piran",
  "Gimnazija Bežigrad",
  "Gimnazija Brežice",
  "Gimnazija Celje - Center",
  "Gimnazija Franca Miklošiča Ljutomer",
  "Gimnazija Franceta Prešerna Kranj",
  "Gimnazija Gian Rinaldo Carli Koper",
  "Gimnazija in ekonomska srednja šola Trbovlje",
  "Gimnazija in srednja šola Kočevje",
  "Gimnazija in srednja šola Rudolfa Maistra Kamnik",
  "Gimnazija in srednja šola za kemijo in farmacijo Ruše",
  "Gimnazija Jesenice",
  "Gimnazija Jožeta Plečnika Ljubljana",
  "Gimnazija Jurija Vege Idrija",
  "Gimnazija Koper",
  "Gimnazija Kranj",
  "Gimnazija Ledina",
  "Gimnazija Litija",
  "Gimnazija Moste",
  "Gimnazija Murska Sobota",
  "Gimnazija Nova Gorica",
  "Gimnazija Novo mesto",
  "Gimnazija Ormož",
  "Gimnazija Poljane",
  "Gimnazija Ptuj",
  "Gimnazija Šentvid",
  "Gimnazija Šiška",
  "Gimnazija Škofja Loka",
  "Gimnazija Tolmin",
  "Gimnazija Vič",
  "Gimnazija, elektro in pomorska šola Piran",
  "Grm Novo mesto - center biotehnike in turizma, Kmetijska šola Grm in biotehniška gimnazija",
  "Grm Novo mesto - center biotehnike in turizma, Srednja šola za gostinstvo in turizem",
  // I
  "I. gimnazija v Celju",
  "II. gimnazija Maribor",
  "III. gimnazija Maribor",
  "Izobraževalni center Piramida Maribor, Srednja šola za prehrano in živilstvo",
  // K, L
  "Konservatorij za glasbo in balet Ljubljana, Srednja glasbena in baletna šola",
  "Konservatorij za glasbo in balet Maribor",
  "Lesarska šola Maribor, Srednja lesarska in gozdarska šola",
  // P
  "Prometna šola Maribor, Srednja prometna šola",
  "Prva gimnazija Maribor",
  // S
  "Srednja ekonomska šola in gimnazija Maribor",
  "Srednja ekonomska šola Ljubljana, Roška",
  "Srednja ekonomsko-poslovna šola Koper",
  "Srednja elektro-računalniška šola Maribor",
  "Srednja frizerska šola Ljubljana",
  "Srednja gozdarska, lesarska in zdravstvena šola Postojna",
  "Srednja gradbena šola in gimnazija Maribor",
  "Srednja gradbena, geodetska in okoljevarstvena šola Ljubljana",
  "Srednja medijska in grafična šola Ljubljana",
  "Srednja poklicna in tehniška šola Murska Sobota",
  "Srednja šola Črnomelj",
  "Srednja šola Domžale, Gimnazija",
  "Srednja šola Domžale, Poklicna in strokovna šola",
  "Srednja šola Izola",
  "Srednja šola Jesenice",
  "Srednja šola Josipa Jurčiča Ivančna Gorica",
  "Srednja šola Pietro Coppo Izola",
  "Srednja šola Slovenska Bistrica",
  "Srednja šola tehniških strok Šiška",
  "Srednja šola Veno Pilon Ajdovščina",
  "Srednja šola za farmacijo, kozmetiko in zdravstvo",
  "Srednja šola za gastronomijo in turizem Ljubljana",
  "Srednja šola za gostinstvo in turizem Celje",
  "Srednja šola za gostinstvo in turizem Maribor",
  "Srednja šola za gostinstvo in turizem Radenci",
  "Srednja šola za oblikovanje in fotografijo Ljubljana",
  "Srednja šola za oblikovanje Maribor",
  "Srednja šola za trženje in dizajn Maribor",
  "Srednja šola Zagorje",
  "Srednja tehniška in poklicna šola Trbovlje",
  "Srednja tehniška šola Koper",
  "Srednja trgovska in aranžerska šola Ljubljana",
  "Srednja upravno administrativna šola Ljubljana",
  "Srednja vzgojiteljska šola, gimnazija in umetniška gimnazija Ljubljana",
  "Srednja zdravstvena in kozmetična šola Celje",
  "Srednja zdravstvena in kozmetična šola Maribor",
  "Srednja zdravstvena šola Ljubljana",
  "Srednja zdravstvena šola Murska Sobota",
  "Srednješolski izobraževalni center Radovljica",
  "Strokovni izobraževalni center Ljubljana (SIC Ljubljana)",
  "Strokovno izobraževalni center Brežice",
  // Š
  "Škofijska gimnazija Antona Martina Slomška Maribor",
  "Škofijska gimnazija Vipava",
  "Šola za hortikulturo in vizualne umetnosti Celje",
  "Šolski center Celje, Gimnazija Lava",
  "Šolski center Celje, Srednja šola za gradbeništvo in varovanje okolja",
  "Šolski center Celje, Srednja šola za kemijo, elektrotehniko in računalništvo",
  "Šolski center Celje, Srednja šola za storitvene dejavnosti in logistiko",
  "Šolski center Celje, Srednja šola za strojništvo, mehatroniko in medije",
  "Šolski center Kranj, Srednja ekonomska, storitvena in gradbena šola",
  "Šolski center Kranj, Srednja tehniška šola",
  "Šolski center Kranj, Strokovna gimnazija",
  "Šolski center Krško - Sevnica, Srednja šola Krško",
  "Šolski center Krško - Sevnica, Srednja šola Sevnica",
  "Šolski center Ljubljana, Gimnazija Antona Aškerca",
  "Šolski center Ljubljana, Srednja lesarska šola",
  "Šolski center Ljubljana, Srednja šola za strojništvo, kemijo in varovanje",
  "Šolski center Nova Gorica, Biotehniška šola",
  "Šolski center Nova Gorica, Elektrotehniška in računalniška šola",
  "Šolski center Nova Gorica, Gimnazija in zdravstvena šola",
  "Šolski center Nova Gorica, Srednja ekonomska in trgovska šola",
  "Šolski center Nova Gorica, Strojna, prometna in lesarska šola",
  "Šolski center Novo mesto, Srednja elektro-računalniška šola in tehniška gimnazija",
  "Šolski center Novo mesto, Srednja gradbena, lesarska in vzgojiteljska šola",
  "Šolski center Novo mesto, Srednja strojna šola",
  "Šolski center Novo mesto, Srednja zdravstvena in kemijska šola",
  "Šolski center Postojna, Gimnazija Ilirska Bistrica",
  "Šolski center Postojna, Srednja šola",
  "Šolski center Ptuj, Elektro in računalniška šola",
  "Šolski center Ptuj, Šola za ekonomijo, turizem in kmetijstvo",
  "Šolski center Ptuj, Strojna šola",
  "Šolski center Ravne na Koroškem, Gimnazija",
  "Šolski center Ravne na Koroškem, Srednja šola Ravne",
  "Šolski center Rogaška Slatina",
  "Šolski center Šentjur, Srednja poklicna in strokovna šola",
  "Šolski center Škofja Loka, Srednja šola za lesarstvo",
  "Šolski center Škofja Loka, Srednja šola za strojništvo",
  "Šolski center Slovenj Gradec, Gimnazija",
  "Šolski center Slovenj Gradec, Srednja šola Slovenj Gradec in Muta",
  "Šolski center Slovenj Gradec, Srednja zdravstvena šola",
  "Šolski center Slovenske Konjice - Zreče, Gimnazija Slovenske Konjice",
  "Šolski center Slovenske Konjice - Zreče, Srednja poklicna in strokovna šola Zreče",
  "Šolski center Srečka Kosovela Sežana, Gimnazija in ekonomska šola",
  "Šolski center Velenje, Elektro in računalniška šola",
  "Šolski center Velenje, Gimnazija",
  "Šolski center Velenje, Šola za storitvene dejavnosti",
  "Šolski center Velenje, Šola za strojništvo, geotehniko in okolje",
  "Šolski center za pošto, ekonomijo in telekomunikacije Ljubljana",
  // T, W, Z
  "Tehniški šolski center Maribor, Srednja strojna šola",
  "Waldorfska šola Ljubljana",
  "Zavod sv. Frančiška Saleškega, Gimnazija Želimlje",
  "Zavod sv. Stanislava, Škofijska klasična gimnazija",
  "Zavod za gluhe in naglušne Ljubljana",
];

// Dodatne iskalne besede: kraj, kadar ga ni v imenu, in kratice,
// ki jih dijaki uporabljajo. Ne prikazujejo se, pomagajo le pri iskanju.
const SOLE_KLJUCNE = {
  "Gimnazija Bežigrad": "Ljubljana",
  "Gimnazija Ledina": "Ljubljana",
  "Gimnazija Moste": "Ljubljana",
  "Gimnazija Poljane": "Ljubljana",
  "Gimnazija Šentvid": "Ljubljana",
  "Gimnazija Šiška": "Ljubljana",
  "Gimnazija Vič": "Ljubljana",
  "ERUDIO zasebna gimnazija": "Ljubljana",
  "Srednja šola tehniških strok Šiška": "Ljubljana SŠTS",
  "Srednja šola za farmacijo, kozmetiko in zdravstvo": "Ljubljana",
  "Zavod sv. Stanislava, Škofijska klasična gimnazija": "Ljubljana Šentvid",
  "Zavod sv. Frančiška Saleškega, Gimnazija Želimlje": "Ljubljana Škofljica",
  "Biotehniški center Naklo - Srednja šola": "Kranj BC Naklo",
  "Elektrotehniško-računalniška strokovna šola in gimnazija Ljubljana": "Vegova ERŠ",
  "Srednja elektro-računalniška šola Maribor": "SERŠ",
  "Srednja upravno administrativna šola Ljubljana": "SUAŠ",
  "Srednja trgovska in aranžerska šola Ljubljana": "STAŠ",
  "Srednja vzgojiteljska šola, gimnazija in umetniška gimnazija Ljubljana": "SVŠGUG",
  "Srednja šola za oblikovanje in fotografijo Ljubljana": "SŠOF",
  "Srednja medijska in grafična šola Ljubljana": "SMGŠ",
  "Srednja gradbena, geodetska in okoljevarstvena šola Ljubljana": "SGGOŠ",
  "Biotehniški izobraževalni center Ljubljana, Gimnazija in veterinarska šola": "BIC",
  "Biotehniški izobraževalni center Ljubljana, Živilska in naravovarstvena šola": "BIC",
  "Strokovni izobraževalni center Ljubljana (SIC Ljubljana)": "SIC",
  "Tehniški šolski center Maribor, Srednja strojna šola": "TŠC",
  "Šolski center Velenje, Elektro in računalniška šola": "ŠCV",
  "Šolski center Velenje, Gimnazija": "ŠCV",
  "Šolski center Velenje, Šola za storitvene dejavnosti": "ŠCV",
  "Šolski center Velenje, Šola za strojništvo, geotehniko in okolje": "ŠCV",
};

// ---------------------------------------------------------------
// Smeri izobraževanja. vrsta: gim = gimnazija (4 leta),
// ssi = srednje strokovno (4 leta), spi = srednje poklicno (3 leta)
// ---------------------------------------------------------------
const SMERI = {
  "Splošna gimnazija":            { vrsta: "gim" },
  "Klasična gimnazija":           { vrsta: "gim", dodatni: ["Latinščina", "Grščina"] },
  "Ekonomska gimnazija":          { vrsta: "gim", dodatni: ["Ekonomija", "Poslovna informatika"] },
  "Tehniška gimnazija":           { vrsta: "gim", dodatni: ["Elektrotehnika", "Računalništvo", "Mehanika"] },
  "Umetniška gimnazija":          { vrsta: "gim", dodatni: ["Zgodovina umetnosti", "Glasbena teorija", "Likovna teorija"] },
  "Biotehniška gimnazija":        { vrsta: "gim", dodatni: ["Biotehnologija"] },

  "Ekonomski tehnik":             { vrsta: "ssi", dodatni: ["Ekonomija", "Poslovanje podjetij", "Računovodstvo", "Trženje"] },
  "Tehnik računalništva":         { vrsta: "ssi", dodatni: ["Programiranje", "Računalniška omrežja", "Spletne tehnologije", "Baze podatkov", "Računalniška strojna oprema"] },
  "Elektrotehnik":                { vrsta: "ssi", dodatni: ["Osnove elektrotehnike", "Elektronika", "Električne inštalacije", "Krmilna tehnika"] },
  "Tehnik mehatronike":           { vrsta: "ssi", dodatni: ["Mehanika", "Krmilna tehnika", "Robotika", "Pnevmatika in hidravlika"] },
  "Strojni tehnik":               { vrsta: "ssi", dodatni: ["Tehniško komuniciranje", "Mehanika", "Gradiva", "CNC tehnologije"] },
  "Tehnik elektronskih komunikacij": { vrsta: "ssi", dodatni: ["Elektronika", "Telekomunikacije", "Računalniška omrežja"] },
  "Kemijski tehnik":              { vrsta: "ssi", dodatni: ["Analizna kemija", "Organska kemija", "Laboratorijske vaje"] },
  "Farmacevtski tehnik":          { vrsta: "ssi", dodatni: ["Farmakologija", "Farmacevtska tehnologija", "Analizna kemija"] },
  "Zdravstvena nega":             { vrsta: "ssi", dodatni: ["Anatomija in fiziologija", "Zdravstvena nega", "Mikrobiologija", "Farmakologija"] },
  "Kozmetični tehnik":            { vrsta: "ssi", dodatni: ["Kozmetična nega", "Dermatologija", "Kozmetologija"] },
  "Gradbeni tehnik":              { vrsta: "ssi", dodatni: ["Gradbene konstrukcije", "Statika", "Tehnično risanje"] },
  "Geodetski tehnik":             { vrsta: "ssi", dodatni: ["Geodezija", "Geoinformatika"] },
  "Okoljevarstveni tehnik":       { vrsta: "ssi", dodatni: ["Ekologija", "Varstvo okolja"] },
  "Lesarski tehnik":              { vrsta: "ssi", dodatni: ["Lesne tehnologije", "Konstruiranje pohištva"] },
  "Gozdarski tehnik":             { vrsta: "ssi", dodatni: ["Gojenje gozdov", "Gozdna tehnika"] },
  "Gastronomija in turizem":      { vrsta: "ssi", dodatni: ["Gastronomija", "Turizem", "Poslovanje v gostinstvu"] },
  "Logistični tehnik":            { vrsta: "ssi", dodatni: ["Logistika", "Transport", "Skladiščenje"] },
  "Predšolska vzgoja":            { vrsta: "ssi", dodatni: ["Pedagogika", "Razvojna psihologija", "Igre za otroke"] },
  "Medijski tehnik":              { vrsta: "ssi", dodatni: ["Medijska produkcija", "Fotografija", "Video in zvok"] },
  "Grafični tehnik":              { vrsta: "ssi", dodatni: ["Grafične tehnologije", "Oblikovanje tiskovin"] },
  "Tehnik oblikovanja":           { vrsta: "ssi", dodatni: ["Risanje", "Oblikovanje", "Zgodovina umetnosti"] },
  "Fotografski tehnik":           { vrsta: "ssi", dodatni: ["Fotografija", "Obdelava slike"] },
  "Veterinarski tehnik":          { vrsta: "ssi", dodatni: ["Anatomija živali", "Veterinarska nega"] },
  "Kmetijsko-podjetniški tehnik": { vrsta: "ssi", dodatni: ["Rastlinska pridelava", "Živinoreja", "Kmetijska mehanizacija"] },
  "Hortikulturni tehnik":         { vrsta: "ssi", dodatni: ["Vrtnarstvo", "Urejanje okolice"] },
  "Naravovarstveni tehnik":       { vrsta: "ssi", dodatni: ["Ekologija", "Varstvo narave"] },
  "Živilsko-prehranski tehnik":   { vrsta: "ssi", dodatni: ["Živilska tehnologija", "Prehrana"] },
  "Prometni tehnik":              { vrsta: "ssi", dodatni: ["Promet", "Logistika", "Prometna geografija"] },
  "Upravni tehnik":               { vrsta: "ssi", dodatni: ["Upravno poslovanje", "Pravo"] },
  "Tehnik varovanja":             { vrsta: "ssi", dodatni: ["Varovanje", "Pravo"] },
  "Navtični tehnik":              { vrsta: "ssi", dodatni: ["Navigacija", "Pomorstvo"] },

  "Računalnikar":                 { vrsta: "spi", dodatni: ["Računalniška strojna oprema", "Programiranje"] },
  "Elektrikar":                   { vrsta: "spi", dodatni: ["Električne inštalacije", "Osnove elektrotehnike"] },
  "Mehatronik operater":          { vrsta: "spi", dodatni: ["Krmilna tehnika", "Mehanika"] },
  "Avtoserviser":                 { vrsta: "spi", dodatni: ["Motorna vozila", "Diagnostika"] },
  "Oblikovalec kovin – orodjar":  { vrsta: "spi", dodatni: ["Obdelava kovin", "Tehniško komuniciranje"] },
  "Mizar":                        { vrsta: "spi", dodatni: ["Obdelava lesa", "Konstruiranje pohištva"] },
  "Zidar":                        { vrsta: "spi", dodatni: ["Gradbene konstrukcije", "Tehnično risanje"] },
  "Kuhar":                        { vrsta: "spi", dodatni: ["Gastronomija", "Prehrana"] },
  "Natakar":                      { vrsta: "spi", dodatni: ["Strežba", "Pijače"] },
  "Slaščičar":                    { vrsta: "spi", dodatni: ["Slaščičarstvo", "Prehrana"] },
  "Pek":                          { vrsta: "spi", dodatni: ["Pekarstvo", "Prehrana"] },
  "Frizer":                       { vrsta: "spi", dodatni: ["Frizerstvo", "Nega las"] },
  "Trgovec":                      { vrsta: "spi", dodatni: ["Prodaja", "Poslovanje v trgovini"] },
  "Bolničar-negovalec":           { vrsta: "spi", dodatni: ["Zdravstvena nega", "Anatomija in fiziologija"] },
};

// Splošni predmeti po vrsti programa
const SPLOSNI = {
  gim: ["Slovenščina", "Matematika", "Angleščina", "Nemščina", "Zgodovina", "Geografija",
        "Biologija", "Kemija", "Fizika", "Informatika", "Psihologija", "Sociologija",
        "Filozofija", "Likovna umetnost", "Glasba"],
  ssi: ["Slovenščina", "Matematika", "Angleščina", "Zgodovina", "Geografija",
        "Fizika", "Kemija", "Biologija", "Sociologija", "Umetnost"],
  spi: ["Slovenščina", "Matematika", "Angleščina", "Družboslovje", "Naravoslovje"],
};

// Predlogi smeri glede na ime šole (ključne besede v imenu).
// V pravi aplikaciji naj seznam smeri za vsako šolo pride iz baze
// (Razpis za vpis, Priloga I), to je le pomoč za prototip.
const NAMIGI = [
  [/gimnazij/,              ["Splošna gimnazija"]],
  [/klasičn/,               ["Klasična gimnazija"]],
  [/ekonom/,                ["Ekonomski tehnik", "Ekonomska gimnazija"]],
  [/elektro|računal/,       ["Tehnik računalništva", "Elektrotehnik", "Računalnikar", "Elektrikar"]],
  [/tehniška gimnazija|tehniške|strokovna gimnazija/, ["Tehniška gimnazija"]],
  [/stroj|tehniš/,          ["Strojni tehnik", "Tehnik mehatronike", "Mehatronik operater", "Oblikovalec kovin – orodjar", "Avtoserviser"]],
  [/mehatron/,              ["Tehnik mehatronike", "Mehatronik operater"]],
  [/zdravst/,               ["Zdravstvena nega", "Bolničar-negovalec"]],
  [/kozmet/,                ["Kozmetični tehnik"]],
  [/farmac/,                ["Farmacevtski tehnik"]],
  [/kemij/,                 ["Kemijski tehnik"]],
  [/gradb/,                 ["Gradbeni tehnik", "Zidar"]],
  [/geodet/,                ["Geodetski tehnik"]],
  [/okolj/,                 ["Okoljevarstveni tehnik"]],
  [/lesar/,                 ["Lesarski tehnik", "Mizar"]],
  [/gozdar/,                ["Gozdarski tehnik"]],
  [/gostin|gastronom|turiz/, ["Gastronomija in turizem", "Kuhar", "Natakar"]],
  [/logist|promet/,         ["Logistični tehnik", "Prometni tehnik"]],
  [/vzgojitelj/,            ["Predšolska vzgoja"]],
  [/umetnišk|glasb|balet|vizualn/, ["Umetniška gimnazija"]],
  [/medij|grafič/,          ["Medijski tehnik", "Grafični tehnik"]],
  [/oblikovan|dizajn/,      ["Tehnik oblikovanja"]],
  [/fotograf/,              ["Fotografski tehnik"]],
  [/veterin/,               ["Veterinarski tehnik"]],
  [/biotehnišk.*gimnazij|veterinarska šola/, ["Biotehniška gimnazija"]],
  [/biotehni|kmet/,         ["Kmetijsko-podjetniški tehnik"]],
  [/hortikult/,             ["Hortikulturni tehnik"]],
  [/naravovar/,             ["Naravovarstveni tehnik"]],
  [/živil|prehran/,         ["Živilsko-prehranski tehnik", "Slaščičar", "Pek"]],
  [/frizer/,                ["Frizer"]],
  [/trgov|trženj|aranžer/,  ["Trgovec", "Ekonomski tehnik"]],
  [/upravn/,                ["Upravni tehnik"]],
  [/varovanj/,              ["Tehnik varovanja"]],
  [/pošt|telekom/,          ["Tehnik elektronskih komunikacij", "Logistični tehnik", "Ekonomski tehnik"]],
  [/pomorsk/,               ["Navtični tehnik"]],
  [/waldorf/,               ["Splošna gimnazija"]],
];

function predlaganeSmeri(sola) {
  const ime = sola.toLowerCase();
  const izbrane = new Set();
  NAMIGI.forEach(([vzorec, smeri]) => { if (vzorec.test(ime)) smeri.forEach(s => izbrane.add(s)); });
  return [...izbrane];
}

function predmetiZaSmer(smer) {
  const s = SMERI[smer];
  if (!s) return [];
  return [...(s.dodatni || []), ...SPLOSNI[s.vrsta]];
}

function letnikiZaSmer(smer) {
  const s = SMERI[smer];
  return s && s.vrsta === "spi" ? 3 : 4;
}


// Wiki-gradiva – zmerna interaktivnost landing strani
(() => {
  const manjGibanja = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------- 1. Glava: senca ob drsenju ---------- */
  const glava = document.getElementById('glava');
  const ob_drsenju = () => glava.classList.toggle('drsi', window.scrollY > 8);
  ob_drsenju();
  window.addEventListener('scroll', ob_drsenju, { passive: true });

  /* ---------- 2. Meni na telefonu ---------- */
  const meniGumb = document.querySelector('.meni-gumb');
  const zapriMeni = () => {
    glava.classList.remove('odprt');
    meniGumb.setAttribute('aria-expanded', 'false');
    meniGumb.setAttribute('aria-label', 'Odpri meni');
  };
  meniGumb.addEventListener('click', () => {
    const odprt = glava.classList.toggle('odprt');
    meniGumb.setAttribute('aria-expanded', String(odprt));
    meniGumb.setAttribute('aria-label', odprt ? 'Zapri meni' : 'Odpri meni');
  });
  document.querySelectorAll('#meni a').forEach(a => a.addEventListener('click', zapriMeni));
  document.addEventListener('keydown', e => { if (e.key === 'Escape') zapriMeni(); });

  /* ---------- 3. Pojavljanje ob drsenju ---------- */
  // zamik za elemente v istem zaporedju (vrstice, koraki …)
  document.querySelectorAll('[data-zaporedje]').forEach(skupina => {
    [...skupina.children].forEach((el, i) => el.style.setProperty('--zamik', `${i * 70}ms`));
  });

  const pojavni = document.querySelectorAll('[data-pojavi]');
  if (manjGibanja || !('IntersectionObserver' in window)) {
    pojavni.forEach(el => el.classList.add('viden'));
  } else {
    const opazovalec = new IntersectionObserver(vnosi => {
      vnosi.forEach(v => {
        if (v.isIntersecting) {
          v.target.classList.add('viden');
          opazovalec.unobserve(v.target);
        }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
    pojavni.forEach(el => opazovalec.observe(el));
  }

  /* ---------- 4. Označi aktivni odsek v meniju ---------- */
  const povezave = document.querySelectorAll('#meni > a');
  const odseki = [...povezave].map(a => document.querySelector(a.getAttribute('href'))).filter(Boolean);
  if ('IntersectionObserver' in window) {
    const spy = new IntersectionObserver(vnosi => {
      vnosi.forEach(v => {
        if (!v.isIntersecting) return;
        povezave.forEach(a => a.classList.toggle('aktivna', a.getAttribute('href') === '#' + v.target.id));
      });
    }, { rootMargin: '-45% 0px -50% 0px' });
    odseki.forEach(o => spy.observe(o));
    // na vrhu strani (hero) ni aktivne povezave
    const hero = document.querySelector('.hero');
    if (hero) spy.observe(hero);
  }

  /* ---------- 5. Iskanje z namigi (pametni predlogi) ---------- */
  const normaliziraj = s => s.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '');

  // pogoste kratice, ki jih dijaki vtipkajo
  const KRATICE = { sc: 'solski center', ss: 'srednja sola', gim: 'gimnazija', lj: 'ljubljana', mb: 'maribor', ce: 'celje', kr: 'kranj', nm: 'novo mesto', ng: 'nova gorica' };

  function razdalja(a, b) {
    // Levenshteinova razdalja – dopušča tipkarske napake
    const d = Array.from({ length: a.length + 1 }, (_, i) => [i]);
    for (let j = 1; j <= b.length; j++) d[0][j] = j;
    for (let i = 1; i <= a.length; i++)
      for (let j = 1; j <= b.length; j++)
        d[i][j] = Math.min(d[i - 1][j] + 1, d[i][j - 1] + 1, d[i - 1][j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
    return d[a.length][b.length];
  }

  function besedeVprasanja(q) {
    return normaliziraj(q).replace(/[.,\-()]/g, ' ').split(/\s+/).filter(Boolean)
      .flatMap(b => (KRATICE[b] ? KRATICE[b].split(' ') : [b]));
  }

  // oceni, kako dobro ime ustreza vtipkanemu; 0 = ne ustreza
  function oceni(ime, besede) {
    if (!besede.length) return 1;
    const deli = normaliziraj(ime).replace(/[.,\-()]/g, ' ').split(/\s+/).filter(Boolean);
    let skupaj = 0;
    for (const b of besede) {
      let najbolje = 0;
      for (const d of deli) {
        if (d === b) najbolje = Math.max(najbolje, 4);
        else if (d.startsWith(b)) najbolje = Math.max(najbolje, 3);
        else if (b.length >= 3 && d.includes(b)) najbolje = Math.max(najbolje, 2);
        else if (b.length >= 4) {
          const meja = b.length >= 7 ? 2 : 1;
          if (razdalja(b, d.slice(0, b.length)) <= meja || razdalja(b, d) <= meja) najbolje = Math.max(najbolje, 1);
        }
      }
      if (!najbolje) return 0;
      skupaj += najbolje;
    }
    return skupaj;
  }

  function oznaci(ime, besede) {
    // poudari dele imena, ki se ujemajo z vtipkanim
    const n = normaliziraj(ime);
    const zastavice = new Array(ime.length).fill(false);
    besede.forEach(b => {
      if (b.length < 2) return;
      let i = n.indexOf(b);
      while (i !== -1) { for (let k = i; k < i + b.length; k++) zastavice[k] = true; i = n.indexOf(b, i + 1); }
    });
    let html = '', odprt = false;
    [...ime].forEach((c, i) => {
      if (zastavice[i] && !odprt) { html += '<mark>'; odprt = true; }
      if (!zastavice[i] && odprt) { html += '</mark>'; odprt = false; }
      html += c.replace(/[&<>"]/g, z => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[z]));
    });
    return html + (odprt ? '</mark>' : '');
  }

  // Splošna izbirna komponenta s predlogi (combobox)
  function kombo(polje, { predlogi, obIzbiri }) {
    const vnos = polje.querySelector('input');
    const seznam = polje.querySelector('.kombo-seznam');
    const brisi = polje.querySelector('.kombo-brisi');
    let elementi = [], aktiven = -1, izbrano = '';

    // sivi predlog preostanka imena kar v polju (Tab ali → ga sprejme)
    const duh = document.createElement('div');
    duh.className = 'kombo-duh';
    duh.setAttribute('aria-hidden', 'true');
    duh.innerHTML = '<span class="vneseno"></span><span class="ostanek"></span>';
    vnos.insertAdjacentElement('afterend', duh);
    let dokoncanje = '';

    function osveziDuha() {
      const v = vnos.value;
      const prvi = elementi[0] && elementi[0].dataset.vrednost;
      dokoncanje = '';
      if (v && prvi && document.activeElement === vnos && normaliziraj(prvi).startsWith(normaliziraj(v)) && prvi.length > v.length) {
        dokoncanje = prvi;
      }
      duh.firstChild.textContent = dokoncanje ? v : '';
      duh.lastChild.textContent = dokoncanje ? prvi.slice(v.length) : '';
      // če je besedilo daljše od polja, predloga v polju ne kažemo
      duh.hidden = !dokoncanje || vnos.scrollWidth > vnos.clientWidth;
    }

    function izrisi() {
      const besede = besedeVprasanja(vnos.value);
      const skupine = predlogi(vnos.value, besede);
      seznam.innerHTML = '';
      elementi = [];
      skupine.forEach(({ naslov, moznosti }) => {
        if (!moznosti.length) return;
        if (naslov) {
          const h = document.createElement('li');
          h.className = 'kombo-skupina mono';
          h.setAttribute('role', 'presentation');
          h.textContent = naslov;
          seznam.appendChild(h);
        }
        moznosti.forEach(m => {
          const li = document.createElement('li');
          li.setAttribute('role', 'option');
          li.id = `${seznam.id}-${elementi.length}`;
          li.innerHTML = oznaci(m, besede);
          li.dataset.vrednost = m;
          li.addEventListener('mousedown', e => { e.preventDefault(); izberi(m); });
          seznam.appendChild(li);
          elementi.push(li);
        });
      });
      if (!elementi.length) {
        const li = document.createElement('li');
        li.className = 'kombo-prazno';
        li.setAttribute('role', 'presentation');
        li.textContent = 'Ni zadetkov – preveri zapis ali poskusi s krajem.';
        seznam.appendChild(li);
      }
      nastaviAktivnega(vnos.value.trim() && elementi.length ? 0 : -1);
      odpri();
      osveziDuha();
    }

    function nastaviAktivnega(i) {
      elementi.forEach(e => e.removeAttribute('aria-selected'));
      aktiven = i;
      if (i >= 0 && elementi[i]) {
        elementi[i].setAttribute('aria-selected', 'true');
        vnos.setAttribute('aria-activedescendant', elementi[i].id);
        elementi[i].scrollIntoView({ block: 'nearest' });
      } else vnos.removeAttribute('aria-activedescendant');
    }

    function odpri() { seznam.hidden = false; vnos.setAttribute('aria-expanded', 'true'); polje.classList.add('odprto'); }
    function zapri() { seznam.hidden = true; vnos.setAttribute('aria-expanded', 'false'); polje.classList.remove('odprto'); }

    function izberi(v, tiho = false) {
      dokoncanje = '';
      duh.hidden = true;
      izbrano = v;
      vnos.value = v;
      brisi.hidden = !v;
      polje.classList.toggle('izbrano', !!v);
      zapri();
      if (!tiho) obIzbiri(v);
    }

    vnos.addEventListener('input', () => {
      if (izbrano) { izbrano = ''; polje.classList.remove('izbrano'); obIzbiri(''); }
      brisi.hidden = !vnos.value;
      izrisi();
    });
    vnos.addEventListener('focus', () => { if (!izbrano) izrisi(); else vnos.select(); });
    vnos.addEventListener('blur', () => {
      zapri();
      duh.hidden = true;
      // če ni izbral s seznama, vrni zadnjo veljavno izbiro
      if (vnos.value !== izbrano) { vnos.value = izbrano; brisi.hidden = !izbrano; }
    });
    vnos.addEventListener('keydown', e => {
      const naKoncu = vnos.selectionStart === vnos.value.length;
      if ((e.key === 'Tab' || (e.key === 'ArrowRight' && naKoncu)) && dokoncanje && !e.shiftKey) {
        e.preventDefault();
        izberi(dokoncanje);
        return;
      }
      if (e.key === 'Tab' && !e.shiftKey && !seznam.hidden && elementi[aktiven] && vnos.value.trim()) {
        e.preventDefault();
        izberi(elementi[aktiven].dataset.vrednost);
        return;
      }
      if (e.key === 'ArrowDown') { e.preventDefault(); if (seznam.hidden) izrisi(); else nastaviAktivnega(Math.min(aktiven + 1, elementi.length - 1)); }
      else if (e.key === 'ArrowUp') { e.preventDefault(); nastaviAktivnega(Math.max(aktiven - 1, 0)); }
      else if (e.key === 'Enter') { if (!seznam.hidden && elementi[aktiven]) { e.preventDefault(); izberi(elementi[aktiven].dataset.vrednost); } }
      else if (e.key === 'Escape') { zapri(); }
    });
    brisi.addEventListener('click', () => { izberi('', false); brisi.hidden = true; vnos.focus(); });

    return {
      izberi,
      vrednost: () => izbrano,
      omogoci(da, nadomestno) {
        vnos.disabled = !da;
        polje.classList.toggle('onemogoceno', !da);
        if (nadomestno) vnos.placeholder = nadomestno;
      },
    };
  }

  /* ---------- 6. Zaporedni filter: Šola → Smer → Predmet → Letnik ---------- */
  const iskalnik = document.getElementById('iskalnik');
  const cipi = document.querySelectorAll('.cip');
  const izbiraPredmet = document.getElementById('izbira-predmet');
  const izbiraLetnik = document.getElementById('izbira-letnik');
  const vrstice = document.querySelectorAll('#seznam > li');
  const stevec = document.getElementById('stevec');
  const prazno = document.getElementById('prazno');
  const praznoBesedilo = document.getElementById('prazno-besedilo');
  const praznoNalozi = document.getElementById('prazno-nalozi');
  const pocisti = document.getElementById('pocisti');
  const iskanjeOkvir = document.querySelector('.iskanje');
  let izbranTip = 'vse';

  // šole, ki že imajo gradiva, so med predlogi označene
  const solZGradivi = new Set([...vrstice].map(li => li.dataset.sola));

  const sola = kombo(document.getElementById('polje-sola'), {
    predlogi(q, besede) {
      if (!besede.length) {
        return [
          { naslov: 'Šole z gradivi', moznosti: SOLE.filter(s => solZGradivi.has(s)) },
          { naslov: 'Vse šole (' + SOLE.length + ')', moznosti: SOLE.filter(s => !solZGradivi.has(s)).slice(0, 40) },
        ];
      }
      const zacetek = normaliziraj(q.trim());
      const zadetki = SOLE.map(s => [s, oceni(s + ' ' + (SOLE_KLJUCNE[s] || ''), besede) + (normaliziraj(s).startsWith(zacetek) ? 10 : 0)]).filter(([, o]) => o > 0)
        .sort((a, b) => b[1] - a[1] || a[0].length - b[0].length)
        .slice(0, 8).map(([s]) => s);
      return [{ naslov: zadetki.length ? 'Ali misliš …' : '', moznosti: zadetki }];
    },
    obIzbiri(v) {
      smer.izberi('', true);
      smer.omogoci(!!v, v ? 'Izberi ali vtipkaj smer …' : 'Najprej izberi šolo');
      document.getElementById('polje-smer').classList.toggle('naslednji', !!v);
      document.getElementById('polje-sola').classList.toggle('naslednji', !v);
      if (v) setTimeout(() => document.getElementById('vnos-smer').focus(), 50);
      napolniPredmete('');
      filtriraj();
    },
  });

  const smer = kombo(document.getElementById('polje-smer'), {
    predlogi(q, besede) {
      const vse = Object.keys(SMERI);
      const predlagane = predlaganeSmeri(sola.vrednost());
      const ujema = s => oceni(s, besede) > 0;
      // smeri, ki že imajo gradiva na tej šoli
      const zGradivi = new Set([...vrstice].filter(li => li.dataset.sola === sola.vrednost()).map(li => li.dataset.smer));
      const prve = [...new Set([...zGradivi, ...predlagane])].filter(ujema);
      return [
        { naslov: 'Predlagano za to šolo', moznosti: prve },
        { naslov: 'Vse smeri', moznosti: vse.filter(s => !prve.includes(s) && ujema(s)) },
      ];
    },
    obIzbiri(v) {
      document.getElementById('polje-smer').classList.toggle('naslednji', !v && !!sola.vrednost());
      napolniPredmete(v);
      filtriraj();
    },
  });

  function napolniPredmete(smerIme) {
    izbiraPredmet.innerHTML = '';
    const prva = new Option(smerIme ? 'Vsi predmeti' : 'Najprej izberi smer', '');
    izbiraPredmet.add(prva);
    izbiraPredmet.disabled = !smerIme;
    izbiraPredmet.closest('.polje').classList.toggle('onemogoceno', !smerIme);
    izbiraPredmet.closest('.polje').classList.toggle('naslednji', !!smerIme);
    if (smerIme) {
      const dodatni = (SMERI[smerIme].dodatni || []);
      if (dodatni.length) {
        const g = document.createElement('optgroup'); g.label = 'Strokovni predmeti';
        dodatni.forEach(p => g.appendChild(new Option(p, p)));
        izbiraPredmet.appendChild(g);
      }
      const g2 = document.createElement('optgroup'); g2.label = 'Splošni predmeti';
      SPLOSNI[SMERI[smerIme].vrsta].forEach(p => { if (!dodatni.includes(p)) g2.appendChild(new Option(p, p)); });
      izbiraPredmet.appendChild(g2);
    }
    // poklicni programi trajajo 3 leta
    const max = smerIme ? letnikiZaSmer(smerIme) : 4;
    [...izbiraLetnik.options].forEach(o => { if (o.value) o.hidden = o.disabled = +o.value > max; });
    if (+izbiraLetnik.value > max) izbiraLetnik.value = '';
  }

  const besedaGradivo = n => {
    const m = n % 100;
    if (m === 1) return 'gradivo';
    if (m === 2) return 'gradivi';
    if (m === 3 || m === 4) return 'gradiva';
    return 'gradiv';
  };

  function filtriraj(zacetno = false) {
    const iskano = normaliziraj(iskalnik.value.trim());
    const pogoji = {
      sola: sola.vrednost(),
      smer: smer.vrednost(),
      predmet: izbiraPredmet.value,
      letnik: izbiraLetnik.value,
    };

    let vidnih = 0;
    vrstice.forEach(li => {
      const ustreza =
        (!iskano || normaliziraj(li.textContent).includes(iskano)) &&
        (izbranTip === 'vse' || li.dataset.tip === izbranTip) &&
        Object.entries(pogoji).every(([k, v]) => !v || li.dataset[k] === v);
      li.hidden = !ustreza;
      if (ustreza) { vidnih++; if (!zacetno) li.classList.add('viden'); }
    });

    stevec.textContent = `${vidnih} ${besedaGradivo(vidnih)}`;
    prazno.hidden = vidnih !== 0;

    // prijazno sporočilo, če šola ali smer še nima gradiv
    const solaBrez = pogoji.sola && ![...vrstice].some(li => li.dataset.sola === pogoji.sola);
    const smerBrez = pogoji.smer && ![...vrstice].some(li => li.dataset.sola === pogoji.sola && li.dataset.smer === pogoji.smer);
    if (solaBrez || smerBrez) {
      praznoBesedilo.textContent = solaBrez
        ? 'Za to šolo še ni gradiv. Bodi prvi, ki deli svoje zapiske.'
        : 'Za to smer na tvoji šoli še ni gradiv. Bodi prvi, ki deli svoje zapiske.';
      praznoNalozi.hidden = false;
      prazno.classList.add('vabilo');
    } else {
      praznoBesedilo.textContent = 'Ni zadetkov. Poskusi z drugo besedo ali počisti filtre.';
      praznoNalozi.hidden = true;
      prazno.classList.remove('vabilo');
    }
    iskanjeOkvir.classList.toggle('napaka', vidnih === 0 && iskano !== '');

    const aktivno = iskano || izbranTip !== 'vse' || Object.values(pogoji).some(Boolean);
    pocisti.hidden = !aktivno;
    izbiraPredmet.classList.toggle('izbrano', !!izbiraPredmet.value);
    izbiraPredmet.closest('.polje').classList.toggle('naslednji', !!pogoji.smer && !pogoji.predmet);
    izbiraLetnik.classList.toggle('izbrano', !!izbiraLetnik.value);
  }

  cipi.forEach(c => c.addEventListener('click', () => {
    izbranTip = c.dataset.tip;
    cipi.forEach(x => { x.classList.toggle('aktiven', x === c); x.setAttribute('aria-pressed', String(x === c)); });
    filtriraj();
  }));
  iskalnik.addEventListener('input', () => filtriraj());
  izbiraPredmet.addEventListener('change', () => filtriraj());
  izbiraLetnik.addEventListener('change', () => filtriraj());

  pocisti.addEventListener('click', () => {
    iskalnik.value = '';
    izbranTip = 'vse';
    cipi.forEach(x => { x.classList.toggle('aktiven', x.dataset.tip === 'vse'); x.setAttribute('aria-pressed', String(x.dataset.tip === 'vse')); });
    izbiraLetnik.value = '';
    sola.izberi('', true);
    smer.izberi('', true);
    smer.omogoci(false, 'Najprej izberi šolo');
    document.getElementById('polje-smer').classList.remove('naslednji');
    document.getElementById('polje-sola').classList.add('naslednji');
    napolniPredmete('');
    filtriraj();
  });

  document.getElementById('polje-sola').classList.add('naslednji');
  smer.omogoci(false, 'Najprej izberi šolo');
  napolniPredmete('');
  filtriraj(true);
})();

})();