/* =====================================================================
   🧭 COMPTE ÉLÈVE DE L'ESPACE ORIENTATION
   À inclure en tête de chaque activité d'orientation :
     <script src="compte.js"></script>   (avant les scripts de la page)
   L'élève se connecte (classe + prénom + initiale + code 3 chiffres + 1 lettre).
   Tout ce que la page range dans localStorage sous une des CLES ci-dessous
   est envoyé au serveur (onglet « Orientation » du classeur des Contrôles)
   et rechargé à la connexion suivante, sur n'importe quel ordinateur.
   ===================================================================== */
(function () {
  'use strict';
  var URL_SCRIPT = 'https://script.google.com/macros/s/AKfycbzPcAltdQ4ZI2W9xwX6hMrESy322fZ770IXH1oNpyIvBLA_3q49C7hE2D4mGegj9az1/exec';
  var CLASSE = '4OR'; // la classe orientation : une seule classe, élèves de 4e venus de plusieurs classes
  var CLES = ['boussole4e_v1', 'cv4e_v1', 'lettre4e_v1', 'orientation-parcours-4e', 'orientation-jeu-odyssee', 'orientation-prepa-metiers', 'orientation-gommettes'];
  var SESSION = 'or-session', DUREE = 3 * 3600 * 1000; // déconnexion automatique après 3 h sans activité

  var LS = window.localStorage, setOrig = Storage.prototype.setItem, getOrig = Storage.prototype.getItem, delOrig = Storage.prototype.removeItem;
  function lire(k) { try { return getOrig.call(LS, k); } catch (e) { return null; } }
  function ecrire(k, v) { try { setOrig.call(LS, k, v); } catch (e) {} }
  function effacer(k) { try { delOrig.call(LS, k); } catch (e) {} }
  function sess() { try { var s = JSON.parse(lire(SESSION) || 'null'); if (s && Date.now() - s.t < DUREE) return s; } catch (e) {} return null; }
  function toucher(s) { s.t = Date.now(); ecrire(SESSION, JSON.stringify(s)); }
  function api(action, data, essai) {
    essai = essai || 0;
    return fetch(URL_SCRIPT, { method: 'POST', body: JSON.stringify(Object.assign({ action: action }, data || {})) })
      .then(function (r) { return r.json(); })
      .then(function (j) { if (!j.ok) { var e = new Error(j.error || 'Erreur'); e.serveur = true; throw e; } return j; })
      .catch(function (e) {
        if (e.serveur || essai >= 2) throw e.serveur ? e : new Error('Pas de connexion au serveur. Réessaie dans un instant.');
        return new Promise(function (ok) { setTimeout(ok, 1200 * (essai + 1)); }).then(function () { return api(action, data, essai + 1); });
      });
  }
  function ident(s) { return { classe: s.classe, prenom: s.prenom, initiale: s.initiale, pin: s.pin }; }

  var S = sess();
  if (!S) CLES.forEach(effacer); // personne de connecté : on ne laisse pas le travail d'un autre élève sur l'ordinateur

  /* ---------- envoi automatique de ce que la page enregistre ---------- */
  var aEnvoyer = {}, minuterie = null, enCours = false;
  Storage.prototype.setItem = function (k, v) {
    setOrig.call(this, k, v);
    if (this === LS && S && CLES.indexOf(k) >= 0) {
      if (S.demo || S.visiteur) { etat(S.visiteur ? 'gardé sur cet ordinateur' : '🧪 Essai : rien n\'est envoyé', 'ok'); return; }
      aEnvoyer[k] = 1; etat('✏️ Modifié…');
      clearTimeout(minuterie); minuterie = setTimeout(envoyer, 1500);
    }
  };
  function envoyer() {
    if (enCours) { clearTimeout(minuterie); minuterie = setTimeout(envoyer, 800); return; }
    var ks = Object.keys(aEnvoyer); if (!ks.length || !S) return;
    var k = ks[0]; delete aEnvoyer[k]; enCours = true; etat('💾 Enregistrement…');
    api('or_sauver', Object.assign(ident(S), { cle: k, val: lire(k) || '' })).then(function () {
      enCours = false; toucher(S); etat('✔ Enregistré', 'ok');
      if (Object.keys(aEnvoyer).length) envoyer();
    }).catch(function (e) {
      enCours = false; aEnvoyer[k] = 1; etat('⚠ Non enregistré – nouvel essai', 'ko');
      clearTimeout(minuterie); minuterie = setTimeout(envoyer, 6000);
      if (/code secret|bloqué|Aucun/i.test(e.message)) { alert(e.message); deconnecter(true); }
    });
  }
  window.addEventListener('beforeunload', function (e) { if (Object.keys(aEnvoyer).length || enCours) { e.preventDefault(); e.returnValue = ''; } });

  /* ---------- interface ---------- */
  var css = '#orc-badge{position:fixed;left:12px;bottom:12px;z-index:9998;display:flex;align-items:center;gap:8px;background:#1c2635;color:#fff;border-radius:14px;padding:7px 10px;font:600 13px "Segoe UI",Arial,sans-serif;box-shadow:0 4px 14px rgba(0,0,0,.25)}' +
    '#orc-badge button{border:0;border-radius:9px;padding:5px 9px;background:#e76f51;color:#fff;font:700 12px "Segoe UI",Arial,sans-serif;cursor:pointer}' +
    '#orc-badge .e{font-size:12px;opacity:.85}#orc-badge .e.ok{color:#7bd389}#orc-badge .e.ko{color:#ffb4a0}' +
    '#orc-voile{position:fixed;inset:0;z-index:9999;background:rgba(15,34,54,.92);display:flex;align-items:center;justify-content:center;padding:16px;overflow:auto;font-family:"Segoe UI",Arial,sans-serif}' +
    '#orc-voile .bx{background:#fff;color:#1c2635;border-radius:20px;max-width:440px;width:100%;padding:24px 26px;box-shadow:0 10px 40px rgba(0,0,0,.4)}' +
    '#orc-voile h2{font-size:22px;margin:0 0 4px;color:#235b8c}#orc-voile p{margin:6px 0;font-size:14.5px;line-height:1.4}' +
    '#orc-voile .tabs{display:flex;gap:6px;margin:12px 0}#orc-voile .tabs{flex-wrap:wrap}#orc-voile .tabs button{flex:1;border:2px solid #d5dbe3;background:#fff;color:#1c2635;border-radius:11px;padding:8px;font:700 14px "Segoe UI",Arial,sans-serif;cursor:pointer}' +
    '#orc-voile .tabs button.on{border-color:#235b8c;background:#e7f0fa;color:#235b8c}' +
    '#orc-voile label{display:block;font-weight:700;font-size:13.5px;margin:8px 0 3px;color:#235b8c}' +
    '#orc-voile input,#orc-voile select{width:100%;box-sizing:border-box;border:2px solid #d5dbe3;border-radius:10px;padding:9px 11px;font-size:16px;font-family:inherit}' +
    '#orc-voile .row{display:grid;grid-template-columns:2fr 1fr;gap:8px}#orc-voile .pin{letter-spacing:6px;font-weight:800;text-align:center;text-transform:uppercase}' +
    '#orc-voile .go{width:100%;margin-top:14px;border:0;border-radius:12px;padding:12px;background:#235b8c;color:#fff;font:800 16px "Segoe UI",Arial,sans-serif;cursor:pointer}' +
    '#orc-voile .msg{min-height:20px;color:#b5543a;font-weight:700;font-size:14px;margin-top:8px;text-align:center}' +
    '#orc-voile .note{background:#f3f7fb;border-radius:10px;padding:8px 10px;font-size:13px;color:#456}' +
    '#orc-voile details{margin-top:14px;font-size:13.5px}#orc-voile summary{cursor:pointer;color:#567}' +
    '@media print{#orc-badge,#orc-voile{display:none!important}}';
  function quandPret(f) { if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', f); else f(); }
  function etat(t, c) { var e = document.getElementById('orc-etat'); if (e) { e.textContent = t; e.className = 'e ' + (c || ''); } }
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }

  function badge() {
    var b = document.createElement('div'); b.id = 'orc-badge';
    b.innerHTML = '<span>' + (S.visiteur ? '👀 Visiteur' : '👤 ' + esc(S.nom)) + '</span><span class="e ok" id="orc-etat">' + (S.visiteur ? 'rien n\'est enregistré en ligne' : S.demo ? 'rien n\'est envoyé' : '✔ Enregistré') + '</span><button type="button" id="orc-out">' + (S.visiteur ? 'Quitter' : 'Je me déconnecte') + '</button>';
    document.body.appendChild(b);
    document.getElementById('orc-out').onclick = function () { deconnecter(false); };
  }
  function deconnecter(force) {
    var fin = function () { CLES.forEach(effacer); effacer(SESSION); location.reload(); };
    if (!force && (Object.keys(aEnvoyer).length || enCours)) { clearTimeout(minuterie); envoyer(); etat('💾 Enregistrement…'); setTimeout(fin, 2500); } else fin();
  }
  function charger(acts) { CLES.forEach(function (k) { if (acts && acts[k] != null && acts[k] !== '') ecrire(k, acts[k]); else effacer(k); }); }

  function voile() {
    var mode = 'retrouver', v = document.createElement('div'); v.id = 'orc-voile';
    v.innerHTML = '<div class="bx"><h2>🧭 Classe orientation</h2><p>Connecte-toi pour retrouver tout ce que tu as déjà fait, sur n\'importe quel ordinateur.</p>' +
      '<div class="tabs"><button type="button" data-m="retrouver" class="on">📂 Je me connecte</button><button type="button" data-m="creer">✨ Je crée mon compte</button></div>' +
      '<form id="orc-f" autocomplete="off">' +
      '<div class="row"><div><label>Mon prénom</label><input id="orc-pr" maxlength="30"></div><div><label>Initiale du nom</label><input id="orc-in" maxlength="3" placeholder="ex. M"></div></div>' +
      '<label>Mon code secret (3 chiffres + 1 lettre)</label><input id="orc-pin" class="pin" type="password" maxlength="4" placeholder="ex. 472B" autocapitalize="characters">' +
      '<div id="orc-pin2w" hidden><label>Je retape mon code secret</label><input id="orc-pin2" class="pin" type="password" maxlength="4" autocapitalize="characters">' +
      '<label>Code de la classe orientation <small style="font-weight:400">(donné par ton professeur)</small></label><input id="orc-cc" type="password" autocomplete="off"></div>' +
      '<p class="note" id="orc-aide">Tape ton prénom, l\'initiale de ton nom et ton code secret.</p>' +
      '<button class="go" type="submit" id="orc-go">📂 Entrer</button><div class="msg" id="orc-msg"></div></form>' +
      '<div style="border-top:1px solid #d5dbe3;margin-top:16px;padding-top:12px;text-align:center"><p>Tu n\'es pas dans la classe orientation ?</p><button type="button" id="orc-visit" style="border:2px solid #235b8c;background:#fff;color:#235b8c;border-radius:12px;padding:9px 14px;font:700 15px \'Segoe UI\',Arial,sans-serif;cursor:pointer">👀 Visiter sans compte</button><p class="note" style="margin-top:8px">Tout fonctionne, mais rien n\'est enregistré en ligne : ton travail reste seulement sur cet ordinateur.</p></div></div>';
    document.body.appendChild(v);
    var $ = function (i) { return document.getElementById(i); };
    Array.prototype.forEach.call(v.querySelectorAll('.tabs button'), function (b) {
      b.onclick = function () {
        mode = b.dataset.m; Array.prototype.forEach.call(v.querySelectorAll('.tabs button'), function (x) { x.classList.toggle('on', x === b); });
        $('orc-pin2w').hidden = mode !== 'creer';
        $('orc-go').textContent = mode === 'creer' ? '✨ Créer mon compte' : '📂 Entrer';
        $('orc-aide').innerHTML = mode === 'creer' ? '<b>Choisis un code secret de 3 chiffres et 1 lettre (ex. 472B) et note-le dans ton agenda.</b> Ne le donne à personne.' : 'Tape ton prénom, l\'initiale de ton nom et ton code secret.';
        $('orc-msg').textContent = '';
      };
    });
    $('orc-visit').onclick = function () { CLES.forEach(effacer); ecrire(SESSION, JSON.stringify({ visiteur: true, nom: 'Visiteur', t: Date.now() })); location.reload(); };
    $('orc-f').onsubmit = function (e) {
      e.preventDefault();
      var p = { classe: CLASSE, prenom: $('orc-pr').value.trim(), initiale: $('orc-in').value.trim(), pin: $('orc-pin').value.trim().toUpperCase() }, m = $('orc-msg');
      if (p.prenom.length < 2) return m.textContent = 'Écris ton prénom.';
      if (!p.initiale) return m.textContent = 'Écris l\'initiale de ton nom de famille.';
      if (!/^[0-9A-Z]{4}$/.test(p.pin) || p.pin.replace(/[^0-9]/g, '').length !== 3) return m.textContent = 'Ton code secret doit avoir 3 chiffres et 1 lettre (ex. 472B).';
      if (mode === 'creer' && p.pin !== $('orc-pin2').value.trim().toUpperCase()) return m.textContent = 'Les deux codes ne sont pas identiques.';
      if (mode === 'creer') { p.codeClasse = $('orc-cc').value.trim(); if (!p.codeClasse) return m.textContent = 'Tape le code de la classe orientation.'; }
      $('orc-go').disabled = true; m.textContent = '⏳ Un instant…';
      api(mode === 'creer' ? 'or_creer' : 'or_ouvrir', p).then(function (r) {
        charger(r.acts);
        ecrire(SESSION, JSON.stringify({ classe: p.classe, prenom: p.prenom, initiale: p.initiale, pin: p.pin, nom: r.nom, t: Date.now() }));
        location.reload();
      }).catch(function (er) { m.textContent = er.message; $('orc-go').disabled = false; });
    };
  }

  var st = document.createElement('style'); st.textContent = css; (document.head || document.documentElement).appendChild(st);
  if (!S) { quandPret(voile); return; }
  toucher(S);
  quandPret(badge);
  /* séance en direct avec le professeur (bouton « 🎓 Séance en classe ») */
  if (!S.visiteur) quandPret(function () {
    window.ORC_ME = { prenom: S.prenom || S.nom || '', initiale: S.initiale || '', nom: S.nom || '' };
    var src = (document.currentScript && document.currentScript.src) || '';
    var tag = document.querySelector('script[src*="compte.js"]'); if (tag) src = tag.src;
    var s = document.createElement('script'); s.src = src.replace(/compte\.js(\?.*)?$/, 'seance.js'); document.body.appendChild(s);
  });
  if (S.demo || S.visiteur) return;
  /* Mise à jour depuis le serveur (travail fait sur un autre ordinateur) : on recharge une fois si besoin. */
  api('or_ouvrir', ident(S)).then(function (r) {
    var change = CLES.some(function (k) { var a = (r.acts || {})[k] || null, b = lire(k); return (a || '') !== (b || '') && !aEnvoyer[k]; });
    if (change && !sessionStorage.getItem('orc-recharge')) { charger(r.acts); sessionStorage.setItem('orc-recharge', '1'); location.reload(); }
    else sessionStorage.removeItem('orc-recharge');
  }).catch(function (e) { if (/code secret|Aucun|bloqué/i.test(e.message)) { CLES.forEach(effacer); effacer(SESSION); location.reload(); } });
})();
