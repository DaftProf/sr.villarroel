/* =====================================================================
   🎓 SÉANCE EN DIRECT – CLASSE ORIENTATION (côté élève)
   Chargé par compte.js quand l'élève est connecté.
   L'élève tape le code donné par le professeur : son écran (l'activité
   telle qu'il la voit) est envoyé au professeur pendant la séance.
   Le code reste actif d'une activité à l'autre (3 h au plus).
   ===================================================================== */
(function () {
  'use strict';
  if (window.__ORS__) return; window.__ORS__ = 1;
  var ME = window.ORC_ME; if (!ME) return;

  var DIR = (function () { var s = document.currentScript || document.querySelector('script[src*="seance.js"]'); return s ? s.src.replace(/[^\/]*$/, '') : location.href.replace(/[^\/]*$/, ''); })();
  var LIBS = DIR + '../../classe/net-libs.js';
  var BROKERS = ['wss://broker.emqx.io:8084/mqtt', 'wss://broker.hivemq.com:8884/mqtt'];
  var LK = 'or-live', DUREE = 3 * 3600 * 1000;
  var PAGE = decodeURIComponent(location.pathname.split('/').pop() || '');
  var MAX_SNAP = 240000; // taille maximale d'un écran envoyé (caractères)
  var ID = 'or-' + Math.random().toString(36).slice(2, 10);
  try { var old = JSON.parse(sessionStorage.getItem('ors-id') || 'null'); if (old) ID = old; else sessionStorage.setItem('ors-id', JSON.stringify(ID)); } catch (e) {}

  function lsGet(k) { try { return JSON.parse(localStorage.getItem(k) || 'null'); } catch (e) { return null; } }
  function lsSet(k, v) { try { if (v == null) localStorage.removeItem(k); else localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} }
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function topic(code, dir) { return 'sv-orient/' + code.toLowerCase() + '/' + dir; }

  /* ---------- interface ---------- */
  var st = document.createElement('style');
  st.textContent = '#orc-badge #ors-btn,#ors-btn{border:0;border-radius:9px;padding:5px 9px;background:#2a9d8f;color:#fff;font:700 12px "Segoe UI",Arial,sans-serif;cursor:pointer}' +
    '#orc-badge #ors-btn.on{background:#43aa8b}#orc-badge #ors-btn.wait{background:#e9c46a;color:#1c2635}' +
    '#ors-voile{position:fixed;inset:0;z-index:10000;background:rgba(15,34,54,.85);display:flex;align-items:center;justify-content:center;padding:16px;font-family:"Segoe UI",Arial,sans-serif}' +
    '#ors-voile .bx{background:#fff;color:#1c2635;border-radius:20px;max-width:380px;width:100%;padding:22px 24px;box-shadow:0 10px 40px rgba(0,0,0,.4);text-align:center}' +
    '#ors-voile h2{margin:0 0 6px;color:#235b8c;font-size:21px}#ors-voile p{margin:6px 0;font-size:14.5px;line-height:1.4}' +
    '#ors-voile input{width:100%;box-sizing:border-box;border:2px solid #d5dbe3;border-radius:12px;padding:10px;font:800 26px "Segoe UI",Arial,sans-serif;letter-spacing:6px;text-align:center;text-transform:uppercase;margin:10px 0}' +
    '#ors-voile .act{display:flex;gap:8px;justify-content:center;margin-top:8px}#ors-voile button{border:0;border-radius:12px;padding:10px 16px;font:800 15px "Segoe UI",Arial,sans-serif;cursor:pointer}' +
    '#ors-voile .b1{background:#235b8c;color:#fff}#ors-voile .b2{background:#eef2f6;color:#1c2635}#ors-voile .b3{background:#fde4dc;color:#9c3a1f}' +
    '#ors-toast{position:fixed;left:50%;top:18px;transform:translateX(-50%);z-index:10001;max-width:560px;width:calc(100% - 32px);background:#1c2635;color:#fff;border-radius:16px;padding:14px 18px;font:600 17px "Segoe UI",Arial,sans-serif;box-shadow:0 10px 30px rgba(0,0,0,.35);display:none;text-align:center;line-height:1.4}' +
    '#ors-toast button{display:block;margin:10px auto 0;border:0;border-radius:10px;padding:6px 14px;background:#e76f51;color:#fff;font:700 14px "Segoe UI",Arial,sans-serif;cursor:pointer}' +
    '#ors-gom{border:0;border-radius:9px;padding:5px 9px;background:#fff3c4;color:#7a5200;font:700 12px "Segoe UI",Arial,sans-serif;cursor:pointer}' +
    '#ors-win{position:fixed;inset:0;z-index:10002;display:flex;align-items:center;justify-content:center;background:rgba(15,34,54,.6);font-family:"Segoe UI",Arial,sans-serif;animation:orsF .3s}' +
    '#ors-win .bx{background:#fff;border-radius:24px;padding:26px 34px;text-align:center;box-shadow:0 10px 50px rgba(0,0,0,.4);animation:orsP .5s cubic-bezier(.2,1.6,.4,1)}' +
    '#ors-win .rond{width:150px;height:150px;margin:0 auto 12px;border-radius:50%;background:radial-gradient(circle at 35% 30%,#fff,#ffe082 60%,#ffb300);border:6px solid #fff;box-shadow:0 0 0 4px #f9a825,0 6px 18px rgba(0,0,0,.25);display:flex;align-items:center;justify-content:center;font-size:76px}' +
    '#ors-win b{display:block;font-size:22px;color:#235b8c}#ors-win small{display:block;margin-top:6px;color:#567;font-size:14px}' +
    '#ors-album .gl{display:flex;flex-wrap:wrap;gap:12px;justify-content:center;margin:12px 0}#ors-album .g{width:96px;text-align:center;font-size:12px;color:#456}' +
    '#ors-album .g span{display:flex;width:70px;height:70px;margin:0 auto 4px;border-radius:50%;align-items:center;justify-content:center;font-size:36px;background:radial-gradient(circle at 35% 30%,#fff,#ffe082 60%,#ffb300);box-shadow:0 0 0 3px #f9a825}' +
    '@keyframes orsF{from{opacity:0}}@keyframes orsP{from{transform:scale(.3)}}' +
    '@media print{#ors-gom,#ors-win{display:none!important}}' +
    '@media print{#ors-btn,#ors-voile,#ors-toast{display:none!important}}';
  document.head.appendChild(st);

  var LIVE = null; // {code, st, mq, bi}
  function bouton() {
    var b = document.getElementById('ors-btn');
    if (!b) {
      var bad = document.getElementById('orc-badge'); if (!bad) return;
      b = document.createElement('button'); b.type = 'button'; b.id = 'ors-btn';
      bad.insertBefore(b, document.getElementById('orc-out'));
      b.onclick = function () { if (LIVE) infos(); else rejoindre(); };
    }
    b.className = LIVE ? (LIVE.st === 'on' ? 'on' : 'wait') : '';
    b.textContent = LIVE ? (LIVE.st === 'on' ? '🎓 Séance ' + LIVE.code + ' ✔' : '🎓 Connexion…') : '🎓 Séance en classe';
  }
  /* ---------- gommettes (gardées dans le compte de l'élève) ---------- */
  var GK = 'orientation-gommettes';
  function mesGoms() { var l = lsGet(GK); return Array.isArray(l) ? l : []; }
  function boutonGom() {
    var n = mesGoms().length, b = document.getElementById('ors-gom');
    if (!n) { if (b) b.remove(); return; }
    if (!b) {
      var bad = document.getElementById('orc-badge'); if (!bad) return;
      b = document.createElement('button'); b.type = 'button'; b.id = 'ors-gom'; b.title = 'Mes gommettes';
      bad.insertBefore(b, document.getElementById('ors-btn') || document.getElementById('orc-out'));
      b.onclick = album;
    }
    b.textContent = '🏅 ' + n;
  }
  function album() {
    var l = mesGoms().slice().reverse();
    var v = voile('<div id="ors-album"><h2>🏅 Mes gommettes (' + l.length + ')</h2><div class="gl">' + l.map(function (g) {
      return '<div class="g"><span>' + esc(g.e || '🏅') + '</span>' + esc(g.l || '') + '<br><small>' + (g.t ? new Date(g.t).toLocaleDateString('fr-FR') : '') + '</small></div>'; }).join('') +
      '</div></div><div class="act"><button type="button" class="b1" data-a="ok">Fermer</button></div>');
    v.querySelector('[data-a="ok"]').onclick = fermer;
  }
  function gommette(g) {
    if (!g || !g.e) return;
    var l = mesGoms(); if (l.some(function (x) { return x.t === g.t && x.id === g.id; })) return;
    l.push({ id: g.id, e: g.e, l: g.l, t: g.t || Date.now(), page: PAGE });
    try { localStorage.setItem(GK, JSON.stringify(l)); } catch (e) {}
    boutonGom();
    var w = document.getElementById('ors-win'); if (w) w.remove();
    w = document.createElement('div'); w.id = 'ors-win';
    w.innerHTML = '<div class="bx"><div class="rond">' + esc(g.e) + '</div><b>Bravo ! Nouvelle gommette</b><small>« ' + esc(g.l) + ' » · ton professeur te l\'a donnée</small><small>Elle reste dans ton compte : bouton 🏅 en bas.</small></div>';
    document.body.appendChild(w); w.onclick = function () { w.remove(); }; setTimeout(function () { if (w.parentNode) w.remove(); }, 8000);
  }

  function voile(html) {
    var v = document.getElementById('ors-voile'); if (v) v.remove();
    v = document.createElement('div'); v.id = 'ors-voile'; v.innerHTML = '<div class="bx">' + html + '</div>';
    document.body.appendChild(v); return v;
  }
  function fermer() { var v = document.getElementById('ors-voile'); if (v) v.remove(); }
  function rejoindre() {
    var v = voile('<h2>🎓 Séance en classe</h2><p>Tape le code donné par ton professeur.</p><input maxlength="6" autocomplete="off" spellcheck="false" placeholder="CODE"><div class="act"><button type="button" class="b2" data-a="non">Annuler</button><button type="button" class="b1" data-a="ok">Rejoindre</button></div>');
    var inp = v.querySelector('input'); setTimeout(function () { inp.focus(); }, 50);
    var go = function () { var c = inp.value.trim().toUpperCase(); if (c.length < 4) { inp.focus(); return; } fermer(); connecter(c); };
    v.querySelector('[data-a="ok"]').onclick = go; v.querySelector('[data-a="non"]').onclick = fermer;
    inp.onkeydown = function (e) { if (e.key === 'Enter') go(); };
  }
  function infos() {
    var v = voile('<h2>🎓 Séance ' + esc(LIVE.code) + '</h2><p>' + (LIVE.st === 'on' ? '✅ Tu es connecté(e) à ton professeur.' : '⏳ Connexion en cours…') + '</p><p style="color:#567">Pendant la séance, ton professeur voit ton écran sur cette activité.</p><div class="act"><button type="button" class="b3" data-a="q">Quitter la séance</button><button type="button" class="b1" data-a="ok">OK</button></div>');
    v.querySelector('[data-a="ok"]').onclick = fermer;
    v.querySelector('[data-a="q"]').onclick = function () { fermer(); quitter(true); };
  }
  function toast(t, garder) {
    var el = document.getElementById('ors-toast');
    if (!el) { el = document.createElement('div'); el.id = 'ors-toast'; document.body.appendChild(el); }
    el.innerHTML = esc(t) + (garder ? '<button type="button">OK</button>' : '');
    el.style.display = 'block'; clearTimeout(el._t);
    if (garder) el.querySelector('button').onclick = function () { el.style.display = 'none'; };
    else el._t = setTimeout(function () { el.style.display = 'none'; }, 6000);
  }

  /* ---------- connexion ---------- */
  function libs() {
    if (window.mqtt) return Promise.resolve();
    return new Promise(function (ok, ko) { var s = document.createElement('script'); s.src = LIBS; s.onload = ok; s.onerror = ko; document.head.appendChild(s); });
  }
  function connecter(code, discret) {
    if (LIVE) quitter(false);
    LIVE = { code: code, st: 'wait', bi: 0 }; bouton();
    lsSet(LK, { code: code, t: Date.now() });
    libs().then(function () { brancher(LIVE); }).catch(function () { LIVE.st = 'off'; bouton(); if (!discret) toast('Impossible de se connecter à la séance (réseau).'); });
  }
  function brancher(L) {
    if (L !== LIVE) return;
    var essais = 0;
    try { L.mq = window.mqtt.connect(BROKERS[L.bi % BROKERS.length], { clientId: 'el-' + ID + '-' + (L.bi), reconnectPeriod: 4000, connectTimeout: 8000 }); } catch (e) { return; }
    var bascule = setTimeout(function () { if (L === LIVE && L.st !== 'on') { try { L.mq.end(true); } catch (e) {} L.bi++; brancher(L); } }, 10000);
    L.mq.on('connect', function () {
      clearTimeout(bascule); if (L !== LIVE) return;
      L.mq.subscribe(topic(L.code, 'down')); L.st = 'on'; bouton();
      envoyer({ t: 'hello' }); etatEcran(true);
    });
    L.mq.on('close', function () { if (L === LIVE && L.st === 'on') { L.st = 'wait'; bouton(); } });
    L.mq.on('message', function (t, p) { try { var d = JSON.parse(p.toString()); if (!d.to || d.to === '*' || d.to === ID) recu(d); } catch (e) {} });
  }
  function envoyer(m) {
    if (!LIVE || !LIVE.mq || LIVE.st !== 'on') return false;
    m.id = ID; m.p = ME.prenom; m.i = ME.initiale; m.page = PAGE; m.titre = document.title;
    try { LIVE.mq.publish(topic(LIVE.code, 'up'), JSON.stringify(m)); return true; } catch (e) { return false; }
  }
  function quitter(dire) {
    if (!LIVE) return;
    if (dire) envoyer({ t: 'bye' });
    try { LIVE.mq && LIVE.mq.end(true); } catch (e) {}
    LIVE = null; lsSet(LK, null); bouton();
  }
  function recu(d) {
    if (d.t === 'hello?') { envoyer({ t: 'hello' }); etatEcran(true); }
    else if (d.t === 'snap?') etatEcran(true);
    else if (d.t === 'msg') toast('💬 Professeur : ' + d.text, true);
    else if (d.t === 'go' && d.page) {
      if (d.page === PAGE) { toast('📍 Ton professeur te demande de rester sur cette activité.'); return; }
      toast('➡️ Ton professeur t\'envoie sur une autre activité…');
      setTimeout(function () { location.href = DIR + encodeURIComponent(d.page); }, 1200);
    }
    else if (d.t === 'gom') gommette(d.g);
    else if (d.t === 'end') { quitter(false); toast('La séance est terminée. Ton travail reste enregistré.', true); }
  }

  /* ---------- écran de l'élève ---------- */
  function capture() {
    var src = document.documentElement, cl = src.cloneNode(true), prive = [];
    var ta = src.getElementsByTagName('*'), tb = cl.getElementsByTagName('*');
    for (var n = 0; n < ta.length && n < tb.length; n++) { if (ta[n].scrollTop > 0) tb[n].setAttribute('data-ors-st', Math.round(ta[n].scrollTop)); }
    var a = src.querySelectorAll('input, textarea, select'), b = cl.querySelectorAll('input, textarea, select');
    for (var i = 0; i < a.length && i < b.length; i++) {
      var x = a[i], y = b[i];
      if (x.tagName === 'TEXTAREA') y.textContent = x.value;
      else if (x.tagName === 'SELECT') { for (var j = 0; j < x.options.length; j++) { if (x.options[j].selected) y.options[j].setAttribute('selected', ''); else y.options[j].removeAttribute('selected'); } }
      else if (x.type === 'checkbox' || x.type === 'radio') { if (x.checked) y.setAttribute('checked', ''); else y.removeAttribute('checked'); }
      else if (x.type === 'password') y.setAttribute('value', '');
      else if (x.type === 'tel' || x.type === 'email') { y.setAttribute('value', x.value ? '••• masqué •••' : ''); if (x.value.trim().length > 4) prive.push(x.value.trim()); }
      else y.setAttribute('value', x.value);
    }
    Array.prototype.forEach.call(cl.querySelectorAll('script, noscript, #orc-badge, #orc-voile, #ors-voile, #ors-toast, link[rel="preconnect"]'), function (n) { n.remove(); });
    Array.prototype.forEach.call(cl.querySelectorAll('iframe, video, audio'), function (n) {
      var d = document.createElement('div'); d.textContent = n.tagName === 'IFRAME' ? '▶️ vidéo' : '🔊 média';
      d.setAttribute('style', 'background:#e7edf3;color:#567;display:flex;align-items:center;justify-content:center;min-height:120px;border-radius:10px;font:600 15px sans-serif');
      n.parentNode.replaceChild(d, n);
    });
    Array.prototype.forEach.call(cl.querySelectorAll('*'), function (n) {
      for (var k = n.attributes.length - 1; k >= 0; k--) { if (/^on/i.test(n.attributes[k].name)) n.removeAttribute(n.attributes[k].name); }
    });
    var base = cl.ownerDocument.createElement('base'); base.setAttribute('href', location.href.split('#')[0]);
    var head = cl.querySelector('head'); if (head) head.insertBefore(base, head.firstChild);
    var html = '<!DOCTYPE html>' + cl.outerHTML;
    // téléphone et mail de l'élève : jamais envoyés, même dans l'aperçu du CV ou de la lettre
    prive.forEach(function (v) { html = html.split(esc(v)).join('••• masqué •••').split(v).join('••• masqué •••'); });
    return html;
  }
  function hache(s) { var h = 0; for (var i = 0; i < s.length; i++) { h = (h * 31 + s.charCodeAt(i)) | 0; } return h + ':' + s.length; }
  function compresser(s) {
    if (!window.CompressionStream || !window.TextEncoder) return Promise.resolve({ z: '', s: s });
    var flux = new Blob([new TextEncoder().encode(s)]).stream().pipeThrough(new CompressionStream('gzip'));
    return new Response(flux).arrayBuffer().then(function (buf) {
      var u = new Uint8Array(buf), bin = '', pas = 0x8000;
      for (var i = 0; i < u.length; i += pas) bin += String.fromCharCode.apply(null, u.subarray(i, i + pas));
      return { z: 'gz', s: btoa(bin) };
    }).catch(function () { return { z: '', s: s }; });
  }
  var dernier = '', minute = null, ABSENT = false, occupe = false;
  function etatEcran(force) {
    if (!LIVE || LIVE.st !== 'on') return;
    if (minute && !force) return; // un envoi est déjà prévu : il partira avec l'écran à jour
    clearTimeout(minute);
    minute = setTimeout(function () {
      minute = null;
      if (occupe) { etatEcran(force); return; }
      var html; try { html = capture(); } catch (e) { html = ''; }
      var k = hache(html), msg = { t: 'state', y: Math.round(window.scrollY), sh: document.documentElement.scrollHeight, vw: window.innerWidth, vh: window.innerHeight, away: ABSENT, k: k };
      if (!html || (k === dernier && !force)) { envoyer(msg); return; }
      occupe = true;
      compresser(html).then(function (c) {
        occupe = false;
        if (c.s.length > MAX_SNAP) { msg.big = 1; envoyer(msg); return; }
        msg.z = c.z; msg.s = c.s; if (envoyer(msg)) dernier = k;
      });
    }, force ? 50 : 1500);
  }
  function surveiller() {
    try { new MutationObserver(function () { if (LIVE) etatEcran(); }).observe(document.body, { subtree: true, childList: true, attributes: true, characterData: true }); } catch (e) {}
    document.addEventListener('input', function () { if (LIVE) etatEcran(); }, true);
    document.addEventListener('change', function () { if (LIVE) etatEcran(); }, true);
    window.addEventListener('scroll', function () { if (LIVE) etatEcran(); }, { passive: true });
    window.addEventListener('resize', function () { if (LIVE) etatEcran(); });
    document.addEventListener('visibilitychange', function () { ABSENT = document.hidden; if (LIVE) etatEcran(true); });
    window.addEventListener('pagehide', function () { if (LIVE) envoyer({ t: 'state', away: true, partie: 1 }); });
    setInterval(function () { if (LIVE && LIVE.st === 'on') etatEcran(); }, 10000);
  }

  function demarrer() {
    bouton(); boutonGom(); surveiller();
    var l = lsGet(LK);
    if (l && l.code && Date.now() - l.t < DUREE) connecter(l.code, true);
  }
  var essai = 0;
  (function attendre() { if (document.getElementById('orc-badge')) demarrer(); else if (essai++ < 50) setTimeout(attendre, 100); })();
  window.ORS = { etat: function () { return LIVE ? { code: LIVE.code, st: LIVE.st } : null; } };
})();
