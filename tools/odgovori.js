// Generates one Markdown answer sheet per round from a night's pitanja.js.
// Usage: node tools/odgovori.js 1   ->  writes nights/1/answers/*.md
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

const slug = s => s.normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/đ/g, 'dj').replace(/Đ/g, 'Dj')
  .toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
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
  penal: q => q.pitanja.map((p, i) => `**${i + 1}.** ${p.odg}`).join('\n\n'),
};

const out = path.join(dir, 'answers');
fs.mkdirSync(out, { recursive: true });
for (const f of fs.readdirSync(out)) if (f.endsWith('.md')) fs.unlinkSync(path.join(out, f));

KVIZ.runde.forEach((r, i) => {
  let n = 0;
  const lines = r.slajdovi.filter(q => fmt[q.tip]).map(q => fmt[q.tip](q, ++n));
  if (!lines.length) return;
  const file = `${String(i + 1).padStart(2, '0')}-${slug(r.naziv)}.md`;
  fs.writeFileSync(path.join(out, file), `# ${i + 1}. ${r.naziv}\n\n${lines.join('\n\n')}\n`);
  console.log('wrote', path.join('nights', night, 'answers', file));
});
