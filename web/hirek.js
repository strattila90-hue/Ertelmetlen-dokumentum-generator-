/* Értelmetlen Dokumentum Generátor – napi értelmetlen hírek a világból.
 * A dátum a magérték: egy adott napon mindenkinél ugyanaz a 8 hír.
 * Minden hely, szervezet és szereplő KITALÁLT. Szatíra. */
'use strict';

var H_HELY = ['egy északi laktanyában', 'egy távoli szigetország helyőrségében', 'egy hegyi kiképzőközpontban', 'egy tengerparti raktárbázison',
  'egy sivatagi tábori irodában', 'Kisnyomtatványfalva laktanyájában', 'Alsópapírosd helyőrségében', 'egy titkos (de iktatott) bázison',
  'a Nemzetközi Nyomtatványügyi Szövetség (NNYSZ) genfi(?) székházában', 'egy földalatti irattárban', 'egy sarkköri meteorológiai állomáson',
  'a Kockásfüzet-gyártók Világkongresszusán', 'egy határ menti őrsön', 'Pecsétvár helyőrségében'];
var H_SZERV = ['a Nemzetközi Nyomtatványügyi Szövetség (NNYSZ)', 'a Bélyegzőgyártók Világszövetsége', 'az Európai Iktatási Tanács', 'a Páramentesítő Gépek Barátainak Köre',
  'a Gemkapocs-felhasználók Érdekvédelmi Szervezete', 'a Kockás Füzet Alapítvány', 'a Felesleges Táblázatok Kutatóintézete', 'a Nemzetközi Aláírásminta-bizottság'];
var H_SZEREPLO = ['egy nyugalmazott őrmester', 'egy 19 éves honvéd', 'egy irattáros', 'egy mérnök hadnagy', 'a szolgálatvezető', 'egy szakács',
  'egy kutyakiképző', 'egy tartalékos tizedes', 'a raktárkezelő', 'egy gépkocsivezető'];
var H_SZAM = function (R) { return R.pick([R.int(2, 9) + ' ezer', R.int(11, 99) + '', R.int(101, 999) + '', R.int(2, 40) + ' millió', '1,5 tonna']); };

