/* Fiche de classe (professeur) : minuteur, accès aux élèves (séance en direct),
   attribution du vocabulaire et de la grammaire obligatoires, groupes.
   Le tableau de bord est seance.html, ouvert dans un panneau de la fiche. */
(function () {
  'use strict';
  if (window.__SVPROF) return; window.__SVPROF = 1;
  var $ = function (s, r) { return (r || document).querySelector(s); }, $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  var esc = function (s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); };
  var sc = document.currentScript || $$('script[src*="fiche-classe-prof"]')[0];
  var SRC_DIR = sc ? sc.src.replace(/[^\/]*$/, '') : 'https://daftprof.github.io/sr.villarroel/classe/';
  var QS = new URLSearchParams(location.search);
  var SEANCE = SRC_DIR.replace(/classe\/$/, 'docs/Prof/seance.html');
  var FID = (location.pathname.split('/').pop() || '').replace(/\.html?$/, '');
  var NIV = /^T_/.test(FID) ? 'TAB' : /^1_/.test(FID) ? '1BC' : '';
  var lsGet = function (k, d) { try { var v = localStorage.getItem(k); return v == null ? d : JSON.parse(v); } catch (e) { return d; } };
  var lsSet = function (k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} };

  /* ---------- styles ---------- */
  var css = [
    '.svp-bar{position:fixed;right:10px;top:10px;z-index:9200;display:flex;gap:8px;align-items:center;touch-action:none}',
    '.svp-bar .svp-grip,.svp-timer{cursor:grab}.svp-grip{font-size:18px;color:#1a3a6b;background:#fff;border-radius:999px;padding:6px 9px;box-shadow:0 3px 12px rgba(0,0,0,.25);user-select:none}',
    '.svp-bar button{font:inherit;font-size:16px;font-weight:700;border:none;border-radius:999px;padding:10px 16px;cursor:pointer;box-shadow:0 3px 12px rgba(0,0,0,.25)}',
    '.svp-el{background:#1565c0;color:#fff}',
    '.svp-tm{background:#fff;color:#1a3a6b;border:2px solid #1a3a6b!important}',
    '.svp-code{background:#fff;color:#1a3a6b;border-radius:12px;padding:6px 12px;font-weight:800;box-shadow:0 3px 12px rgba(0,0,0,.25);display:none;font-size:15px}',
    '.svp-code b{font-size:22px;letter-spacing:4px}',
    '.svp-ov{position:fixed;inset:0;z-index:9500;background:rgba(10,20,40,.6);display:none}',
    '.svp-ov.on{display:block}',
    '.svp-ov .in{position:absolute;inset:2vh 1.5vw;background:#eef2f8;border-radius:14px;overflow:hidden;display:flex;flex-direction:column}',
    '.svp-ov .top{display:flex;align-items:center;gap:10px;padding:6px 10px;background:#1a3a6b;color:#fff}',
    '.svp-ov .top b{flex:1}',
    '.svp-ov .top button{font:inherit;border:none;border-radius:8px;padding:6px 12px;cursor:pointer;font-weight:700}',
    '.svp-ov iframe{flex:1;border:0;width:100%}',
    '.svp-timer{position:fixed;top:10px;left:50%;transform:translateX(-50%);z-index:9100;background:#1a3a6b;color:#fff;font-weight:800;font-size:40px;padding:4px 22px;border-radius:16px;box-shadow:0 4px 16px rgba(0,0,0,.35);display:none;cursor:pointer}',
    '.svp-timer .svp-res{font:inherit;font-size:16px;font-weight:800;border:none;border-radius:999px;padding:6px 14px;margin-left:10px;background:#2e7d32;color:#fff;cursor:pointer;vertical-align:middle}',
    '.svp-timer small{font-size:16px;font-weight:600;opacity:.9}',
    '.svp-timer.low{background:#e65100}.svp-timer.end{background:#c62828;animation:svpp 1s infinite}.svp-timer.pause{opacity:.75}',
    '@keyframes svpp{50%{transform:translateX(-50%) scale(1.08)}}',
    '.svp-pop{position:fixed;right:10px;top:64px;z-index:9200;background:#fff;border-radius:14px;box-shadow:0 6px 24px rgba(0,0,0,.3);padding:12px 14px;width:320px;display:none}',
    '.svp-pop.on{display:block}',
    '.svp-pop h4{margin:0 0 8px;color:#1a3a6b}',
    '.svp-pop .r{display:flex;flex-wrap:wrap;gap:6px;margin:6px 0;align-items:center}',
    '.svp-pop button{font:inherit;font-size:14px;border:none;border-radius:8px;padding:6px 10px;cursor:pointer;background:#e8edf5;color:#1a3a6b;font-weight:600}',
    '.svp-pop button.pri{background:#1565c0;color:#fff}',
    '.svp-pop input{font:inherit;width:62px;padding:5px;border:2px solid #c7d6ee;border-radius:8px}',
    '.svp-pop input.lab{width:100%}',
    '.svp-att{margin-top:8px;width:100%}'
  ].join('\n');
  var st = document.createElement('style'); st.textContent = css; document.head.appendChild(st);

  /* ---------- présentation commune des fiches : Tarea en casa en jaune, encadré « En clase » ---------- */
  (function () {
    var st = document.createElement('style');
    st.textContent = '.box.tarea{background:#fffbe6!important;border:1px solid #f3d27a!important;border-left:6px solid #f2c94c!important}' +
      '.box.tarea b.t,.box.tarea .t{color:#5a4300!important}' +
      '.svu-ec{display:inline-block;margin:0 0 8px;padding:4px 12px;border-radius:8px;background:#dbe7f5;color:#1a3a6b;font-weight:800;font-size:15px}';
    document.head.appendChild(st);
    function unify() {
      var root = document.getElementById('app') || document.body;
      var boxes = Array.prototype.slice.call(root.querySelectorAll('.box'));
      var cons = null, tar = root.querySelector('.box.tarea');
      if (tar) { var n = tar.nextElementSibling; while (n && !(n.classList && n.classList.contains('box'))) n = n.nextElementSibling; if (n && !n.classList.contains('obj') && !n.id) cons = n; }
      if (!cons) cons = boxes.filter(function (b) { return !b.id && !b.classList.contains('tarea') && !b.classList.contains('obj') && (b.querySelector('.gx') || b.querySelector('.ej')); })[0] || null;
      if (!cons || cons.querySelector('.enclase, .svu-ec')) return;
      // « En clase : » écrit dans la consigne elle-même : on l'enlève, l'étiquette le remplace
      Array.prototype.slice.call(cons.querySelectorAll('b, strong')).forEach(function (b) { if (/^\s*En clase\s*:?\s*$/i.test(b.textContent)) b.remove(); });
      var w = document.createTreeWalker(cons, NodeFilter.SHOW_TEXT), tn; while ((tn = w.nextNode())) { if (/^\s*En clase\s*:\s*/i.test(tn.nodeValue)) { tn.nodeValue = tn.nodeValue.replace(/^\s*En clase\s*:\s*/i, ''); break; } }
      var lab = document.createElement('div'); lab.className = 'svu-ec'; lab.textContent = '🏫 En clase';
      cons.insertBefore(lab, cons.firstChild);
    }
    var tries = 0, t = setInterval(function () { unify(); if (++tries > 8) clearInterval(t); }, 400);
  })();

  /* ---------- barre ---------- */
  var bar = document.createElement('div'); bar.className = 'svp-bar';
  bar.innerHTML = '<span class="svp-grip" title="Glisser pour déplacer">✥</span><span class="svp-code"></span><button type="button" class="svp-tm" title="Minuteur">⏱️</button><button type="button" class="svp-el">👥 Élèves</button>';
  document.body.appendChild(bar);
  var codeEl = $('.svp-code', bar);

  /* ---------- panneau élèves (seance.html intégré) ---------- */
  var ov = document.createElement('div'); ov.className = 'svp-ov';
  ov.innerHTML = '<div class="in"><div class="top"><b>👥 Mes élèves – séance en direct</b><button type="button" data-a="grp">👥 Groupes</button><button type="button" data-a="att">📌 Attribuer le choix de ma fiche</button><button type="button" data-a="close">↩️ Revenir à ma fiche</button></div></div>';
  document.body.appendChild(ov);
  var ifr = null, SESSION = null;
  function frame() {
    if (ifr) return ifr;
    ifr = document.createElement('iframe');
    var u = SEANCE + '?embed=1' + (NIV ? '&c=' + NIV : '') + (QS.has('testbus') ? '&testbus=1' : '');
    // pas de reprise automatique : l'accueil du tableau de bord propose « Reprendre une séance » ou une nouvelle séance
    ifr.src = u; $('.in', ov).appendChild(ifr);
    return ifr;
  }
  function toFrame(m) { var f = frame(); var send = function () { try { f.contentWindow.postMessage(Object.assign({ svc: 1 }, m), '*'); } catch (e) {} }; if (f._ok) send(); else (f._q = f._q || []).push(send); }
  function openPanel(p) { frame(); ov.classList.add('on'); if (p) toFrame({ sv: 'panel', p: p }); }
  $('.svp-el', bar).onclick = function () { openPanel(); };
  $('[data-a="close"]', ov).onclick = function () { ov.classList.remove('on'); };
  $('[data-a="grp"]', ov).onclick = function () { toFrame({ sv: 'panel', p: 'grp' }); };
  $('[data-a="att"]', ov).onclick = function () { toFrame({ sv: 'sel', sel: selection(), open: true }); };

  /* ---------- choix de la fiche (vocabulaire + grammaire) ---------- */
  function selection() {
    var V = $$('#drop .chip').map(function (c) { var x = c.cloneNode(true); $$('button', x).forEach(function (b) { b.remove(); }); return x.textContent.trim(); }).filter(Boolean);
    var G = $$('#gramList .gitem').map(function (d) { var l = $('.lbl', d), s = $('select', d); return [l ? l.textContent.trim() : '', s ? +s.value : 0]; }).filter(function (x) { return x[0] && x[1] > 0; });
    return { v: V, g: G };
  }
  var aside = $('#reset');
  if (aside) {
    var ab = document.createElement('button'); ab.type = 'button'; ab.className = 'btn svp-att'; ab.textContent = '📌 Attribuer aux élèves…';
    ab.title = 'Envoyer ce vocabulaire et cette grammaire obligatoires à la classe, à un groupe ou à un élève';
    aside.parentNode.insertBefore(ab, aside.nextSibling);
    ab.onclick = function () { var s = selection(); if (!s.v.length && !s.g.length) { alert('Choisis d’abord le vocabulaire (glisse les mots) et la grammaire obligatoires dans les encadrés.'); return; } openPanel(); toFrame({ sv: 'sel', sel: s, open: true }); };
  }

  /* ---------- trace écrite : l'envoyer dans la fiche des élèves ---------- */
  var trBtn = $('#trBtn'), trBox = $('#trBox');
  if (trBtn && trBox) {
    var tb = document.createElement('button'); tb.type = 'button'; tb.className = 'btn'; tb.id = 'trSend';
    tb.textContent = '📤 Envoyer la trace écrite aux élèves'; tb.title = 'La trace écrite (avec le vocabulaire et la grammaire choisis) apparaît dans la fiche de chaque élève connecté et y reste.';
    trBtn.parentNode.appendChild(tb);
    tb.onclick = function () {
      if (!SESSION) { alert('Ouvre d’abord la séance (bouton « 👥 Élèves »), puis renvoie la trace écrite.'); return; }
      if (trBox.style.display === 'none') trBtn.click(); // construit la trace avec le choix actuel
      var h3 = $('h3', trBox), tx = $('p.tx', trBox), lg = $('.legend', trBox);
      if (!tx || !tx.textContent.trim()) { alert('La trace écrite est vide.'); return; }
      if (!confirm('Envoyer cette trace écrite à toute la classe ?\nElle apparaîtra dans la fiche de chaque élève et y restera.')) return;
      toFrame({ sv: 'trace', tr: { title: h3 ? h3.textContent.trim() : '', leg: lg ? lg.innerHTML : '', html: tx.innerHTML, plain: trBox.dataset.plain || tx.textContent, t: Date.now() } });
      tb.textContent = '✅ Trace écrite envoyée (renvoyer)';
    };
  }

  /* ---------- minuteur ---------- */
  var TIMER = lsGet('svp-timer', null), done = false;
  var tEl = document.createElement('div'); tEl.className = 'svp-timer'; tEl.title = 'Régler le minuteur'; document.body.appendChild(tEl);
  var pop = document.createElement('div'); pop.className = 'svp-pop';
  pop.innerHTML = '<h4>⏱️ Minuteur <small style="font-weight:normal;color:#667">(visible par les élèves connectés)</small></h4>' +
    '<div class="r">' + [1, 2, 3, 5, 10, 15, 20].map(function (m) { return '<button type="button" data-m="' + m + '">' + m + ' min</button>'; }).join('') + '</div>' +
    '<div class="r"><input type="number" data-k="m" min="0" max="120" value="5"> min <input type="number" data-k="s" min="0" max="59" value="0"> s</div>' +
    '<div class="r"><input class="lab" type="text" data-k="l" placeholder="Libellé (ex. En clase, Tarea…)"></div>' +
    '<div class="r"><button type="button" class="pri" data-t="go">▶ Lancer</button><button type="button" data-t="pause">⏸ / ▶</button><button type="button" data-t="add">＋1 min</button><button type="button" data-t="stop">⏹</button></div>';
  document.body.appendChild(pop);
  $('.svp-tm', bar).onclick = function () { pop.classList.toggle('on'); };
  function resume() { setTimer(null); toFrame({ sv: 'resume' }); }
  tEl.addEventListener('click', function (e) { if (e.target && e.target.classList && e.target.classList.contains('svp-res')) { e.stopPropagation(); resume(); } }, true);
  tEl.onclick = function () { if (tEl._dragged && Date.now() - tEl._dragged < 400) return; pop.classList.add('on'); };
  function left() { return !TIMER ? 0 : TIMER.paused ? TIMER.left : Math.max(0, Math.round((TIMER.end - Date.now()) / 1000)); }
  function beep() { try { var C = new (window.AudioContext || window.webkitAudioContext)(); [0, .35, .7].forEach(function (d) { var o = C.createOscillator(), g = C.createGain(); o.frequency.value = 880; o.connect(g); g.connect(C.destination); g.gain.setValueAtTime(.25, C.currentTime + d); g.gain.exponentialRampToValueAtTime(.001, C.currentTime + d + .3); o.start(C.currentTime + d); o.stop(C.currentTime + d + .3); }); } catch (e) {} }
  function tick() {
    if (!TIMER) { tEl.style.display = 'none'; return; }
    var l = left(); tEl.style.display = 'block';
    tEl.className = 'svp-timer' + (l <= 60 ? ' low' : '') + (l === 0 ? ' end' : '') + (TIMER.paused ? ' pause' : '');
    tEl.innerHTML = l === 0 ? '⏰ ¡Tiempo! <button type="button" class="svp-res">▶ Reprendre la séance</button>' : '⏱️ ' + Math.floor(l / 60) + ':' + String(l % 60).padStart(2, '0') + (TIMER.paused ? ' ⏸' : '') + (TIMER.label ? ' <small>' + esc(TIMER.label) + '</small>' : '');
    if (l === 0 && !done && !TIMER.paused) { done = true; beep(); }
  }
  setInterval(tick, 250); tick();
  /* déplacer la barre (poignée ✥) et le minuteur en les faisant glisser ; la position est retenue */
  function draggable(el, handle, key) {
    var pos = lsGet(key, null);
    var place = function (x, y) { x = Math.max(0, Math.min(window.innerWidth - el.offsetWidth, x)); y = Math.max(0, Math.min(window.innerHeight - el.offsetHeight, y)); el.style.left = x + 'px'; el.style.top = y + 'px'; el.style.right = 'auto'; el.style.bottom = 'auto'; el.style.transform = 'none'; };
    if (pos) setTimeout(function () { place(pos.x, pos.y); }, 0);
    var st = null;
    handle.addEventListener('pointerdown', function (e) { var r = el.getBoundingClientRect(); st = { x: e.clientX, y: e.clientY, l: r.left, t: r.top, moved: false }; e.preventDefault(); });
    window.addEventListener('pointermove', function (e) { if (!st) return; var dx = e.clientX - st.x, dy = e.clientY - st.y; if (!st.moved && Math.abs(dx) + Math.abs(dy) < 6) return; st.moved = true; place(st.l + dx, st.t + dy); });
    window.addEventListener('pointerup', function () { if (st && st.moved) { var r = el.getBoundingClientRect(); lsSet(key, { x: r.left, y: r.top }); el._dragged = Date.now(); } st = null; });
    handle.addEventListener('dblclick', function () { lsSet(key, null); el.style.left = el.style.top = el.style.right = el.style.bottom = el.style.transform = ''; });
  }
  draggable(bar, $('.svp-grip', bar), 'svp-pos-bar');
  draggable(tEl, tEl, 'svp-pos-timer');
  function setTimer(t, fromFrame) { TIMER = t; done = false; lsSet('svp-timer', t); if (!fromFrame && ifr) toFrame({ sv: 'timer', timer: t }); tick(); }
  var inp = function (k) { return $('[data-k="' + k + '"]', pop); };
  $$('[data-m]', pop).forEach(function (b) { b.onclick = function () { inp('m').value = b.dataset.m; inp('s').value = 0; $('[data-t="go"]', pop).onclick(); }; });
  $('[data-t="go"]', pop).onclick = function () { var s = (+inp('m').value || 0) * 60 + (+inp('s').value || 0); if (!s) return; setTimer({ total: s, end: Date.now() + s * 1000, label: inp('l').value.trim() }); pop.classList.remove('on'); };
  $('[data-t="pause"]', pop).onclick = function () { if (!TIMER) return; if (TIMER.paused) setTimer({ total: TIMER.total, end: Date.now() + TIMER.left * 1000, label: TIMER.label }); else setTimer({ total: TIMER.total, paused: true, left: left(), label: TIMER.label }); };
  $('[data-t="add"]', pop).onclick = function () { if (!TIMER) return; var t = Object.assign({}, TIMER); if (t.paused) t.left += 60; else t.end = Math.max(t.end, Date.now()) + 60000; setTimer(t); };
  $('[data-t="stop"]', pop).onclick = function () { setTimer(null); pop.classList.remove('on'); };

  /* ---------- messages du tableau de bord ---------- */
  window.addEventListener('message', function (e) {
    var d = e.data; if (!d || !d.svp || !ifr || e.source !== ifr.contentWindow) return;
    if (!ifr._ok) { ifr._ok = true; (ifr._q || []).forEach(function (f) { f(); }); ifr._q = []; }
    if (d.sv === 'session') { SESSION = d; lsSet('svp-session', { code: d.code, c: d.c, t: Date.now() }); codeEl.style.display = 'inline-block'; codeEl.innerHTML = 'Code <b>' + esc(d.code) + '</b>'; if (TIMER) toFrame({ sv: 'timer', timer: TIMER }); }
    else if (d.sv === 'count') { $('.svp-el', bar).textContent = '👥 Élèves · ' + d.on; }
    else if (d.sv === 'timer') { setTimer(d.timer, true); }
    else if (d.sv === 'tracesent') { var tbx = $('#trSend'); if (tbx) tbx.textContent = '✅ Trace écrite envoyée à ' + d.n + ' élève' + (d.n > 1 ? 's' : '') + ' (renvoyer)'; }
    else if (d.sv === 'getsel') { toFrame({ sv: 'sel', sel: selection(), open: true }); }
    else if (d.sv === 'end') { SESSION = null; lsSet('svp-session', null); codeEl.style.display = 'none'; $('.svp-el', bar).textContent = '👥 Élèves'; }
  });
  // reprendre automatiquement une séance ouverte récemment
  var sv = lsGet('svp-session', null); if (sv && Date.now() - sv.t < 4 * 3600e3) frame();
})();
