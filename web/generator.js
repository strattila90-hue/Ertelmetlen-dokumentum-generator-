/* Értelmetlen Dokumentum Generátor – a gyártósor.
 * Egy dokumentum = (dokumentumfajta × tárgy) VAGY egy különleges egyedi dokumentum,
 * a tartalmat a magértékből (iktatószám) álló véletlen adja – ugyanaz az iktatószám
 * mindig ugyanazt a papírt adja vissza. */
'use strict';

/* ---------- Véletlen (mulberry32, magértékkel) ---------- */
function rng(seed) {
  var a = seed >>> 0;
  function r() {
    a = (a + 0x6d2b79f5) >>> 0;
    var t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  }
  var R = {
    f: r,
    int: function (a, b) { return a + Math.floor(r() * (b - a + 1)); },
    pick: function (l) { return l[Math.floor(r() * l.length)]; },
    chance: function (p) { return r() < p; },
    some: function (l, n) {
      var c = l.slice(), o = [];
      while (c.length && o.length < n) o.push(c.splice(Math.floor(r() * c.length), 1)[0]);
      return o;
    },
    num: function (a, b) {
      if (a === b) return a;
      var dec = (String(a).indexOf('.') >= 0 || String(b).indexOf('.') >= 0) ? 1 : 0;
      var v = a + r() * (b - a);
      return dec ? Math.round(v * 10) / 10 : Math.round(v);
    }
  };
  return R;
}

/* ---------- Segédek ---------- */
var HO = ['január', 'február', 'március', 'április', 'május', 'június', 'július', 'augusztus', 'szeptember', 'október', 'november', 'december'];
function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
function nz(v) { return String(v).replace('.', ','); }
function az(w) { return (/^[aáeéiíoóöőuúüű]/i.test(w) ? 'az ' : 'a ') + w; }
function Az(w) { var s = az(w); return s.charAt(0).toUpperCase() + s.slice(1); }
function cap(s) { return s.charAt(0).toUpperCase() + s.slice(1); }
function pad(n, l) { n = String(n); while (n.length < l) n = '0' + n; return n; }
function dstr(d) { return d.getFullYear() + '. ' + pad(d.getMonth() + 1, 2) + '. ' + pad(d.getDate(), 2) + '.'; }
function dlong(d) { return d.getFullYear() + '. ' + HO[d.getMonth()] + ' ' + d.getDate() + '.'; }
function addDays(d, n) { var x = new Date(d.getTime()); x.setDate(x.getDate() + n); return x; }
function tbl(cols, rows, cls) {
  var h = '<table class="t ' + (cls || '') + '"><thead><tr>' + cols.map(function (c) { return '<th>' + c + '</th>'; }).join('') + '</tr></thead><tbody>';
  rows.forEach(function (r) { h += '<tr>' + r.map(function (c) { return '<td>' + c + '</td>'; }).join('') + '</tr>'; });
  return h + '</tbody></table>';
}
function kv(list) {
  return '<dl class="kv">' + list.map(function (p) { return '<dt>' + p[0] + '</dt><dd>' + p[1] + '</dd>'; }).join('') + '</dl>';
}
function chk(list, R) {
  return '<ul class="chk">' + list.map(function (c) {
    var st = R.pick(['x', 'x', 'x', 'o', '?']);
    return '<li><span class="box ' + st + '">' + (st === 'x' ? '✗' : st === '?' ? '?' : '') + '</span>' + c + '</li>';
  }).join('') + '</ul>';
}
function sec(t) { return '<h3 class="sec">' + t + '</h3>'; }
function p(t) { return '<p>' + t + '</p>'; }
function hand(t) { return '<span class="hand">' + t + '</span>'; }

/* ---------- Szereplők és szervezet (mind kitalált) ---------- */
var HADNAGY = 'Papírfalvi Ödön mk. hdgy.';
var NEVEK = ['Bélyegző Béla', 'Iktató Irén', 'Pecsét Pál', 'Táblázat Tamás', 'Rubrika Rozália', 'Aláíró Ákos', 'Másolat Márton',
  'Gemkapocs Gizella', 'Lefűző Lajos', 'Kitöltő Kornél', 'Határidő Hajnalka', 'Mellékletes Mihály', 'Sorszám Sára', 'Fejléc Ferenc',
  'Lábjegyzet Lenke', 'Példány Péter', 'Ellenőrző Elemér', 'Záradék Zoltán', 'Dosszié Dóra', 'Hitelesítő Hugó', 'Nyomtatvány Noémi',
  'Rovat Rudolf', 'Akta Aladár', 'Szignó Szilvia', 'Pótlap Piroska', 'Átvevő Ábel', 'Kimutatás Kálmán', 'Ügyirat Üllő'];
var RF = ['honv.', 'őrv.', 'tiz.', 'szkv.', 'őrm.', 'tőrm.', 'ftőrm.', 'zls.', 'tzls.', 'fhdgy.', 'hdgy.', 'szds.', 'őrgy.'];
var BEOSZT = ['iktató', 'nyilvántartó', 'szolgálatvezető', 'raktárkezelő', 'gépkezelő', 'ügyeletes', 'adminisztrátor',
  'dokumentációs referens', 'kockásfüzet-felelős', 'páramentesítési tiszt', 'nyomtatványgazda', 'pecsétőr'];
var SZERV = ['Magyar Honvédség 404. Adminisztratív Támogató Zászlóalj', 'MH Telephelyi Dokumentációs és Nyilvántartó Szolgálat',
  'MH 1. Páramentesítési és Táblázatkezelő Század', 'MH Kockásfüzet-vezetési Központ', 'MH Felesleges Iratok Ezrede',
  'MH Fiktív Logisztikai Alosztály, Nyomtatványcsoport', 'MH Iktatási és Visszaiktatási Parancsnokság'];
var MINO = ['NEM MINŐSÍTETT', 'NEM MINŐSÍTETT – DE NAGYON FONTOS', 'NEM MINŐSÍTETT, BELSŐ (ÉS KÜLSŐ) HASZNÁLATRA',
  'NEM MINŐSÍTETT – „CSAK AKINEK NINCS JOBB DOLGA”', 'NEM MINŐSÍTETT – OLVASÁSA NEM KÖTELEZŐ (KITÖLTÉSE IGEN)'];
var PECSET = ['IKTATVA', 'ELLENŐRIZVE (?)', 'SÜRGŐS (NEM)', 'JÓVÁHAGYVA', 'MÁSOLAT', 'ELVESZETT – MEGKERÜLT', 'TUDOMÁSUL VÉVE',
  'VISSZAKÜLDVE KIEGÉSZÍTÉSRE', 'HATÁRIDŐN TÚL', 'ELSŐ PÉLDÁNY (A 9-BŐL)', 'KITÖLTÉSRE VÁR', 'NEM ÉRTELMEZHETŐ', 'IRATTÁRBA (ÖRÖKRE)'];
var ALAIRO = ['Készítette', 'Ellenőrizte', 'Látta', 'Ellenjegyezte', 'Jóváhagyta', 'Az ellenjegyzést ellenjegyezte',
  'Tudomásul vette', 'Tudomásul vette, hogy tudomásul vette', 'Átvette', 'Az átvételt átvette', 'Iktatta', 'Szemrevételezte'];

function ember(R) { return R.pick(NEVEK) + ' ' + R.pick(RF); }

/* ---------- A „rövid leírás” elemei ---------- */
var EREDET = [
  function (s, R) { return 'Papírfalvi Ödön mérnök hadnagy egy reggel észrevette, hogy ' + az(s.n) + ' ' + R.pick(s.ev) + ', és erről semmilyen írásos nyom nem maradt. Azóta marad.'; },
  function (s) { return 'A dokumentumot Ödön hadnagy egy hétvégi továbbképzés után rendszeresítette, ahol hallotta a „nyomonkövethetőség” szót, és ' + az(s.n) + ' volt az első, ami eszébe jutott.'; },
  function (s) { return 'Egy ellenőrzés során kiderült, hogy ' + az(s.n) + ' létezését semmilyen papír nem igazolja. Ödön hadnagy azóta háromféleképpen igazolja.'; },
  function (s, R) { return 'Miután ' + az(s.n) + ' ' + R.pick(s.ev) + ', Ödön hadnagy kijelentette: „Ilyen nem fordulhat elő dokumentálatlanul.” Elő is fordul azóta is, de dokumentáltan.'; },
  function (s) { return 'Ödön hadnagy szerint ' + az(s.n) + ' „kritikus infrastruktúra”. Senki sem merte megkérdezni, miért.'; },
  function (s) { return 'Ödön hadnagy egy kockás füzetbe kézzel megrajzolta ezt a táblázatot, majd utasított, hogy a füzetet Excelbe gépeljék be, az Excelt nyomtassák ki, és a kinyomtatott lapot lefűzzék a kockás füzet mellé.'; },
  function (s, R) { return 'Az előírás onnan ered, hogy ' + R.int(2017, 2025) + '-ben ' + az(s.n) + ' ' + R.pick(s.ev) + '. Kár nem keletkezett, de a dokumentációs hiány „pótolhatatlan” volt.'; },
  function (s) { return 'Ödön hadnagy úgy véli, ha valami nincs leírva, az meg sem történt. Ezért ' + az(s.n) + ' minden napját leírjuk – így biztosan megtörtént.'; },
  function (s) { return 'A nyomtatvány a „Minden tárgynak legyen papírja” kezdeményezés része, amelyet Ödön hadnagy indított el, és amelynek szintén van papírja.'; },
  function (s) { return 'A dokumentum bevezetését egy 34 oldalas előterjesztés indokolta, amelynek legfontosabb mondata: „' + cap(s.n) + ' is ember.”'; }
];
var GYAKORISAG = ['naponta kétszer (egyszer reggel, egyszer pedig azért, hogy legyen második)', 'óránként, éjszaka is', 'minden szolgálatváltáskor, és ha nincs szolgálatváltás, akkor is',
  'hetente, de visszamenőleg naponta', 'minden alkalommal, amikor valaki ránéz (a ránézést is rögzíteni kell)', 'negyedévente, napi bontásban',
  'esetenként, vagyis mindig', 'minden hónap első és utolsó munkanapján, valamint a kettő között'];
