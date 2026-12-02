/* =====================================================================
   💬 Messagerie Bachelor (étudiants ↔ professeur + annonces)
   Les messages sont gardés dans le Google Sheets « Messagerie Bachelor » du professeur.
   ===================================================================== */
(function () {
  var MSG_API = 'https://script.google.com/macros/s/AKfycbzcSIIuJijsK9_aZdcRzJtv0L9DDwl0ZZUVE7Ts2WZCd61u4V8io3Rku5C1YNYGC0E9/exec';   // adresse de l'application Google Apps Script
  if (!/^https?:\/\//.test(MSG_API)) return;

  var K_ME = 'msg-bachelor-moi', K_CLE = 'msg-bachelor-cleprof', K_CACHE = 'msg-bachelor-cache';
  function get(k, d) { try { var v = localStorage.getItem(k); return v ? JSON.parse(v) : d; } catch (e) { return d; } }
  function set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} }
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function lien(s) { return esc(s).replace(/(https?:\/\/[^\s<]+)/g, '<a href="$1" target="_blank" rel="noopener">$1</a>').replace(/\n/g, '<br>'); }
  function heure(ts) { var d = new Date(ts), n = new Date(); var h = d.getHours() + 'h' + ('0' + d.getMinutes()).slice(-2); return d.toDateString() === n.toDateString() ? h : d.getDate() + '/' + (d.getMonth() + 1) + ' ' + h; }
  function api(p, cb) {
    var x = new XMLHttpRequest();
    x.open('POST', MSG_API, true); x.setRequestHeader('Content-Type', 'text/plain;charset=utf-8');
    x.onload = function () { var r; try { r = JSON.parse(x.responseText); } catch (e) { r = { err: 'réseau' }; } cb(r); };
    x.onerror = function () { cb({ err: 'réseau' }); };
    x.send(JSON.stringify(p));
  }
  function acces() { try { return JSON.parse(localStorage.getItem('profe-espagnol-acces') || '[]'); } catch (e) { return []; } }
  var param = /[?&]msgprof=1/.test(location.search);
  function estProf() { return !!get(K_CLE, ''); }
  function dansBachelor() { return /^#\/?niveau\/(B|P-B)(\/|$)/.test(location.hash); }
  function visible() { var a = acces(); return ouvert || param || (dansBachelor() && (estProf() || get(K_ME, null) || a.indexOf('B') >= 0 || a.indexOf('PROF') >= 0)); }

  /* ---------- styles ---------- */
  var css = document.createElement('style');
  css.textContent = '#msg-fab{position:fixed;right:18px;bottom:18px;z-index:900;width:62px;height:62px;border-radius:50%;border:0;background:#1D3557;color:#fff;font-size:28px;box-shadow:0 4px 14px rgba(0,0,0,.3);cursor:pointer}' +
    '#msg-fab .pastille,.msg-pastille{position:absolute;top:-4px;right:-4px;min-width:24px;height:24px;border-radius:12px;background:#e03131;color:#fff;font:700 14px/24px system-ui,sans-serif;padding:0 6px;box-shadow:0 0 0 2px #fff}' +
    '#msg-box{position:fixed;inset:0;z-index:950;background:rgba(10,20,40,.5);display:none}#msg-box.on{display:flex;justify-content:flex-end}' +
    '#msg-box .p{background:#fff;width:min(460px,100%);height:100%;display:flex;flex-direction:column;font-family:system-ui,-apple-system,"Segoe UI",sans-serif}' +
    '#msg-box.prof .p{width:min(1000px,100%)}' +
    '#msg-box .hd{background:#1D3557;color:#fff;padding:12px 14px;display:flex;align-items:center;gap:8px}#msg-box .hd b{flex:1;font-size:17px}' +
    '#msg-box button{font:inherit;cursor:pointer;border-radius:8px;border:1px solid #1D3557;background:#1D3557;color:#fff;padding:7px 12px}' +
    '#msg-box button.g{background:#fff;color:#1D3557}#msg-box .hd button{background:transparent;border-color:#fff}' +
    '#msg-box input,#msg-box textarea{font:inherit;border:1px solid #b8c2d6;border-radius:10px;padding:9px 11px;width:100%;box-sizing:border-box}' +
    '#msg-box .fil{flex:1;overflow:auto;padding:12px;background:#eef2f7;display:flex;flex-direction:column;gap:7px}' +
    '#msg-box .m{max-width:82%;padding:7px 11px;border-radius:14px;font-size:15px;line-height:1.35;word-wrap:break-word}' +
    '#msg-box .m small{display:block;font-size:11px;opacity:.65;margin-top:2px}' +
    '#msg-box .m.moi{align-self:flex-end;background:#d3f9d8;border-bottom-right-radius:4px}#msg-box .m.lui{align-self:flex-start;background:#fff;border-bottom-left-radius:4px}' +
    '#msg-box .m.ann{align-self:center;background:#fff3bf;border:1px solid #f0c94a;max-width:92%}' +
    '#msg-box .ecrire{display:flex;gap:8px;padding:10px;border-top:1px solid #ddd;background:#fff}#msg-box .ecrire textarea{resize:none;height:46px}' +
    '#msg-box .form{padding:20px;overflow:auto}#msg-box .form label{display:block;margin:12px 0 4px;font-weight:600}#msg-box .err{color:#c92a2a;min-height:1.3em;margin:8px 0}' +
    '#msg-box .cols{flex:1;display:flex;min-height:0}#msg-box .liste{width:300px;border-right:1px solid #ddd;overflow:auto;background:#fff}' +
    '#msg-box .liste .it{padding:10px 12px;border-bottom:1px solid #eee;cursor:pointer;position:relative}#msg-box .liste .it.on{background:#e7f0ff}' +
    '#msg-box .liste .it b{display:block}#msg-box .liste .it span{font-size:12.5px;color:#667}#msg-box .liste .it .msg-pastille{top:10px;right:10px;color:#fff;font-size:13px}' +
    '#msg-box .conv{flex:1;display:flex;flex-direction:column;min-width:0}#msg-box .tete{padding:8px 12px;border-bottom:1px solid #ddd;display:flex;gap:6px;align-items:center;flex-wrap:wrap}' +
    '#msg-box .vide{color:#888;font-style:italic;text-align:center;margin:auto}#msg-box .bandeau{background:#fff3bf;padding:8px 12px;font-size:13.5px}' +
    '#msg-top{position:relative;background:#e03131!important;color:#fff!important;border:0;border-radius:999px;padding:6px 14px;font:600 14px system-ui,sans-serif;cursor:pointer;margin-left:6px}#msg-top .msg-pastille{top:-8px;right:-8px;background:#fff;color:#e03131;box-shadow:0 0 0 2px #e03131}' +
    '#msg-carte{display:flex;align-items:center;gap:14px;background:#fff;border:3px solid #1D3557;border-radius:18px;padding:14px 18px;margin:16px auto;max-width:1100px;cursor:pointer;box-shadow:0 3px 10px rgba(0,0,0,.08);font-family:system-ui,sans-serif;position:relative}#msg-carte .ic{font-size:38px}#msg-carte b{font-size:19px;color:#1D3557;display:block}#msg-carte span.s{color:#556}#msg-carte .msg-pastille{top:-10px;right:-10px}' +
    '#msg-box .outils{display:flex;flex-wrap:wrap;gap:4px;padding:6px 10px 0;background:#fff;border-top:1px solid #ddd}#msg-box .outils button{background:#fff;color:#222;border:1px solid #c9cfdb;border-radius:7px;padding:3px 0;min-width:32px;font-size:16px;line-height:1.2}#msg-box .outils button.emo-btn{min-width:40px}#msg-box .emos{display:none;flex-wrap:wrap;gap:4px;padding:6px 10px 0;background:#fff}#msg-box .emos.on{display:flex}#msg-box .emos button{background:#fff;border:0;font-size:22px;padding:2px 4px;color:#000}#msg-box .ecrire{border-top:0}' +
    '@media(max-width:700px){#msg-box .liste{width:100%}#msg-box.prof.conv-ouverte .liste{display:none}#msg-box.prof:not(.conv-ouverte) .conv{display:none}}';
  document.head.appendChild(css);

  var fab = document.createElement('button'); fab.id = 'msg-fab'; fab.title = 'Messagerie'; fab.innerHTML = '💬'; fab.hidden = true;
  var box = document.createElement('div'); box.id = 'msg-box'; box.innerHTML = '<div class="p"></div>';
  document.body.appendChild(fab); document.body.appendChild(box);
  var P = box.firstChild;
  box.onclick = function (e) { if (e.target === box) fermer(); };
  fab.onclick = ouvrir;

  var nonLus = 0, ouvert = false, timer = null, titre0 = document.title;
  function pastille(n) {
    nonLus = n;
    var pb = n ? '<span class="msg-pastille">' + (n > 99 ? '99+' : n) + '</span>' : '';
    fab.innerHTML = '💬' + (n ? '<span class="pastille">' + (n > 99 ? '99+' : n) + '</span>' : '');
    var tb = document.getElementById('msg-top'); if (tb) tb.innerHTML = '💬 Messagerie' + pb;
    var cb = document.querySelector('#msg-carte .pz'); if (cb) cb.innerHTML = pb;
    document.title = (n ? '(' + n + ') ' : '') + titre0;
    try { if (navigator.setAppBadge) { if (n) navigator.setAppBadge(n); else navigator.clearAppBadge(); } } catch (e) {}
  }
  function majFab() {
    var vis = visible(); fab.hidden = !vis;
    // bouton bien visible en haut du site
    var tb = document.getElementById('msg-top'); if (tb) tb.remove();
    // encadré en haut de l'espace Bachelor (élèves) et de l'espace prof Bachelor
    var h = location.hash.replace(/^#\/?/, ''), app = document.getElementById('app');
    var ici = vis && /^niveau\/(B|P-B)(\/|$)/.test(h);
    var carte = document.getElementById('msg-carte');
    if (ici && app && (!carte || carte.parentNode !== app)) {
      carte = document.createElement('div'); carte.id = 'msg-carte';
      carte.innerHTML = '<span class="ic">💬</span><div><b>Messagerie Bachelor</b><span class="s">' + (estProf() || acces().indexOf('PROF') >= 0 && !moi() ? 'Tes conversations avec les étudiants et tes annonces.' : 'Écris au professeur et lis ses messages et annonces.') + '</span></div><span class="pz"></span>';
      carte.onclick = ouvrir; app.insertBefore(carte, app.firstChild); pastille(nonLus);
    } else if (!ici && carte) carte.remove();
  }
  if (window.MutationObserver) { var appEl = document.getElementById('app'); if (appEl) new MutationObserver(function () { if (!document.getElementById('msg-carte') && /^#\/?niveau\/(B|P-B)/.test(location.hash)) majFab(); }).observe(appEl, { childList: true }); }

  /* ---------- caractères espagnols et emojis ---------- */
  var CARS = ['á', 'é', 'í', 'ó', 'ú', 'ñ', 'ü', '¿', '¡', 'Á', 'É', 'Í', 'Ó', 'Ú', 'Ñ'];
  var EMOS = ['😊', '🙂', '😉', '😂', '😅', '🤔', '😮', '😢', '👍', '👏', '🙏', '💪', '👋', '❤️', '🎉', '🔥', '✅', '❌', '⚠️', '📚', '✍️', '📅', '⏰', '🇪🇸', '🇫🇷'];
  function barreOutils(zone) {
    var ta = zone.querySelector('textarea');
    var bar = document.createElement('div'); bar.className = 'outils';
    bar.innerHTML = CARS.map(function (c) { return '<button type="button" data-c="' + c + '">' + c + '</button>'; }).join('') + '<button type="button" class="emo-btn" title="Emojis">😊</button>';
    var emos = document.createElement('div'); emos.className = 'emos';
    emos.innerHTML = EMOS.map(function (c) { return '<button type="button" data-c="' + c + '">' + c + '</button>'; }).join('');
    zone.parentNode.insertBefore(bar, zone); zone.parentNode.insertBefore(emos, zone);
    function inserer(c) {
      var a = ta.selectionStart, b = ta.selectionEnd;
      ta.value = ta.value.slice(0, a) + c + ta.value.slice(b);
      ta.selectionStart = ta.selectionEnd = a + c.length; ta.focus();
    }
    [bar, emos].forEach(function (el) {
      el.addEventListener('mousedown', function (e) { if (e.target.tagName === 'BUTTON') e.preventDefault(); });
      el.addEventListener('click', function (e) {
        var b = e.target.closest('button'); if (!b) return;
        if (b.classList.contains('emo-btn')) { emos.classList.toggle('on'); ta.focus(); return; }
        inserer(b.dataset.c);
      });
    });
  }

  /* =========================== ÉTUDIANT =========================== */
  var cache = get(K_CACHE, { msgs: [], depuis: 0 });
  function moi() { return get(K_ME, null); }
  function syncEtu(apres) {
    var m = moi(); if (!m) return;
    api({ a: 'sync', id: m.id, pin: m.pin, depuis: cache.depuis }, function (r) {
      if (r.err === 'compte') { localStorage.removeItem(K_ME); if (ouvert) vueEtu(); return; }
      if (r.err) return;
      fusion(r.msgs); pastille(ouvert ? 0 : r.nonLus);
      if (ouvert && r.nonLus) marquerLu();
      if (ouvert) dessinerFil();
      if (apres) apres();
    });
  }
  function fusion(list) {
    var vus = {}; cache.msgs.forEach(function (x) { vus[x.id] = 1; });
    (list || []).forEach(function (x) { if (!vus[x.id]) cache.msgs.push(x); if (x.ts > cache.depuis) cache.depuis = x.ts; });
    cache.msgs.sort(function (a, b) { return a.ts - b.ts; }); set(K_CACHE, cache);
  }
  function marquerLu() { var m = moi(); if (!m) return; var last = 0; cache.msgs.forEach(function (x) { if (x.ts > last) last = x.ts; }); api({ a: 'lu', id: m.id, pin: m.pin, ts: last || Date.now() }, function () {}); pastille(0); }
  function vueEtu() {
    box.classList.remove('prof');
    var m = moi();
    if (!m) {
      P.innerHTML = '<div class="hd"><b>💬 Messagerie Bachelor</b><button class="x">✕</button></div><div class="form">' +
        '<p>Écris au professeur et reçois ses messages et annonces. Crée ton compte une seule fois ; sur un autre appareil, choisis « J’ai déjà un compte ».</p>' +
        '<label>Prénom et nom</label><input id="mg-nom" maxlength="60" autocomplete="name" placeholder="Ex. : Léa Martin">' +
        '<label>Mot de passe (4 caractères minimum)</label><input id="mg-pin" type="password" maxlength="40" autocomplete="current-password">' +
        '<div class="err" id="mg-err"></div><button id="mg-new" style="width:100%">Créer mon compte</button><p style="text-align:center"><button id="mg-old" class="g">J’ai déjà un compte</button></p></div>';
      P.querySelector('.x').onclick = fermer;
      var go = function (a) {
        var nom = P.querySelector('#mg-nom').value.trim(), pin = P.querySelector('#mg-pin').value;
        P.querySelector('#mg-err').textContent = '…';
        api({ a: a, nom: nom, pin: pin }, function (r) {
          if (r.err) { P.querySelector('#mg-err').textContent = r.err === 'réseau' ? 'Pas de connexion Internet.' : r.err; return; }
          set(K_ME, { id: r.id, nom: r.nom, pin: pin }); cache = { msgs: [], depuis: 0 }; set(K_CACHE, cache); vueEtu(); syncEtu(marquerLu);
        });
      };
      P.querySelector('#mg-new').onclick = function () { go('inscription'); };
      P.querySelector('#mg-old').onclick = function () { go('connexion'); };
      return;
    }
    var badgeAide = navigator.setAppBadge && window.Notification && Notification.permission === 'default' && (window.matchMedia('(display-mode: standalone)').matches || navigator.standalone);
    P.innerHTML = '<div class="hd"><b>💬 Professeur – ' + esc(m.nom) + '</b><button class="out" title="Se déconnecter de cet appareil">🚪</button><button class="x">✕</button></div>' +
      (badgeAide ? '<div class="bandeau">🔴 Pour voir le nombre de messages sur l’icône de l’appli : <button class="g" id="mg-perm">Activer</button></div>' : '') +
      '<div class="fil"></div><div class="ecrire"><textarea placeholder="Écris ton message…" maxlength="2000"></textarea><button class="env">➤</button></div>';
    P.querySelector('.x').onclick = fermer;
    P.querySelector('.out').onclick = function () { if (confirm('Se déconnecter de la messagerie sur cet appareil ?')) { localStorage.removeItem(K_ME); localStorage.removeItem(K_CACHE); cache = { msgs: [], depuis: 0 }; pastille(0); vueEtu(); } };
    var perm = P.querySelector('#mg-perm'); if (perm) perm.onclick = function () { Notification.requestPermission().then(function () { vueEtu(); pastille(nonLus); }); };
    var ta = P.querySelector('textarea'), env = P.querySelector('.env');
    barreOutils(P.querySelector('.ecrire'));
    env.onclick = function () {
      var t = ta.value.trim(); if (!t) return; env.disabled = true;
      api({ a: 'envoyer', id: m.id, pin: m.pin, texte: t, depuis: cache.depuis }, function (r) { env.disabled = false; if (r.err) { alert('Message non envoyé : vérifie ta connexion.'); return; } ta.value = ''; ta.focus(); fusion(r.msgs); dessinerFil(); });
    };
    ta.onkeydown = function (e) { if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); env.onclick(); } };
    dessinerFil(); marquerLu(); syncEtu();
  }
  function dessinerFil() {
    var fil = P.querySelector('.fil'); if (!fil) return;
    fil.innerHTML = cache.msgs.map(function (x) {
      return '<div class="m ' + (x.tous ? 'ann' : x.de === 'moi' ? 'moi' : 'lui') + '">' + (x.tous ? '📢 <b>Annonce</b><br>' : '') + lien(x.t) + '<small>' + heure(x.ts) + '</small></div>';
    }).join('') || '<p class="vide">Pas encore de message. Écris au professeur !</p>';
    fil.scrollTop = 1e7;
  }

  /* =========================== PROFESSEUR =========================== */
  var PR = { etus: [], msgs: [], depuis: 0, sel: null };
  function syncProf(extra, apres) {
    var p = { a: 'pSync', cle: get(K_CLE, ''), depuis: PR.depuis }; for (var k in extra || {}) p[k] = extra[k];
    api(p, function (r) {
      if (r.err === 'cle') { localStorage.removeItem(K_CLE); if (ouvert) vueProf(); return; }
      if (r.err) return;
      PR.etus = r.etudiants; var vus = {}; PR.msgs.forEach(function (x) { vus[x.id] = 1; });
      r.msgs.forEach(function (x) { if (!vus[x.id]) PR.msgs.push(x); if (x.ts > PR.depuis) PR.depuis = x.ts; });
      var n = 0; PR.etus.forEach(function (e) { n += e.nonLus; }); pastille(n);
      if (ouvert) { dessinerListe(); dessinerConv(); }
      if (apres) apres(r);
    });
  }
  function vueProf() {
    box.classList.add('prof');
    if (!get(K_CLE, '')) {
      P.innerHTML = '<div class="hd"><b>💬 Messagerie Bachelor – professeur</b><button class="x">✕</button></div><div class="form"><label>Code professeur de la messagerie</label><input id="mg-cle" type="password"><div class="err" id="mg-err"></div><button id="mg-ok">Entrer</button></div>';
      P.querySelector('.x').onclick = fermer;
      P.querySelector('#mg-ok').onclick = function () {
        var c = P.querySelector('#mg-cle').value.trim(); P.querySelector('#mg-err').textContent = '…';
        api({ a: 'pSync', cle: c, depuis: 0 }, function (r) { if (r.err) { P.querySelector('#mg-err').textContent = r.err === 'cle' ? 'Code incorrect.' : 'Pas de connexion.'; return; } set(K_CLE, c); vueProf(); });
      };
      return;
    }
    P.innerHTML = '<div class="hd"><b>💬 Messagerie Bachelor – professeur</b><button class="ann g" style="background:#fff;color:#1D3557">📢 Annonce à tous</button><button class="x">✕</button></div>' +
      '<div class="cols"><div class="liste"></div><div class="conv"></div></div>';
    P.querySelector('.x').onclick = fermer;
    P.querySelector('.ann').onclick = function () { PR.sel = 'tous'; box.classList.add('conv-ouverte'); dessinerListe(); dessinerConv(true); };
    dessinerListe(); dessinerConv(); syncProf();
  }
  function dessinerListe() {
    var l = P.querySelector('.liste'); if (!l) return;
    var etus = PR.etus.slice().sort(function (a, b) { return (b.nonLus - a.nonLus) || ((b.dernier ? b.dernier.ts : 0) - (a.dernier ? a.dernier.ts : 0)) || a.nom.localeCompare(b.nom); });
    l.innerHTML = '<div class="it' + (PR.sel === 'tous' ? ' on' : '') + '" data-id="tous"><b>📢 Annonces à toute la classe</b><span>' + PR.etus.length + ' étudiant(s) inscrit(s)</span></div>' +
      etus.map(function (e) {
        return '<div class="it' + (PR.sel === e.id ? ' on' : '') + '" data-id="' + e.id + '"><b>' + esc(e.nom) + '</b><span>' + (e.dernier ? (e.dernier.de === 'prof' ? 'Toi : ' : '') + esc(e.dernier.t) : 'Aucun message') + '</span>' +
          (e.nonLus ? '<span class="msg-pastille">' + e.nonLus + '</span>' : '') + '</div>';
      }).join('');
    Array.prototype.forEach.call(l.querySelectorAll('.it'), function (it) { it.onclick = function () { PR.sel = it.dataset.id; box.classList.add('conv-ouverte'); dessinerListe(); dessinerConv(true); }; });
  }
  function dessinerConv(focus) {
    var c = P.querySelector('.conv'); if (!c) return;
    if (!PR.sel) { c.innerHTML = '<p class="vide">Choisis un étudiant à gauche.</p>'; return; }
    var e = PR.etus.filter(function (x) { return x.id === PR.sel; })[0];
    var tous = PR.sel === 'tous';
    if (!tous && !e) { PR.sel = null; c.innerHTML = '<p class="vide">Choisis un étudiant à gauche.</p>'; return; }
    var ms = PR.msgs.filter(function (m) { return tous ? m.pour === 'tous' : (m.de === PR.sel || m.pour === PR.sel || m.pour === 'tous'); });
    var memeConv = c.dataset.sel === PR.sel && c.querySelector('textarea');
    function remplirFil() {
      var fil = c.querySelector('.fil'), bas = fil.scrollHeight - fil.scrollTop - fil.clientHeight < 60;
      fil.innerHTML = ms.map(function (m) {
        var cl = m.pour === 'tous' ? 'ann' : m.de === 'prof' ? 'moi' : 'lui';
        var vu = !tous && m.de === 'prof' && m.pour !== 'tous' && e.luEtu >= m.ts ? ' · ✓ lu' : '';
        return '<div class="m ' + cl + '">' + (m.pour === 'tous' && !tous ? '📢 ' : '') + lien(m.t) + '<small>' + heure(m.ts) + vu + '</small></div>';
      }).join('') || '<p class="vide">Pas encore de message.</p>';
      if (bas || !memeConv) fil.scrollTop = 1e7;
      var vuEl = c.querySelector('.vuetu'); if (vuEl && e) vuEl.textContent = e.vu ? 'vu sur le site : ' + heure(e.vu) : '';
      if (!tous && e.nonLus) { var last = 0; ms.forEach(function (m) { if (m.ts > last) last = m.ts; }); e.nonLus = 0; syncProf({ a: 'pLu', pour: e.id, ts: last }); }
    }
    if (memeConv) { remplirFil(); return; }   // on ne touche pas à la zone d'écriture : le curseur reste en place
    c.dataset.sel = PR.sel;
    c.innerHTML = '<div class="tete"><button class="g retour">←</button><b style="flex:1">' + (tous ? '📢 Annonces à toute la classe' : esc(e.nom)) + '</b>' +
      (tous ? '' : '<span class="vuetu" style="font-size:12px;color:#667"></span><button class="g mdp" title="Donner un nouveau mot de passe">🔑</button><button class="g sup" title="Supprimer ce compte">🗑️</button>') + '</div>' +
      '<div class="fil"></div><div class="ecrire"><textarea placeholder="' + (tous ? 'Annonce pour tous les étudiants…' : 'Écrire à ' + esc(e.nom) + '…') + '"></textarea><button class="env">➤</button></div>';
    remplirFil();
    var ta = c.querySelector('textarea'), env = c.querySelector('.env');
    barreOutils(c.querySelector('.ecrire'));
    c.querySelector('.retour').onclick = function () { PR.sel = null; box.classList.remove('conv-ouverte'); dessinerListe(); dessinerConv(); };
    env.onclick = function () {
      var t = ta.value.trim(); if (!t) return; env.disabled = true;
      syncProf({ a: 'pEnvoyer', pour: PR.sel, texte: t }, function () { env.disabled = false; ta.value = ''; ta.focus(); });
    };
    ta.onkeydown = function (ev) { if (ev.key === 'Enter' && !ev.shiftKey) { ev.preventDefault(); env.onclick(); } };
    if (!tous) {
      c.querySelector('.sup').onclick = function () { if (confirm('Supprimer le compte de ' + e.nom + ' ? (ses messages restent dans ton Google Sheets)')) { PR.sel = null; syncProf({ a: 'pSupprimer', pour: e.id }); } };
      c.querySelector('.mdp').onclick = function () { var n = prompt('Nouveau mot de passe pour ' + e.nom + ' (4 caractères minimum) :'); if (n && n.length >= 4) syncProf({ a: 'pMdp', pour: e.id, pin: n }, function () { alert('Mot de passe changé. Donne-le à ' + e.nom + '.'); }); };
    }
    if (focus) ta.focus();
  }

  /* =========================== commun =========================== */
  function ouvrir() { ouvert = true; box.classList.add('on'); if (estProf() || param || (acces().indexOf('PROF') >= 0 && !moi())) vueProf(); else vueEtu(); relancer(); }
  function fermer() { ouvert = false; box.classList.remove('on'); relancer(); }
  function sync() { if (document.hidden) return; if (estProf()) syncProf(); else if (moi()) syncEtu(); }
  function relancer() { clearInterval(timer); timer = setInterval(sync, ouvert ? 8000 : 45000); }
  document.addEventListener('visibilitychange', function () { if (!document.hidden) sync(); });
  window.addEventListener('hashchange', majFab);
  window.addEventListener('storage', majFab);
  setInterval(majFab, 3000);
  majFab(); sync(); relancer();
  if (param) ouvrir();
  window.MessagerieBachelor = { ouvrir: ouvrir };
})();
