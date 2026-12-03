/* Értelmetlen Dokumentum Generátor – Ötletbörze katonáknak.
 * A „börze” napi 8 kitalált katona felesleges ötletét adja (a dátum a mag),
 * a felhasználó saját ötletei a telefonon maradnak (localStorage), megoszthatók. */
'use strict';

var B_GYAK = ['óránként', 'naponta háromszor', 'minden szolgálatváltáskor', 'hetente, napi bontásban', 'minden kávészünet előtt és után', 'minden páros napon', 'holdtöltekor'];
var B_SABLON = [
  function (R, s) { return 'Vezessünk ' + R.pick(B_GYAK) + ' nyilvántartást arról, hogy ' + az(s.n) + ' ' + R.pick(s.ev) + '.'; },
  function (R, s) { return Az(s.n) + ' kapjon saját „' + R.pick(FAJTAK).t + '” nyomtatványt, ' + R.pick(['5 példányban', 'kockás füzettel együtt', 'aláírásmintával', 'fényképes igazolvánnyal']) + '.'; },
  function (R, s) { return Az(s.n) + ' mellé álljon egy őr, aki ' + R.pick(B_GYAK) + ' jelent – az őr mellé pedig egy második őr, aki az első őrt őrzi.'; },
  function (R, s) { return 'Minden reggel tartsunk eligazítást ' + az(s.n) + ' aktuális állapotáról, ' + R.int(20, 45) + ' perc, jelenléti ívvel.'; },
  function (R, s) { return 'Legyen ' + az(s.n) + ' „' + R.pick(s.m)[0].toLowerCase() + '” értékéből havi grafikon, kinyomtatva, a faliújságra kitűzve.'; },
  function (R, s) { return 'Rendszeresítsünk ' + az(s.n) + ' kezeléséhez vizsgát: elmélet, gyakorlat, és egy záró esszé „Mit jelent nekem ' + az(s.n) + '?” címmel.'; },
  function (R, s) { return Az(s.n) + ' helyét jelöljük fel krétával a padlón, és ha elmozdul, a krétajelet is selejtezzük.'; },
  function (R, s) { return 'Készítsünk ' + az(s.n) + ' számára évfordulós emléklapot, ' + R.pick(['pecséttel', 'két aláírással', 'díszes kerettel', 'a parancsnok kézjegyével']) + '.'; },
  function (R) { return 'A kockás füzet kockáit színkódoljuk: zöld = rendben, sárga = figyelni, piros = újabb kockás füzet kell.'; },
  function (R) { return 'Minden táblázat aljára kerüljön egy sor: „A táblázatot elolvastam.” – ' + R.int(3, 6) + ' aláírással.'; },
  function (R) { return 'Vezessünk be „nyomtatványmentes napot”, amelyről nyomtatványon kell előre bejelenteni a részvételt.'; },
  function (R, s) { return Az(s.n) + ' adatait a menetlevél hátoldalára is írjuk fel, arra az esetre, ha az előoldal elveszne.'; }
];
var B_REAKC = ['Ödön hadnagy: „Ez kiváló, holnaptól kötelező.”', 'Ödön hadnagy: „Három példányban kérem.”', 'Ödön hadnagy: „Miért nem gondoltam erre én?”',
  'Elbírálás alatt (várható idő: 75 év)', 'Továbbítva a Felesleges Iratok Ezredéhez', 'Kiegészítésre visszaküldve: hiányzik a 4. aláírás', 'Rendszeresítve – a végrehajtás nem ellenőrizhető'];

function napiBorze(d) {
  var mag = d.getFullYear() * 10000 + (d.getMonth() + 1) * 100 + d.getDate();
  var R = rng(mag * 104729 + 3);
  var out = [];
  var sab = R.some(B_SABLON.map(function (_, i) { return i; }), 8);
  sab.forEach(function (i, n) {
    var s = R.pick(TARGYAK);
    out.push({ id: mag + '-' + n, ki: R.pick(NEVEK) + ' ' + R.pick(RF), beo: R.pick(BEOSZT), txt: B_SABLON[i](R, s), pont: R.int(3, 240), reak: R.pick(B_REAKC) });
  });
  return out.sort(function (a, b) { return b.pont - a.pont; });
}

if (typeof module !== 'undefined') module.exports = { napiBorze: napiBorze };