var PELD = ['3 példányban (a 3. példány a 2. példány másolata)', '5 példányban, amelyből 4-et azonnal irattárba kell helyezni', 'egy példányban, majd azt lefénymásolva 6 példányban',
  'kézzel, kék tollal, nyomtatott nagybetűkkel, majd géppel újra', 'két példányban – az egyik a kockás füzetbe ragasztandó', 'elektronikusan, majd kinyomtatva, aláírva és beszkennelve, majd kinyomtatva'];
var ZARO = ['Eddig senki sem olvasta el.', 'A kitöltött lapokat évente egyszer egy bizottság megszámolja.', 'A lapok tárolására külön szekrényt rendszeresítettek (a szekrénynek is van nyilvántartása).',
  'A dokumentum hiánya fegyelmi vétség; a tartalma senkit nem érdekel.', 'Ödön hadnagy szerint ez „csak 5 perc”. Mérve: 47 perc.', 'A papír szerint a helyzet stabil. A valóságot nem vizsgálták.',
  'Bevezetése óta a hatékonyság nem változott. Ezt egy újabb táblázat igazolja.', 'Ha a rovat nem értelmezhető, „nem értelmezhető” beírandó – ez a leggyakoribb bejegyzés.'];


/* ---------- Az idióta teendők (az ötletkártyára) ---------- */
var TEENDO = [
  function (s) { return Az(s.n) + ' állapotát minden reggel fényképezni kell, a fényképet ki kell nyomtatni, a nyomatot pedig le kell fényképezni.'; },
  function (s) { return Az(s.n) + ' nevében heti jelentést kell írni, első személyben („Jelentem, megvagyok.”).'; },
  function (s) { return 'Ha ' + az(s.n) + ' nem változott, ezt külön rovatban kell rögzíteni: „nem változott (ellenőrizve)”.'; },
  function (s) { return Az(s.n) + ' mellé névtáblát kell kihelyezni, a névtáblát pedig fel kell venni a leltárba.'; },
  function (s) { return 'Szolgálatváltáskor ' + az(s.n) + ' szóban is átadandó: „Átadom ' + az(s.n) + ' tárgyat, rendkívüli esemény nem volt.”'; },
  function (s) { return Az(s.n) + ' körül 1 m-es biztonsági zónát kell felfesteni, a zóna megsértését jelenteni.'; },
  function (s) { return 'Évente egyszer ünnepélyes állományba vétel ' + az(s.n) + ' részére, jegyzőkönyvvel és pogácsával.'; },
  function (s) { return Az(s.n) + ' kódját (' + s.k + ') minden érintett papíron fel kell tüntetni – a nem érintetteken is, a biztonság kedvéért.'; },
  function (s) { return 'Ha valaki ' + az(s.n) + ' közelében tüsszent, az eseményt környezeti hatásként rögzíteni kell.'; },
  function (s) { return Az(s.n) + ' elhelyezését havonta 5 cm-rel módosítani kell, majd az új helyet helyszínrajzon átvezetni.'; },
  function (s) { return 'Negyedévente ki kell tölteni ' + az(s.n) + ' elégedettségi kérdőívét (a válaszokat a kitöltő tippeli).'; },
  function (s) { return Az(s.n) + ' nyilvántartását kockás füzetben ÉS Excelben is vezetni kell, és a kettőt minden pénteken egyeztetni.'; },
  function (s) { return 'Ha ' + az(s.n) + ' ' + s.ev[0] + ', a Hibabejelentő lap mellé Kockázatértékelés és Intézkedési terv is kell.'; },
  function (s) { return 'Minden tartozékot (' + s.p.join(', ') + ') külön leltári számmal kell ellátni, matricával.'; }
];

/* ---------- Dokumentumfajták ----------
 * t: cím (a tárgy neve után), d: rövid leírás a fajtáról, r: rajzoló(ctx) */
