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
  bar.innerHTML = '<span class="svp-grip" title="Glisser pour déplacer">✥</span><span class="svp-code"></span><button type="button" class="svp-tm" title="Temporizador">⏱️</button><button type="button" class="svp-el" title="Ouvre la séance en classe reliée à cette fiche">🎓 Ouvrir la séance en classe</button>';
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
    if (QS.get('seance')) u += '&reprendre=' + encodeURIComponent(QS.get('seance'));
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
  /* envoi automatique : ce qui est glissé dans les encadrés de la fiche part tout seul à toute la classe (séance ouverte) */
  var autoT = null;
  function autoSel() { if (!ifr || !SESSION) return; var s = selection(); if (!s.v.length && !s.g.length) return; toFrame({ sv: 'sel', sel: s, auto: true }); }
  function autoSoon() { clearTimeout(autoT); autoT = setTimeout(autoSel, 800); }
  ['#drop', '#gramList'].forEach(function (q) { var el = $(q); if (!el) return;
    try { new MutationObserver(autoSoon).observe(el, { childList: true, subtree: true, characterData: true }); } catch (e) {}
    el.addEventListener('change', autoSoon); });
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

  /* ---------- trace écrite de rattrapage (élèves absents) ---------- */
  if (trBtn && trBox) (function () {
    var API = 'https://script.google.com/macros/s/AKfycbwEe5XGCvpdz3xcWgB5Y0-Pyov1EqalILFTDhbyii-s3iBv8vanVoU1gb4CvrmgJNWP/exec';
    var SITE = SRC_DIR.replace(/classe\/$/, '');
    var LAB = { '5AF': '5e A-F', '5C': '5e C', '5D': '5e D', '4A': '4e A', '4B': '4e B', '4C': '4e C', '1BC': '1re', 'TAB': 'Terminale', 'Bachelor': 'Bachelor' };
    var CLS = /^4e_/.test(FID) ? ['4A', '4B', '4C'] : /^5_/.test(FID) ? ['5AF', '5C', '5D'] : /^1_/.test(FID) ? ['1BC'] : /^T_/.test(FID) ? ['TAB'] : null;
    var st2 = document.createElement('style');
    st2.textContent = '.svr-ov{position:fixed;inset:0;z-index:9600;background:rgba(10,20,40,.6);display:none;overflow:auto}.svr-ov.on{display:block}' +
      '.svr-in{background:#fff;max-width:760px;margin:3vh auto;border-radius:16px;padding:18px 22px;box-shadow:0 10px 40px rgba(0,0,0,.35);font-size:16px}' +
      '.svr-in h3{margin:0 0 4px;color:#1a3a6b}.svr-in h4{margin:14px 0 6px;color:#1a3a6b}.svr-m{color:#667;font-size:14px}' +
      '.svr-r{display:flex;flex-wrap:wrap;gap:6px;align-items:center}' +
      '.svr-in button{font:inherit;border:none;border-radius:999px;padding:7px 14px;cursor:pointer;background:#e8edf5;color:#1a3a6b;font-weight:700}' +
      '.svr-in button.on{background:#1565c0;color:#fff}.svr-in button.pri{background:#2e7d32;color:#fff;padding:10px 20px}' +
      '.svr-el button{border-radius:10px;padding:6px 10px;font-weight:600}' +
      '.svr-ap{border:2px dashed #c7d6ee;border-radius:12px;padding:10px 14px;max-height:220px;overflow:auto;line-height:1.7}' +
      '.svr-in input[type=password]{font:inherit;padding:7px 10px;border:2px solid #c7d6ee;border-radius:8px;min-width:260px}' +
      '.svr-code{font-size:34px;font-weight:800;letter-spacing:6px;color:#1a3a6b}.svr-in textarea{width:100%;min-height:170px;font:inherit;font-size:14px;border:2px solid #c7d6ee;border-radius:10px;padding:8px}';
    document.head.appendChild(st2);
    var rb = document.createElement('button'); rb.type = 'button'; rb.className = 'btn'; rb.id = 'trRatt';
    rb.textContent = '📝 Trace écrite – rattrapage (absents)';
    rb.title = 'Enregistre la trace écrite telle qu’elle est maintenant et donne un code pour les élèves absents (sans séance ouverte).';
    trBtn.parentNode.appendChild(rb);
    var ov2 = document.createElement('div'); ov2.className = 'svr-ov'; ov2.innerHTML = '<div class="svr-in"></div>'; document.body.appendChild(ov2);
    var box = $('.svr-in', ov2), ROSTER = null, S = { c: '', el: {}, tous: false, jours: 15 }, TR = null;
    ov2.onclick = function (e) { if (e.target === ov2) ov2.classList.remove('on'); };
    function cle() { try { return sessionStorage.getItem('mcp-k') || ''; } catch (e) { return ''; } }
    /* Mot de passe du tableau de bord : chiffré avec le code professeur (clé gardée dans ce navigateur après l'ouverture d'une fiche prof). */
    function svCleServeur(){ try{ var k=sessionStorage.getItem('mcp-k'); if(k) return Promise.resolve(k); }catch(e){}
      try{ var raw=localStorage.getItem('profe-cle-prof'); if(!raw||!window.crypto||!crypto.subtle) return Promise.resolve('');
        var b=function(s){ return Uint8Array.from(atob(s),function(c){return c.charCodeAt(0);}); };
        return crypto.subtle.importKey('raw',b(raw),'AES-GCM',false,['decrypt']).then(function(key){ return crypto.subtle.decrypt({name:'AES-GCM',iv:b('Szhyz9HAH3agyBVY')},key,b('FRUvxwOrb3gis+ytvDsqiVK9LrG8d0bcxjiH')); })
          .then(function(p){ var k=new TextDecoder().decode(p); try{ sessionStorage.setItem('mcp-k',k); }catch(e){} return k; }).catch(function(){ return ''; });
      }catch(e){ return Promise.resolve(''); } }
    svCleServeur();
    function post(o) { o.k = cle(); return fetch(API, { method: 'POST', redirect: 'follow', headers: { 'Content-Type': 'text/plain;charset=utf-8' }, body: JSON.stringify(o) }).then(function (r) { return r.json(); }); }
    function titreFiche() { var t = document.title.replace(/\s*[–-]\s*Fiche de classe.*$/i, '').replace(/\bS(\d+)\b/, 'Secuencia $1').trim(); return t || document.title; }
    function dt(t) { return new Date(t).toLocaleDateString('fr-FR', { day: 'numeric', month: 'long' }); }
    function dessine() {
      var classes = Object.keys(ROSTER || {}).filter(function (c) { return !CLS || CLS.indexOf(c) >= 0; });
      if (classes.length === 1 && !S.c) S.c = classes[0];
      var L = (ROSTER && ROSTER[S.c]) || [], n = Object.keys(S.el).length;
      box.innerHTML = '<div class="svr-r" style="justify-content:space-between"><h3>📝 Trace écrite de rattrapage</h3><button type="button" data-x="close">✖ Fermer</button></div>' +
        '<div class="svr-m">La trace est enregistrée telle qu’elle est affichée maintenant (avec le vocabulaire et la grammaire de cette classe). Seuls les élèves qui reçoivent le code peuvent l’ouvrir.</div>' +
        '<h4>1. Classe</h4><div class="svr-r">' + (ROSTER ? classes.map(function (c) { return '<button type="button" data-c="' + c + '" class="' + (c === S.c ? 'on' : '') + '">' + esc(LAB[c] || c) + '</button>'; }).join('') : '<span class="svr-m">Chargement des classes…</span>') + '</div>' +
        (S.c ? '<h4>2. Pour qui ?</h4><div class="svr-r"><button type="button" data-t="0" class="' + (!S.tous ? 'on' : '') + '">🙋 Les élèves absents</button><button type="button" data-t="1" class="' + (S.tous ? 'on' : '') + '">👥 Toute la classe (pas eu le temps de copier)</button></div>' +
          (S.tous ? '' : '<div class="svr-r svr-el" style="margin-top:8px">' + L.map(function (x) { return '<button type="button" data-e="' + esc(x[0]) + '" class="' + (S.el[x[0]] ? 'on' : '') + '">' + esc(x[1]) + '</button>'; }).join('') + '</div><div class="svr-m">' + (n ? n + ' élève' + (n > 1 ? 's' : '') + ' coché' + (n > 1 ? 's' : '') : 'Coche les absents.') + '</div>') : '') +
        '<h4>3. Disponible pendant</h4><div class="svr-r">' + [7, 15, 30].map(function (j) { return '<button type="button" data-j="' + j + '" class="' + (j === S.jours ? 'on' : '') + '">' + j + ' jours</button>'; }).join('') + '</div>' +
        '<h4>4. Aperçu</h4><div class="svr-ap"><b>' + esc(TR.title) + '</b>' + (TR.leg ? '<div style="font-size:13px">' + TR.leg + '</div>' : '') + '<div>' + TR.html + '</div></div>' +
        (cle() ? '' : '<h4>5. Mot de passe du tableau de bord des séances</h4><div class="svr-r"><input type="password" id="svrK" autocomplete="current-password" placeholder="Mot de passe"></div>') +
        '<div class="svr-r" style="margin-top:14px"><button type="button" class="pri" data-x="go">🔑 Créer le code</button><span class="svr-m" id="svrMsg"></span></div><div id="svrRes"></div>';
      $$('[data-c]', box).forEach(function (b) { b.onclick = function () { S.c = b.dataset.c; S.el = {}; dessine(); }; });
      $$('[data-t]', box).forEach(function (b) { b.onclick = function () { S.tous = b.dataset.t === '1'; dessine(); }; });
      $$('[data-e]', box).forEach(function (b) { b.onclick = function () { var e = b.dataset.e; if (S.el[e]) delete S.el[e]; else S.el[e] = b.textContent; dessine(); }; });
      $$('[data-j]', box).forEach(function (b) { b.onclick = function () { S.jours = +b.dataset.j; dessine(); }; });
      $('[data-x="close"]', box).onclick = function () { ov2.classList.remove('on'); };
      $('[data-x="go"]', box).onclick = creer;
    }
    function creer() {
      var k = $('#svrK', box); if (k) { if (!k.value.trim()) { $('#svrMsg').textContent = 'Tape le mot de passe.'; return; } try { sessionStorage.setItem('mcp-k', k.value.trim()); } catch (e) {} }
      if (!S.c) { $('#svrMsg').textContent = 'Choisis la classe.'; return; }
      var L = (ROSTER[S.c] || []), el = S.tous ? L : L.filter(function (x) { return S.el[x[0]]; });
      if (!el.length) { $('#svrMsg').textContent = 'Coche au moins un élève.'; return; }
      var go = $('[data-x="go"]', box); go.disabled = true; $('#svrMsg').textContent = '⏳ Enregistrement…';
      post({ a: 'rt_creer', c: S.c, f: FID, ti: titreFiche(), u: location.href.split(/[?#]/)[0], tr: TR, el: el, jours: S.jours }).then(function (r) {
        go.disabled = false;
        if (!r || !r.ok) { if (r && r.err === 'cle') { try { sessionStorage.removeItem('mcp-k'); } catch (e) {} dessine(); $('#svrMsg').textContent = 'Mot de passe incorrect.'; } else $('#svrMsg').textContent = '⚠️ Le serveur ne répond pas.'; return; }
        $('#svrMsg').textContent = '';
        var lien = SITE + 'rattrapage/?code=' + r.code, j = new Date(), date = j.toLocaleDateString('fr-FR', { weekday: 'long', day: 'numeric', month: 'long' });
        var bonjour = S.tous ? 'Hola a todos,' : el.length === 1 ? 'Hola ' + el[0][1].split(' ')[0] + ',' : 'Hola,';
        var msg = S.tous
          ? bonjour + '\n\nNous n’avons pas eu le temps de copier la trace écrite du cours d’espagnol du ' + date + '. Vous la retrouverez en cliquant sur ce lien\n' + lien + '\nRecopiez-la dans votre cahier avant le prochain cours. Si le site vous demande un code, c’est ' + r.code + ' (valable jusqu’au ' + dt(r.exp) + ').\n\nM. Villarroel'
          : bonjour + '\n\nTu étais absent(e) au cours d’espagnol du ' + date + '. Tu retrouveras la trace écrite de la séance en cliquant sur ce lien\n' + lien + '\nRecopie-la dans ton cahier avant le prochain cours. Si le site te demande un code, c’est ' + r.code + ' (valable jusqu’au ' + dt(r.exp) + ').\n\nM. Villarroel';
        $('#svrRes').innerHTML = '<div style="background:#f1f8e9;border-radius:12px;padding:12px 14px;margin-top:12px"><div>Code pour ' + (S.tous ? 'toute la classe' : el.map(function (x) { return esc(x[1]); }).join(', ')) + ' (' + esc(LAB[S.c] || S.c) + ') :</div><div class="svr-code">' + r.code + '</div><div class="svr-m">Message à copier dans la messagerie d’École Directe :</div><textarea readonly>' + esc(msg) + '</textarea><div class="svr-r"><button type="button" id="svrCp">📋 Copier le message</button><a href="' + esc(lien) + '" target="_blank" rel="noopener" class="svr-m">Voir la page élève</a></div><div class="svr-m">Tu vois qui l’a ouverte dans « Séance à la maison » › 📝 Traces de rattrapage.</div></div>';
        $('#svrCp').onclick = function () { var t = $('#svrRes textarea'); t.select(); try { navigator.clipboard.writeText(t.value).then(function () { $('#svrCp').textContent = '✅ Copié'; }, function () { document.execCommand('copy'); $('#svrCp').textContent = '✅ Copié'; }); } catch (e) { document.execCommand('copy'); $('#svrCp').textContent = '✅ Copié'; } };
      }).catch(function () { go.disabled = false; $('#svrMsg').textContent = '⚠️ Pas de connexion.'; });
    }
    rb.onclick = function () {
      if (trBox.style.display === 'none') trBtn.click();
      var h3 = $('h3', trBox), tx = $('p.tx', trBox), lg = $('.legend', trBox);
      if (!tx || !tx.textContent.trim()) { alert('La trace écrite est vide.'); return; }
      TR = { title: h3 ? h3.textContent.trim() : '', leg: lg ? lg.innerHTML : '', html: tx.innerHTML, plain: trBox.dataset.plain || tx.textContent };
      S = { c: S.c, el: {}, tous: false, jours: S.jours };
      ov2.classList.add('on'); dessine();
      if (!ROSTER) fetch(API + '?a=classes').then(function (r) { return r.json(); }).then(function (r) { ROSTER = (r && r.ok && r.classes) || {}; dessine(); }).catch(function () { ROSTER = {}; dessine(); });
    };
  })();

  /* ---------- minuteur ---------- */
  var TIMER = lsGet('svp-timer', null), done = false;
  var tEl = document.createElement('div'); tEl.className = 'svp-timer'; tEl.title = 'Ajustar el temporizador (arrástralo para moverlo)'; document.body.appendChild(tEl);
  var pop = document.createElement('div'); pop.className = 'svp-pop';
  pop.innerHTML = '<h4>⏱️ Temporizador <small style="font-weight:normal;color:#667">(visible para los alumnos conectados)</small></h4>' +
    '<div class="r">' + [1, 2, 3, 5, 10, 15, 20].map(function (m) { return '<button type="button" data-m="' + m + '">' + m + ' min</button>'; }).join('') + '</div>' +
    '<div class="r"><input type="number" data-k="m" min="0" max="120" value="5"> min <input type="number" data-k="s" min="0" max="59" value="0"> seg</div>' +
    '<div class="r"><input class="lab" type="text" data-k="l" placeholder="Título (ej. En clase, Tarea…)"></div>' +
    '<div class="r"><button type="button" class="pri" data-t="go">▶ Empezar</button><button type="button" data-t="pause">⏸ / ▶</button><button type="button" data-t="add">＋1 min</button><button type="button" data-t="stop">⏹</button></div>';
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
    tEl.innerHTML = l === 0 ? '⏰ ¡Se acabó el tiempo! <button type="button" class="svp-res">▶ Seguir la clase</button>' : '⏱️ ' + Math.floor(l / 60) + ':' + String(l % 60).padStart(2, '0') + (TIMER.paused ? ' ⏸' : '') + (TIMER.label ? ' <small>' + esc(TIMER.label) + '</small>' : '');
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
    if (d.sv === 'session') { SESSION = d; setTimeout(autoSel, 300); lsSet('svp-session', { code: d.code, c: d.c, t: Date.now() }); codeEl.style.display = 'inline-block'; codeEl.innerHTML = 'Code <b>' + esc(d.code) + '</b>'; if (TIMER) toFrame({ sv: 'timer', timer: TIMER }); }
    else if (d.sv === 'count') { $('.svp-el', bar).textContent = '👥 Élèves · ' + d.on; }
    else if (d.sv === 'timer') { setTimer(d.timer, true); }
    else if (d.sv === 'tracesent') { var tbx = $('#trSend'); if (tbx) tbx.textContent = '✅ Trace écrite envoyée à ' + d.n + ' élève' + (d.n > 1 ? 's' : '') + ' (renvoyer)'; }
    else if (d.sv === 'getsel') { toFrame({ sv: 'sel', sel: selection(), open: true }); }
    else if (d.sv === 'end') { SESSION = null; lsSet('svp-session', null); codeEl.style.display = 'none'; $('.svp-el', bar).textContent = '🎓 Ouvrir la séance en classe'; }
  });
  // reprendre automatiquement une séance ouverte récemment
  var sv = lsGet('svp-session', null); if (QS.get('seance') || (sv && Date.now() - sv.t < 4 * 3600e3)) frame();

  /* ---------- Constructor de frases au tableau (même outil que dans la fiche élève) ---------- */
  (function () {
    var gx = $('.gx') || $('.gram2'); if (!gx || gx._svk) return; gx._svk = 1;
    var st = document.createElement('style');
    st.textContent = '.svk-open{font:inherit;font-size:15px;font-weight:700;border:2px solid #7030a0;background:#fff;color:#7030a0;border-radius:999px;padding:5px 14px;margin:6px 0 0 8px;cursor:pointer}' +
      '.svk-ov{position:fixed;inset:0;z-index:9600;background:rgba(30,10,50,.55);display:flex;align-items:flex-start;justify-content:center;padding:3vh 2vw;overflow:auto}' +
      '.svk-ov .in{background:#fbf7ff;border:3px solid #7030a0;border-radius:18px;padding:46px 20px 16px;width:min(1300px,96vw);zoom:1.45;position:relative}' +
      '.svk-ov .x{position:absolute;right:10px;top:8px;font:inherit;font-size:16px;font-weight:800;border:none;background:#7030a0;color:#fff;border-radius:999px;padding:4px 12px;cursor:pointer}';
    document.head.appendChild(st);
    var b = document.createElement('button'); b.type = 'button'; b.className = 'svk-open'; b.textContent = '🧱 Construire pour comprendre (au tableau)';
    gx.appendChild(b);
    var NIVD = { '5': '5-Cinquieme', '4': '4-Quatrieme', '1': '1-Premiere', 'T': '0-Terminale' };
    function eleveD() {
      var m = FID.match(/^(5|4e?|1|T)_S(\d+)_(Etapa\d+)/); if (!m) return Promise.resolve(null);
      var n = m[1].charAt(0), seq = (n === 'T' ? 'T' : n) + '-S' + m[2];
      var url = SRC_DIR.replace(/classe\/$/, '') + 'docs/' + NIVD[n] + '/' + seq + '/' + m[1] + '_S' + m[2] + '_' + m[3] + '_eleve.html';
      return fetch(url).then(function (r) { return r.ok ? r.text() : ''; }).then(function (h) {
        var i = h.indexOf('const D='); if (i < 0) return null; var j = h.indexOf('\n', i);
        try { return JSON.parse(h.slice(i + 8, j).trim().replace(/;$/, '')); } catch (e) { return null; }
      }).catch(function () { return null; });
    }
    function tableD() { // repli : la table « Gramática exigida – fichas » de la fiche prof
      var cards = []; $$('.pbox table.vf tr, .box table.vf tr').forEach(function (tr) { var td = $$('td', tr); if (td.length === 2) cards.push([td[0].textContent.trim(), td[1].textContent.trim()]); });
      var c = gx.cloneNode(true); $$('b', c).forEach(function (x) { if (/Gram[aá]tica exigida/.test(x.textContent)) x.remove(); }); $$('button,img', c).forEach(function (x) { x.remove(); });
      return cards.length ? { gram: { es: c.innerHTML, cards: cards } } : null;
    }
    function say(t) { if (!window.speechSynthesis) return; speechSynthesis.cancel(); var u = new SpeechSynthesisUtterance(t); u.lang = 'es-ES'; u.rate = .9; var vs = speechSynthesis.getVoices().filter(function (v) { return /^es/i.test(v.lang); }); if (vs.length) u.voice = vs.filter(function (v) { return /es-ES/i.test(v.lang); })[0] || vs[0]; speechSynthesis.speak(u); }
    function load1(g, f) { return window[g] ? Promise.resolve() : new Promise(function (ok) { var sc = document.createElement('script'); sc.src = SRC_DIR + f; sc.onload = ok; sc.onerror = ok; document.head.appendChild(sc); }); }
    function load() { return Promise.all([load1('SV_KVERIF', 'constructor-verif.js?v=20261222a'), load1('SV_CONSTRUCTOR', 'constructor.js?v=20261222a'), load1('SV_RAPPELS', 'rappels.js?v=20261220a')]); }
    b.onclick = function (e) {
      e.stopPropagation(); b.disabled = true;
      Promise.all([load(), eleveD()]).then(function (r) {
        b.disabled = false;
        var D = r[1] || tableD(); if (!D || !window.SV_CONSTRUCTOR) { alert('Je ne trouve pas les phrases de grammaire de cette Etapa.'); return; }
        var ov = document.createElement('div'); ov.className = 'svk-ov'; ov.innerHTML = '<div class="in"><button class="x" type="button">✕ Fermer</button><div class="rp0"></div><div class="k"></div></div>';
        document.body.appendChild(ov);
        $('.x', ov).onclick = function () { ov.remove(); };
        var nr = window.SV_RAPPELS && D.gram ? SV_RAPPELS.render($('.rp0', ov), D.gram.es, String(FID).charAt(0)) : 0;
        var NOT = window.SV_RAPPELS && D.gram ? SV_RAPPELS.find(D.gram.es, String(FID).charAt(0)).map(function (r) { return r.id; }) : [];
        function mk(bank) {
          var ok = SV_CONSTRUCTOR.mount($('.k', ov), { D: D, say: say, icons: SRC_DIR + 'img/k-', extra: bank, notions: NOT });
          if (!ok && !nr) { ov.remove(); alert('Pas de phrase modèle pour cette Etapa.'); }
        }
        if (SV_CONSTRUCTOR.extraFor) SV_CONSTRUCTOR.extraFor(FID, mk); else mk(null);
      });
    };
  })();
})();
