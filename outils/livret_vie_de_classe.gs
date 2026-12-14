/* =====================================================================
   📘 LIVRET DE VIE DE CLASSE — partie serveur (Google Apps Script)
   À ajouter comme fichier « Livret.gs » dans le projet Apps Script des
   Contrôles. Dans Code.gs, au tout début de repondre_(p), ajouter :
     if (String(p.action || '').indexOf('lv_') === 0) return livret_(p);
     if (String(p.action || '').indexOf('or_') === 0) return orientation_(p);
   Les réponses sont rangées dans l'onglet « VieDeClasse » du classeur.
   Ce fichier ne contient aucun code secret : le code professeur est
   celui des Contrôles (CODE_PROFESSEUR, dans Code.gs).
   ===================================================================== */

var LV_FEUILLE = 'VieDeClasse';
var LV_NB_ACT = 13;
var LV_ESSAIS_MAX = 8;
/* Codes des professeurs principaux (3 chiffres + 1 lettre) : à remplir ici, dans le script Google
   seulement — jamais dans le dépôt du site. */
function lvCodesPP_() { return { /* '4A': '000X', ... */ }; }

function lvFeuille_() {
  var ent = ['id', 'classe', 'nom', 'code_empreinte', 'essais', 'cree_le', 'maj'];
  for (var i = 1; i <= LV_NB_ACT; i++) ent.push('a' + i);
  return feuille_(LV_FEUILLE, ent);
}
function lvSel_() {
  var pr = PropertiesService.getScriptProperties(), s = pr.getProperty('LV_SEL');
  if (!s) { s = Utilities.getUuid(); pr.setProperty('LV_SEL', s); }
  return s;
}
function lvEmpreinte_(id, pin) {
  var b = Utilities.computeDigest(Utilities.DigestAlgorithm.SHA_256, lvSel_() + '|' + id + '|' + pin);
  return b.map(function (x) { return ('0' + (x & 255).toString(16)).slice(-2); }).join('');
}
function lvNorm_(s) {
  return String(s || '').normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase().replace(/[^a-z]/g, '');
}
function lvId_(p) {
  var classe = String(p.classe || '').toUpperCase().replace(/[^0-9A-Z]/g, '');
  var nom = lvNorm_(p.prenom) + '.' + lvNorm_(p.initiale);
  if (!/^[0-9][A-Z]{1,2}$/.test(classe)) throw new Error('Choisis ta classe.');
  if (lvNorm_(p.prenom).length < 2 || !lvNorm_(p.initiale)) throw new Error('Écris ton prénom et l\'initiale de ton nom.');
  return { id: classe + '|' + nom, classe: classe };
}
function lvPin_(p) {
  var pin = String(p.pin || '').trim().toUpperCase();
  if (!/^[0-9A-Z]{4}$/.test(pin) || pin.replace(/[^0-9]/g, '').length !== 3) throw new Error('Ton code secret doit avoir 3 chiffres et 1 lettre (ex. 472B).');
  return pin;
}
/* Code professeur des Contrôles = toutes les classes ; code PP = sa classe seulement. */
function lvProf_(p) {
  var c = String(p.cle || '').trim();
  if (c && c === CODE_PROFESSEUR) return '';
  var codes = lvCodesPP_();
  for (var k in codes) if (c && c.toUpperCase() === String(codes[k]).toUpperCase()) return k;
  throw new Error('Code professeur incorrect.');
}
function lvProfEleve_(p) {
  var lim = lvProf_(p), id = String(p.id || '');
  if (lim && id.indexOf(lim + '|') !== 0) throw new Error('Cet élève n\'est pas dans votre classe.');
  return id;
}
function lvLigne_(sh, id) {
  var f = sh.getRange(2, 1, Math.max(sh.getLastRow() - 1, 1), 1).createTextFinder(id).matchEntireCell(true).findNext();
  return f ? f.getRow() : 0;
}
function lvDonnees_(sh, row) {
  var v = sh.getRange(row, 1, 1, 7 + LV_NB_ACT).getValues()[0], acts = {};
  for (var i = 1; i <= LV_NB_ACT; i++) if (v[6 + i]) acts['a' + i] = String(v[6 + i]);
  return { ligne: v, acts: acts };
}
/* Vérifie le code secret ; bloque après LV_ESSAIS_MAX erreurs (le professeur débloque). */
function lvAuth_(sh, p) {
  var ident = lvId_(p), pin = lvPin_(p), row = lvLigne_(sh, ident.id);
  if (!row) throw new Error('Aucun livret à ce nom dans cette classe. Si c\'est ta première fois, clique sur « Je crée mon livret ».');
  var v = sh.getRange(row, 1, 1, 5).getValues()[0], essais = Number(v[4]) || 0;
  if (v[3] === 'RAZ') { // code remis à zéro par le professeur : le nouveau code est enregistré
    sh.getRange(row, 4, 1, 2).setValues([[lvEmpreinte_(ident.id, pin), 0]]);
    return { row: row, id: ident.id, nouveauCode: true };
  }
  if (essais >= LV_ESSAIS_MAX) throw new Error('Livret bloqué après trop d\'erreurs : demande à ton professeur principal de le débloquer.');
  if (v[3] !== lvEmpreinte_(ident.id, pin)) {
    sh.getRange(row, 5).setValue(essais + 1);
    throw new Error('Code secret incorrect (' + (LV_ESSAIS_MAX - essais - 1) + ' essai(s) restant(s)).');
  }
  if (essais) sh.getRange(row, 5).setValue(0);
  return { row: row, id: ident.id };
}

