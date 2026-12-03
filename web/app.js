/* Értelmetlen Dokumentum Generátor – felület. */
'use strict';
(function () {
  var APK = 'https://github.com/strattila90-hue/Ertelmetlen-dokumentum-generator-/releases/latest/download/ertelmetlen-dokumentum-generator.apk';
  var $ = function (id) { return document.getElementById(id); };
  var LS = {
    get: function (k, d) { try { var v = localStorage.getItem('edg-' + k); return v == null ? d : JSON.parse(v); } catch (e) { return d; } },
    set: function (k, v) { try { localStorage.setItem('edg-' + k, JSON.stringify(v)); } catch (e) { /* privát mód */ } }
  };
  var hist = LS.get('hist', []), stat = LS.get('stat', { db: 0, perc: 0 }), cur = null;
  var isApp = typeof window.EDG !== 'undefined';

  $('nf').textContent = OSSZES.toLocaleString('hu-HU');
  if (LS.get('story', 0)) $('story').hidden = true;
  $('storyX').onclick = function () { $('story').hidden = true; LS.set('story', 1); };

  function toast(t) {
    var el = $('toast'); el.textContent = t; el.classList.add('on');
    clearTimeout(toast.t); toast.t = setTimeout(function () { el.classList.remove('on'); }, 2600);
  }
  function rnd(n) { return Math.floor(Math.random() * n); }

  /* a „húzás”: a legutóbbi 40 fajtát nem ismétli */
  function ujTipus() {
    var last = hist.slice(-40).map(function (h) { return h[0]; }), t, i = 0;
    do { t = rnd(OSSZES); } while (last.indexOf(t) >= 0 && ++i < 50);
    return t;
  }

  function mutat(t, m, uj) {
    cur = gyart(t, m);
    var pp = $('paper');
    pp.classList.remove('in'); void pp.offsetWidth; pp.classList.add('in');
    pp.innerHTML = cur.html;
    $('cim').textContent = cur.cim;
    $('leiras').textContent = cur.leiras;
    var td = $('teendo'); td.innerHTML = '';
    if (cur.teendok.length) {
      var h = document.createElement('div'); h.className = 'nh'; h.textContent = 'Kötelező teendők'; td.appendChild(h);
      var ul = document.createElement('ul'); ul.className = 'tl';
      cur.teendok.forEach(function (t) { var li = document.createElement('li'); li.textContent = t; ul.appendChild(li); });
      td.appendChild(ul);
    }
    var nt = $('note'); nt.classList.remove('in'); void nt.offsetWidth; nt.classList.add('in');
    $('perc').textContent = 'Kitöltési idő: ' + cur.perc + ' perc';
    $('iktato').textContent = cur.iktato;
    if (uj) {
      hist.push([t, m]); if (hist.length > 60) hist.shift(); LS.set('hist', hist);
      stat.db++; stat.perc += cur.perc; LS.set('stat', stat);
    }
    statFrissit();
    try { history.replaceState(null, '', '#' + t + '-' + m); } catch (e) { /* file:// */ }
  }
  function statFrissit() {
    $('stDb').textContent = stat.db.toLocaleString('hu-HU');
    $('stOra').textContent = (Math.round(stat.perc / 6) / 10).toLocaleString('hu-HU');
    $('stFa').textContent = (Math.round(stat.db * 0.06 * 100) / 100).toLocaleString('hu-HU');
  }

  function papir(on) {
    $('paper').hidden = !on; $('papirBtn').setAttribute('aria-expanded', on ? 'true' : 'false');
    $('papirBtn').textContent = on ? '✕ A papír elrejtése' : '📄 Mutasd a kitöltött papírt is (ha nagyon kell)';
  }
  $('papirBtn').onclick = function () { papir($('paper').hidden); };
  $('uj').onclick = function () { mutat(ujTipus(), 1 + rnd(999999), true); window.scrollTo({ top: $('note').offsetTop - 8, behavior: 'smooth' }); };
  $('elozo').onclick = function () {
    if (hist.length < 2) { toast('Nincs előző papír. (Erről papírt kellene kiállítani.)'); return; }
    hist.pop(); var h = hist[hist.length - 1]; LS.set('hist', hist); mutat(h[0], h[1], false);
  };

  function szoveg() { return '📄 ' + cur.cim + '\n\n' + cur.leiras + (cur.teendok.length ? '\n\nKötelező teendők:\n– ' + cur.teendok.join('\n– ') : '') + '\n\nIktatószám: ' + cur.iktato + '\n\nÉrtelmetlen Dokumentum Generátor – ' + APK; }
  $('oszt').onclick = function () {
    if (!cur) return;
    var t = szoveg();
    if (isApp && window.EDG.share) { window.EDG.share(cur.cim, t); return; }
    if (navigator.share) { navigator.share({ title: cur.cim, text: t }).catch(function () {}); return; }
    if (navigator.clipboard) navigator.clipboard.writeText(t).then(function () { toast('Vágólapra másolva. Hivatalos csatornán terjeszthető.'); }, function () { toast('A másolás nem sikerült (papíron jelentendő).'); });
  };

  function sheet(cim, html) { $('sht').textContent = cim; $('shb').innerHTML = html; $('sheet').hidden = false; }
  function zar() { $('sheet').hidden = true; }
  $('shx').onclick = zar;
  $('sheet').onclick = function (e) { if (e.target === $('sheet')) zar(); };
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') zar(); });

  $('keres').onclick = function () {
    sheet('Iktatószám keresése', '<p>Minden papírnak saját iktatószáma van. Ugyanaz a szám mindig ugyanazt a papírt adja vissza – így a kollégának is megmutathatod.</p>' +
      '<label class="fl">Iktatószám<input id="iksz" inputmode="text" autocomplete="off" placeholder="pl. 0412-583921/2026/ÉRTLM" value="' + (cur ? cur.iktato : '') + '"></label>' +
      '<p class="err" id="ikerr" hidden>Ilyen iktatószám nincs. Erről hiánypótlási felhívás megy ki.</p><button class="big" id="ikok" type="button">Előkeresés az irattárból</button>');
    $('ikok').onclick = function () {
      var mm = /^\s*(\d{1,4})\s*-\s*(\d{1,6})/.exec($('iksz').value);
      if (!mm || +mm[1] >= OSSZES) { $('ikerr').hidden = false; return; }
      zar(); mutat(+mm[1], +mm[2], true);
    };
  };

  $('letolt').onclick = function () {
    sheet('Letöltés telefonra (APK)', '<div class="qr"><img src="qr-apk.svg" alt="QR-kód az APK letöltéséhez" width="220" height="220"></div>' +
      '<ol class="ol"><li>Olvasd be a QR-kódot az androidos telefon kamerájával.</li><li>Töltsd le az <b>ertelmetlen-dokumentum-generator.apk</b> fájlt.</li><li>Telepítéskor engedélyezd az „ismeretlen forrásból” telepítést (a böngészőnek / fájlkezelőnek).</li><li>Kész – a papírgyártás offline is működik.</li></ol>' +
      '<p><a href="' + APK + '" target="_blank" rel="noopener">Közvetlen letöltési link ›</a></p><p class="mut">iPhone-ra APK nem telepíthető – ott a weboldal működik.</p>');
  };

  /* induláskor: a címben lévő iktatószám, különben új papír */
  var mh = /^#(\d+)-(\d+)$/.exec(location.hash);
  if (mh && +mh[1] < OSSZES) mutat(+mh[1], +mh[2], false);
  else if (hist.length) { var h = hist[hist.length - 1]; mutat(h[0], h[1], false); }
  else mutat(ujTipus(), 1 + rnd(999999), true);
})();
