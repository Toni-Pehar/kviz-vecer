---
name: game-night-runde
description: Opis svih tipova rundi/slajdova u Game Night prezenteru (abcd, grid, mapa, procjena, top10, slika, cijena, penal, pointless, emoji, godina, pjesma, info) i kako se pravi nova večer. Koristi kad se pišu ili mijenjaju pitanja u nights/N/pitanja.js, dodaje nova večer ili novi tip runde u engine.
---

# Game Night: tipovi rundi

Prezenter za kviz večeri na projektoru. Odgovaraj na bosanskom.

## Struktura repozitorija

- `index.html`: početna stranica sa karticom za svaku večer
- `engine/app.js`: zajednička logika. Svaki tip slajda ima renderer u objektu `V` i akcije u objektu `A`.
- `engine/style.css`: stilovi prezentera. `engine/pocetna.css` su stilovi početne stranice.
- `engine/grafike.js`: SVG crteži (`CRTEZI`), zastave (`ZASTAVE`) i boje timova
- `engine/mapa.js`: obris mape svijeta (generisano, ne mijenjati ručno)
- `nights/N/index.html`: stranica večeri, učitava `pitanja.js` i `../../engine/*`
- `nights/N/pitanja.js`: objekat `KVIZ` sa nazivom večeri i rundama
- `nights/N/img/`: slike pitanja
- `nights/N/audio/`: isječci pjesama. Ignorisano u gitu zbog autorskih prava, čuva se samo na laptopu.
- `nights/N/answers/odgovori.md`: svi odgovori u jednom fajlu, generisano
- `tools/odgovori.js`: generator odgovora, pokreće se sa `node tools/odgovori.js N`

## Oblik `pitanja.js`

```js
const KVIZ = {
  naziv: "Game Night #2",          // naslov taba, zaglavlja i menija; ključ za sačuvane bodove
  tajmer: 120,                     // podrazumijevano trajanje tajmera u sekundama (procjena)
  runde: [
    {naziv:"Ime runde", boja:"#3d5afe", tamno:true /* tamni tekst na svijetloj boji */,
     opis:"Prikazuje se na uvodnom slajdu runde", slajdovi:[ /* slajdovi ispod */ ]}
  ]
};
```

Svaka runda prvo prikaže uvodni slajd (broj, naziv, opis), a zatim svoje slajdove. **Bodove upisuje voditelj ručno u tabeli (T).** Engine sam dodaje bodove samo kod penala (gol = 2 boda).

## Tipovi slajdova

### `abcd`: četiri ponuđena odgovora
`{tip:"abcd", p:"pitanje", o:["A","B","C","D"], t:2, zastava?:"irak"}`
- `t` je indeks tačnog odgovora (0–3).
- `zastava` je opcioni ključ iz `ZASTAVE` u `grafike.js`; zastava se prikaže iznad ponuđenih odgovora.
- Klik na odgovor ga označi zeleno (tačno) ili crveno (netačno). „Otkrij odgovor“ (Space) pokaže tačan.

### `grid`: Svaštara 16
`{tip:"grid", p:"pitanje", tacni:[8 pojmova], netacni:[8 pojmova]}`
- 16 pojmova izmiješanih uvijek istim redoslijedom (seed je tekst pitanja).
- Klik na pojam ga označi. Brojač prikazuje „Pronađeno X / 8“. „Otkrij sve“ pokaže preostale tačne.
- Pojmovi moraju biti jedinstveni, jer se klik prepoznaje po tekstu.

### `mapa`: klik na mapu svijeta
`{tip:"mapa", grad:"Nairobi", drzava:"Kenija", lat:-1.29, lon:36.82}`
- Izabere se tim, pa se klikne na mapu. Svaki tim ostavlja jedan pin, a timovi se redom smjenjuju.
- „Otkrij lokaciju“ pokaže zvjezdicu na tačnoj lokaciji, linije od pinova do nje i udaljenosti u km. Najbliži tim je istaknut.

### `procjena`: estimacija sa tajmerom
`{tip:"procjena", p:"pitanje", odg:"172 m", jed:"dodatno objašnjenje", sekunde?:60, id?:"e1", slika?:""}`
- Kružni tajmer sa Start/Pauza/Reset i zvučnim signalom na kraju. Trajanje je `sekunde` ili `KVIZ.tajmer`.
- Ako je zadan `id`, prikaže se i okvir za sliku.

### `top10`: lista od 10 stavki
`{tip:"top10", p:"naslov liste", stavke:[10 stavki redom], izvor:"izvor podataka"}`
- 10 skrivenih mjesta. Klik ili tipke 1–9 i 0 otvaraju pojedinačno mjesto. „Otkrij sve“ i „Sakrij sve“.

### `slika`: prepoznaj sa slike
`{tip:"slika", id:"s1", p:"pitanje", odg:"odgovor", slika:"img/x.jpg", zamuceno?:true}`
- `zamuceno: true` znači da slika kreće zamućena. „Izoštri sliku“ je izoštrava u 3 koraka.
- Ako je `slika:""`, prikaže se mjesto za sliku. Sliku tada možeš prevući na okvir ili kliknuti „Zamijeni sliku“. Takva slika se čuva samo u tom pregledniku (IndexedDB).
- Koristi se i za **Mixed faces** (dvije poznate face spojene u jednu).

