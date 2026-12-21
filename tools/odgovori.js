// Generates one Markdown answer sheet with all rounds from a night's pitanja.js.
// Usage: node tools/odgovori.js 1   ->  writes nights/1/answers/odgovori.md
const fs = require('fs');
const path = require('path');
const vm = require('vm');

const night = process.argv[2];
if (!night) { console.error('Usage: node tools/odgovori.js <night number>'); process.exit(1); }

const dir = path.join(__dirname, '..', 'nights', night);
const ctx = {};
vm.createContext(ctx);
vm.runInContext(fs.readFileSync(path.join(dir, 'pitanja.js'), 'utf8') + ';this.KVIZ=KVIZ;', ctx);
const { KVIZ } = ctx;

const km = n => n.toFixed(2).replace('.', ',') + ' KM';

// One answer block per slide type. n = question number within the round.
const fmt = {
  abcd: (q, n) => `**${n}.** ${'ABCD'[q.t]}: ${q.o[q.t]}`,
  grid: (q, n) => `**${n}.** ${q.tacni.join(', ')}`,
  mapa: (q, n) => `**${n}.** ${q.grad}, ${q.drzava}`,
  procjena: (q, n) => `**${n}.** ${q.odg}`,
  top10: (q, n) => `**${n}.**\n\n${q.stavke.map((s, i) => `${i + 1}. ${s}`).join('\n')}`,
  slika: (q, n) => `**${n}.** ${q.odg}`,
  cijena: (q, n) => `**${n}.** ${q.naziv}: **${km(q.cijena)}**`,
  pointless: (q, n) => `**${n}.**\n\n${q.odgovori.map(([x, s], i) => `${i + 1}. ${x} · **${s === 0 ? 'POINTLESS' : s}**`).join('\n')}`,
  emoji: (q, n) => `**${n}.** ${q.e} ${q.odg}`,
  godina: (q, n) => `**${n}.** ${q.god}`,
  pjesma: (q, n) => `**${n}.** ${q.izvodjac}: ${q.naslov}`,
  penal: q => q.pitanja.map((p, i) => `**${i + 1}.** ${p.odg}`).join('\n\n'),
};

const out = path.join(dir, 'answers');
fs.mkdirSync(out, { recursive: true });
for (const f of fs.readdirSync(out)) if (f.endsWith('.md')) fs.unlinkSync(path.join(out, f));

// GitHub heading anchor: lowercase, drop punctuation, spaces -> hyphens.
const anchor = h => h.toLowerCase().replace(/[^\p{L}\p{N} -]/gu, '').replace(/ /g, '-');

const sections = [], toc = [];
KVIZ.runde.forEach((r, i) => {
  let n = 0;
  const lines = r.slajdovi.filter(q => fmt[q.tip]).map(q => fmt[q.tip](q, ++n));
  if (!lines.length) return;
  const h = `${i + 1}. ${r.naziv}`;
  toc.push(`- [${h}](#${anchor(h)})`);
  sections.push(`## ${h}\n\n${lines.join('\n\n')}`);
});

const file = path.join(out, 'odgovori.md');
const title = `# ${KVIZ.naziv || 'Game Night'}: odgovori`;
fs.writeFileSync(file, `${title}\n\n${toc.join('\n')}\n\n${sections.join('\n\n---\n\n')}\n`);
console.log('wrote', path.relative(path.join(__dirname, '..'), file));