function livret_(p) {
  try {
    var r = lvRoute_(p) || {};
    r.ok = true;
    return sortie_(r);
  } catch (err) {
    return sortie_({ ok: false, error: String(err && err.message || err) });
  }
}

function lvRoute_(p) {
  var sh = lvFeuille_();
  switch (p.action) {
    case 'lv_creer': {
      var ident = lvId_(p), pin = lvPin_(p);
      var lock = LockService.getScriptLock();
      lock.waitLock(20000);
      try {
        if (lvLigne_(sh, ident.id)) throw new Error('Ce nom existe déjà dans ta classe. Si c\'est ton livret, clique sur « Je retrouve mon livret ». Sinon, ajoute la 2e lettre de ton nom (ex. « Ma »).');
        var nom = String(p.prenom).trim().slice(0, 30) + ' ' + String(p.initiale).trim().slice(0, 3).toUpperCase() + '.';
        var ligne = [ident.id, ident.classe, nom, lvEmpreinte_(ident.id, pin), 0, new Date(), new Date()];
        for (var i = 0; i < LV_NB_ACT; i++) ligne.push('');
        sh.appendRow(ligne);
      } finally { lock.releaseLock(); }
      return { id: ident.id, nom: nom, acts: {} };
    }
    case 'lv_ouvrir': {
      var a = lvAuth_(sh, p), d = lvDonnees_(sh, a.row);
      return { id: a.id, nom: d.ligne[2], acts: d.acts, nouveauCode: !!a.nouveauCode };
    }
    case 'lv_sauver': {
      var a2 = lvAuth_(sh, p), n = Number(p.act);
      if (!(n >= 1 && n <= LV_NB_ACT)) throw new Error('Activité inconnue.');
      var val = String(p.val || '');
      if (val.length > 45000) throw new Error('Texte trop long pour être enregistré.');
      sh.getRange(a2.row, 7 + n).setValue(val);
      sh.getRange(a2.row, 7).setValue(new Date());
      return { maj: new Date().toISOString() };
    }
    // ----- professeur (code professeur des Contrôles) -----
    case 'lv_qui': return { classe: lvProf_(p) };
    case 'lv_liste': {
      var lim = lvProf_(p);
      var classe = lim || String(p.classe || '').toUpperCase();
      var v = sh.getDataRange().getValues(); v.shift();
      return {
        eleves: v.filter(function (r) { return r[0] && (!classe || r[1] === classe); }).map(function (r) {
          var acts = {};
          for (var i = 1; i <= LV_NB_ACT; i++) if (r[6 + i]) acts['a' + i] = String(r[6 + i]);
          return { id: r[0], classe: r[1], nom: r[2], bloque: Number(r[4]) >= LV_ESSAIS_MAX, raz: r[3] === 'RAZ', maj: r[6] ? new Date(r[6]).toISOString() : '', acts: acts };
        })
      };
    }
    case 'lv_raz': { // code oublié : l'élève choisira un nouveau code à sa prochaine connexion
      var row = lvLigne_(sh, lvProfEleve_(p));
      if (!row) throw new Error('Élève introuvable.');
      sh.getRange(row, 4, 1, 2).setValues([['RAZ', 0]]);
      // les activités chiffrées avec l'ancien code ne peuvent plus être lues : on les vide
      var v2 = sh.getRange(row, 8, 1, LV_NB_ACT).getValues()[0];
      for (var k = 0; k < LV_NB_ACT; k++) if (/^\{"enc":/.test(String(v2[k]))) sh.getRange(row, 8 + k).setValue('');
      return {};
    }
    case 'lv_debloquer': { // trop d'erreurs : on remet le compteur à zéro, le code ne change pas
      var row3 = lvLigne_(sh, lvProfEleve_(p));
      if (!row3) throw new Error('Élève introuvable.');
      sh.getRange(row3, 5).setValue(0);
      return {};
    }
    case 'lv_suppr': {
      var row2 = lvLigne_(sh, lvProfEleve_(p));
      if (!row2) throw new Error('Élève introuvable.');
      sh.deleteRow(row2);
      return {};
    }
  }
  throw new Error('Action inconnue.');
}

/* =====================================================================
   🧭 COMPTES ÉLÈVES DE L'ESPACE ORIENTATION (onglet « Orientation »)
   Mêmes règles que le livret : classe + prénom + initiale + code secret.
   Une colonne par activité (clé localStorage de la page).
   ===================================================================== */
var OR_FEUILLE = 'Orientation';
var OR_CODE_CLASSE = 'xxxx'; // code de la classe orientation : à remplir seulement dans le script Google, jamais dans le dépôt
var OR_CLES = ['boussole4e_v1', 'cv4e_v1', 'lettre4e_v1', 'orientation-parcours-4e', 'orientation-jeu-odyssee', 'orientation-prepa-metiers', 'orientation-gommettes'];
function orFeuille_() {
  var sh = feuille_(OR_FEUILLE, ['id', 'classe', 'nom', 'code_empreinte', 'essais', 'cree_le', 'maj'].concat(OR_CLES));
  var ent = sh.getRange(1, 1, 1, Math.max(sh.getLastColumn(), 1)).getValues()[0];
  OR_CLES.forEach(function (k) { if (ent.indexOf(k) < 0) { sh.getRange(1, sh.getLastColumn() + 1).setValue(k); ent.push(k); } });
  return sh;
}
function orCol_(sh, k) {
  var ent = sh.getRange(1, 1, 1, sh.getLastColumn()).getValues()[0], i = ent.indexOf(k);
  if (i < 0) throw new Error('Activité inconnue.');
  return i + 1;
}
function orActs_(sh, row) {
  var n = sh.getLastColumn(), ent = sh.getRange(1, 1, 1, n).getValues()[0], v = sh.getRange(row, 1, 1, n).getValues()[0], acts = {};
  for (var i = 7; i < n; i++) if (ent[i] && v[i] !== '') acts[ent[i]] = String(v[i]);
  return { nom: v[2], acts: acts };
}
function orRoute_(p) {
  var sh = orFeuille_();
  switch (p.action) {
    case 'or_creer': {
      if (String(p.codeClasse || '').trim().toLowerCase() !== OR_CODE_CLASSE) throw new Error('Code de la classe orientation incorrect. Demande-le à ton professeur, ou clique sur « Visiter sans compte ».');
      var ident = lvId_(p), pin = lvPin_(p), lock = LockService.getScriptLock();
      lock.waitLock(20000);
      try {
        if (lvLigne_(sh, ident.id)) throw new Error('Ce nom existe déjà dans ta classe. Si c\'est ton compte, clique sur « Je me connecte ». Sinon, ajoute la 2e lettre de ton nom (ex. « Ma »).');
        var nom = String(p.prenom).trim().slice(0, 30) + ' ' + String(p.initiale).trim().slice(0, 3).toUpperCase() + '.';
        var ligne = [ident.id, ident.classe, nom, lvEmpreinte_(ident.id, pin), 0, new Date(), new Date()];
        for (var i = 7; i < sh.getLastColumn(); i++) ligne.push('');
        sh.appendRow(ligne);
      } finally { lock.releaseLock(); }
      return { id: ident.id, nom: nom, acts: {} };
    }
    case 'or_ouvrir': {
      var a = lvAuth_(sh, p), d = orActs_(sh, a.row);
      return { id: a.id, nom: d.nom, acts: d.acts };
    }
    case 'or_sauver': {
      var a2 = lvAuth_(sh, p), col = orCol_(sh, String(p.cle || '')), val = String(p.val || '');
      if (val.length > 45000) throw new Error('Texte trop long pour être enregistré.');
      sh.getRange(a2.row, col).setValue(val);
      sh.getRange(a2.row, 7).setValue(new Date());
      return {};
    }
    case 'or_liste': {
      prof_(p); var classe = String(p.classe || '').toUpperCase();
      var n = sh.getLastColumn(), v = sh.getDataRange().getValues(), ent = v.shift();
      return { eleves: v.filter(function (r) { return r[0] && (!classe || r[1] === classe); }).map(function (r) {
        var acts = {}; for (var i = 7; i < n; i++) if (ent[i] && r[i] !== '') acts[ent[i]] = String(r[i]);
        return { id: r[0], classe: r[1], nom: r[2], bloque: Number(r[4]) >= LV_ESSAIS_MAX, maj: r[6] ? new Date(r[6]).toISOString() : '', acts: acts };
      }) };
    }
    case 'or_raz': { prof_(p); var row = lvLigne_(sh, String(p.id || '')); if (!row) throw new Error('Élève introuvable.'); sh.getRange(row, 4, 1, 2).setValues([['RAZ', 0]]); return {}; }
    case 'or_debloquer': { prof_(p); var row3 = lvLigne_(sh, String(p.id || '')); if (!row3) throw new Error('Élève introuvable.'); sh.getRange(row3, 5).setValue(0); return {}; }
    case 'or_suppr': { prof_(p); var row2 = lvLigne_(sh, String(p.id || '')); if (!row2) throw new Error('Élève introuvable.'); sh.deleteRow(row2); return {}; }
  }
  throw new Error('Action inconnue.');
}
function orientation_(p) {
  try { var r = orRoute_(p) || {}; r.ok = true; return sortie_(r); }
  catch (err) { return sortie_({ ok: false, error: String(err && err.message || err) }); }
}