var H_SABLON = [
  // [kategória, cím, bevezető]
  function (R) { var s = R.pick(TARGYAK); return ['VILÁG', Az(s.n) + ' is kap kockás füzetet ' + R.pick(H_HELY),
    'A döntést hosszas mérlegelés előzte meg: a bizottság ' + R.int(3, 14) + ' ülésen át vitatta, kockás vagy vonalas legyen-e. Végül a kockás nyert, ' + R.int(51, 54) + '%-kal.']; },
  function (R) { return ['VILÁG', 'Világrekord: ' + R.int(14, 97) + ' aláírás egyetlen nyomtatványon', cap(R.pick(H_HELY)) + ' egy szabadságkérelem ' + R.int(9, 31) + ' nap alatt járta végig a szolgálati utat. A szabadság időpontja közben elmúlt, a kérelmet így jóváhagyták.']; },
  function (R) { var s = R.pick(TARGYAK); return ['TUDOMÁNY', 'Kutatók: ' + az(s.n) + ' akkor is létezik, ha nem vezetik a nyilvántartását', cap(R.pick(H_SZERV)) + ' megdöbbentő eredményét a szakma kétkedve fogadta. Megerősítő vizsgálatot rendeltek el – nyomtatványon.']; },
  function (R) { return ['GAZDASÁG', 'Rekordot döntött a nyomtatópapír ára – Ödön hadnagy újabb ' + R.int(3, 12) + ' nyomtatványt jelentett be', 'Az elemzők szerint a kereslet „mesterségesen magas”. A hadnagy cáfolta: szerinte a kereslet „szabályzatszerűen magas”.']; },
  function (R) { return ['IDŐJÁRÁS', 'Fokozott páratartalom várható a raktárban, a páramentesítő gép riasztási készültségben', 'A meteorológusok ' + R.int(70, 95) + '%-os relatív páratartalmat jeleznek előre a 2-es helyiségben. A víztartály ürítését ' + R.pick(['óránként', 'kétóránként', 'félóránként']) + ' kell elvégezni és dokumentálni.']; },
  function (R) { return ['SPORT', 'Gemkapocs-hajlító világbajnokság: ' + R.int(2, 6) + '. hely a magyar csapatnak', 'A versenyzők ' + R.int(40, 180) + ' másodperc alatt hajlítottak ki egy gemkapcsot, majd a szabályok szerint jegyzőkönyvet vettek fel a rendeltetésellenes felhasználásról.']; },
  function (R) { return ['SPORT', 'Új sportág: a nyomtatvány-kitöltő váltófutás', 'Négy fő, egy toll, egy nyomtatvány. A győztes csapat ' + R.int(11, 59) + ' perc alatt végzett, de a harmadik rovatot fekete tollal írták, ezért kizárták őket.']; },
  function (R) { var s = R.pick(TARGYAK); return ['BELFÖLD', cap(az(s.n)) + ' ' + R.pick(s.ev) + ' – rendkívüli eligazítást tartottak', 'Az eligazítás ' + R.int(40, 120) + ' percig tartott, és egyetlen döntés született: a következő eligazítás időpontja.']; },
  function (R) { return ['VILÁG', cap(R.pick(H_SZERV)) + ' bejelentette: ' + R.int(2027, 2031) + '-től minden táblázatnak legalább ' + R.int(7, 14) + ' oszlopa lesz', 'A javaslat szerint az üres oszlopok „a jövő adatainak” fenntartott helyek. Ellenvetés nem érkezett, mert senki sem olvasta el.']; },
  function (R) { return ['TECHNOLÓGIA', 'Megérkezett a mesterséges intelligencia a telephelyre: kinyomtatják, mit mondott', 'A rendszer ' + R.int(3, 40) + ' másodperc alatt elkészítette a heti összesítőt. Kézzel újragépelése ' + R.int(4, 9) + ' órát vett igénybe, a biztonság kedvéért.']; },
  function (R) { return ['TECHNOLÓGIA', 'Digitális átállás: a kockás füzetet beszkennelték, a szkennelt képet kinyomtatták', 'A papírmentes iroda programja keretében ' + R.int(200, 900) + ' lappal több papír fogyott, mint tavaly. A programról papíralapú tájékoztató készült.']; },
  function (R) { return ['BELFÖLD', cap(R.pick(H_SZEREPLO)) + ' megtalálta a ragasztószalag végét', 'A keresés ' + R.int(4, 26) + ' percig tartott. Az esetet a munkaidő-nyilvántartásban rögzítették, a szalagvéget megjelölték egy másik ragasztószalaggal.']; },
  function (R) { return ['VILÁG', cap(R.pick(H_HELY)) + ' elveszett egy pecsét – ' + R.int(3, 40) + ' órán át állt a szolgálat', 'A pecsét végül a szolgálatvezető zsebében került elő. Megtalálásáról jegyzőkönyv készült, amit – a pecsét hiányában – csak másnap tudtak lepecsételni.']; },
  function (R) { return ['TUDOMÁNY', 'Áttörés: egy kockás füzet oldalán pontosan ' + R.pick([962, 988, 999, 1012]) + ' kocka van', 'A számolást három független csoport végezte. Az eredmények ' + R.int(1, 4) + ' kockával eltértek, ezért a kutatást kiterjesztik a margóra is.']; },
  function (R) { return ['VILÁG', cap(R.pick(H_HELY)) + ' bevezették a menetlevelet a hólapátra', 'Az első menetlevél szerint a lapát 0 km-t tett meg. A nyári időszakra külön, „készenléti” menetlevél-típust rendszeresítenek.']; },
  function (R) { return ['GAZDASÁG', 'Hiány van gemkapocsból: ' + H_SZAM(R) + ' dokumentum vár összefogásra', 'A beszállító szerint a gemkapcsok „kihajlítva, rendeltetésellenesen” végzik. Az irodák átmenetileg ragasztószalagra térnek át, aminek a végét senki sem találja.']; },
  function (R) { return ['KULTÚRA', 'Bemutatták a „Nyilvántartás a nyilvántartásokról” című háromkötetes művet', 'A kritikusok szerint a mű „letehetetlen, mert nem lehet felvenni” – az első kötet ' + R.int(3, 9) + ' kg. A szerzőt a nyomtatványirodalom megújítójaként ünneplik.']; },
  function (R) { return ['IDŐJÁRÁS', 'Napsütés várható, a hólapát mégis harckész', 'A hólapát ' + R.int(150, 220) + '. napja áll bevetésre várva a sarokban. Az őrség szerint „bármikor eshet”. A meteorológusok szerint nem.']; },
  function (R) { return ['BELFÖLD', 'A kávéfőző ' + R.int(30, 80) + ' adagot főzött egy nap alatt – a menetlevél betelt', 'A rendszeresített kávéfogyasztási menetlevél ' + R.int(12, 20) + ' sorosnak bizonyult. Pótlapot igényeltek, a pótlap igénylőlapja jelenleg nem található.']; },
  function (R) { return ['VILÁG', cap(R.pick(H_SZERV)) + ': a fénymásolat fénymásolata is hiteles', 'A döntés után ' + H_SZAM(R) + ' irat vált egyszerre hitelessé. A ' + R.int(9, 14) + '. generációs másolatokon a szöveg már csak sejthető, de hitelesen.']; },
  function (R) { return ['FELMÉRÉS', 'Felmérés: a katonák ' + R.int(81, 99) + '%-a szerint túl sok a papír', 'A felmérést ' + R.int(4, 11) + ' oldalas kérdőíven végezték, ' + R.int(3, 6) + ' példányban. A kiértékelést egy új táblázat segíti.']; },
  function (R) { return ['BREAKING', 'RENDKÍVÜLI: egy nyomtatvány kitöltés nélkül is elfogadásra került', 'A szakértők tévedésre gyanakszanak. Az ügyben vizsgálat indult, a vizsgálathoz ' + R.int(3, 8) + ' új nyomtatványt rendszeresítenek.']; },
  function (R) { var s = R.pick(TARGYAK); return ['BELFÖLD', 'Állományba vették ' + az(s.n) + ' tárgyat – ünnepélyes eskü nem volt, jegyzőkönyv igen', 'Az ünnepségen ' + R.int(4, 15) + ' fő vett részt. A tárgy a beszédek alatt ' + R.pick(s.ev) + ', de ezt a jegyzőkönyvben „rendkívüli esemény nem volt”-ként rögzítették.']; },
  function (R) { return ['TUDOMÁNY', 'Kimutatták: az értekezletek ' + R.int(70, 96) + '%-a a következő értekezletről szól', 'A maradék százalék az előző értekezlet emlékeztetőjének megvitatása. Érdemi témát egyetlen esetben sem azonosítottak.']; },
  function (R) { return ['SPORT', 'Lépcsőszámláló bajnokság: ismét nem egyezett a fel és a le', 'A versenyzők felfelé ' + 22 + ', lefelé ' + R.pick([22, 23, 23, 24]) + ' fokot számoltak. A bírói testület a lépcsőt óvás alá helyezte.']; },
  function (R) { return ['VILÁG', 'Ötletláda-ürítés ' + R.pick(H_HELY) + ': idén ' + R.pick(['0', '0', '1']) + ' ötlet érkezett', 'Az egyetlen beérkezett ötlet szövege: „kevesebb papírt”. A javaslat kidolgozására munkacsoport alakult, első feladata egy ' + R.int(8, 30) + ' oldalas előterjesztés.']; }
];

/* A nap hírei: 8 különböző sablonból, a dátum a mag */
function napiHirek(d) {
  var mag = d.getFullYear() * 10000 + (d.getMonth() + 1) * 100 + d.getDate();
  var R = rng(mag * 7919);
  var idx = R.some(H_SABLON.map(function (_, i) { return i; }), 8);
  return idx.map(function (i, n) {
    var h = H_SABLON[i](R);
    return { kat: h[0], cim: h[1], lead: h[2], ido: pad(6 + n * 2 - R.int(0, 1), 2) + ':' + pad(R.int(0, 59), 2), olv: R.int(0, 3) };
  });
}

if (typeof module !== 'undefined') module.exports = { napiHirek: napiHirek, H_SABLON: H_SABLON };
