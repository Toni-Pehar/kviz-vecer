/* Quiz content: rounds, questions and answers. Edit this file for a new quiz. */
/* =====================================================================
   PITANJA: sve se mijenja ovdje. Svaka runda ima naziv, boju i slajdove.
   Tipovi slajdova:
   abcd     {p, o:[4 ponuđena], t: indeks tačnog 0-3}
   grid     {p, tacni:[8], netacni:[8]}
   mapa     {grad, drzava, lat, lon}
   procjena {p, odg, jed, sekunde?}
   top10    {p, stavke:[10 redom], izvor}
   slika    {id, p, odg, slika: "img/ime.jpg" ili "", zamuceno: true = počinje zamućeno}
   cijena   {id, naziv, opis, cijena, slika ili crtez, provjeriti, napomena}
   penal    {pitanja:[{p, odg}]}   po 5 pucanja za svaki tim, gol = 2 boda
   info     {naslov, tekst}
   ===================================================================== */
const KVIZ = {
  naziv: "Game Night #1",   // ime večeri: prikazuje se u naslovu, zaglavlju i meniju
  tajmer: 120,
  runde: [
    {naziv:"Generalna pitanja", boja:"#3d5afe", opis:"Četiri ponuđena odgovora, samo jedan je tačan.", slajdovi:[
      {tip:"abcd", p:"Koji NBA igrač ima najviše osvojenih prstenova (titula)?", o:["LeBron James","Michael Jordan","Bill Russell","Nikola Jokić"], t:2},
      {tip:"abcd", p:"Jedini sport koji je igran na Mjesecu je:", o:["Američki fudbal","Bejzbol","Šah","Golf"], t:3},
      {tip:"abcd", p:"Rekord za najbrži hat-trick u historiji Premier lige drži:", o:["Jamie Vardy","Andrej Aršavin","Sadio Mané","Robin van Persie"], t:2},
      {tip:"abcd", p:"Khabib Nurmagomedov se takmičio u UFC diviziji:", o:["Heavyweight","Welterweight","Featherweight","Lightweight"], t:3},
      {tip:"abcd", p:"Poštanski broj Bihaća je:", o:["77000","78000","77250","78400"], t:0},
      {tip:"abcd", p:"Koliko godina je trajao Stogodišnji rat između Engleske i Francuske?", o:["116","100","106","110"], t:0},
      {tip:"abcd", p:"U kojoj državi se desila Baršunasta revolucija?", o:["Mijanmar","Panama","Čehoslovačka","Bjelorusija"], t:2},
      {tip:"abcd", p:"Koji datum je Dan grada Sarajeva?", o:["6. april","18. maj","21. februar","15. juni"], t:0},
      {tip:"abcd", p:"Iz koje Beethovenove simfonije je melodija koja je danas službena himna Evrope?", o:["Iz Sudbinske","Iz Devete","Iz Eroice","Iz Sedme"], t:1},
      {tip:"abcd", p:"U kojem nacionalnom parku se nalazi Perućica, jedna od posljednjih očuvanih prašuma u Evropi?", o:["NP Una","NP Sutjeska","NP Kozara","NP Drina"], t:1}
    ]},
    {naziv:"Geografija", boja:"#00a3b4", opis:"Prvo A/B/C/D, zatim mreža od 16 pojmova, a na kraju pogađanje gradova na mapi svijeta.", slajdovi:[
      {tip:"abcd", p:"Čija je ovo zastava?", zastava:"irak", o:["Sirija","Jemen","Irak","Egipat"], t:2},
      {tip:"abcd", p:"Čija je ovo zastava?", zastava:"kostarika", o:["Tajland","Kostarika","Kuba","Čile"], t:1},
      {tip:"abcd", p:"Čija je ovo zastava?", zastava:"maldivi", o:["Pakistan","Mauritanija","Turska","Maldivi"], t:3},
      {tip:"abcd", p:"U kojem kantonu FBiH se nalazi Ključ?", o:["Unsko-sanski kanton","Kanton 10","Srednjobosanski kanton","Nije u FBiH, nalazi se u RS"], t:0},
      {tip:"abcd", p:"U kojem kantonu FBiH se nalazi Mrkonjić Grad?", o:["Srednjobosanski kanton","Unsko-sanski kanton","Kanton 10","Nije u FBiH, nalazi se u RS"], t:3},
      {tip:"abcd", p:"U kojem kantonu FBiH se nalazi Maglaj?", o:["Tuzlanski kanton","Zeničko-dobojski kanton","Srednjobosanski kanton","Nije u FBiH, nalazi se u RS"], t:1},
      {tip:"grid", p:"Koje države graniče sa Njemačkom?", tacni:["Danska","Poljska","Češka","Austrija","Švicarska","Francuska","Luksemburg","Holandija"], netacni:["Italija","Mađarska","Slovenija","Slovačka","Švedska","Lihtenštajn","Norveška","Hrvatska"]},
      {tip:"grid", p:"Koje su od ovih marki automobila iz Japana?", tacni:["Toyota","Mazda","Subaru","Mitsubishi","Suzuki","Lexus","Daihatsu","Infiniti"], netacni:["Hyundai","Kia","Genesis","SsangYong","BYD","Geely","Chery","Great Wall"]},
      {tip:"grid", p:"U kojim od ovih država je francuski službeni jezik?", tacni:["Monako","Švicarska","Madagaskar","Kanada","Gvineja","Haiti","Ruanda","Belgija"], netacni:["Portugal","Danska","Kosovo","Somalija","Nigerija","Angola","Sijera Leone","Čile"]},
      {tip:"grid", p:"Koji su od ovih gradova glavni gradovi južnoameričkih država?", tacni:["Lima","Bogota","Kito","Santiago","Karakas","Montevideo","Asunsion","Džordžtaun"], netacni:["Rio de Janeiro","São Paulo","Medeljin","Guayaquil","Kordoba","Valparaiso","Kusko","Havana"]},
      {tip:"mapa", grad:"Nairobi", drzava:"Kenija", lat:-1.29, lon:36.82},
      {tip:"mapa", grad:"Albuquerque", drzava:"SAD (Novi Meksiko)", lat:35.08, lon:-106.65},
      {tip:"mapa", grad:"Džakarta", drzava:"Indonezija", lat:-6.21, lon:106.85},
      {tip:"mapa", grad:"Bagdad", drzava:"Irak", lat:33.31, lon:44.36}
    ]},
    {naziv:"Estimacija", boja:"#ffb81c", tamno:true, opis:"Timovi imaju dvije minute da procijene broj. Najbliži odgovor nosi bodove.", slajdovi:[
      {tip:"procjena", p:"Koliko je visok Avaz Twist Tower u Sarajevu (sa antenom)?", odg:"172 m", jed:"142 m do zadnjeg sprata, 172 m sa antenom"},
      {tip:"procjena", p:"Koliko je u prosjeku težak odrasli muškarac u SAD-u?", odg:"oko 90 kg", jed:"199 funti (CDC, 2021–2023)"},
      {tip:"procjena", p:"Koliko tramvajskih stanica ima u Sarajevu?", odg:"38", jed:"27 stanica + 11 novih do Hrasnice"},
      {tip:"procjena", id:"e4", p:"Koliko dana treba pješke od Lisabona do Istanbula?", slika:"img/lisabon-istanbul.jpg", odg:"38 dana i 8 sati", jed:"920 sati hoda bez prestanka"}
    ]},
    {naziv:"Top 10", boja:"#d6249f", opis:"Nabrojte što više stavki sa liste. Svaka pogođena otvara polje na tabli.", slajdovi:[
      {tip:"top10", p:"Najveće države svijeta po površini", stavke:["Rusija","Kanada","SAD","Kina","Brazil","Australija","Indija","Argentina","Kazahstan","Alžir"], izvor:"CIA World Factbook (redoslijed SAD/Kina zavisi od izvora)"},
      {tip:"top10", p:"Najpraćeniji Bosanci i Hercegovci na Instagramu", stavke:["Miralem Pjanić · 5,44 mil.","Elvisa Dedić · 5,23 mil.","Edin Džeko · 2,57 mil.","Seka Aleksić · 2,36 mil.","Erko Jun · 1,4 mil.","Sabrina Tubić · 1,04 mil.","Anja Bla · 1,02 mil.","Sead Kolašinac · 1,02 mil.","Maya Berović · 967 hilj.","Jala Brat · 877 hilj."], izvor:"HypeAuditor/Heepsy, septembar–decembar 2026. Brojevi mogu odstupati nekoliko posto"},
      {tip:"top10", p:"Najpopularnije TV serije na IMDb-u (po broju glasova)", stavke:["Breaking Bad · 2,72 mil.","Game of Thrones · 2,69 mil.","Stranger Things · 1,76 mil.","The Walking Dead · 1,23 mil.","Friends · 1,22 mil.","Sherlock · 1,11 mil.","Chernobyl · 1,08 mil.","The Boys · 1,04 mil.","Dexter · 0,97 mil.","The Big Bang Theory · 0,95 mil."], izvor:"IMDb, broj glasova korisnika (IMDb datasets, decembar 2026)"}
    ]},
    {naziv:"Ima slike, nema tona", boja:"#7c3aed", opis:"Prepoznajte osobu, lik ili mjesto sa slike.", slajdovi:[
      {tip:"slika", id:"s1", p:"Iz kojeg crtanog filma je ovaj lik?", odg:"Foster's Home for Imaginary Friends (Fosterov dom za izmišljene prijatelje)", slika:"img/cheese.png"},
      {tip:"slika", id:"s2", p:"Čiji je ovo grb?", odg:"Norwich City", slika:"img/norwich.png"},
      {tip:"slika", id:"s3", p:"Ko je ova pjevačica?", odg:"Nataša Bekvalac", slika:"img/bekvalac.jpg"},
      {tip:"slika", id:"s4", p:"Pogodi koji slikar je naslikao ovu sliku", odg:"Rembrandt (Noćna straža)", slika:"img/nocna-straza.jpg"},
      {tip:"slika", id:"s5", p:"Koje države je ovo grb?", odg:"Moldavija", slika:"img/moldavija.png"},
      {tip:"slika", id:"s6", p:"Ispred koje države vozi ovaj vozač Formule 1?", odg:"Njemačka (Nico Hülkenberg)", slika:"img/f1-vozac.jpg"},
      {tip:"slika", id:"s7", p:"Iz kojeg crtanog filma/serije je ovaj lik?", odg:"Kick Buttowski", slika:"img/crtani2.png"},
      {tip:"slika", id:"s8", p:"Iz koje serije je ova osoba?", odg:"The Suite Life of Zack & Cody (Zack i Cody u hotelu)", slika:"img/serija.jpg"}
    ]},
    {naziv:"Svaštara 16", boja:"#1f9bd8", opis:"16 pojmova, 8 tačnih. Svaki pogođen nosi bod, promašaj prekida niz.", slajdovi:[
      {tip:"grid", p:"Koje od ovih država su učestvovale u Prvom svjetskom ratu?", tacni:["Kuba","Engleska","Bugarska","Francuska","Njemačka","Novi Zeland","SAD","Brazil"], netacni:["Kolumbija","Švedska","Butan","Čile","Bolivija","Argentina","Meksiko","Etiopija"]},
      {tip:"grid", p:"Koji su od ovih pojmova iz šaha?", tacni:["En passant","Rokada","Gambit","Cugcvang","Fianketo","Pat","Lovac","Sicilijanska odbrana"], netacni:["Ofsajd","Tie-break","Full house","Džoker","Strajk","Kec","Birdie","Slalom"]},
      {tip:"grid", p:"Koji od ovih izvođača su rođeni u Sarajevu?", tacni:["Dino Merlin","Zdravko Čolić","Goran Bregović","Kemal Monteno","Hari Varešanović","Davorin Popović","Željko Bebek","Nele Karajlić"], netacni:["Đorđe Balašević","Oliver Dragojević","Toše Proeski","Edo Maajka","Lepa Brena","Gibonni","Bajaga","Tony Cetinski"]},
      {tip:"grid", p:"Ko od ovih je bio predsjedavajući Predsjedništva BiH?", tacni:["Alija Izetbegović","Haris Silajdžić","Sulejman Tihić","Nebojša Radmanović","Mladen Ivanić","Milorad Dodik","Šefik Džaferović","Željka Cvijanović"], netacni:["Zlatko Lagumdžija","Fahrudin Radončić","Nikola Špirić","Denis Zvizdić","Elmedin Konaković","Nermin Nikšić","Mladen Bosić","Borjana Krišto"]},
      {tip:"grid", p:"Koje od ovih životinja su sisari?", tacni:["Delfin","Šišmiš","Kit","Kljunar","Slon","Foka","Jež","Dabar"], netacni:["Pingvin","Krokodil","Ajkula","Žaba","Kornjača","Noj","Salamandra","Kameleon"]}
    ]},
    {naziv:"Pogodi cijenu", boja:"#ff7a00", opis:"Koliko košta u prodavnici? Najbliža procjena dobija bodove.", slajdovi:[
      {tip:"cijena", id:"c1", naziv:"Dukat trajno mlijeko", opis:"1 L, 2,8% m.m. · ograničena cijena", cijena:2.35, slika:"img/dukat.jpg", provjeriti:true},
      {tip:"cijena", id:"c2", naziv:"Nescafé 3in1 Classic", opis:"20+4 gratis vrećica", cijena:12.95, slika:"img/nescafe.jpg", provjeriti:true},
      {tip:"cijena", id:"c3", naziv:"Nutella", opis:"400 g", cijena:7.45, slika:"img/nutella.jpg", napomena:"Bingo, akcija novembar 2026"},
      {tip:"cijena", id:"c4", naziv:"Président Gouda", opis:"400 g", cijena:7.95, slika:"img/gouda.jpg", provjeriti:true},
      {tip:"cijena", id:"c5", naziv:"LEGO Star Wars 75457 Executor Super Star Destroyer", opis:"6.130 kockica", cijena:1486.37, slika:"img/lego-executor.jpg", napomena:"759,99 € na lego.com"}
    ]},
    {naziv:"Penali", boja:"#15994a", opis:"Svaki tim puca 5 penala. Tačan odgovor je gol i nosi duple bodove.", slajdovi:[
      {tip:"penal", pitanja:[
        {p:"Koliko titula prvaka ima Željezničar?", odg:"7 (1 jugoslavenska + 6 BiH)"},
        {p:"Koja valuta se koristi u Albaniji?", odg:"Lek"},
        {p:"Koja je najprodavanija video igrica svih vremena?", odg:"Minecraft (preko 300 miliona primjeraka)"},
        {p:"Koje godine je pao Berlinski zid?", odg:"1989."},
        {p:"U kojem francuskom gradu se vozi čuvena 24-satna auto trka?", odg:"Le Mans"},
        {p:"Koji video na YouTubeu ima najviše pregleda?", odg:"Baby Shark Dance (Pinkfong), preko 17 milijardi"},
        {p:"Koje godine je počeo Drugi svjetski rat u Jugoslaviji?", odg:"1941. (napad 6. aprila)"},
        {p:"Koliko tipki ima standardni klavir?", odg:"88"},
        {p:"Koliko fakulteta ima Univerzitet u Sarajevu?", odg:"22 fakulteta (+ 3 akademije)"},
        {p:"Ko je izveo pjesmu „Dva galeba bela“?", odg:"Šaban Šaulić"},
        {p:"Koja država ima najviše titula (zlatnih medalja) sa Zimskih olimpijskih igara?", odg:"Norveška"},
        {p:"Koliko je kugli na snooker stolu na početku, zajedno s bijelom?", odg:"22"},
        {p:"Koja rock grupa ima najviše Grammy nagrada?", odg:"U2 (22 Grammyja)"},
        {p:"Koji je drugi najveći grad u Engleskoj?", odg:"Birmingham"},
        {p:"Ko je ostvario najbolji rezultat za BiH na Eurosongu?", odg:"Hari Mata Hari, „Lejla“, 3. mjesto 2006."}
      ]}
    ]}
  ]
};
