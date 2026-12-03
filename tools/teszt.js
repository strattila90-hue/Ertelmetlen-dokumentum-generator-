// Minden dokumentumfajtát több magértékkel legyárt, és hibás szöveget keres.
const fs = require('fs'), vm = require('vm'), path = require('path');
const ctx = { module: undefined }; vm.createContext(ctx);
for (const f of ['targyak.js', 'generator.js', 'hirek.js', 'borze.js']) vm.runInContext(fs.readFileSync(path.join(__dirname, '../web', f), 'utf8'), ctx);
const { gyart, OSSZES, napiHirek, napiBorze } = ctx;
let hiba = 0; const cimek = new Set();
for (let t = 0; t < OSSZES; t++) for (const m of [1, 4242, 999999]) {
  const d = gyart(t, m); cimek.add(d.cim);
  if (/\bundefined\b|\bNaN\b|\[object|\bnull\b/.test(d.html + d.leiras + d.cim + d.teendok.join(" "))) { hiba++; console.log('HIBA', t, m, d.cim); }
  if (gyart(t, m).html !== d.html) { hiba++; console.log('NEM ISMÉTELHETŐ', t, m); }
}
const ROSSZ = /\bundefined\b|\bNaN\b|\[object|\bnull\b/; let hirdb = 0;
for (let n = 0; n < 400; n++) {
  const d = new Date(2026, 0, 1 + n, 12);
  const h = napiHirek(d), b = napiBorze(d); hirdb += h.length;
  if (h.length !== 8 || b.length !== 8) { hiba++; console.log('DARABSZÁM', d); }
  for (const x of h) if (ROSSZ.test(x.cim + x.lead)) { hiba++; console.log('HÍR HIBA', x.cim); }
  for (const x of b) if (ROSSZ.test(x.txt + x.ki)) { hiba++; console.log('BÖRZE HIBA', x.txt); }
}
console.log('hírek 400 napra:', hirdb);
console.log('dokumentumfajta:', OSSZES, '· különböző cím:', cimek.size, '· hiba:', hiba);
if (hiba || cimek.size < 500) process.exit(1);
