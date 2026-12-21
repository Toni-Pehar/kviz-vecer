{
const R=KVIZ.runde, $=id=>document.getElementById(id), app=$('app'), stage=$('stage');
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const NAZIV=KVIZ.naziv||'Game Night';
document.title=NAZIV;$('title').textContent=NAZIV;
const LS='game-night:'+NAZIV; // svaka večer ima svoje sačuvane bodove
let S;
function blank(){return{r:-1,s:-1,marks:{},teams:[1,2,3,4].map(i=>({id:'t'+i,ime:'Tim '+i,b:0,c:BOJE_TIMOVA[i-1]}))}}
function load(d){S=Object.assign(blank(),d||{});try{if(!d){const x=JSON.parse(localStorage.getItem(LS));if(x)S=Object.assign(blank(),x)}}catch(e){}}
function save(){try{localStorage.setItem(LS,JSON.stringify(S))}catch(e){}}
window.claude?.hot?.snapshot?.(()=>S);

const key=()=>S.r+'-'+S.s, M=()=>S.marks[key()]??={};
const cur=()=>R[S.r]?.slajdovi[S.s];
const inkOf=r=>r.tamno?'#1b1530':'#fff';

/* ---------- images (local overrides in IndexedDB) ---------- */
const db=(()=>{let p;const open=()=>p??=new Promise((ok,no)=>{const q=indexedDB.open('game-night-slike:'+NAZIV,1);q.onupgradeneeded=()=>q.result.createObjectStore('s');q.onsuccess=()=>ok(q.result);q.onerror=()=>no(q.error)});
  const tx=(m,f)=>open().then(d=>new Promise((ok,no)=>{const t=d.transaction('s',m),q=f(t.objectStore('s'));t.oncomplete=()=>ok(q.result);t.onerror=()=>no(t.error)}));
  return{get:k=>tx('readonly',s=>s.get(k)).catch(()=>null),set:(k,v)=>tx('readwrite',s=>s.put(v,k)).catch(()=>null)}})();
const urls={};
async function fillImg(el){const id=el.dataset.img,src=el.dataset.src;let u=urls[id];
  if(!u){const b=await db.get(id);if(b)u=urls[id]=URL.createObjectURL(b)}
  u=u||src;if(!u)return;const im=new Image();im.alt='';im.src=u;if(el.dataset.blur)im.style.filter=`blur(${el.dataset.blur}px)`;
  im.onload=()=>{el.querySelector('.ph')?.remove();el.prepend(im)}}
let pickFor=null,busy=0;
$('file').addEventListener('change',async e=>{const f=e.target.files[0];e.target.value='';if(f&&pickFor)await setImg(pickFor,f)});
async function setImg(id,f){await db.set(id,f);if(urls[id])URL.revokeObjectURL(urls[id]);urls[id]=URL.createObjectURL(f);redraw()}
const PH=`<div class="ph"><svg viewBox="0 0 64 48" fill="none" stroke="currentColor" stroke-width="3"><rect x="2" y="2" width="60" height="44" rx="6"/><circle cx="20" cy="17" r="6"/><path d="M4 42l18-16 12 10 10-8 18 14"/></svg>Prevuci sliku ovdje ili klikni „Zamijeni sliku“</div>`;
const frame=(id,src,blur)=>`<div class="frame" data-img="${esc(id)}" data-src="${esc(src)}" ${blur?`data-blur="${blur}"`:''}>${PH}</div>`;

/* ---------- helpers ---------- */
function seeded(str){let h=1779033703;for(const c of str)h=Math.imul(h^c.charCodeAt(0),3432918353);return()=>{h=Math.imul(h^h>>>16,2246822507);h=Math.imul(h^h>>>13,3266489909);return((h^=h>>>16)>>>0)/4294967296}}
function shuffled(arr,seed){const a=arr.slice(),rnd=seeded(seed);for(let i=a.length-1;i>0;i--){const j=Math.floor(rnd()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a}
const team=id=>S.teams.find(t=>t.id===id);
function km(a,b,c,d){const r=Math.PI/180,x=Math.sin((c-a)*r/2)**2+Math.cos(a*r)*Math.cos(c*r)*Math.sin((d-b)*r/2)**2;return Math.round(12742*Math.asin(Math.sqrt(x)))}
const fmt=n=>n.toLocaleString('bs-BA');

/* ---------- slide renderers ---------- */
const V={
 home(){return`<div class="slide home" style="--c:#1a1446"><h1>${esc(NAZIV)}</h1><p class="tag">Klikni rundu ili pritisni → za početak</p><div class="rounds">${R.map((r,i)=>`<button class="rc" data-act="go" data-r="${i}" style="--rc:${r.boja};--ri:${inkOf(r)}"><em>${i+1}</em><span><strong>${esc(r.naziv)}</strong><br><small>${r.slajdovi.length} ${r.slajdovi.length===1?'slajd':'slajdova'}</small></span></button>`).join('')}</div><div class="bar"><button data-act="askReset">Resetuj kviz</button></div></div>`},
 intro(r,i){return`<div class="slide intro"><div class="n">${i+1}</div><h1>${esc(r.naziv)}</h1><p>${esc(r.opis||'')}</p></div>`},
 abcd(q,m){const rev=m.rev,sel=m.sel||[];return`<div class="slide"><div class="q">${esc(q.p)}</div>${q.zastava&&ZASTAVE[q.zastava]?`<div class="flag">${ZASTAVE[q.zastava]}</div>`:''}<div class="abcd">${q.o.map((o,i)=>{let c='';if(sel.includes(i)||rev&&i===q.t)c=i===q.t?'ok':'bad';else if(rev)c='dim';return`<button class="opt ${c}" data-act="pick" data-i="${i}"><span>${'ABCD'[i]}</span>${esc(o)}</button>`}).join('')}</div><div class="bar"><button class="main" data-act="reveal">Otkrij odgovor</button></div></div>`},
 grid(q,m){const all=shuffled([...q.tacni.map(x=>[x,1]),...q.netacni.map(x=>[x,0])],q.p),sel=m.sel||[],found=all.filter(([x,ok])=>ok&&sel.includes(x)).length;
   return`<div class="slide"><div class="q">${esc(q.p)}</div><div class="count">Pronađeno ${found} / ${q.tacni.length}</div><div class="grid">${all.map(([x,ok])=>{let c='';if(sel.includes(x))c=ok?'ok':'bad';else if(m.rev)c=ok?'ok miss':'dim';return`<button class="cell ${c}" data-act="cell" data-x="${esc(x)}">${esc(x)}</button>`}).join('')}</div><div class="bar"><button class="main" data-act="reveal">Otkrij sve</button></div></div>`},
 mapa(q,m){m.pins??={};const ci=m.ci??0;const pins=Object.entries(m.pins).filter(([id])=>team(id));
   const P=(lon,lat)=>[lon+180,90-lat],[tx,ty]=P(q.lon,q.lat);
   const d=pins.map(([id,[x,y]])=>[id,km(90-y,x-180,q.lat,q.lon)]).sort((a,b)=>a[1]-b[1]);
   return`<div class="slide"><div class="q">Gdje je ${esc(q.grad)}?</div><div class="teams">${S.teams.map((t,i)=>`<button class="tb ${i===ci&&!m.rev?'sel':''}" data-act="mteam" data-i="${i}" style="--tc:${t.c}"><i></i>${esc(t.ime)}${m.pins[t.id]?' ✓':''}</button>`).join('')}<span class="tag" style="align-self:center">Izaberi tim, pa klikni na mapu</span></div>
   <div class="mapw"><svg class="map" viewBox="0 3 360 147" preserveAspectRatio="xMidYMid meet" data-act="map"><path class="land" d="${WORLD}"/>
   ${m.rev?pins.map(([id,[x,y]])=>`<line x1="${x}" y1="${y}" x2="${tx}" y2="${ty}"/>`).join(''):''}
   ${pins.map(([id,[x,y]])=>`<circle class="pin" cx="${x}" cy="${y}" r="2.2" fill="${team(id).c}"/>`).join('')}
   ${m.rev?`<path class="truth reveal" d="M${tx} ${ty-3.6}l1.06 2.15 2.37.35-1.72 1.67.41 2.36-2.12-1.11-2.12 1.11.41-2.36-1.72-1.67 2.37-.35z"/>`:''}</svg>
   <div class="dist">${m.rev?`<div style="background:#ffe600;color:#1b1530">${esc(q.grad)}, ${esc(q.drzava)}</div>`+d.map(([id,k],i)=>`<div class="${i===0?'win':''}" style="--tc:${team(id).c}"><i></i>${esc(team(id).ime)}<span>${fmt(k)} km</span></div>`).join(''):'<p class="tag">Pinovi timova se prikazuju na mapi. Udaljenosti se vide nakon otkrivanja.</p>'}
   <button class="main" data-act="reveal">${m.rev?'Sakrij':'Otkrij lokaciju'}</button><button data-act="mclear">Obriši pinove</button></div></div></div>`},
 procjena(q,m){const T=tm(),left=T.left;return`<div class="slide"><div class="q">${esc(q.p)}</div><div class="est ${q.id?'withpic':''}">${q.id?frame(q.id,q.slika)+(q.slika?'':`<button class="pick" data-act="pickimg" data-id="${esc(q.id)}">Zamijeni sliku</button>`):''}<div class="ring ${left<=0?'done':''}" id="ring" style="--p:${left/T.total}"><div id="clock">${mmss(left)}</div></div>
   <div style="display:grid;gap:12px;justify-items:center">${m.rev?`<div class="big reveal">${esc(q.odg)}</div><div class="tag">${esc(q.jed)}</div>`:`<div class="tag">Tačan odgovor je skriven</div>`}
   <div class="bar"><button class="main" data-act="tgo" id="tgo">${T.run?'Pauza':'Start'}</button><button data-act="treset">Reset</button></div><div class="bar"><button data-act="reveal">${m.rev?'Sakrij':'Otkrij odgovor'}</button></div></div></div></div>`},
 top10(q,m){const o=m.open||[];return`<div class="slide"><div class="q">${esc(q.p)}</div><div class="top">${q.stavke.map((x,i)=>`<button class="slot ${o.includes(i)?'open':''}" data-act="slot" data-i="${i}"><b>${i+1}</b>${o.includes(i)?esc(x):''}</button>`).join('')}</div><div class="bar"><button class="main" data-act="reveal">Otkrij sve</button><button data-act="hideall">Sakrij sve</button></div>${q.izvor?`<div class="mark">Izvor: ${esc(q.izvor)}</div>`:''}</div>`},
 slika(q,m){const b=m.rev||!q.zamuceno?0:[18,10,4,0][m.blur||0];return`<div class="slide"><div class="q">${esc(q.p)}</div><div class="pic">${frame(q.id,q.slika,b)}<div class="side">${m.rev?`<div class="ans reveal">${esc(q.odg)}</div>`:''}<button class="main" data-act="reveal">${m.rev?'Sakrij odgovor':'Otkrij odgovor'}</button>${q.zamuceno?`<button data-act="sharpen">Izoštri sliku${m.rev?'':` (${(m.blur||0)}/3)`}</button>`:''}${q.slika?'':`<button data-act="pickimg" data-id="${esc(q.id)}">Zamijeni sliku</button>`}${q.slika?'':'<div class="warn">Primjer: zamijeni sliku i odgovor</div>'}</div></div></div>`},
 cijena(q,m){m.g??={};const g=S.teams.map(t=>[t,parseFloat(String(m.g[t.id]??'').replace(',','.'))]);let best=null;if(m.rev){for(const[t,v]of g)if(!isNaN(v)&&(best===null||Math.abs(v-q.cijena)<best))best=Math.abs(v-q.cijena)}
   return`<div class="slide"><div class="q">${esc(q.naziv)} <span style="opacity:.75">${esc(q.opis)}</span></div><div class="pic">${q.crtez&&CRTEZI[q.crtez]?`<div class="frame art">${CRTEZI[q.crtez]}</div>`:frame(q.id,q.slika)}<div class="side">${m.rev?`<div class="ans reveal">${q.cijena.toFixed(2).replace('.',',').replace(/\B(?=(\d{3})+,)/g,'.')} KM${q.napomena?`<div style="font-size:.4em;font-weight:700;margin-top:6px">${esc(q.napomena)}</div>`:''}</div>`:'<div class="ans">? KM</div>'}
   ${g.map(([t,v])=>`<label class="guess ${m.rev&&!isNaN(v)&&Math.abs(v-q.cijena)===best?'win':''}" style="--tc:${t.c}"><i></i><input id="g-${key()}-${t.id}" inputmode="decimal" placeholder="${esc(t.ime)}" value="${esc(m.g[t.id]??'')}" data-g="${t.id}"><em>${m.rev&&!isNaN(v)?((v-q.cijena)>=0?'+':'')+(v-q.cijena).toFixed(2):''}</em></label>`).join('')}
   <button class="main" data-act="reveal">${m.rev?'Sakrij cijenu':'Otkrij cijenu'}</button>${q.provjeriti?'<div class="warn">Procjena cijene: provjeriti u Bingu</div>':''}</div></div></div>`},
 penal(q,m){m.shots??=[];const n=S.teams.length,tot=n*5,k=m.shots.length,p=Math.min(m.pos??k,k),done=p>=tot,t=S.teams[p%n],Q=q.pitanja[p%q.pitanja.length],past=p<k?m.shots[p]:null;
   const row=tt=>{const sh=m.shots.filter(s=>s.t===tt.id),vi=m.shots.slice(0,p).filter(s=>s.t===tt.id).length;return`<div class="prow ${!done&&tt===t?'cur':''}"><span style="text-align:left;display:flex;align-items:center;gap:8px"><i style="width:14px;height:14px;border-radius:50%;background:${tt.c};border:2px solid #fff;flex:none"></i>${esc(tt.ime)}</span>${[0,1,2,3,4].map(i=>`<u class="${sh[i]?sh[i].g?'g':'m':(!done&&tt===t&&i===sh.length?'nx':'')} ${!done&&tt===t&&i===vi?'vw':''}">${sh[i]?sh[i].g?'✓':'✕':i+1}</u>`).join('')}<span>${sh.filter(s=>s.g).length*2}</span></div>`};
   return`<div class="slide"><div class="pen"><div style="position:relative;display:flex;flex-direction:column;gap:12px">${goalSvg()}
   ${done?`<div class="q">Penali su gotovi</div>`:`<div class="tag">${past?'Pregled · ':''}Puca: <b>${esc(t.ime)}</b> · penal ${Math.floor(p/n)+1} od 5${past?` · <b>${past.g?'GOL':'PROMAŠAJ'}</b>`:''}${q.pitanja.length<tot?' · <span class="warn">dodaj još pitanja</span>':''}</div><div class="q">${esc(Q.p)}</div>${m.rev||past?`<div class="ans reveal">${esc(Q.odg)}</div>`:''}`}</div>
   <div style="display:flex;flex-direction:column;gap:12px"><div class="ptab">${S.teams.map(row).join('')}</div>
   ${done?'':past?`<div class="bar"><button class="gol" data-act="shot" data-g="1">${past.g?'GOL ✓':'Promijeni u GOL'}</button><button class="mis" data-act="shot" data-g="0">${past.g?'Promijeni u PROMAŠAJ':'PROMAŠAJ ✓'}</button></div><div class="bar"><button data-act="pnow">Idi na trenutni penal</button></div>`:`<div class="bar"><button data-act="reveal">${m.rev?'Sakrij odgovor':'Pokaži odgovor'} (Space)</button></div><div class="bar"><button class="gol" data-act="shot" data-g="1">GOL (G)</button><button class="mis" data-act="shot" data-g="0">PROMAŠAJ (M)</button></div>`}
   <div class="bar"><button data-act="undo" ${k?'':'disabled'}>Poništi zadnji (U)</button></div><div class="mark">← → kreću se kroz penale. Gol donosi 2 boda timu u tabeli.</div></div></div></div>`},
 /* Pointless: numbered hidden answers; opening one counts its score down from 100. */
 pointless(q,m){const o=m.open||[];return`<div class="slide"><div class="q">${esc(q.p)}</div><div class="pts">${q.odgovori.map(([x,s],i)=>{const op=o.includes(i),an=op&&m.anim===i;return`<button class="pslot ${op?'open':''} ${op&&s===0?'zero':''}" data-act="pslot" data-i="${i}"><i>${i+1}</i>${op?`<span>${esc(x)}</span><b ${an?`data-count="${s}"`:''}>${an?100:s===0?'POINTLESS':s}</b>`:''}</button>`}).join('')}</div>
   <div class="bar"><button class="main" data-act="reveal">Otkrij sve</button><button data-act="hideall">Sakrij sve</button></div><div class="mark">Broj = koliko je od 100 ljudi dalo taj odgovor. Manje je bolje, 0 = POINTLESS.${q.izvor?' · '+esc(q.izvor):''}</div></div>`},
 emoji(q,m){return`<div class="slide"><div class="q">${esc(q.kat||'Pogodi pojam')}</div><div class="emo">${esc(q.e)}</div><div class="bar">${m.rev?`<div class="ans reveal">${esc(q.odg)}</div>`:''}</div><div class="bar"><button class="main" data-act="reveal">${m.rev?'Sakrij odgovor':'Otkrij odgovor'}</button></div></div>`},
 /* History time: scroll-snap year wheel; the chosen year is kept in m.y */
 godina(q,m){const od=q.od??1400,dd=q.do??2026,y=m.y??=Math.round((od+dd)/2),ys=[];for(let i=od;i<=dd;i++)ys.push(i);const d=y-q.god;
   return`<div class="slide"><div class="q">${esc(q.p)}</div><div class="pic yrs"><div class="wheelbox"><button class="wbtn" data-act="ystep" data-d="-1" aria-label="Godina ranije">▲</button><div class="wheel" data-od="${od}" tabindex="0">${ys.map(i=>`<div class="yr ${i===y?'on':''}">${i}</div>`).join('')}</div><button class="wbtn" data-act="ystep" data-d="1" aria-label="Godina kasnije">▼</button></div>
   <div class="side">${m.rev?`<div class="ans reveal">${q.god}<div class="sub">Odabrano ${y} · ${d===0?'TAČNO!':`razlika ${Math.abs(d)} god.`}</div>${q.napomena?`<div class="sub">${esc(q.napomena)}</div>`:''}</div>`:'<div class="ans">????</div>'}
   <button class="main" data-act="reveal">${m.rev?'Sakrij godinu':'Otkrij godinu'}</button><div class="mark">Okreći točak mišem, prstom ili strelicama ↑ ↓</div></div></div></div>`},
 /* Ko to tamo peva: plays q.audio from q.od for a growing number of seconds */
 pjesma(q,m){return`<div class="slide"><div class="q">Pjesma ${S.s+1}</div><div class="emo">🎵</div>
   ${q.audio?`<div class="bar">${[2,5,10,30].map(s=>`<button data-act="play" data-s="${s}">▶ ${s} s</button>`).join('')}<button data-act="stop">■ Stop</button></div>`:'<div class="bar"><div class="warn">Nema audio fajla: dodaj ga u audio/ i upiši putanju u pitanja.js</div></div>'}
   <div class="bar">${m.rev?`<div class="ans reveal">${esc(q.izvodjac)}<div class="sub">${esc(q.naslov)}</div></div>`:''}</div><div class="bar"><button class="main" data-act="reveal">${m.rev?'Sakrij odgovor':'Otkrij odgovor'}</button></div></div>`},
 info(q){return`<div class="slide intro"><h1>${esc(q.naslov)}</h1><p>${esc(q.tekst)}</p></div>`},
 results(){const t=[...S.teams].sort((a,b)=>b.b-a.b),mx=Math.max(1,...t.map(x=>x.b));return`<div class="slide"><div class="q">Rezultati</div><div class="res">${t.map((x,i)=>`<div style="--tc:${x.c}"><span>${i+1}.</span><span>${esc(x.ime)}</span><s style="width:${Math.max(2,x.b/mx*100)}%"></s><span>${x.b}</span></div>`).join('')}</div><div class="bar"><button data-act="home">Nazad na meni</button></div></div>`}
};
function goalSvg(){
 let net='';for(let x=50;x<=250;x+=10)net+=`M${x} 30V100`;for(let y=30;y<=100;y+=10)net+=`M50 ${y}H250`;
 return`<svg viewBox="0 0 300 170" aria-label="Gol"><rect width="300" height="170" rx="16" fill="rgba(0,0,0,.18)"/><path d="M0 100H300V170H0z" fill="rgba(255,255,255,.08)"/><path d="M20 100H280" stroke="#fff" stroke-width="2" opacity=".7"/>
 <g class="netg"><path d="${net}" stroke="#fff" stroke-width=".6" opacity=".45"/></g><path d="M46 102V26H254V102" fill="none" stroke="#fff" stroke-width="6" stroke-linejoin="round"/>
 <g class="keeper"><rect x="138" y="56" width="24" height="34" rx="9" fill="#ffd400"/><circle cx="150" cy="46" r="9" fill="#f2c9a0"/><path d="M138 62l-14 -12M162 62l14 -12" stroke="#ffd400" stroke-width="7" stroke-linecap="round"/><path d="M143 90v12M157 90v12" stroke="#1b1530" stroke-width="7" stroke-linecap="round"/></g>
 <circle cx="150" cy="150" r="3" fill="#fff"/><g class="ballg" id="ball"><circle cx="150" cy="150" r="8" fill="#fff" stroke="#1b1530" stroke-width="1.5"/><path d="M150 145l4 3-1.5 4.5h-5L146 148z" fill="#1b1530"/></g></svg>`}

/* ---------- timer ---------- */
const TM={};
function tm(){const k=key(),q=cur();return TM[k]??={total:q?.sekunde||KVIZ.tajmer,left:q?.sekunde||KVIZ.tajmer,run:false,iv:0}}
const mmss=s=>{s=Math.ceil(s);return Math.floor(s/60)+':'+String(s%60).padStart(2,'0')};
let actx;
function beep(){try{actx??=new AudioContext();const o=actx.createOscillator(),g=actx.createGain();o.frequency.value=660;o.connect(g);g.connect(actx.destination);g.gain.setValueAtTime(.3,actx.currentTime);g.gain.exponentialRampToValueAtTime(.001,actx.currentTime+1.2);o.start();o.stop(actx.currentTime+1.2)}catch(e){}}
function tick(T,k){T.left=Math.max(0,T.left-.25);if(key()===k){const r=$('ring'),c=$('clock');if(r){r.style.setProperty('--p',T.left/T.total);c.textContent=mmss(T.left);if(T.left<=0)r.classList.add('done')}}if(T.left<=0){clearInterval(T.iv);T.run=false;beep();if(key()===k)redraw()}}

/* ---------- navigation ---------- */
function html(){if(S.r==='res')return V.results();if(S.r<0)return V.home();const r=R[S.r];if(S.s<0)return V.intro(r,S.r);const q=cur();return(V[q.tip]||V.info)(q,M())}
function paint(){const r=R[S.r];app.style.setProperty('--c',r?r.boja:'#1a1446');app.style.setProperty('--ink',r?inkOf(r):'#fff');app.style.setProperty('--soft',r&&r.tamno?'rgba(27,21,48,.14)':'rgba(255,255,255,.18)');
 $('chip').textContent=S.r==='res'?'Rezultati':r?`Runda ${S.r+1} · ${r.naziv}`:'Početak';
 $('dots').innerHTML=r?r.slajdovi.map((_,i)=>`<i class="${i<=S.s?'on':''}"></i>`).join(''):'';}
function after(el){el.querySelectorAll('[data-img]').forEach(fillImg);
 /* Pointless: count the opened answer's score down from 100 */
 el.querySelectorAll('[data-count]').forEach(b=>{const to=+b.dataset.count,t0=performance.now(),D=1600;
   const f=now=>{const p=Math.min(1,(now-t0)/D),v=Math.round(100-(100-to)*(1-(1-p)**3));b.textContent=p<1?v:to===0?'POINTLESS':to;if(p<1)requestAnimationFrame(f)};requestAnimationFrame(f)});
 if(S.marks[key()]?.anim!=null)delete S.marks[key()].anim;
 /* Year wheel: jump to the stored year, then keep m.y in sync while scrolling */
 const w=el.querySelector('.wheel');if(w){const k=key(),od=+w.dataset.od,H=w.firstElementChild.getBoundingClientRect().height,m=S.marks[k];
   w.scrollTop=(m.y-od)*H;
   w.addEventListener('scroll',()=>{const i=Math.round(w.scrollTop/H),y=od+i;if(y===m.y)return;m.y=y;
     w.querySelector('.on')?.classList.remove('on');w.children[i]?.classList.add('on');clearTimeout(w._t);w._t=setTimeout(save,300)},{passive:true})}}
let au=null;
const stopAudio=()=>{if(au){au.pause();clearTimeout(au._t)}};
function show(dir,roundChange){const old=[...stage.children];const el=document.createElement('div');el.innerHTML=html();const s=el.firstElementChild;
 s.classList.add('enter',dir<0?'from-l':'from-r');
 const swap=()=>{paint();stage.append(s);after(s);old.forEach(o=>{o.classList.add('out',dir<0?'to-r':'to-l');setTimeout(()=>o.remove(),650)});requestAnimationFrame(()=>requestAnimationFrame(()=>s.classList.remove('from-l','from-r')));setTimeout(()=>s.classList.remove('enter'),1500)};
 if(roundChange&&!matchMedia('(prefers-reduced-motion:reduce)').matches){const w=$('wipe'),r=R[S.r];w.style.background=r?r.boja:'#1a1446';w.classList.remove('go');w.style.opacity=1;void w.offsetWidth;w.classList.add('go');
   setTimeout(()=>{swap();app.style.transition='none';paint();void app.offsetWidth;app.style.transition='';w.style.transition='opacity .5s';w.style.opacity=0;setTimeout(()=>{w.style.transition='';w.classList.remove('go')},520)},700)}
 else swap();save()}
function redraw(){const s=stage.lastElementChild;const el=document.createElement('div');el.innerHTML=html();const n=el.firstElementChild;if(s)s.replaceWith(n);else stage.append(n);after(n);paint();save()}
function go(r,s,dir){stopAudio();const rc=r!==S.r;S.r=r;S.s=s;show(dir,rc)}
function pstep(d){const q=cur();if(q?.tip!=='penal'||busy)return false;const m=M();m.shots??=[];const k=m.shots.length,p=Math.min(m.pos??k,k),np=p+d;if(np<0||np>k)return false;m.pos=np;m.rev=false;redraw();return true}
function next(){if(pstep(1))return;if(S.r==='res')return;if(S.r<0)return go(0,-1,1);const r=R[S.r];if(S.s<r.slajdovi.length-1)return go(S.r,S.s+1,1);if(S.r<R.length-1)return go(S.r+1,-1,1);go('res',0,1)}
function prev(){if(pstep(-1))return;if(S.r==='res')return go(R.length-1,R[R.length-1].slajdovi.length-1,-1);if(S.r<0)return;if(S.s>-1)return go(S.r,S.s-1,-1);if(S.r>0)return go(S.r-1,R[S.r-1].slajdovi.length-1,-1);go(-1,-1,-1)}

/* ---------- actions ---------- */
const A={
 next,prev,home:()=>go(-1,-1,-1),results:()=>{$('board').classList.remove('open');go('res',0,1)},
 go:b=>go(+b.dataset.r,-1,1),
 board:()=>{$('board').classList.toggle('open');teams()},
 full:()=>{try{document.fullscreenElement?document.exitFullscreen():document.documentElement.requestFullscreen().catch(()=>{})}catch(e){}},
 pick:b=>{const m=M(),i=+b.dataset.i;m.sel??=[];if(!m.sel.includes(i))m.sel.push(i);else m.sel=m.sel.filter(x=>x!==i);redraw()},
 cell:b=>{const m=M(),x=b.dataset.x;m.sel??=[];m.sel.includes(x)?m.sel=m.sel.filter(y=>y!==x):m.sel.push(x);redraw()},
 reveal:()=>{const q=cur(),m=M();if(!q)return;if(q.tip==='top10')m.open=q.stavke.map((_,i)=>i);else if(q.tip==='pointless')m.open=q.odgovori.map((_,i)=>i);else m.rev=!m.rev;redraw()},
 pslot:b=>{const m=M(),i=+b.dataset.i;m.open??=[];if(m.open.includes(i))m.open=m.open.filter(x=>x!==i);else{m.open.push(i);m.anim=i}redraw()},
 ystep:b=>{const w=stage.lastElementChild.querySelector('.wheel');if(!w)return;const H=w.firstElementChild.getBoundingClientRect().height;w.scrollBy({top:(+b.dataset.d)*H,behavior:'smooth'})},
 play:b=>{const q=cur();if(!q?.audio)return;const src=new URL(q.audio,location.href).href;if(!au||au.src!==src)au=new Audio(src);stopAudio();au.currentTime=q.od||0;au.play().catch(()=>{});au._t=setTimeout(()=>au.pause(),(+b.dataset.s)*1000)},
 stop:stopAudio,
 hideall:()=>{M().open=[];redraw()},
 slot:b=>{const m=M(),i=+b.dataset.i;m.open??=[];m.open.includes(i)?m.open=m.open.filter(x=>x!==i):m.open.push(i);redraw()},
 sharpen:()=>{const m=M();m.blur=Math.min(3,(m.blur||0)+1);redraw()},
 pickimg:b=>{pickFor=b.dataset.id;$('file').click()},
 mteam:b=>{M().ci=+b.dataset.i;redraw()},
 mclear:()=>{const m=M();m.pins={};m.rev=false;m.ci=0;redraw()},
 map:(b,e)=>{const m=M();if(m.rev)return;const t=S.teams[m.ci??0];if(!t)return;const p=b.createSVGPoint();p.x=e.clientX;p.y=e.clientY;const q=p.matrixTransform(b.getScreenCTM().inverse());
   m.pins??={};m.pins[t.id]=[+q.x.toFixed(2),+q.y.toFixed(2)];m.ci=((m.ci??0)+1)%S.teams.length;redraw()},
 tgo:()=>{const T=tm(),k=key();if(T.run){clearInterval(T.iv);T.run=false}else{if(T.left<=0)T.left=T.total;T.run=true;T.iv=setInterval(()=>tick(T,k),250);try{actx??=new AudioContext()}catch(e){}}redraw()},
 treset:()=>{const T=tm();clearInterval(T.iv);T.run=false;T.left=T.total;redraw()},
 shot:b=>{const m=M(),n=S.teams.length;m.shots??=[];if(busy)return;const p=Math.min(m.pos??m.shots.length,m.shots.length);if(p<m.shots.length){const sh=m.shots[p],g=b.dataset.g==='1',tt=team(sh.t);if(sh.g!==g){sh.g=g;if(tt)tt.b+=g?2:-2}redraw();teams();return}if(m.shots.length>=n*5)return;const t=S.teams[m.shots.length%n],g=b.dataset.g==='1';
   const side=Math.random()<.5?-1:1;let x,y,k;if(g){x=150+side*(50+Math.random()*45);y=42+Math.random()*45;k=-side*(25+Math.random()*25)}else if(Math.random()<.5){x=150+side*(62+Math.random()*15);y=62;k=side*58}else{x=150+side*(120+Math.random()*15);y=25+Math.random()*30;k=-side*30}
   busy=1;const ball=stage.querySelector('#ball'),kp=stage.querySelector('.keeper'),svg=stage.querySelector('.pen svg');
   if(ball){ball.style.transform=`translate(${x-150}px,${y-150}px) scale(.7)`;kp.style.transformOrigin='150px 95px';kp.style.transform=`translate(${k}px,0) rotate(${k>0?20:-20}deg)`;if(g)svg.classList.add('shake');
     const f=document.createElement('div');f.className='flash';f.textContent=g?'GOL!':'PROMAŠAJ';svg.parentElement.append(f)}
   setTimeout(()=>{busy=0;m.shots.push({t:t.id,g});m.pos=m.shots.length;if(g)t.b+=2;m.rev=false;if(cur()?.tip==='penal')redraw();teams();save()},2200)},
 undo:()=>{if(busy)return;const m=M();const s=m.shots?.pop();if(s){const t=team(s.t);if(s.g&&t)t.b-=2}m.pos=m.shots?.length||0;redraw();teams()},
 pnow:()=>{const m=M();m.pos=m.shots.length;redraw()},
 addTeam:()=>{const i=S.teams.length;S.teams.push({id:'t'+Date.now(),ime:'Tim '+(i+1),b:0,c:BOJE_TIMOVA[i%BOJE_TIMOVA.length]});teams();redraw()},
 delTeam:b=>{if(S.teams.length<2)return;S.teams=S.teams.filter(t=>t.id!==b.dataset.id);teams();redraw()},
 plus:b=>{const t=team(b.dataset.id);t.b+= +b.dataset.v;teams();if(S.r==='res'||cur()?.tip==='penal')redraw();save()},
 askReset:()=>{$('dlg').hidden=false;$('dlg').querySelector('.main').focus()},
 closeDlg:()=>{$('dlg').hidden=true},
 resetSoft:()=>{for(const k in TM)clearInterval(TM[k].iv);for(const k in TM)delete TM[k];S.marks={};S.teams.forEach(t=>t.b=0);$('dlg').hidden=true;teams();redraw()},
 resetAll:()=>{for(const k in TM)clearInterval(TM[k].iv);for(const k in TM)delete TM[k];const b=blank();S.marks={};S.teams=b.teams;$('dlg').hidden=true;teams();redraw()},
 resetScores:()=>{S.teams.forEach(t=>t.b=0);teams();save()}
};
function teams(){const lead=Math.max(...S.teams.map(t=>t.b));$('teams').innerHTML=S.teams.map(t=>`<div class="trow" style="--tc:${t.c}"><input type="color" id="tc-${t.id}" value="${t.c}" data-tc="${t.id}" aria-label="Boja tima"><input id="tn-${t.id}" value="${esc(t.ime)}" data-tn="${t.id}" aria-label="Ime tima"><b style="${t.b===lead&&lead>0?'color:#16a35a':''}">${t.b}</b><button data-act="plus" data-id="${t.id}" data-v="1">+1</button><button data-act="plus" data-id="${t.id}" data-v="-1">−1</button><button data-act="delTeam" data-id="${t.id}" aria-label="Ukloni tim">✕</button></div>`).join('')}

document.addEventListener('click',e=>{const b=e.target.closest('[data-act]');if(!b||b.disabled)return;const f=A[b.dataset.act];if(f)f(b,e)});
document.addEventListener('input',e=>{const t=e.target;if(t.dataset.tc){const tt=team(t.dataset.tc);if(tt){tt.c=t.value;save()}return}if(t.dataset.tn){team(t.dataset.tn).ime=t.value;save()}if(t.dataset.g){M().g[t.dataset.g]=t.value;save()}});
document.addEventListener('change',e=>{if(e.target.dataset.tn||e.target.dataset.tc)redraw()});
document.addEventListener('keydown',e=>{if(e.target.matches('input')||e.ctrlKey||e.metaKey||e.altKey)return;const k=e.key.toLowerCase(),q=cur();
 if(!$('dlg').hidden){if(k==='escape')A.closeDlg();return}
 const map={arrowright:next,pagedown:next,arrowleft:prev,pageup:prev,escape:()=>$('board').classList.contains('open')?A.board():A.home(),t:A.board,f:A.full,' ':A.reveal};
 if(q?.tip==='penal'){map.g=()=>A.shot({dataset:{g:'1'}});map.m=()=>A.shot({dataset:{g:'0'}});map.u=A.undo}
 if(q?.tip==='godina'){map.arrowup=()=>A.ystep({dataset:{d:-1}});map.arrowdown=()=>A.ystep({dataset:{d:1}})}
 if(q?.tip==='top10'&&/^[0-9]$/.test(k)){e.preventDefault();return A.slot({dataset:{i:k==='0'?9:+k-1}})}
 if(map[k]){e.preventDefault();map[k]()}});
let tx=null,ty=0;stage.addEventListener('touchstart',e=>{const t=e.touches[0];tx=e.target.closest('svg.map,input,.top,.grid,.pts,.wheel')?null:t.clientX;ty=t.clientY},{passive:true});
stage.addEventListener('touchend',e=>{if(tx===null)return;const t=e.changedTouches[0],dx=t.clientX-tx,dy=t.clientY-ty;tx=null;if(Math.abs(dx)>70&&Math.abs(dy)<50)dx<0?next():prev()},{passive:true});
stage.addEventListener('dragover',e=>{if(e.target.closest('.frame'))e.preventDefault()});
stage.addEventListener('drop',e=>{const f=e.target.closest('.frame');const file=e.dataTransfer.files[0];if(f&&file&&file.type.startsWith('image/')){e.preventDefault();setImg(f.dataset.img,file)}});

function start(d){load(d);if(S.r!=='res'&&(S.r>=R.length||(S.r>=0&&S.s>=R[S.r].slajdovi.length))){S.r=-1;S.s=-1}teams();paint();show(1,false)}
window.claude?.hot?.ready?window.claude.hot.ready(d=>start(d&&d.teams?d:null)):start(null);
}
