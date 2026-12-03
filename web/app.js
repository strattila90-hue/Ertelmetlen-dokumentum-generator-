/* Értelmetlen Dokumentum Generátor – felület (Ötlet · Hírek · Börze). */
'use strict';
(function () {
  var APK = 'https://github.com/strattila90-hue/Ertelmetlen-dokumentum-generator-/releases/latest/download/ertelmetlen-dokumentum-generator.apk';
  var $ = function (id) { return document.getElementById(id); };
  var LS = {
    get: function (k, d) { try { var v = localStorage.getItem('edg-' + k); return v == null ? d : JSON.parse(v); } catch (e) { return d; } },
    set: function (k, v) { try { localStorage.setItem('edg-' + k, JSON.stringify(v)); } catch (e) { /* privát mód */ } }
  };
  function el(tag, cls, txt) { var e = document.createElement(tag); if (cls) e.className = cls; if (txt != null) e.textContent = txt; return e; }
  var hist = LS.get('hist', []), stat = LS.get('stat', { db: 0, perc: 0 }), cur = null;
  var isApp = typeof window.EDG !== 'undefined';

  $('nf').textContent = OSSZES.toLocaleString('hu-HU');
  if (LS.get('story', 0)) $('story').hidden = true;
  $('storyX').onclick = function () { $('story').hidden = true; LS.set('story', 1); };

  function toast(t) {
    var e = $('toast'); e.textContent = t; e.classList.add('on');
    clearTimeout(toast.t); toast.t = setTimeout(function () { e.classList.remove('on'); }, 2600);
  }
  function rnd(n) { return Math.floor(Math.random() * n); }
  function oszt(cim, t) {
    t += '\n\n— Értelmetlen Dokumentum Generátor · ' + APK;
    if (isApp && window.EDG.share) { window.EDG.share(cim, t); return; }
    if (navigator.share) { navigator.share({ title: cim, text: t }).catch(function () {}); return; }
    if (navigator.clipboard) navigator.clipboard.writeText(t).then(function () { toast('Vágólapra másolva. Hivatalos csatornán terjeszthető.'); }, function () { toast('A másolás nem sikerült (papíron jelentendő).'); });
  }

  /* ================= Fülek ================= */
  var TABS = ['otlet', 'hirek', 'borze'];
  function tab(k) {
    TABS.forEach(function (t) {
      $('v-' + t).hidden = t !== k;
      var b = $('t-' + t); b.classList.toggle('on', t === k); b.setAttribute('aria-current', t === k ? 'page' : 'false');
    });
    LS.set('tab', k);
    if (k === 'hirek') hirek();
    if (k === 'borze') borze();
    window.scrollTo(0, 0);
  }
  document.querySelectorAll('[data-tab]').forEach(function (b) { b.onclick = function () { tab(b.dataset.tab); }; });

  /* ================= Ötlet ================= */
  function ujTipus() {
    var last = hist.slice(-40).map(function (h) { return h[0]; }), t, i = 0;
    do { t = rnd(OSSZES); } while (last.indexOf(t) >= 0 && ++i < 50);
    return t;
  }
  var RSTAMP = ['RENDSZERESÍTVE', 'KÖTELEZŐ', 'SÜRGŐS (NEM)', 'IKTATVA', 'JÓVÁHAGYVA', 'HATÁLYOS', '3 PÉLDÁNYBAN'];
  function mutat(t, m, uj) {
    cur = gyart(t, m);
    $('paper').innerHTML = cur.html;
    $('cim').textContent = cur.cim;
    $('leiras').textContent = cur.leiras;
    var td = $('teendo'); td.innerHTML = '';
    if (cur.teendok.length) {
      td.appendChild(el('div', 'kick k2', 'Kötelező teendők'));
      var ul = el('ul', 'tl');
      cur.teendok.forEach(function (x) { ul.appendChild(el('li', null, x)); });
      td.appendChild(ul);
    }
    $('perc').textContent = 'Kitöltés: ' + cur.perc + ' perc';
    $('iktato').textContent = cur.iktato;
    var rs = $('rstamp'); rs.textContent = RSTAMP[(t + m) % RSTAMP.length]; rs.style.setProperty('--rot', ((m % 17) - 8) + 'deg');
    var nt = $('note'); nt.classList.remove('in'); void nt.offsetWidth; nt.classList.add('in');
    if (uj) {
      hist.push([t, m]); if (hist.length > 60) hist.shift(); LS.set('hist', hist);
      stat.db++; stat.perc += cur.perc; LS.set('stat', stat);
    }
    $('stDb').textContent = stat.db.toLocaleString('hu-HU');
    $('stOra').textContent = (Math.round(stat.perc / 6) / 10).toLocaleString('hu-HU');
    $('stFa').textContent = (Math.round(stat.db * 0.06 * 100) / 100).toLocaleString('hu-HU');
    try { history.replaceState(null, '', '#' + t + '-' + m); } catch (e) { /* file:// */ }
  }
  function papir(on) {
    $('paper').hidden = !on; $('papirBtn').setAttribute('aria-expanded', on ? 'true' : 'false');
    $('papirBtn').textContent = on ? '✕ A papír elrejtése' : 'Mutasd a kitöltött papírt is (ha nagyon kell)';
  }
  $('papirBtn').onclick = function () { papir($('paper').hidden); };
  $('uj').onclick = function () { mutat(ujTipus(), 1 + rnd(999999), true); $('note').scrollIntoView({ behavior: 'smooth', block: 'start' }); };
  $('elozo').onclick = function () {
    if (hist.length < 2) { toast('Nincs előző papír. (Erről papírt kellene kiállítani.)'); return; }
    hist.pop(); var h = hist[hist.length - 1]; LS.set('hist', hist); mutat(h[0], h[1], false);
  };
  $('oszt').onclick = function () {
    if (!cur) return;
    oszt(cur.cim, '📄 ' + cur.cim + '\n\n' + cur.leiras + (cur.teendok.length ? '\n\nKötelező teendők:\n– ' + cur.teendok.join('\n– ') : '') + '\n\nIktatószám: ' + cur.iktato);
  };

  function sheet(cim, html) { $('sht').textContent = cim; $('shb').innerHTML = html; $('sheet').hidden = false; }
  function zar() { $('sheet').hidden = true; }
  $('shx').onclick = zar;
  $('sheet').onclick = function (e) { if (e.target === $('sheet')) zar(); };
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') zar(); });

  $('keres').onclick = function () {
    sheet('Iktatószám keresése', '<p>Minden papírnak saját iktatószáma van. Ugyanaz a szám mindig ugyanazt a papírt adja vissza.</p>' +
      '<label class="fl" for="iksz">Iktatószám</label><input id="iksz" autocomplete="off" placeholder="pl. 0412-583921/2026/ÉRTLM" value="' + (cur ? cur.iktato : '') + '">' +
      '<p class="err" id="ikerr" hidden>Ilyen iktatószám nincs. Erről hiánypótlási felhívás megy ki.</p><button class="big" id="ikok" type="button">Előkeresés az irattárból</button>');
    $('ikok').onclick = function () {
      var mm = /^\s*(\d{1,4})\s*-\s*(\d{1,6})/.exec($('iksz').value);
      if (!mm || +mm[1] >= OSSZES) { $('ikerr').hidden = false; return; }
      zar(); mutat(+mm[1], +mm[2], true);
    };
  };
  $('letolt').onclick = function () {
    sheet('Letöltés telefonra (APK)', '<div class="qr"><img src="qr-apk.svg" alt="QR-kód az APK letöltéséhez" width="220" height="220"></div>' +
      '<ol class="ol"><li>Olvasd be a QR-kódot androidos telefonnal.</li><li>Töltsd le az APK-t.</li><li>Telepítéskor engedélyezd az „ismeretlen forrásból” telepítést.</li><li>Kész – offline is működik.</li></ol>' +
      '<p><a href="' + APK + '" target="_blank" rel="noopener">Közvetlen letöltési link ›</a></p><p class="mut">iPhone-ra APK nem telepíthető.</p>');
  };

  /* ================= Hírek ================= */
  var hNap = 0; // 0 = ma, -1 = tegnap…
  function napDatum(n) { var d = new Date(); d.setHours(12, 0, 0, 0); d.setDate(d.getDate() + n); return d; }
  function hirek() {
    var d = napDatum(hNap), l = napiHirek(d), box = $('hList');
    $('hDate').textContent = (hNap === 0 ? 'Mai kiadás · ' : hNap === -1 ? 'Tegnapi kiadás · ' : '') + dlong(d);
    $('hNext').disabled = hNap >= 0;
    var tt = l.map(function (h) { return '★ ' + h.cim; }).join('\u2003\u2003') + '\u2003\u2003'; $('hTick').textContent = tt + tt;
    box.innerHTML = '';
    l.forEach(function (h, i) {
      var a = el('article', 'hir' + (i === 0 ? ' fo' : ''));
      var top = el('div', 'hk');
      top.appendChild(el('span', 'kat k-' + h.kat.toLowerCase().replace(/[^a-záéíóöőúüű]/g, ''), h.kat));
      top.appendChild(el('span', 'hido', h.ido));
      a.appendChild(top);
      a.appendChild(el('h3', 'hc', h.cim));
      a.appendChild(el('p', 'hl', h.lead));
      var b = el('button', 'mini', 'Továbbküldöm ›'); b.type = 'button';
      b.onclick = function () { oszt(h.cim, '📰 ' + h.cim + '\n\n' + h.lead + '\n\n(Értelmetlen Híradó, ' + dlong(d) + ')'); };
      a.appendChild(b);
      box.appendChild(a);
    });
  }
  $('hPrev').onclick = function () { hNap--; hirek(); };
  $('hNext').onclick = function () { if (hNap < 0) { hNap++; hirek(); } };

  /* ================= Börze ================= */
  var szav = LS.get('szav', {}), sajat = LS.get('sajat', []);
  function otletKartya(o, en) {
    var a = el('article', 'otl' + (en ? ' en' : ''));
    var h = el('div', 'oh');
    h.appendChild(el('span', 'ok', en ? 'Saját ötletem' : o.ki));
    h.appendChild(el('span', 'ob', en ? new Date(o.ts).toLocaleDateString('hu-HU') : o.beo));
    a.appendChild(h);
    a.appendChild(el('p', 'ot', o.txt));
    if (o.reak) a.appendChild(el('p', 'or', o.reak));
    var r = el('div', 'orow');
    if (!en) {
      var on = !!szav[o.id];
      var v = el('button', 'vote' + (on ? ' on' : ''), '▲ ' + (o.pont + (on ? 1 : 0))); v.type = 'button';
      v.setAttribute('aria-pressed', on ? 'true' : 'false'); v.setAttribute('aria-label', 'Szavazat, ' + (o.pont + (on ? 1 : 0)) + ' pont');
      v.onclick = function () { if (szav[o.id]) delete szav[o.id]; else szav[o.id] = 1; LS.set('szav', szav); borze(); };
      r.appendChild(v);
    }
    var s = el('button', 'mini', 'Továbbküldöm ›'); s.type = 'button';
    s.onclick = function () { oszt('Értelmetlen ötlet', '💡 Ötletbörze: ' + o.txt + (en ? '' : '\n(' + o.ki + ')')); };
    r.appendChild(s);
    if (en) {
      var x = el('button', 'mini del', 'Visszavonom'); x.type = 'button';
      x.onclick = function () { sajat = sajat.filter(function (q) { return q.ts !== o.ts; }); LS.set('sajat', sajat); borze(); toast('Visszavonva. (A visszavonásról nem készült papír – kivételesen.)'); };
      r.appendChild(x);
    }
    a.appendChild(r);
    return a;
  }
  function borze() {
    var s = $('bSajat'); s.innerHTML = '';
    if (sajat.length) { s.appendChild(el('h3', 'sh', 'Beadott ötleteim')); sajat.slice().reverse().forEach(function (o) { s.appendChild(otletKartya(o, true)); }); }
    var b = $('bList'); b.innerHTML = '';
    napiBorze(napDatum(0)).forEach(function (o) { b.appendChild(otletKartya(o, false)); });
  }
  $('bTxt').oninput = function () { $('bCnt').textContent = $('bTxt').value.length + ' / 300'; };
  $('bForm').onsubmit = function (e) {
    e.preventDefault();
    var t = $('bTxt').value.trim();
    if (t.length < 8) { toast('Ez túl rövid. Egy rendes ötlet legalább 3 oldal (de 8 betű is elég).'); return; }
    sajat.push({ txt: t, ts: Date.now(), reak: B_REAKC[rnd(B_REAKC.length)] });
    if (sajat.length > 50) sajat.shift();
    LS.set('sajat', sajat); $('bTxt').value = ''; $('bCnt').textContent = '0 / 300';
    borze(); toast('Beadva 3 példányban. Elbírálás: kb. 75 év.');
  };

  /* ================= Indulás ================= */
  var mh = /^#(\d+)-(\d+)$/.exec(location.hash);
  if (mh && +mh[1] < OSSZES) mutat(+mh[1], +mh[2], false);
  else if (hist.length) { var h0 = hist[hist.length - 1]; mutat(h0[0], h0[1], false); }
  else mutat(ujTipus(), 1 + rnd(999999), true);
  var t0 = LS.get('tab', 'otlet');
  tab(mh || TABS.indexOf(t0) < 0 ? 'otlet' : t0);
})();