var FAJTAK = [
  { t: 'Üzemóra-nyilvántartó lap', d: 'Az üzemórát akkor is vezetni kell, ha a tárgynak nincs motorja, mert „a szabályzat nem tesz különbséget”.', r: function (c) {
    var R = c.R, s = c.s, rows = [], o = R.int(0, 400);
    for (var i = 0; i < 7; i++) {
      var d = R.chance(0.3) ? 0 : R.int(0, 9);
      rows.push([dstr(addDays(c.d, i - 6)), o, o + d, d ? d + ' óra' : hand('nem üzemelt'), R.pick(['rendben', 'rendben', 'nem értelmezhető', 'nincs eltérés az eltéréstől', 'lásd: kockás füzet']), hand(R.pick(NEVEK).split(' ')[0])]);
      o += d;
    }
    return kv([['Megnevezés', s.n], ['Leltári szám', s.k + '-' + R.int(1000, 9999)], ['Telepítési hely', s.loc], ['Motor', R.pick(['nincs', 'nincs (de lehetne)', 'nem ismert', 'a szabályzat szerint van'])]]) +
      tbl(['Dátum', 'Kezdő óraállás', 'Záró óraállás', 'Üzemidő', 'Megjegyzés', 'Aláírás'], rows) +
      p('Összesített üzemidő: <b>' + o + ' üó</b>. A számítás helyességét egy második személy fejben ellenőrizte.');
  } },
  { t: 'Menetlevél', d: 'A tárgy helyváltoztatás nélkül is menetlevéllel közlekedik. A menetlevél kiadása és visszavétele együtt kb. 25 perc, a megtett út 0 m.', r: function (c) {
    var R = c.R, s = c.s, km = R.int(0, 99999);
    return kv([['ML-szám', 'ML/' + s.k + '/' + R.int(100, 999) + '/' + c.d.getFullYear()], ['Jármű (tárgy)', s.n], ['Rendszám', R.pick(['nincs', 'HM ' + R.int(10, 99) + '-' + R.int(10, 99) + ' (kölcsön a pótkeréktől)', 'kézzel írt cetli: „' + s.k + '”'])],
      ['Gépkezelő', ember(R)], ['Feladat', R.pick(['helyben maradás', 'helyben maradás felügyelete', 'a sarokból a sarokba (vissza)', 'állás, kiemelt fontossággal', 'szemrevételezési célú jelenlét'])],
      ['Útvonal', s.loc + ' → ' + s.loc], ['Indulás', R.int(6, 9) + ':' + pad(R.int(0, 59), 2)], ['Érkezés', R.int(6, 9) + ':' + pad(R.int(0, 59), 2) + ' (ugyanoda)']]) +
      tbl(['', 'Km-óra', 'Üzemóra', 'Üzemanyag'], [['Induláskor', km, R.int(0, 900), R.pick(['nem értelmezhető', '0 l', '1 bögre kávé'])], ['Érkezéskor', km, R.int(0, 900), R.pick(['nem értelmezhető', '0 l', '½ bögre kávé'])], ['Különbség', '0 km', R.pick(['0', '0 (kerekítve)', '-1 (?)']), '–']]) +
      p('Megtett út: <b>0 m</b> (azaz nulla méter, betűvel: nulla). Tankolás: nem történt, de a tankolási rovat kitöltése kötelező.') +
      p('A menetlevelet a gépkezelő a menetlevél-tartó mappában köteles tartani, a mappát pedig a tárgy mellett.');
  } },
  { t: 'Napi ellenőrző lap', d: 'A szemrevételezés célja annak megállapítása, hogy a tárgy ugyanott van, ahol tegnap. Eddig mindig ott volt.', r: function (c) {
    var R = c.R, s = c.s;
    var alt = ['Megvan-e?', 'Ugyanott van-e, ahol tegnap?', 'Nem lett-e más színű az éjjel?', 'Nem lett-e kisebb?', 'Nem lett-e nagyobb?', 'Rendelkezik-e érvényes papírral?',
      'A papírja rendelkezik-e érvényes papírral?', 'Szabályosan áll-e (vagy fekszik)?', 'Nem érzi-e magát elhanyagolva?', 'Nem hiányzik-e belőle valami, amiről nem tudunk?'];
    return kv([['Ellenőrzött tárgy', s.n], ['Hely', s.loc], ['Ellenőrzés kezdete', R.int(6, 8) + ':' + pad(R.int(0, 59), 2)], ['Ellenőrzés vége', R.int(9, 11) + ':' + pad(R.int(0, 59), 2) + ' (2 kávészünettel)']]) +
      sec('Általános ellenőrzési pontok') + chk(R.some(alt, 6), R) + sec('Tárgyspecifikus ellenőrzési pontok') + chk(s.c, R) +
      p('Jelmagyarázat: ✗ = ellenőrizve · üres = nem ellenőrizve · ? = ellenőrizve, de nem tudni, mire jutottunk.');
  } },
  { t: 'Hibabejelentő lap', d: 'Hibának minősül minden olyan esemény, amelyről nem készült papír. A papír elkészülte után a hiba megszűnik (papíron).', r: function (c) {
    var R = c.R, s = c.s, ev = R.pick(s.ev);
    return kv([['Hibakód', 'H-' + s.k + '-' + R.int(100, 999)], ['Tárgy', s.n], ['A hiba leírása', cap(az(s.n)) + ' ' + ev + '.'], ['Észlelés módja', R.pick(['szemrevételezés', 'hallás után', 'valaki mondta', 'megérzés', 'a hiba maga jelentkezett'])],
      ['Súlyosság', R.pick(['üzemképes (de dokumentálandó)', 'mozoghat (bár nem mozog)', 'üzemképtelen (érzelmileg)', 'kritikus – papírhiány miatt'])], ['Következmény', R.pick(['nincs', 'nincs, de lehetett volna', 'egy újabb nyomtatvány', 'értekezlet'])]]) +
      sec('Javasolt intézkedés') + p(R.pick(['A hiba további megfigyelése, napi jelentéssel.', 'Külön nyilvántartó lap rendszeresítése a hibára.', 'A hiba okának feltárására munkacsoport alakítása (4 fő + jegyzőkönyvvezető).', 'A tárgy fokozott dokumentálása – óránként.'])) +
      sec('A javítás igazolása') + tbl(['Lépés', 'Felelős', 'Határidő', 'Állapot'], [['Hiba rögzítése', ember(R), 'azonnal', 'kész (ez a lap)'], ['A rögzítés rögzítése', ember(R), '1 munkanap', 'folyamatban'], ['Javítás', 'nincs kijelölve', 'folyamatos', hand('?')]]);
  } },
  { t: 'TFR adatlap (F1–F4)', d: 'A tervszerű, folyamatos (és felesleges) karbantartás négy szintje. F2 csak F1 után, F3 csak F2 után, F4 csak akkor, ha mindenki elfelejtette, mi az F1.', r: function (c) {
    var R = c.R, s = c.s, rows = [];
    var tev = ['szemrevételezés', 'portalanítás (egy irányba)', 'a szemrevételezés szemrevételezése', 'csavarok számlálása (ha nincs csavar: rögzíteni, hogy nincs)',
      'simogatás, kesztyűben', 'a tárgy megkérdezése, hogy van', 'teljes szétszerelés gondolatban', 'leltári szám újrafestése (ugyanoda)', 'az előző F-szint papírjainak átolvasása'];
    ['F1', 'F2', 'F3', 'F4'].forEach(function (f, i) {
      rows.push([f, R.pick(tev), [13, 26, 52, 104][i] + ' hét', R.int(1, 4) * 15 + ' perc munka + ' + R.int(1, 3) + ' óra papír', R.chance(0.6) ? dstr(addDays(c.d, -R.int(1, 300))) : hand('előbb ' + (i ? 'F' + i : 'érkezés'))]);
    });
    return kv([['Tárgy', s.n], ['Érkezés', dstr(addDays(c.d, -R.int(400, 3000)))], ['Karbantartási felelős', ember(R)]]) + tbl(['Szint', 'Tevékenység', 'Ciklus', 'Normaidő', 'Utolsó elvégzés'], rows) +
      sec('Jóváhagyási lánc (7 aláírás)') + tbl(['#', 'Szerep', 'Aláírás'], [1, 2, 3, 4, 5, 6, 7].map(function (n) { return [n, R.pick(ALAIRO), ''] })) +
      p('Figyelem: ha az F3 előbb készül el, mint az F2, az F2-t visszamenőleg kell elvégezni, majd az F3-at újra.');
  } },
  { t: 'Munkautalvány (MU)', d: 'Munkautalvány nélkül a tárgyhoz nyúlni tilos. Munkautalvány kiállítását munkautalvány-igénylő lapon lehet kérni (a lap a 3. oldalon).', r: function (c) {
    var R = c.R, s = c.s, rows = [], tot = 0;
    var mk = [az(R.pick(s.p)) + ' szemrevételezése', 'a tárgy körbejárása (az óramutató járásával megegyezően)', 'a tárgy körbejárása (ellentétesen, ellenőrzésképp)',
      az(R.pick(s.p)) + ' megszámolása', 'állapotfelmérő fénykép (papíron, kinyomtatva)', 'mérés: ' + s.m[0][0].toLowerCase(), 'a munkautalvány kitöltése', 'a munkautalvány kitöltésének ellenőrzése'];
    R.some(mk, 5).forEach(function (m, i) { var n = R.int(1, 8) * 5; tot += n; rows.push([i + 1, m, n + ' perc', R.pick(['alváz', 'torony', 'papír', 'általános', 'lelki'])]); });
    return kv([['MU-szám', 'MU-' + c.d.getFullYear() + '/' + R.int(1000, 9999)], ['Tárgy', s.n + ' (' + s.k + ')'], ['Megrendelő', HADNAGY], ['Végrehajtó', ember(R)], ['Állapot', R.pick(['nyitott', 'folyamatban', 'alkatrészre vár (nincs alkatrész)', 'kész, de nincs aláírva'])]]) +
      tbl(['#', 'Munkafolyamat', 'Normaidő', 'Szakág'], rows) + p('Összes normaidő: <b>' + tot + ' perc</b>. Ebből tényleges munka: ' + R.int(0, 3) + ' perc. Felhasznált alkatrész: nincs. Felhasznált papír: ' + R.int(4, 30) + ' lap.');
  } },
  { t: 'Átadás-átvételi jegyzőkönyv', d: 'A tárgy átadása két ember között, egy méteren belül. A jegyzőkönyv szerint a tárgy az átadás közben nem mozdult, csak gazdát cserélt.', r: function (c) {
    var R = c.R, s = c.s;
    return p('Készült ' + dlong(c.d) + ', ' + s.loc + ' helyszínen, abból a célból, hogy ' + az(s.n) + ' felelőse megváltozzon, de minden más ugyanaz maradjon.') +
      kv([['Átadó', ember(R)], ['Átvevő', ember(R)], ['Tanú', ember(R)], ['A tanú tanúja', ember(R)]]) + sec('Állapot átadáskor') +
      tbl(['Adat', 'Átadáskor', 'Átvételkor', 'Eltérés'], s.m.map(function (m) { var v = R.num(m[2], m[3]); return [m[0], nz(v) + ' ' + m[1], nz(v) + ' ' + m[1], '0 (szerencsére)']; })) +
      sec('Tartozékok') + tbl(['Tartozék', 'Megvan', 'Állapot'], s.p.map(function (t) { return [t, R.pick(['igen', 'igen', 'részben', 'igen (keresés után)']), R.pick(['ép', 'használt', 'kissé megviselt', 'mint új (de nem az)'])]; })) +
      p('A felek kijelentik, hogy az átadás-átvétel során semmi nem történt, és ezt aláírásukkal igazolják.');
  } },
  { t: 'Havi statisztikai összesítő', d: 'A statisztika célja a trend kimutatása. A trend kimutatta, hogy nincs trend, ezért a következő hónapban a táblázatot két oszloppal bővítjük.', r: function (c) {
    var R = c.R, s = c.s, m = R.pick(s.m), rows = [], sum = 0, vals = [];
    for (var w = 1; w <= 4; w++) { var v = R.num(m[2], m[3]); vals.push(v); sum += v; }
    var mx = Math.max.apply(null, vals.map(Math.abs)) || 1;
    vals.forEach(function (v, i) { rows.push([i + 1 + '. hét', nz(v) + ' ' + m[1], '<span class="bar" style="--w:' + Math.round(Math.abs(v) / mx * 100) + '%"></span>', R.pick(['stagnáló', 'stabil', 'enyhén ingadozó', 'ingadozóan stabil', 'nem értelmezhető'])]); });
    var avg = Math.round(sum / 4 * 10) / 10;
    return kv([['Tárgy', s.n], ['Vizsgált mutató', m[0]], ['Időszak', c.d.getFullYear() + '. ' + HO[c.d.getMonth()]]]) + tbl(['Időszak', 'Érték', 'Grafikon', 'Trend'], rows, 'stat') +
      tbl(['Átlag', 'Medián (becsült)', 'Szórás', 'Előrejelzés'], [[nz(avg) + ' ' + m[1], nz(avg) + ' ' + m[1] + ' (kb.)', R.pick(['jelentős', 'elhanyagolható', 'nem számoltuk']), R.pick(['ugyanez', 'ugyanez, csak decemberben', 'emelkedő (vagy csökkenő)'])]]) +
      p('Következtetés: ' + az(s.n) + ' ' + R.pick(['a vizsgált időszakban létezett.', 'teljesítménye megfelel önmagának.', 'működése statisztikailag nem különbözik a nem működésétől.', 'további statisztikai vizsgálatot igényel.']));
  } },
  { t: 'Kockás füzet – napi bejegyzések', d: 'Az eredeti, kézzel vezetett változat. Ödön hadnagy szerint a kocka „rendet tart”. A füzet melletti asztalon áll egy második füzet is, amelybe azt kell beírni, hogy az elsőbe beírtunk.', r: function (c) {
    var R = c.R, s = c.s, h = '<div class="kocka">';
    for (var i = 0; i < 8; i++) {
      var d = addDays(c.d, i - 7), m = R.pick(s.m);
      var t = R.pick(['Nem történt semmi.', 'Nem történt semmi (ellenőrizve).', cap(az(s.n)) + ' ' + R.pick(s.ev) + '.', m[0] + ': ' + nz(R.num(m[2], m[3])) + ' ' + m[1] + '.', 'Ugyanaz, mint tegnap.', 'Lásd fent.', 'Szemrevételezve, rendben.', 'Ödön hadnagy megnézte. Elégedett (?)']);
      h += '<div class="kr"><span class="kd">' + (d.getMonth() + 1) + '.' + d.getDate() + '.</span><span class="kt">' + t + '</span><span class="ks">' + R.pick(NEVEK).split(' ')[1].charAt(0) + '.' + R.pick(NEVEK).charAt(0) + '.</span></div>';
    }
    return h + '</div>' + p('A füzet ' + R.int(2, 48) + '. oldala. Kitöltött kockák: ' + R.int(300, 900) + ' db. Üresen hagyott kocka: ' + R.int(1, 4) + ' db (indoklás a túloldalon).');
  } },
  { t: 'Kockázatértékelés', d: 'Minden kockázatot fel kell mérni, a felmérés kockázatát is. A legnagyobb azonosított kockázat a kockázatértékelés elmaradása.', r: function (c) {
    var R = c.R, s = c.s, rows = [];
    var vesz = [cap(az(s.n)) + ' ' + R.pick(s.ev), 'a tárgy elfelejtődik', 'a tárgy papírja elveszik', 'valaki megkérdezi, mi értelme ennek', 'a tárgy önálló cselekvése', 'papírvágás az űrlap kitöltésekor', 'a táblázat egy oszlopa üresen marad'];
    R.some(vesz, 4).forEach(function (v) { var a = R.int(1, 5), b = R.int(1, 5); rows.push([cap(v), a, b, '<b class="r' + (a * b > 12 ? 3 : a * b > 6 ? 2 : 1) + '">' + a * b + '</b>', R.pick(['újabb nyomtatvány', 'fokozott szemrevételezés', 'eligazítás', 'figyelmeztető tábla a tárgyra', 'kockás füzetbe jegyzés'])]); });
    return kv([['Értékelt tevékenység', az(s.n) + ' jelenléte'], ['Értékelő', HADNAGY], ['Módszer', '5×5-ös mátrix (a 6×6-os engedélyezése folyamatban)']]) +
      tbl(['Veszély', 'Valószínűség', 'Súlyosság', 'Kockázat', 'Intézkedés'], rows) + p('Maradó kockázat: <b>elfogadható</b>, feltéve, hogy ezt a lapot mindenki aláírja.');
  } },
  { t: 'Kérelem', d: 'Kérelem a tárgy rendeltetésszerű használatára. Az engedély megérkezéséig a tárgy használata tilos, de a nyilvántartása kötelező.', r: function (c) {
    var R = c.R, s = c.s;
    return p('Tisztelt ' + R.pick(['Parancsnok Úr!', 'Hadnagy Úr!', 'Iktató!', 'Illetékes!', 'Akit illet!'])) +
      p('Alulírott ' + ember(R) + ' ' + R.pick(BEOSZT) + ' azzal a kéréssel fordulok Önhöz, hogy ' + az(s.n) + ' ' + R.pick(['rendeltetésszerű használatát', 'egyszeri megérintését', 'megtekintését (közelről)', 'eredeti helyére való visszahelyezését', 'kiürítését (ha szükséges)', 'bekapcsolását és kikapcsolását (ebben a sorrendben)']) + ' ' + dlong(addDays(c.d, R.int(1, 30))) + ' napján engedélyezni szíveskedjék.') +
      p('Kérelmem indoklása: ' + R.pick(['a tárgy ott van, és valakinek használnia kell.', 'a tárgy rendeltetése ezt kívánja.', 'így szólt a parancs (szóban).', 'enélkül a ' + R.pick(TARGYAK).n + ' nyilvántartása sem lehet teljes.']) + ' A kérelemhez csatolom a kérelem benyújtására jogosító engedély másolatát.') +
      kv([['Mellékletek', R.int(2, 9) + ' db (jegyzékük külön mellékletben)'], ['Ügyintézési határidő', R.pick(['30 munkanap', '30 munkanap + 30 munkanap', 'nem kötött (vagyis végtelen)'])]]) +
      sec('Döntés') + chk(['Engedélyezem', 'Nem engedélyezem', 'Kiegészítésre visszaküldöm', 'Továbbítom (valakinek)'], R);
  } },
  { t: 'Leltárív', d: 'A leltár azt méri, hogy minden megvan-e. A leltárívet ezért leltár előtt és után is leltározni kell.', r: function (c) {
    var R = c.R, s = c.s, rows = s.p.map(function (t, i) { var n = R.int(1, 3); return [i + 1, t, n + ' db', n + ' db', '0', R.pick(['–', '–', 'egyezik (meglepő)', 'lásd túloldal'])]; });
    rows.push([rows.length + 1, 'maga a leltárív', '1 db', '1 db', '0', 'önmagát leltározta']);
    return kv([['Leltározott tárgy', s.n + ' és tartozékai'], ['Leltári körzet', s.loc], ['Leltárfelelős', ember(R)], ['Bizottság', ember(R) + ', ' + ember(R) + ', ' + ember(R)]]) +
      tbl(['#', 'Megnevezés', 'Nyilvántartás szerint', 'Tényleges', 'Eltérés', 'Megjegyzés'], rows) + p('Hiány: nincs. Többlet: nincs. Értelem: nem vizsgálta a bizottság.');
  } },
  { t: 'Intézkedési terv', d: 'Minden intézkedési terv utolsó pontja egy újabb intézkedési terv elkészítése. Így a rendszer önfenntartó.', r: function (c) {
    var R = c.R, s = c.s;
    var f = ['a tárgy napi szemrevételezésének bevezetése', 'a szemrevételezés eredményeinek heti összesítése', 'a heti összesítő havi összesítése', 'a tárgy ' + R.pick(s.m)[0].toLowerCase() + ' értékének rögzítése',
      'új rovat nyitása a kockás füzetben', 'eligazítás a tárgy jelentőségéről', 'figyelmeztető matrica elhelyezése (' + R.pick(['A4', 'A3', 'A5']) + ')', 'a felelősök felelősének kijelölése'];
    var rows = R.some(f, 4).map(function (t, i) { return [i + 1, cap(t), ember(R), R.pick(['azonnal', 'folyamatos', dstr(addDays(c.d, R.int(3, 60))), 'tegnap'])]; });
    rows.push([rows.length + 1, 'Az intézkedési terv végrehajtásának ellenőrzésére új intézkedési terv kidolgozása', HADNAGY, 'a terv elkészültét követően azonnal']);
    return kv([['Tárgy', az(s.n) + ' kapcsán felmerült ' + R.pick(['kihívások', 'kérdések', 'nem-problémák', 'lehetőségek'])], ['Kiváltó ok', cap(az(s.n)) + ' ' + R.pick(s.ev) + '.']]) + tbl(['#', 'Feladat', 'Felelős', 'Határidő'], rows);
  } },
  { t: 'Leolvasási jegyzőkönyv', d: 'Egy mérőszám leolvasása három ember feladata: egy olvas, egy figyeli, hogy jól olvas-e, egy pedig figyeli a figyelőt.', r: function (c) {
    var R = c.R, s = c.s, m = R.pick(s.m), v = R.num(m[2], m[3]);
    return p('Készült ' + dlong(c.d) + ' ' + R.int(7, 15) + ':' + pad(R.int(0, 59), 2) + ' órakor ' + az(s.n) + ' (' + s.loc + ') ' + m[0].toLowerCase() + ' adatának leolvasásáról.') +
      kv([['Leolvasó', ember(R)], ['Tanú', ember(R)], ['A tanú tanúja', ember(R)], ['Leolvasott érték', '<b>' + nz(v) + ' ' + m[1] + '</b>'], ['Betűvel', R.pick(['(betűvel nem fért ki)', 'ugyanaz, csak betűvel', 'kb. ennyi'])],
        ['Ellenőrző leolvasás', nz(v) + ' ' + m[1] + ' (egyezik)'], ['Harmadik leolvasás', nz(R.chance(0.5) ? v : R.num(m[2], m[3])) + ' ' + m[1] + ' (vita tárgya)']]) +
      p('A jelenlévők megállapodtak, hogy ' + R.pick(['az első leolvasás az érvényes.', 'a három érték átlaga az érvényes, de nem számolják ki.', 'holnap újra leolvassák.', 'a leolvasás megtörtént, ami a lényeg.']));
  } },
  { t: 'Környezeti napló (hőmérséklet, pára)', d: 'Kétóránként, éjszaka is. Az éjszakai értékeket a nappali ügyeletes reggel „tapasztalati úton” pótolja.', r: function (c) {
    var R = c.R, s = c.s, rows = [];
    for (var h = 0; h < 24; h += 3) rows.push([pad(h, 2) + ':00', nz(R.num(12, 24)) + ' °C', R.int(45, 85) + ' %', h < 7 ? hand('pótolva') : R.pick(['rendben', 'párás', 'nagyon párás', 'pont jó']), R.pick(NEVEK).split(' ')[1].charAt(0) + '. ' + R.pick(NEVEK).split(' ')[0]]);
    return kv([['Mérési hely', s.loc], ['Érintett tárgy', s.n], ['Mérőeszköz', R.pick(['falon lógó hőmérő', 'kézfej', '„érzésre”', 'a páramentesítő gép kijelzője (ha éppen mutat)'])]]) +
      tbl(['Időpont', 'Hőmérséklet', 'Páratartalom', 'Értékelés', 'Mérte'], rows) + p('Megjegyzés: ' + R.pick(['a páramentesítő gép a mérés idején zúgott.', 'a mérés egy része a kávéfőző mellett történt.', 'az ablak nyitva volt (lásd: ablak-nyilvántartás).', 'nincs.']));
  } },
  { t: 'Kezelői vizsga – jegyzőkönyv', d: 'A tárgyat csak az kezelheti, aki elméleti és gyakorlati vizsgát tett belőle. A vizsgabizottság tagjai nem vizsgáztak.', r: function (c) {
    var R = c.R, s = c.s;
    var kerd = ['Mi a tárgy neve? (' + s.n + ')', 'Hol található a tárgy?', 'Mi a tárgy leltári kódja? (' + s.k + ')', 'Sorolja fel a tárgy tartozékait!', 'Mi a teendő, ha ' + az(s.n) + ' ' + R.pick(s.ev) + '?', 'Melyik nyomtatványt kell kitölteni a tárgy megérintése előtt?', 'Hány példányban?'];
    return kv([['Vizsgázó', ember(R)], ['Vizsgatárgy', cap(s.n) + ' kezelése (alapfok)'], ['Bizottság elnöke', HADNAGY]]) +
      tbl(['Kérdés', 'Pont', 'Elért'], R.some(kerd, 5).map(function (k) { var mx = R.int(2, 5); return [k, mx, R.int(0, mx)]; })) +
      sec('Gyakorlati rész') + chk(['A tárgy szemrevételezése', 'A tárgy megközelítése szabályos távolságból', 'A tárgy NEM érintése engedély nélkül', 'A nyomtatvány kitöltése kék tollal'], R) +
      p('Eredmény: <b>' + R.pick(['megfelelt', 'megfelelt (elsőre)', 'feltételesen megfelelt', 'megfelelt, de még egy vizsgát kell tennie a vizsgáról']) + '</b>. A jogosítvány érvényes ' + R.int(6, 24) + ' hónapig, utána ismételni kell.');
  } },
  { t: 'Selejtezési javaslat', d: 'A selejtezés célja a tárgy megszüntetése. A selejtezést eddig mindig elutasították, mert a tárgynak „még van papírja”.', r: function (c) {
    var R = c.R, s = c.s;
    return kv([['Tárgy', s.n + ' (' + s.k + '-' + R.int(1000, 9999) + ')'], ['Beszerzés éve', R.int(1987, 2024)], ['Állapot', R.pick(['működik', 'működik, de csúnya', 'nem működik, de szép', 'a papírjai jobb állapotban vannak, mint ő'])],
      ['Javaslattevő', ember(R)], ['A selejtezés oka', R.pick(['elhasználódás', 'elavultság', 'a tárgy már nincs meg, csak a papírja', 'a papírjai már nem férnek el', 'ismeretlen'])]]) +
      sec('A bizottság döntése') + p('<b>' + R.pick(['ELUTASÍTVA', 'ELUTASÍTVA – a selejtezési javaslat formailag hiányos (kék helyett fekete tollal készült)', 'FELFÜGGESZTVE a selejtezési nyomtatvány új változatáig', 'ELUTASÍTVA – a tárgy nyilvántartása még nem fejeződött be']) + '</b>') +
      p('A tárgyat a döntésig ' + R.pick(['tovább kell üzemeltetni', 'tovább kell nyilvántartani', 'meg kell őrizni, a nyilvántartásával együtt', 'naponta szemrevételezni kell']) + '. A selejtezési javaslat a tárgy nyilvántartási dossziéjába kerül (' + R.int(3, 12) + '. kötet).');
  } },
  { t: 'Harcálláspont – KPI-jelentés', d: 'A tárgy teljesítményét a legmodernebb mutatókkal mérjük. A mutatók szerint a tárgy kiváló, mert nincs vele összehasonlítható adat.', r: function (c) {
    var R = c.R, s = c.s, b = R.int(61, 100);
    return '<div class="kpis">' + [['Bevethetőség', b + '%'], ['MTTR (javítási idő)', R.int(0, 40) + ' nap'], ['MTBF (hibák közti idő)', R.int(2, 300) + ' nap'], ['Dokumentáltság', R.int(101, 340) + '%']].map(function (k) {
      return '<div class="kpi"><b>' + k[1] + '</b><span>' + k[0] + '</span></div>';
    }).join('') + '</div>' + kv([['Tárgy', s.n], ['Készenlét', R.pick(['bevethető', 'bevethető (ha kell)', 'harckész', 'korlátozottan bevethető (a sarokban)'])], ['Trend (30 nap)', R.pick(['↗', '↘', '→', '↗↘↗ (ideges)'])]]) +
      p('Értékelés: a ' + b + '%-os bevethetőség ' + R.pick(['kiváló, tekintve, hogy senki nem akarja bevetni.', 'az elvárt szint felett van (az elvárt szintet nem határozták meg).', 'a papírmunka 300%-os túlteljesítésének köszönhető.']));
  } },
  { t: 'Használatbavételi engedély', d: 'Egyszeri, egy alkalomra szóló engedély. Az engedély érvényessége a kiállításától a kiállítás végéig tart.', r: function (c) {
    var R = c.R, s = c.s, f = R.int(8, 15);
    return '<div class="eng"><div class="engt">ENGEDÉLY</div>' + p('Engedélyezem, hogy <b>' + ember(R) + '</b> ' + az(s.n) + ' tárgyat ' + dlong(c.d) + ' ' + f + ':00 és ' + f + ':0' + R.int(1, 9) + ' óra között ' + R.pick(['egy alkalommal használja', 'megközelítse', 'megnézze (jóindulatúan)', 'egyszer bekapcsolja (és ki)']) + '.') + '</div>' +
      kv([['Az engedély száma', 'E-' + s.k + '-' + R.int(10000, 99999)], ['Érvényesség', 'az engedélyben megjelölt percig'], ['Feltételek', R.pick(['kék toll, nyugodt testtartás', 'két tanú, egy pohár víz', 'előzetes szemrevételezés, utólagos jelentés', 'csak munkaidőben, ha nincs értekezlet'])],
        ['Megsértése esetén', R.pick(['fegyelmi eljárás', 'újabb engedély kérése', 'magyarázkodás (írásban)'])]]);
  } },
  { t: 'Igazolás', d: 'Igazolás arról, hogy a tárgy létezik. Az igazolás létezését egy újabb igazolás igazolja.', r: function (c) {
    var R = c.R, s = c.s;
    return '<div class="eng"><div class="engt">IGAZOLÁS</div>' + p('Alulírott igazolom, hogy ' + az(s.n) + ' ' + dlong(c.d) + ' napján ' + R.pick(['létezett', 'a helyén volt', 'nem tűnt el', 'látható volt (szemmel)', 'nyilvántartásba volt véve, és ott is maradt']) + '.') + '</div>' +
      kv([['Az igazolás alapja', R.pick(['személyes szemrevételezés', 'egy kolléga elmondása', 'a tegnapi igazolás', 'erős meggyőződés'])], ['Érvényesség', R.pick(['a kiállítás napján 24:00-ig', 'visszavonásig', 'amíg a tárgy meg nem mozdul'])], ['Hitelesítés', 'P. H. (a bélyegző épp nincs meg)']]) +
      p('Az igazolást ' + R.pick(PELD) + ' kell kiállítani.');
  } }
];

