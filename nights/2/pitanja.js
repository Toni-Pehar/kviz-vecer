/* Quiz content: rounds, questions and answers. Edit this file for a new quiz. */
/* =====================================================================
   PITANJA: sve se mijenja ovdje. Svaka runda ima naziv, boju i slajdove.
   Tipovi slajdova:
   abcd      {p, o:[4 ponuđena], t: indeks tačnog 0-3}
   grid      {p, tacni:[8], netacni:[8]}
   pointless {p, odgovori:[["odgovor", skor 0-100], ...], izvor?}
             skor = koliko od 100 ljudi bi dalo taj odgovor (manje = bolje)
   emoji     {e: "emojiji", kat: "Film/Serija/...", odg}
   godina    {p, god, od, do, napomena?}   od/do = raspon na točku
   slika     {id, p, odg, slika: "img/ime.jpg" ili "", zamuceno: true = počinje zamućeno}
   pjesma    {izvodjac, naslov, audio: "audio/ime.mp3" ili "", od: sekunda početka}
   info      {naslov, tekst}
   ===================================================================== */
const KVIZ = {
  naziv: "Game Night #2",   // ime večeri: prikazuje se u naslovu, zaglavlju i meniju
  tajmer: 120,
  runde: [
    {naziv:"Generalno znanje", boja:"#3d5afe", opis:"Četiri ponuđena odgovora, samo jedan je tačan.", slajdovi:[
      {tip:"abcd", p:"Koji je najveći organ ljudskog tijela?", o:["Jetra","Koža","Pluća","Mozak"], t:1},
      {tip:"abcd", p:"Koliko srca ima hobotnica?", o:["Jedno","Dva","Tri","Četiri"], t:2},
      {tip:"abcd", p:"Koji hemijski element ima simbol Au?", o:["Srebro","Aluminij","Zlato","Argon"], t:2},
      {tip:"abcd", p:"Koji je glavni grad Australije?", o:["Sidnej","Melburn","Kanbera","Pert"], t:2},
      {tip:"abcd", p:"Ko je naslikao „Zvjezdanu noć“?", o:["Claude Monet","Vincent van Gogh","Pablo Picasso","Salvador Dalí"], t:1},
      {tip:"abcd", p:"Koliko igrača jedne ekipe je na terenu u rukometu (sa golmanom)?", o:["5","6","7","8"], t:2},
      {tip:"abcd", p:"Koja planeta je najbliža Suncu?", o:["Venera","Merkur","Mars","Zemlja"], t:1},
      {tip:"abcd", p:"U kojem gradu se nalazi Sagrada Família?", o:["Madrid","Lisabon","Barcelona","Valencija"], t:2},
      {tip:"abcd", p:"Koja je najduža rijeka koja cijelim tokom teče kroz BiH?", o:["Drina","Neretva","Bosna","Una"], t:2},
      {tip:"abcd", p:"Koje godine je Sarajevo bilo domaćin Zimskih olimpijskih igara?", o:["1980","1984","1988","1992"], t:1}
    ]},
    {naziv:"Pointless", boja:"#00897b", opis:"Treba dati tačan odgovor koji se najmanje ljudi sjetilo. Manje bodova je bolje, a 0 je POINTLESS!", slajdovi:[
      {tip:"pointless", p:"Države koje graniče sa Njemačkom", odgovori:[
        ["Austrija",78],["Francuska",74],["Poljska",61],["Švicarska",55],["Holandija",47],["Češka",42],["Belgija",30],["Danska",22],["Luksemburg",9]
      ], izvor:"Skorovi su procjena"},
      {tip:"pointless", p:"Filmovi u kojima glumi Leonardo DiCaprio", odgovori:[
        ["Titanic",88],["Vuk sa Wall Streeta",64],["Početak (Inception)",52],["Povratnik (The Revenant)",41],["Ostrvo pakla (Shutter Island)",35],["Veliki Gatsby",30],
        ["Uhvati me ako možeš",28],["Bilo jednom u Holivudu",18],["Krvavi dijamant",9],["Bande New Yorka",7],["Romeo + Julija",6],["Ne gledaj gore",4],["Šta muči Gilberta Grejpa",2]
      ], izvor:"Skorovi su procjena"},
      {tip:"pointless", p:"Predsjednici SAD-a od 1945. do danas", odgovori:[
        ["Donald Trump",85],["Barack Obama",80],["John F. Kennedy",62],["George Bush (otac ili sin)",55],["Bill Clinton",58],["Joe Biden",48],["Ronald Reagan",33],
        ["Richard Nixon",30],["Jimmy Carter",12],["Dwight Eisenhower",10],["Harry Truman",8],["Lyndon Johnson",5],["Gerald Ford",3]
      ], izvor:"Skorovi su procjena"},
      {tip:"pointless", p:"Hemijski elementi čiji simbol ima samo jedno slovo", odgovori:[
        ["Vodik (H)",72],["Kisik (O)",70],["Ugljik (C)",55],["Azot (N)",45],["Sumpor (S)",30],["Fosfor (P)",22],["Kalij (K)",20],
        ["Fluor (F)",18],["Jod (I)",12],["Uran (U)",10],["Bor (B)",4],["Volfram (W)",3],["Vanadij (V)",2],["Itrij (Y)",0]
      ], izvor:"Skorovi su procjena"},
      {tip:"pointless", p:"Klubovi koji su osvojili Kup šampiona / Ligu prvaka (do 2025.)", odgovori:[
        ["Real Madrid",90],["Barcelona",75],["Bayern München",60],["Liverpool",55],["Milan",50],["Manchester United",40],["Chelsea",35],["Manchester City",30],
        ["Inter",30],["Juventus",25],["Paris Saint-Germain",25],["Ajax",20],["Crvena zvezda",15],["Porto",12],["Borussia Dortmund",10],["Benfica",6],
        ["Marseille",4],["Celtic",3],["Steaua București",3],["Nottingham Forest",2],["PSV Eindhoven",2],["Hamburger SV",1],["Feyenoord",1],["Aston Villa",1]
      ], izvor:"Skorovi su procjena"}
    ]},
    {naziv:"Emoji runda", boja:"#ffb300", tamno:true, opis:"Pogodi film, seriju ili pjesmu iz emojija.", slajdovi:[
      {tip:"emoji", e:"🦁👑", kat:"Film", odg:"Kralj lavova"},
      {tip:"emoji", e:"🧊🚢💔", kat:"Film", odg:"Titanic"},
      {tip:"emoji", e:"⚡👓🧙‍♂️", kat:"Film", odg:"Harry Potter"},
      {tip:"emoji", e:"🧙‍♂️💍🌋", kat:"Film", odg:"Gospodar prstenova"},
      {tip:"emoji", e:"🦖🏝️", kat:"Film", odg:"Jurski park"},
      {tip:"emoji", e:"🐠🔍", kat:"Film", odg:"Potraga za Nemom"},
      {tip:"emoji", e:"🍫🏭🎫", kat:"Film", odg:"Charlie i fabrika čokolade"},
      {tip:"emoji", e:"🧪👨‍🏫💰", kat:"Serija", odg:"Breaking Bad"},
      {tip:"emoji", e:"🐉👑❄️🔥", kat:"Serija", odg:"Igra prijestolja"},
      {tip:"emoji", e:"☔☔☔", kat:"Pjesma", odg:"Rihanna – Umbrella"}
    ]},
    {naziv:"History time", boja:"#8d4b2a", opis:"Okreni točak i pogodi godinu. Što bliže, to bolje.", slajdovi:[
      {tip:"godina", p:"Kada je pao Berlinski zid?", god:1989, od:1900, do:2025},
      {tip:"godina", p:"Kada je čovjek prvi put hodao po Mjesecu?", god:1969, od:1900, do:2025},
      {tip:"godina", p:"Kada je u Sarajevu izvršen atentat na Franju Ferdinanda?", god:1914, od:1850, do:2000},
      {tip:"godina", p:"Kada je potonuo Titanik?", god:1912, od:1850, do:2000},
      {tip:"godina", p:"Kada je osnovan Facebook?", god:2004, od:1990, do:2025},
      {tip:"godina", p:"Kada je Kristofor Kolumbo stigao u Ameriku?", god:1492, od:1300, do:1700},
      {tip:"godina", p:"Kada su Osmanlije osvojile Konstantinopolj?", god:1453, od:1300, do:1700},
      {tip:"godina", p:"Kada je izgrađen Stari most u Mostaru?", god:1566, od:1400, do:1800, napomena:"Srušen 1993, obnovljen 2004."},
      {tip:"godina", p:"Kada je predstavljen prvi iPhone?", god:2007, od:1990, do:2025},
      {tip:"godina", p:"Kada je pala Bastilja (početak Francuske revolucije)?", god:1789, od:1600, do:1900}
    ]},
    {naziv:"Mixed faces", boja:"#7c4dff", opis:"Dvije poznate face spojene u jednu. Ko su oni?", slajdovi:[
      {tip:"slika", id:"mf1", p:"Koje dvije poznate osobe su spojene?", odg:"? + ?", slika:""},
      {tip:"slika", id:"mf2", p:"Koje dvije poznate osobe su spojene?", odg:"? + ?", slika:""},
      {tip:"slika", id:"mf3", p:"Koje dvije poznate osobe su spojene?", odg:"? + ?", slika:""},
      {tip:"slika", id:"mf4", p:"Koje dvije poznate osobe su spojene?", odg:"? + ?", slika:""},
      {tip:"slika", id:"mf5", p:"Koje dvije poznate osobe su spojene?", odg:"? + ?", slika:""},
      {tip:"slika", id:"mf6", p:"Koje dvije poznate osobe su spojene?", odg:"? + ?", slika:""}
    ]},
    {naziv:"Svaštara 16", boja:"#1e88e5", opis:"16 pojmova, 8 je tačnih. Pronađite ih sve.", slajdovi:[
      {tip:"grid", p:"Koje od ovih država imaju izlaz na more?",
        tacni:["Hrvatska","Slovenija","Crna Gora","Albanija","Bugarska","Rumunija","Gruzija","Litvanija"],
        netacni:["Srbija","Mađarska","Slovačka","Austrija","Češka","Sjeverna Makedonija","Moldavija","Bjelorusija"]},
      {tip:"grid", p:"Koji od ovih filmova su osvojili Oscara za najbolji film?",
        tacni:["Titanic","Gladijator","Kum","Forrest Gump","Parazit","Oppenheimer","Kad jaganjci utihnu","Gospodar prstenova: Povratak kralja"],
        netacni:["Pulp Fiction","Avatar","Početak (Inception)","Dobri momci","Iskupljenje u Shawshanku","Mračni vitez","Interstellar","Joker"]},
      {tip:"grid", p:"Koji od ovih izvođača su iz Velike Britanije?",
        tacni:["The Beatles","Queen","Adele","Ed Sheeran","Coldplay","Oasis","Elton John","Dua Lipa"],
        netacni:["ABBA","U2","Bon Jovi","Nirvana","Rihanna","Shakira","AC/DC","Metallica"]},
      {tip:"grid", p:"Koji od ovih gradova su glavni gradovi država?",
        tacni:["Kanbera","Ottawa","Ankara","Brazilija","Bern","Wellington","Rabat","Abuja"],
        netacni:["Sidnej","Toronto","Istanbul","Rio de Janeiro","Cirih","Auckland","Casablanca","Lagos"]},
      {tip:"grid", p:"Šta je izumljeno prije 1900. godine?",
        tacni:["Telefon","Sijalica","Fotoaparat","Automobil","Dinamit","Šivaća mašina","Telegraf","Gramofon"],
        netacni:["Televizor","Avion","Penicilin","Mikrovalna pećnica","Laptop","Internet","Mobitel","Klima uređaj"]}
    ]},
    {naziv:"Ko to tamo peva", boja:"#d81b60", opis:"Prepoznaj pjesmu. Što kraći isječak, to bolje!", slajdovi:[
      {tip:"pjesma", izvodjac:"Dino Merlin", naslov:"Godinama", audio:"", od:0},
      {tip:"pjesma", izvodjac:"Zdravko Čolić", naslov:"Ti si mi u krvi", audio:"", od:0},
      {tip:"pjesma", izvodjac:"Bijelo dugme", naslov:"Lipe cvatu", audio:"", od:0},
      {tip:"pjesma", izvodjac:"Hari Mata Hari", naslov:"Lejla", audio:"", od:0},
      {tip:"pjesma", izvodjac:"Severina", naslov:"Moja štikla", audio:"", od:0},
      {tip:"pjesma", izvodjac:"Queen", naslov:"Bohemian Rhapsody", audio:"", od:0},
      {tip:"pjesma", izvodjac:"Michael Jackson", naslov:"Billie Jean", audio:"", od:0},
      {tip:"pjesma", izvodjac:"Edo Maajka", naslov:"Prikaze", audio:"", od:0}
    ]}
  ]
};