### `cijena`: pogodi cijenu
`{tip:"cijena", id:"c1", naziv:"proizvod", opis:"pakovanje", cijena:2.35, slika:"img/x.jpg" | crtez:"nutella", provjeriti?:true, napomena?:""}`
- Svaki tim upiše svoju procjenu. „Otkrij cijenu“ pokaže cijenu u KM, razliku za svaki tim i istakne najbliži tim.
- `crtez` je ključ iz `CRTEZI` i koristi se umjesto slike. `provjeriti: true` prikaže upozorenje da cijenu treba provjeriti.

### `penal`: penali
`{tip:"penal", pitanja:[{p:"pitanje", odg:"odgovor"}, ...]}`
- Jedan slajd za cijelu rundu. Svaki tim puca 5 penala, timovi se redom smjenjuju, a na svaki penal ide jedno pitanje. Treba ukupno broj timova × 5 pitanja.
- Tipke: G za gol, M za promašaj, U za poništavanje zadnjeg. Gol automatski daje +2 boda u tabeli. Strelice ← → listaju odigrane penale.

### `pointless`: Pointless
`{tip:"pointless", p:"kategorija", odgovori:[["odgovor", skor], ...], izvor?:"Skorovi su procjena"}`
- Skor je broj od 0 do 100: koliko bi od 100 ljudi dalo taj odgovor. **Manji skor je bolji**, a 0 znači POINTLESS.
- Na ekranu su numerisana skrivena polja. Voditelj ima brojeve u `answers/odgovori.md`, pa klikne polje sa brojem odgovora koji je tim rekao.
- Otvoreno polje odbroji skor od 100 do vrijednosti odgovora. Odgovor sa skorom 0 postane žut i piše POINTLESS.
- Skorove procjenjujemo sami, jer nemamo pravu anketu.

### `emoji`: pogodi iz emojija
`{tip:"emoji", e:"🧊🚢💔", kat:"Film", odg:"Titanic"}`
- `kat` je naslov slajda i služi kao hint (Film, Serija, Pjesma...). „Otkrij odgovor“ pokaže rješenje.

### `godina`: History time
`{tip:"godina", p:"Kada je pao Berlinski zid?", god:1989, od:1900, do:2025, napomena?:""}`
- Točak sa godinama od `od` do `do`. Okreće se mišem, prstom, dugmadima ▲▼ ili strelicama ↑ ↓.
- „Otkrij godinu“ pokaže tačnu godinu, odabranu godinu i razliku između njih.
- Raspon biraj tako da ne odaje odgovor. Tačna godina ne smije biti u sredini ni na rubu raspona.

### `pjesma`: Ko to tamo peva
`{tip:"pjesma", izvodjac:"Dino Merlin", naslov:"Godinama", audio:"audio/godinama.mp3", od:30}`
- Dugmad ▶ 2 s / 5 s / 10 s / 30 s puštaju isječak od sekunde `od`. Što kraći isječak tim pogodi, to bolje. Muzika staje pri prelasku na drugi slajd.
- Ako je `audio:""`, prikaže se upozorenje da audio fajl nedostaje.
- Audio fajlovi idu u `nights/N/audio/`, koji je ignorisan u gitu.

### `info`: tekstualni slajd
`{tip:"info", naslov:"naslov", tekst:"tekst"}`. Služi za pauze, pravila ili najave.

## Nova večer

1. Kopiraj `nights/1` u `nights/N` (bez `answers/`).
2. U `nights/N/index.html` promijeni tekst „Game Night #1“ (`<title>` i `<b id="title">`).
3. U `nights/N/pitanja.js` postavi `naziv: "Game Night #N"` i napiši runde.
4. U root `index.html` dodaj karticu `<a class="night" href="nights/N/index.html">`.
5. Pokreni `node tools/odgovori.js N`.

## Novi tip slajda

1. Dodaj renderer u `V` u `engine/app.js`. Prima `(q, m)`: `q` je slajd iz `pitanja.js`, a `m` je stanje slajda koje se čuva u localStorage.
2. Dodaj potrebne akcije u `A`. Dugmad ih pozivaju preko `data-act="imeAkcije"`.
3. Ako „Otkrij“ (Space) treba raditi nešto drugo osim `m.rev`, prilagodi `A.reveal`.
4. Dodaj stilove u `engine/style.css`, formatter u `tools/odgovori.js` (objekat `fmt`) i opis u ovaj skill.

## Kategorije iz ranijih večeri

- **#1:** Generalna pitanja (abcd), Geografija (abcd + grid + mapa), Estimacija (procjena), Top 10, Ima slike nema tona (slika), Svaštara 16 (grid), Pogodi cijenu (cijena), Penali (penal)
- **#2:** Generalno znanje (abcd), Pointless, Emoji runda, History time (godina), Mixed faces (slika), Svaštara 16 (grid), Ko to tamo peva (pjesma)

Za ideje novih kategorija koristi i skill `kviz-kategorije`.