/* ---------- Különleges, egyedi dokumentumok ---------- */
var KULON = [
  { t: 'Nyilvántartás a nyilvántartásokról', d: 'Ödön hadnagy legbüszkébb műve: egy lista az összes listáról. Saját magát is tartalmazza, ami egyes tisztek szerint paradoxont okoz.', r: function (c) {
    var R = c.R; var rows = R.some(TARGYAK, 8).map(function (s, i) { return [i + 1, cap(s.n) + ' – ' + R.pick(FAJTAK).t.toLowerCase(), ember(R), R.int(1, 40) + ' lap']; });
    rows.push([9, 'Nyilvántartás a nyilvántartásokról (ez)', HADNAGY, '∞ lap']);
    return tbl(['#', 'Nyilvántartás megnevezése', 'Vezeti', 'Terjedelem'], rows) + p('Ha a nyilvántartás nem szerepel a nyilvántartások nyilvántartásában, akkor nem nyilvántartás, hanem csak egy papír.');
  } },
  { t: 'A kockás füzet kockáinak darabszám-ellenőrző jegyzőkönyve', d: 'Valaki felvetette, hogy a gyártó esetleg kevesebb kockát tett a füzetbe. A számolás három napig tartott.', r: function (c) {
    var R = c.R, so = R.int(36, 38), oo = R.int(26, 27);
    return tbl(['Oldal', 'Sorok', 'Oszlopok', 'Kocka (szorzás)', 'Kocka (egyenként számolva)', 'Eltérés'], [1, 2, 3, 4, 5].map(function (n) { var k = so * oo, e = R.chance(0.3) ? R.int(-2, 2) : 0; return [n + '.', so, oo, k, k + e, e ? '<b>' + e + '</b> (újraszámolás)' : '0']; })) +
      p('Megállapítás: a füzet ' + so * oo + ' kocka/oldal. Az eltérések a számoló fáradtságából erednek; a fáradtságot külön nyilvántartásba vettük.');
  } },
  { t: 'Kérelem kérelem-nyomtatvány igényléséhez', d: 'A kérelmet csak kérelem-nyomtatványon lehet benyújtani. A nyomtatvány igényléséhez kérelem kell. A nyomtatvány elfogyott.', r: function (c) {
    var R = c.R;
    return p('Alulírott ' + ember(R) + ' kérem, hogy részemre ' + R.int(1, 3) + ' db „Kérelem” megnevezésű nyomtatványt kiutalni szíveskedjenek, mivel kérelmet szeretnék benyújtani.') +
      p('A kérelmem tárgya: (a kérelem-nyomtatványon fogom részletezni).') + kv([['Indoklás', 'Kérelem nélkül nem lehet kérni.'], ['Mellékelt kérelem', 'nincs (éppen ezért kérem)']]) + sec('Döntés') + chk(['Engedélyezve', 'Elutasítva – nem kérelem-nyomtatványon nyújtották be'], R);
  } },
  { t: 'Jelenléti ív a jelenléti ív aláírásáról tartott eligazításhoz', d: 'Az eligazítás témája: hogyan kell aláírni a jelenléti ívet. Az eligazítás jelenléti ívét a résztvevők rosszul írták alá.', r: function (c) {
    var R = c.R; return tbl(['#', 'Név', 'Aláírás', 'Megérkezett', 'Megértette'], [1, 2, 3, 4, 5, 6].map(function (n) { return [n, ember(R), '', R.int(8, 9) + ':' + pad(R.int(0, 59), 2), R.pick(['igen', 'igen', 'részben', 'kérdése van'])]; })) +
      p('Az eligazítás időtartama: ' + R.int(40, 90) + ' perc. Ebből a tényleges aláírás-gyakorlás: 2 perc.');
  } },
  { t: 'Igazolás az igazolás elvesztéséről', d: 'Ha egy igazolás elvész, erről igazolást kell kiállítani. Ha ez is elvész, a folyamat ismétlődik.', r: function (c) {
    var R = c.R; return p('Igazolom, hogy a(z) ' + R.int(100, 999) + '/' + c.d.getFullYear() + '. számú igazolás, amely igazolta, hogy ' + az(R.pick(TARGYAK).n) + ' létezik, ' + R.pick(['elveszett', 'a fénymásolóban maradt', 'megsemmisült a kávé miatt', 'a páramentesítő gép mögé esett']) + '.') +
      kv([['Az elveszett igazolás tartalma', 'ismeretlen (elveszett)'], ['Az igazolás pótlása', 'ezzel az igazolással'], ['Figyelmeztetés', 'Ezt az igazolást ne veszítse el.']]);
  } },
  { t: 'Napi jelentés arról, hogy nincs jelentenivaló', d: 'Ha nincs mit jelenteni, ezt jelenteni kell. Eddig 1 214 ilyen jelentés készült.', r: function (c) {
    var R = c.R; return kv([['Jelentő', ember(R)], ['Időszak', dlong(c.d)], ['Jelentenivaló', 'nincs'], ['Rendkívüli esemény', 'nincs'], ['Rendes esemény', R.pick(['nincs', 'a kávéfőző lefőzött ' + R.int(3, 14) + ' adagot', 'nincs (a csend dokumentálva)'])], ['A jelentés megtétele', 'megtörtént (ez)']]) + p('Jelentem, hogy nincs mit jelentenem. A jelentést a jelentési naplóba bejegyeztem.');
  } },
  { t: 'Ünnepélyes jegyzőkönyv a páramentesítő gép víztartályának kiürítéséről', d: 'A kiürítés a telephely legfontosabb eseménye. Három tanú, egy fénykép és egy vödör szükséges hozzá.', r: function (c) {
    var R = c.R, v = R.int(1800, 4000); return kv([['Kiürítő', ember(R)], ['Tanúk', ember(R) + ', ' + ember(R) + ', ' + ember(R)], ['Vízmennyiség ürítés előtt', v + ' ml'], ['Vízmennyiség ürítés után', R.int(0, 40) + ' ml (ami bennmaradt)'],
      ['A víz sorsa', R.pick(['a lefolyóba került (tanúsítva)', 'a fikusz kapta meg', 'a vödörben várakozik a döntésre'])], ['Hangulat', R.pick(['emelkedett', 'ünnepélyes', 'fáradt'])]]) + p('A kiürítést követően a gépet visszakapcsoltuk, és azonnal elkezdett újra telni.');
  } },
  { t: 'Gemkapocs-mozgási napló', d: 'Minden gemkapocs-kivétel és -visszahelyezés napló szerint történik. A napló lapjait gemkapocs fogja össze.', r: function (c) {
    var R = c.R; return tbl(['Időpont', 'Kivett', 'Visszatett', 'Cél', 'Állapot'], [1, 2, 3, 4, 5, 6].map(function () { return [R.int(7, 15) + ':' + pad(R.int(0, 59), 2), R.int(0, 3), R.int(0, 2), R.pick(['iratok összefogása', 'fülpiszkáló (tilos)', 'SIM-tű', 'nem ismert', 'unalom']), R.pick(['ép', 'kihajlítva', 'eltűnt'])]; })) + p('Egyenleg a nap végén: ' + R.int(-4, 0) + ' db. A hiány okát vizsgáljuk.');
  } },
  { t: 'Aláírásminta-nyilvántartó lap', d: 'Az aláírásmintákat hitelesíteni kell, ehhez aláírásminta kell. Az első aláírásmintát senki nem hitelesítette, ezért minden azóta adott aláírás „feltételes”.', r: function (c) {
    var R = c.R; return tbl(['Név', 'Aláírásminta 1', 'Aláírásminta 2 (ellenőrző)', 'Hasonlóság'], [1, 2, 3, 4, 5].map(function () { return [ember(R), '', '', R.int(40, 100) + '%']; })) + p('80% alatti hasonlóságnál az aláíró köteles új aláírást tanulni.');
  } },
  { t: 'Táblázat a táblázatok oszlopszámáról', d: 'A túl sok oszlop zavaró, a túl kevés gyanús. Ödön hadnagy szerint az ideális oszlopszám „eggyel több, mint most”.', r: function (c) {
    var R = c.R; return tbl(['Táblázat', 'Oszlopok', 'Ebből üres', 'Javasolt'], R.some(FAJTAK, 6).map(function (f) { var n = R.int(3, 9); return [f.t, n, R.int(1, n), n + 1]; })) + p('Ennek a táblázatnak 4 oszlopa van. Javasolt: 5.');
  } },
  { t: 'Szabadságolási kérelem a páramentesítő gép részére', d: 'A gép 2 éve megszakítás nélkül üzemel. Ödön hadnagy szerint jár neki a pihenő, de csak szabályos kérelemmel.', r: function (c) {
    var R = c.R; return kv([['Kérelmező', 'páramentesítő gép (PMG), képviseli: ' + ember(R)], ['Igényelt szabadság', R.int(3, 14) + ' nap'], ['Helyettesítés', R.pick(['nyitott ablak', 'egy másik páramentesítő gép (kölcsön)', 'nincs – a pára várni fog'])], ['Úti cél', 'raktár, 2-es helyiség (marad)']]) +
      sec('Döntés') + p('<b>' + R.pick(['ELUTASÍTVA – a páratartalom nem tud szabadságra menni.', 'ENGEDÉLYEZVE – kikapcsolt állapotban, de a víztartályt naponta ellenőrizni kell.', 'FÜGGŐBEN – hiányzik az orvosi igazolás.']) + '</b>');
  } },
  { t: 'Beltéri időjárás-jelentés (raktár)', d: 'A raktár időjárásáról reggelente előrejelzés készül. Pontossága 100%, mert a raktárban mindig ugyanolyan az idő.', r: function (c) {
    var R = c.R; return tbl(['Napszak', 'Égkép', 'Hőmérséklet', 'Szél', 'Csapadék'], ['Reggel', 'Délelőtt', 'Délután', 'Este'].map(function (n) { return [n, R.pick(['neonfény', 'neonfény, enyhe villódzással', 'félhomály']), R.int(14, 19) + ' °C', R.pick(['szélcsend', 'huzat (ablak)', 'a páramentesítő gép ventilátora']), R.pick(['nincs', 'a víztartály szintjén', 'csöpögés a sarokban'])]; })) +
      p('Kilátások: holnap is hasonló idő várható. Esernyő nem szükséges, kockás füzet igen.');
  } },
  { t: 'Papírtáblázat az Excel kiváltására', d: 'Az Excel „nem elég átlátható”. Ezért az Excel-táblázatot kinyomtatjuk, kézzel kitöltjük, majd valaki estig visszagépeli az Excelbe.', r: function (c) {
    var R = c.R; return tbl(['A', 'B', 'C', 'D', 'E'], [1, 2, 3, 4, 5].map(function (n) { return [n, R.pick(['#ÉRTÉK!', '#HIV!', '0', hand(String(R.int(1, 99))), '=SZUM(B1:B4)']), R.pick(['', hand('?'), '#ZÉRÓOSZTÓ!']), R.pick(['kézzel', 'gépelve', 'mindkettő']), R.pick(['ok', 'nem ok', ''])]; })) + p('A képletek papíron nem számolnak, ezért az eredményt fejben kell kiszámolni és beírni.');
  } },
  { t: 'Kávéfogyasztási menetlevél', d: 'A kávé üzemanyag, ezért menetlevélre kell venni. Egy bögre = egy „út”.', r: function (c) {
    var R = c.R; return tbl(['Időpont', 'Fogyasztó', 'Adag', 'Bögre', 'Cél'], [1, 2, 3, 4, 5, 6].map(function () { return [R.int(6, 16) + ':' + pad(R.int(0, 59), 2), ember(R), R.pick(['1', '1', '2', '½']), R.pick(['saját', 'idegen', '„NE NYÚLJ HOZZÁ” feliratú']), R.pick(['ébrenlét', 'táblázatkitöltés', 'értekezlet túlélése', 'reggeli', 'nincs'])]; })) + p('Napi összes fogyasztás: ' + R.int(14, 40) + ' adag. Megtett út: a kávéfőzőtől az asztalig és vissza.');
  } },
  { t: 'Csend-nyilvántartás', d: 'Ödön hadnagy szerint a csend is erőforrás. Mérése egy stopperrel történik, ami ketyeg.', r: function (c) {
    var R = c.R; return tbl(['Kezdete', 'Vége', 'Időtartam', 'Megszakította'], [1, 2, 3, 4, 5].map(function () { var a = R.int(8, 15), m = R.int(0, 50); return [a + ':' + pad(m, 2), a + ':' + pad(m + R.int(1, 9), 2), R.int(1, 9) + ' perc', R.pick(['vízadagoló bugyborékolás', 'mikrohullámú sütő pittyenés', 'Ödön hadnagy („van még egy táblázat”)', 'a páramentesítő gép', 'köhögés']) ]; })) + p('A leghosszabb csend: ' + R.int(4, 11) + ' perc. A csend mérését a stopper ketyegése megzavarta.');
  } },
  { t: 'Fénymásolat-hitelesítő lap', d: 'A fénymásolatról készült fénymásolat hiteles, ha a hitelesítő lapot is lefénymásolják.', r: function (c) {
    var R = c.R; return kv([['Eredeti dokumentum', 'nincs meg (csak másolat)'], ['Másolat sorszáma', R.int(2, 9) + '. generáció'], ['Olvashatóság', R.int(10, 70) + '%'], ['Hitelesítő', ember(R)]]) + p('Igazolom, hogy a másolat egyezik a másolattal, amelyről készült.');
  } },
  { t: 'Lépcsőfok-leltár', d: 'Felfelé 22, lefelé 23 fok jött ki. Azóta minden héten újraszámoljuk, hátha a lépcső dönt.', r: function (c) {
    var R = c.R; return tbl(['Hét', 'Fel', 'Le', 'Számoló', 'Megjegyzés'], [1, 2, 3, 4].map(function (n) { return [n + '.', 22, R.pick([22, 22, 23]), ember(R), R.pick(['egyezik', 'a lefelé számolás fáradtan történt', 'a fordulót is beszámolta', 'nem egyezik – vizsgálat'])]; }));
  } },
  { t: 'Pocsolya-előrejelzés', d: 'A telephelyi pocsolya mozgását előre kell jelezni, hogy a járművek kikerülhessék. Eddig mindig ugyanott volt.', r: function (c) {
    var R = c.R; return tbl(['Nap', 'Várható mélység', 'Várható felület', 'Kikerülési javaslat'], [0, 1, 2, 3].map(function (n) { return [dstr(addDays(c.d, n)), R.int(0, 18) + ' cm', R.int(0, 9) + ' m²', R.pick(['balról', 'jobbról', 'át kell lépni', 'gumicsizma'])]; }));
  } },
  { t: 'Jelentés a papír elfogyásáról (papíron)', d: 'A papír elfogyott. A jelentés megírásához papír kell. Ezt az utolsó lapra írtuk.', r: function (c) {
    var R = c.R; return kv([['Elfogyott anyag', 'nyomtatópapír (A4, 80 g)'], ['Elfogyás oka', 'felesleges dokumentumok (' + R.int(200, 900) + ' lap / hét)'], ['Maradék', '0 lap (ez az utolsó)'], ['Javaslat', 'papírigénylés benyújtása (papíron)']]) + p('A jelentés folytatása a hátoldalon (ha lesz hátoldal).');
  } },
  { t: 'Ötletláda-ürítési jegyzőkönyv', d: 'A háromtagú bizottság havonta kinyitja az ötletládát. Eddig egy cukorkapapírt találtak.', r: function (c) {
    var R = c.R; return kv([['Bizottság', ember(R) + ', ' + ember(R) + ', ' + ember(R)], ['Talált ötletek', R.pick(['0 db', '0 db', '1 db: „kevesebb papírt”'])], ['Egyéb tartalom', R.pick(['por', 'cukorkapapír', 'egy gemkapocs (kihajlítva)'])], ['Intézkedés', 'az ötletláda fennmarad']]) + p('Ha volt ötlet „kevesebb papír” tartalommal, azt intézkedési tervben kell feldolgozni (lásd: intézkedési terv a papírcsökkentés papírjairól).');
  } },
  { t: 'Értekezlet a következő értekezlet időpontjáról', d: 'Az értekezlet egyetlen napirendi pontja a következő értekezlet. Az értekezlet sikerrel zárult: lesz következő.', r: function (c) {
    var R = c.R; return kv([['Időpont', dlong(c.d) + ' 9:00–' + R.int(10, 12) + ':' + pad(R.int(0, 59), 2)], ['Résztvevők', R.int(6, 14) + ' fő'], ['Napirend', '1. A következő értekezlet időpontja'], ['Döntés', 'A következő értekezlet: ' + dlong(addDays(c.d, 7)) + ', napirend: a következő értekezlet időpontja']]) + p('Az értekezletről emlékeztető készült, amelyet a következő értekezleten fogunk megtárgyalni.');
  } },
  { t: 'Ödön hadnagy dokumentum-gyártási teljesítménye', d: 'Havi KPI: hány új nyomtatványt találtak ki. A cél minden hónapban az előző havi +20%.', r: function (c) {
    var R = c.R, n = R.int(8, 20); return tbl(['Hónap', 'Új nyomtatvány', 'Kitöltött lap', 'Elolvasott lap', 'Teljesítés'], [0, 1, 2, 3].map(function (i) { var x = Math.round(n * Math.pow(1.2, i)); return [HO[(c.d.getMonth() + 9 + i) % 12], x, x * R.int(40, 90), 0, (100 + i * 20) + '%']; })) + p('Értékelés: kiemelkedő. A felhasználók értékelését nem kértük ki.');
  } },
  { t: 'Kitöltési útmutató a kitöltési útmutatóhoz', d: 'A nyomtatványok kitöltési útmutatója túl bonyolult lett, ezért készült hozzá egy útmutató. A második útmutató hosszabb.', r: function (c) {
    var R = c.R; return '<ol class="ol">' + ['Olvassa el az útmutatót.', 'Olvassa el újra, mert elsőre senki nem érti.', 'Ha egy rovat nem értelmezhető, írja be: „nem értelmezhető”.', 'Ha a „nem értelmezhető” sem értelmezhető, forduljon az útmutató szerzőjéhez.', 'A szerző ' + HADNAGY + ', aki egy újabb útmutatót fog írni.', 'Az útmutató elolvasását igazolja aláírásával (lásd: útmutató az aláíráshoz).'].map(function (t) { return '<li>' + t + '</li>'; }).join('') + '</ol>';
  } },
  { t: 'Ellenőrző lap arról, hogy az ellenőrző lap ki van-e töltve', d: 'Kiderült, hogy az ellenőrző lapok egy része kitöltetlen. Ezért ellenőrző lapot vezettünk be az ellenőrző lapokra.', r: function (c) {
    var R = c.R; return chk(['Az ellenőrző lap megvan', 'Az ellenőrző lap ki van töltve', 'Az ellenőrző lap aláírva', 'Ez az ellenőrző lap ki van töltve', 'Ennek az ellenőrző lapnak az ellenőrző lapja is ki van töltve'], R);
  } },
  { t: 'Bélyegzőlenyomat-minőségi besorolás', d: 'A pecsétek nem egyformák. Ödön hadnagy ötfokú skálát dolgozott ki, a 3-as alatti pecsétet újra kell pecsételni.', r: function (c) {
    var R = c.R; return tbl(['Dokumentum', 'Élesség', 'Egyenesség', 'Tinta', 'Összesen', 'Döntés'], [1, 2, 3, 4, 5].map(function (n) { var a = R.int(1, 5), b = R.int(1, 5), t = R.int(1, 5), s = Math.round((a + b + t) / 3); return [n + '. irat', a, b, t, s, s < 3 ? 'újrapecsételés' : 'elfogadva']; }));
  } },
  { t: 'Vonalzó-hitelesítés másik vonalzóval', d: 'Két vonalzó kölcsönösen hitelesíti egymást. Ha eltérnek, mindkettő érvénytelen, és a táblázatokat szabadkézzel kell rajzolni.', r: function (c) {
    var R = c.R, a = 300 + R.int(-1, 1) / 2; return kv([['A vonalzó', nz(a) + ' mm (B szerint)'], ['B vonalzó', nz(300 + R.int(-1, 1) / 2) + ' mm (A szerint)'], ['Hitelesítő', ember(R)], ['Eredmény', R.pick(['egyeznek', 'fél mm eltérés – vizsgálat indul', 'mindkettő a másikat tartja rövidebbnek'])]]);
  } },
  { t: 'Hiánypótlási felhívás a hiánypótlás hiányáról', d: 'A korábbi hiánypótlási felhívásra nem érkezett hiánypótlás. Ezért ez a felhívás a hiány hiányát pótoltatja.', r: function (c) {
    var R = c.R; return p('Felhívom, hogy a(z) ' + R.int(1, 99) + '/' + c.d.getFullYear() + '. számú hiánypótlási felhívásban megjelölt hiányokat, valamint e hiánypótlás hiányát ' + R.int(3, 8) + ' munkanapon belül pótolja.') +
      kv([['Hiányzó elemek', R.pick(['aláírás (kék)', 'egy rovat', 'a hiánypótlás', 'a hiánypótlás pótlása'])], ['Következmény', 'újabb hiánypótlási felhívás']]);
  } },
  { t: 'Tollhasználati engedély (kék / fekete)', d: 'Hivatalos iratot csak kék tollal lehet aláírni. A fekete toll használatát engedélyezni kell – kék tollal.', r: function (c) {
    var R = c.R; return kv([['Engedélyes', ember(R)], ['Engedélyezett szín', R.pick(['kék', 'kék és fekete (kivételesen)', 'kék (a fekete visszavonva)'])], ['Engedélyezett tolltípus', R.pick(['golyóstoll', 'zseléstoll (próbaidőn)', 'golyóstoll, zsinórral'])], ['Érvényes', 'a toll kifogyásáig']]);
  } },
  { t: 'A szárítógép szárazságának hitelesített igazolása', d: 'A szárítógép belsejének szárazságát évente igazolni kell, különben a szárított ruhák „nem tekinthetők száraznak”.', r: function (c) {
    var R = c.R; return kv([['Mérés módja', 'nedves ronggyal (a nedvességét a páramentesítő gép igazolja)'], ['Mért szárazság', R.int(81, 99) + '%'], ['Eredmény', 'száraz (igazoltan)'], ['Hitelesítő', ember(R)]]) + p('Az igazolás szárazon tartandó.');
  } },
  { t: 'Telephelyi menetlevél-nyilvántartás a menetlevelek menetleveleiről', d: 'A menetlevelek is utaznak: az irodából az ügyeletre és vissza. Ezért a menetleveleknek is van menetlevelük.', r: function (c) {
    var R = c.R; return tbl(['Menetlevél', 'Honnan', 'Hová', 'Megtett út', 'Kísérő'], [1, 2, 3, 4].map(function () { return ['ML/' + R.int(100, 999), R.pick(['iroda', 'ügyelet', 'irattár']), R.pick(['ügyelet', 'iroda', 'Ödön hadnagy asztala']), R.int(8, 120) + ' m', ember(R)]; }));
  } },
  { t: 'Hólapát nyári készenléti jelentése', d: 'Júliusban is jelenteni kell a hólapát készenlétét, hiszen a hó „bármikor eshet”.', r: function (c) {
    var R = c.R; return kv([['Időszak', 'július'], ['Hőmérséklet', R.int(28, 36) + ' °C'], ['Lehullott hó', '0 cm'], ['Készenlét', '100% (harckész)'], ['Ellenőrizte', ember(R)]]) + p('A hólapát a sarokban állt, és várt. Jól csinálta.');
  } }
];

