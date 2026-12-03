// Minden dokumentumfajtát több magértékkel legyárt, és hibás szöveget keres.
const fs = require('fs'), vm = require('vm'), path = require('path');
const ctx = { module: undefined }; vm.createContext(ctx);
for (const f of ['targyak.js', 'generator.js']) vm.runInContext(fs.readFileSync(path.join(__dirname, '../web', f), 'utf8'), ctx);
const { gyart, OSSZES } = ctx;
let hiba = 0; const cimek = new Set();
for (let t = 0; t < OSSZES; t++) for (const m of [1, 4242, 999999]) {
  const d = gyart(t, m); cimek.add(d.cim);
  if (/\bundefined\b|\bNaN\b|\[object|\bnull\b/.test(d.html + d.leiras + d.cim + d.teendok.join(" "))) { hiba++; console.log('HIBA', t, m, d.cim); }
  if (gyart(t, m).html !== d.html) { hiba++; console.log('NEM ISMÉTELHETŐ', t, m); }
}
console.log('dokumentumfajta:', OSSZES, '· különböző cím:', cimek.size, '· hiba:', hiba);
if (hiba || cimek.size < 500) process.exit(1);