/* ---------- Gyártás ---------- */
var NF = FAJTAK.length, NT = TARGYAK.length;
var OSSZES = NF * NT + KULON.length;

/* típusszám → leírás */
function tipus(i) {
  i = ((i % OSSZES) + OSSZES) % OSSZES;
  if (i < NF * NT) { var f = FAJTAK[i % NF], s = TARGYAK[Math.floor(i / NF)]; return { cim: cap(s.n) + ' – ' + f.t, f: f, s: s, k: false }; }
  var x = KULON[i - NF * NT]; return { cim: x.t, f: x, s: TARGYAK[(i * 7) % NT], k: true };
}

function gyart(tipusSzam, mag) {
  var T = tipus(tipusSzam), R = rng(mag * 2654435761 + tipusSzam);
  var d = new Date(2026, R.int(0, 11), R.int(1, 28));
  var c = { R: R, s: T.s, d: d };
  var leiras = T.k ? T.f.d : (R.pick(EREDET)(T.s, R) + ' ' + T.f.d);
  var extra = T.k ? '' : ('Vezetése ' + R.pick(GYAKORISAG) + ', ' + R.pick(PELD) + '. ');
  var tenyek = T.k ? [] : [R.pick(T.s.x)];
  var test = T.f.r(c);
  var sz = R.some(ALAIRO, R.int(3, 5));
  var szig = sz.map(function (a, i) { return '<div class="sig"><span class="sl">' + a + ':</span><span class="sn">' + (i === 0 && R.chance(0.6) ? HADNAGY : ember(R)) + '</span><span class="sline"></span></div>'; }).join('');
  var perc = R.int(15, 140);
  var teendok = T.k ? [] : [R.pick(T.s.x), 'Naponta ellenőrizni kell: „' + R.pick(T.s.c) + '”', R.pick(TEENDO)(T.s)];
  if (!T.k && R.chance(0.5)) teendok.push(R.pick(TEENDO)(T.s));
  teendok = teendok.filter(function (t, i) { return teendok.indexOf(t) === i; });
  return {
    tipus: ((tipusSzam % OSSZES) + OSSZES) % OSSZES, mag: mag,
    iktato: pad(((tipusSzam % OSSZES) + OSSZES) % OSSZES, 4) + '-' + mag + '/' + d.getFullYear() + '/ÉRTLM',
    cim: T.cim,
    leiras: leiras + ' ' + extra + R.pick(ZARO),
    perc: perc,
    teendok: teendok,
    html: '<div class="dh"><div class="org">' + R.pick(SZERV) + '</div><div class="mino">' + R.pick(MINO) + '</div></div>' +
      '<div class="meta"><span>Nyt. szám: <b>' + pad(tipusSzam % OSSZES, 4) + '-' + mag + '/' + d.getFullYear() + '/ÉRTLM</b></span><span>' + R.int(1, 9) + '. sz. példány (' + R.int(9, 12) + ' példányban)</span><span>Rendszeresítő: ' + HADNAGY + '</span></div>' +
      '<h2 class="dt">' + esc(T.cim) + '</h2>' +
      (tenyek.length ? '<p class="tj"><b>Szakmai előírás:</b> ' + tenyek[0] + '</p>' : '') +
      test +
      '<div class="sigs">' + szig + '</div>' +
      '<div class="foot"><span>Melléklet: ' + R.int(0, 6) + ' db (a mellékletek jegyzéke külön mellékletben)</span><span>Megőrzési idő: ' + R.pick(['75 év', 'örökre', '75 év, utána újabb 75', 'amíg Ödön hadnagy szolgál']) + '</span><span>Kitöltési idő: ' + perc + ' perc · Elolvasta: 0 fő</span></div>' +
      '<div class="stamp s' + R.int(1, 4) + '" style="--rot:' + R.int(-18, 14) + 'deg">' + R.pick(PECSET) + '</div>'
  };
}

if (typeof module !== 'undefined') module.exports = { gyart: gyart, tipus: tipus, OSSZES: OSSZES, TARGYAK: TARGYAK, FAJTAK: FAJTAK, KULON: KULON };
